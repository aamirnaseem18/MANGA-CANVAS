import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectDB } from '@/lib/db';
import { Order } from '@/lib/models/Order';
import { Product } from '@/lib/models/Product';
import { Profile } from '@/lib/models/Profile';
import { getPODProvider } from '@/lib/pod';
import { sendOrderConfirmationEmail, sendPaymentConfirmationEmail } from '@/lib/resend';

const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, order, sandbox } = body;

    let isVerified = false;

    // 1. Verify Payment Authenticity
    if (sandbox) {
      isVerified = true;
      order.paymentId = `pay_sb_${Math.floor(100000 + Math.random() * 900000)}`;
      order.razorpayOrderId = `rzp_order_sb_${Math.floor(100000 + Math.random() * 900000)}`;
    } else {
      if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
        return NextResponse.json({ error: 'Missing payment signature components.' }, { status: 400 });
      }

      if (!RAZORPAY_KEY_SECRET) {
        console.warn('[Verify API] RAZORPAY_KEY_SECRET is missing. Bypassing check in simulation.');
        isVerified = true;
      } else {
        const expectedSignature = crypto
          .createHmac('sha256', RAZORPAY_KEY_SECRET)
          .update(razorpay_order_id + '|' + razorpay_payment_id)
          .digest('hex');

        isVerified = expectedSignature === razorpay_signature;
      }

      order.paymentId = razorpay_payment_id;
      order.razorpayOrderId = razorpay_order_id;
      order.paymentStatus = isVerified ? 'paid' : 'failed';
    }

    if (!isVerified) {
      return NextResponse.json({ error: 'Payment signature validation failed.' }, { status: 400 });
    }

    // 2. Initialize Database & Storage
    const db = await connectDB();
    let dbOrder = null;

    if (db) {
      // Create order in MongoDB Atlas
      dbOrder = await Order.create({
        ...order,
        paymentStatus: 'paid',
        orderStatus: 'processing',
      });

      // Update Inventory
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { inventory: -item.quantity },
        });
      }

      // Update Customer Loyalty Points (+10% of order totals)
      if (order.userId) {
        const pointsAwarded = Math.round(order.totalAmount * 0.1);
        await Profile.findOneAndUpdate(
          { userId: order.userId },
          { $inc: { loyaltyPoints: pointsAwarded } }
        );
      }
    } else {
      // Mock db response for local sandbox runs
      console.warn('[Verify API] MongoDB MONGODB_URI is not connected. Generating simulation receipt.');
      dbOrder = {
        ...order,
        id: `ord_sb_${Math.floor(100000 + Math.random() * 900000)}`,
        _id: `ord_sb_${Math.floor(100000 + Math.random() * 900000)}`,
        paymentStatus: 'paid',
        orderStatus: 'processing',
      };
    }

    // 3. Trigger Print-on-Demand order placements
    const pod = getPODProvider();
    const activeProviderName = process.env.POD_PROVIDER || 'sandbox';

    const podOrderInput = {
      orderId: dbOrder._id || dbOrder.id,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      shippingAddress: order.shippingAddress,
      items: order.items.map((i: any) => ({
        sku: i.sku || `SKU-TEE-${i.size}-${i.color}`,
        quantity: i.quantity,
        size: i.size,
        color: i.color,
        price: i.priceAtPurchase,
      })),
    };

    const podResult = await pod.createOrder(podOrderInput);

    if (podResult.success) {
      // Query tracking references
      const trackingResult = await pod.trackOrder(podResult.podOrderId || '');

      if (db) {
        // Update Order with POD data in Atlas
        dbOrder = await Order.findByIdAndUpdate(
          dbOrder._id,
          {
            podProvider: activeProviderName,
            podOrderId: podResult.podOrderId,
            trackingNumber: trackingResult.trackingNumber,
            trackingUrl: trackingResult.trackingUrl,
            orderStatus: 'processing',
          },
          { new: true }
        );
      } else {
        // Fallback updates
        dbOrder.podProvider = activeProviderName;
        dbOrder.podOrderId = podResult.podOrderId;
        dbOrder.trackingNumber = trackingResult.trackingNumber;
        dbOrder.trackingUrl = trackingResult.trackingUrl;
      }
    } else {
      console.error('[Verify API] Print-on-Demand integration returned failure:', podResult.error);
    }

    // 4. Dispatch transaction notification emails (Order confirmation & invoice details)
    try {
      await sendOrderConfirmationEmail(
        order.customerEmail,
        order.customerName,
        dbOrder._id || dbOrder.id,
        order.totalAmount
      );
      await sendPaymentConfirmationEmail(
        order.customerEmail,
        order.customerName,
        order.paymentId,
        order.totalAmount
      );
    } catch (emailErr) {
      console.error('[Verify API] Email dispatcher encountered errors:', emailErr);
    }

    return NextResponse.json({ success: true, order: dbOrder });
  } catch (error: any) {
    console.error('Checkout Verify Verification Error:', error);
    return NextResponse.json({ error: error.message || 'Verification execution failed.' }, { status: 500 });
  }
}
