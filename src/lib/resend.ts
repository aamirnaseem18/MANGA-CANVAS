import { Resend } from 'resend';

const RESEND_API_KEY = process.env.RESEND_API_KEY || '';

// Initialize Resend client only if API key exists
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailPayload) {
  if (!resend) {
    console.log('\n=========================================');
    console.log(`[EMAIL SANDBOX] Dispatching email...`);
    console.log(`To:      ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Content: Snippet below:`);
    console.log(html.replace(/<[^>]*>/g, ' ').slice(0, 300) + '...');
    console.log('=========================================\n');
    return { success: true, sandbox: true };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Manga Canvas <orders@mangacanvas.com>',
      to,
      subject,
      html,
    });

    if (error) {
      console.error('Resend Error:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error: any) {
    console.error('Failed to send email:', error);
    return { success: false, error: error.message };
  }
}

// Order Confirmation Template
export async function sendOrderConfirmationEmail(email: string, name: string, orderId: string, total: number) {
  const html = `
    <div style="font-family: sans-serif; background-color: #030303; color: #f5f5f7; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a1a;">
      <h2 style="color: #0066ff; text-align: center; font-size: 28px;">MANGA CANVAS</h2>
      <p style="font-size: 16px;">Hey ${name},</p>
      <p style="font-size: 16px; line-height: 1.5;">Thank you for your purchase! We've received your order and we're getting it ready to print. Here are the details:</p>
      <div style="background-color: #121214; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #222;">
        <p style="margin: 0 0 10px 0;"><strong>Order ID:</strong> #${orderId}</p>
        <p style="margin: 0;"><strong>Total Amount:</strong> ₹${total.toFixed(2)}</p>
      </div>
      <p style="font-size: 14px; color: #888;">We will email you a tracking link as soon as your apparel is printed and shipped.</p>
      <div style="text-align: center; margin-top: 30px; border-top: 1px solid #222; padding-top: 20px;">
        <a href="http://localhost:3000/dashboard" style="background-color: #0066ff; color: #fff; padding: 12px 24px; border-radius: 30px; text-decoration: none; font-weight: bold; font-size: 14px; display: inline-block;">View Order History</a>
      </div>
    </div>
  `;
  return sendEmail({
    to: email,
    subject: `Your Manga Canvas Order #${orderId.slice(-6).toUpperCase()} is Confirmed!`,
    html,
  });
}

// Payment Confirmation Template
export async function sendPaymentConfirmationEmail(email: string, name: string, paymentId: string, amount: number) {
  const html = `
    <div style="font-family: sans-serif; background-color: #030303; color: #f5f5f7; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a1a;">
      <h2 style="color: #0066ff; text-align: center; font-size: 28px;">MANGA CANVAS</h2>
      <p style="font-size: 16px;">Hey ${name},</p>
      <p style="font-size: 16px; line-height: 1.5;">Your payment has been successfully processed. Thank you!</p>
      <div style="background-color: #121214; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #222;">
        <p style="margin: 0 0 10px 0;"><strong>Payment ID:</strong> ${paymentId}</p>
        <p style="margin: 0;"><strong>Amount Paid:</strong> ₹${amount.toFixed(2)}</p>
      </div>
      <p style="font-size: 14px; color: #888;">Your invoice is attached to this payment record. We will initiate production immediately.</p>
    </div>
  `;
  return sendEmail({
    to: email,
    subject: `Payment Successful - Receipt for transaction ${paymentId}`,
    html,
  });
}

// Shipping Update Template
export async function sendShippingUpdateEmail(email: string, name: string, trackingNumber: string, trackingUrl: string) {
  const html = `
    <div style="font-family: sans-serif; background-color: #030303; color: #f5f5f7; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a1a;">
      <h2 style="color: #0066ff; text-align: center; font-size: 28px;">MANGA CANVAS</h2>
      <p style="font-size: 16px;">Hey ${name},</p>
      <p style="font-size: 16px; line-height: 1.5;">Good news! Your custom canvas/clothing print has been shipped. Here are your tracking details:</p>
      <div style="background-color: #121214; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #222;">
        <p style="margin: 0 0 10px 0;"><strong>Courier Tracking AWB:</strong> ${trackingNumber}</p>
        <p style="margin: 0;"><a href="${trackingUrl}" style="color: #0066ff; text-decoration: underline;">Click Here to Track Shipment</a></p>
      </div>
      <p style="font-size: 14px; color: #888;">It should arrive at your doorstep in 3-5 business days.</p>
    </div>
  `;
  return sendEmail({
    to: email,
    subject: `Your Manga Canvas package is on its way!`,
    html,
  });
}

// Delivered Notification Template
export async function sendDeliveredNotificationEmail(email: string, name: string) {
  const html = `
    <div style="font-family: sans-serif; background-color: #030303; color: #f5f5f7; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a1a;">
      <h2 style="color: #0066ff; text-align: center; font-size: 28px;">MANGA CANVAS</h2>
      <p style="font-size: 16px;">Hey ${name},</p>
      <p style="font-size: 16px; line-height: 1.5;">Your package has been successfully delivered! We hope you love your new anime streetwear apparel.</p>
      <p style="font-size: 16px; line-height: 1.5;">We'd love to hear your feedback. Send us a picture of you rocking the threads to earn loyalty points!</p>
      <div style="text-align: center; margin-top: 30px;">
        <a href="http://localhost:3000/shop" style="background-color: #0066ff; color: #fff; padding: 12px 24px; border-radius: 30px; text-decoration: none; font-weight: bold; font-size: 14px; display: inline-block;">Shop Again</a>
      </div>
    </div>
  `;
  return sendEmail({
    to: email,
    subject: `Delivered: Your Manga Canvas order has arrived!`,
    html,
  });
}

// Abandoned Cart Email Template
export async function sendAbandonedCartReminderEmail(email: string, name: string) {
  const html = `
    <div style="font-family: sans-serif; background-color: #030303; color: #f5f5f7; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a1a;">
      <h2 style="color: #0066ff; text-align: center; font-size: 28px;">MANGA CANVAS</h2>
      <p style="font-size: 16px;">Hey ${name},</p>
      <p style="font-size: 16px; line-height: 1.5;">We noticed you left some exclusive items in your cart. Anime streetwear items sell out fast, so we've reserved them for you!</p>
      <p style="font-size: 16px; line-height: 1.5;">Use the discount code <strong>ANIME10</strong> at checkout to get an extra <strong>10% off</strong> your entire order.</p>
      <div style="text-align: center; margin-top: 30px;">
        <a href="http://localhost:3000/cart" style="background-color: #0066ff; color: #fff; padding: 12px 24px; border-radius: 30px; text-decoration: none; font-weight: bold; font-size: 14px; display: inline-block;">Resume Checkout</a>
      </div>
    </div>
  `;
  return sendEmail({
    to: email,
    subject: `Forgot something? Complete your order with 10% off!`,
    html,
  });
}
