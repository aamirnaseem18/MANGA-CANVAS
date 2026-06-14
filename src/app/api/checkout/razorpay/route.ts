import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || '';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount } = body; // Amount in INR

    if (!amount || isNaN(amount)) {
      return NextResponse.json({ error: 'Valid amount is required.' }, { status: 400 });
    }

    // Convert amount to paise (INR * 100)
    const amountInPaise = Math.round(amount * 100);

    // Fallback: If credentials are not present, return a mock order ID
    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
      console.warn('[Razorpay API] Missing credentials. Simulating order ID...');
      return NextResponse.json({
        id: `rzp_order_mock_${Math.floor(100000 + Math.random() * 900000)}`,
        amount: amountInPaise,
        currency: 'INR',
        mock: true,
      });
    }

    const razorpay = new Razorpay({
      key_id: RAZORPAY_KEY_ID,
      key_secret: RAZORPAY_KEY_SECRET,
    });

    const orderOptions = {
      amount: amountInPaise,
      currency: 'INR',
      receipt: `receipt_mc_${Math.floor(10000 + Math.random() * 90000)}`,
      payment_capture: 1, // Auto-capture payment
    };

    const order = await razorpay.orders.create(orderOptions);

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    console.error('Razorpay Order Creation Error:', error);
    return NextResponse.json({ error: error.message || 'Payment initiation failed.' }, { status: 500 });
  }
}
