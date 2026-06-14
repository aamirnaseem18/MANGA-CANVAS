'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, MapPin, CreditCard, CheckCircle, Shield, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button, Input } from '@/components/CustomUI';
import { useCartStore, useAuthStore } from '@/lib/store';
import confetti from 'canvas-confetti';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, coupon, getCartTotal, getDiscountAmount, getFinalTotal, clearCart } = useCartStore();
  const { user, profile } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  // Flow Stage: 'address' | 'payment' | 'success'
  const [stage, setStage] = useState<'address' | 'payment' | 'success'>('address');

  // Address Inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [notes, setNotes] = useState('');

  // Payment states
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [createdOrder, setCreatedOrder] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    if (cart.length === 0 && stage !== 'success') {
      router.push('/cart');
      return;
    }

    // Load defaults if authenticated user exists
    if (profile) {
      setName(profile.name || '');
      setEmail(profile.email || '');
      setPhone(profile.phone || '');
      
      const defaultAddr = profile.addresses?.find((a: any) => a.isDefault) || profile.addresses?.[0];
      if (defaultAddr) {
        setAddressLine(defaultAddr.addressLine || '');
        setCity(defaultAddr.city || '');
        setState(defaultAddr.state || '');
        setPincode(defaultAddr.pincode || '');
      }
    }
  }, [profile, cart, stage, router]);

  if (!mounted) {
    return <div className="flex-grow flex items-center justify-center text-white/50">Loading checkout flow...</div>;
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !addressLine || !city || !state || !pincode) return;
    setStage('payment');
  };

  // Payment handlers
  const handleSandboxPayment = async () => {
    setLoading(true);
    setPaymentError('');

    try {
      const orderPayload = {
        userId: user?.id || null,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        shippingAddress: { name, phone, addressLine, city, state, country: 'India', pincode },
        orderNotes: notes,
        items: cart.map((i) => ({
          productId: i.productId,
          name: i.name,
          image: i.image,
          quantity: i.quantity,
          size: i.size,
          color: i.color,
          priceAtPurchase: i.price,
        })),
        subtotal: getCartTotal(),
        discount: getDiscountAmount(),
        shippingFee: getCartTotal() >= 999 ? 0 : 100,
        totalAmount: getFinalTotal(),
        paymentMethod: 'sandbox',
        paymentStatus: 'paid',
        couponCode: coupon?.code || null,
      };

      // Call validation API route
      const res = await fetch('/api/checkout/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sandbox: true, order: orderPayload }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setCreatedOrder(data.order);
        setStage('success');
        clearCart();
        triggerConfetti();
      } else {
        throw new Error(data.error || 'Fulfillment verification failed.');
      }
    } catch (err: any) {
      setPaymentError(err.message || 'Payment simulation failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleRazorpayPayment = async () => {
    setLoading(true);
    setPaymentError('');

    try {
      // 1. Create order on the backend API
      const response = await fetch('/api/checkout/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: getFinalTotal() }),
      });

      const orderData = await response.json();

      if (!response.ok || !orderData.id) {
        throw new Error(orderData.error || 'Failed to initialize Razorpay Session ID.');
      }

      // 2. Configure SDK options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder_key',
        amount: orderData.amount,
        currency: 'INR',
        name: 'Manga Canvas',
        description: 'Streetwear Apparel Checkout',
        order_id: orderData.id,
        handler: async function (response: any) {
          try {
            // 3. Verify Payment signature on verification endpoint
            const verifyPayload = {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              order: {
                userId: user?.id || null,
                customerName: name,
                customerEmail: email,
                customerPhone: phone,
                shippingAddress: { name, phone, addressLine, city, state, country: 'India', pincode },
                orderNotes: notes,
                items: cart.map((i) => ({
                  productId: i.productId,
                  name: i.name,
                  image: i.image,
                  quantity: i.quantity,
                  size: i.size,
                  color: i.color,
                  priceAtPurchase: i.price,
                })),
                subtotal: getCartTotal(),
                discount: getDiscountAmount(),
                shippingFee: getCartTotal() >= 999 ? 0 : 100,
                totalAmount: getFinalTotal(),
                paymentMethod: 'razorpay',
                couponCode: coupon?.code || null,
              },
            };

            const verificationResponse = await fetch('/api/checkout/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(verifyPayload),
            });

            const verificationData = await verificationResponse.json();

            if (verificationResponse.ok && verificationData.success) {
              setCreatedOrder(verificationData.order);
              setStage('success');
              clearCart();
              triggerConfetti();
            } else {
              throw new Error(verificationData.error || 'Payment signature verification failed.');
            }
          } catch (err: any) {
            setPaymentError(err.message || 'Signature verification failed.');
          }
        },
        prefill: {
          name,
          email,
          contact: phone,
        },
        theme: {
          color: '#0066ff',
        },
      };

      const rzp1 = new (window as any).Razorpay(options);
      rzp1.on('payment.failed', function (resp: any) {
        setPaymentError(`Transaction Rejected: ${resp.error.description}`);
      });
      rzp1.open();
    } catch (err: any) {
      setPaymentError(err.message || 'Failed to start Razorpay payment gateway.');
    } finally {
      setLoading(false);
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#0066ff', '#00d2ff', '#ffffff', '#888888'],
    });
  };

  const subtotal = getCartTotal();
  const discount = getDiscountAmount();
  const shipping = subtotal >= 999 ? 0 : 100;
  const finalTotal = getFinalTotal();

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full flex flex-col gap-10">
        
        {/* Checkout Header Progress Tracker */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-white/5">
          <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">Checkout Portal</h1>
          
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-mono">
            <span className={stage === 'address' ? 'text-accent' : 'text-white/40'}>1. Address</span>
            <span className="text-white/20">/</span>
            <span className={stage === 'payment' ? 'text-accent' : 'text-white/40'}>2. Payment</span>
            <span className="text-white/20">/</span>
            <span className={stage === 'success' ? 'text-accent' : 'text-white/40'}>3. Complete</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          
          {/* STAGE 1: ADDRESS INFO FORM */}
          {stage === 'address' && (
            <motion.form
              key="address"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onSubmit={handleAddressSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              <div className="lg:col-span-8 flex flex-col gap-5">
                <h2 className="font-extrabold text-sm text-white uppercase tracking-wider mb-2">Shipping Information</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Recipient Full Name" placeholder="Luffy D. Monkey" value={name} onChange={(e) => setName(e.target.value)} required />
                  <Input label="Mobile Phone" placeholder="9876543210" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                </div>
                
                <Input label="Email address (Notifications)" type="email" placeholder="luffy@pirateking.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <Input label="Delivery Street Address" placeholder="123 Cyber Plaza, Flat 3B" value={addressLine} onChange={(e) => setAddressLine(e.target.value)} required />
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Input label="City" placeholder="Bengaluru" value={city} onChange={(e) => setCity(e.target.value)} required />
                  <Input label="State" placeholder="Karnataka" value={state} onChange={(e) => setState(e.target.value)} required />
                  <Input label="Pincode" placeholder="560100" value={pincode} onChange={(e) => setPincode(e.target.value)} required />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-white/50 font-semibold">Order Notes (Optional)</label>
                  <textarea
                    placeholder="E.g., Drop at security gate..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 hover:border-white/25 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent rounded-lg px-4 py-3 text-xs text-white placeholder-white/30 transition-all h-20"
                  />
                </div>

                <div className="mt-4 flex gap-4">
                  <Button type="button" variant="outline" onClick={() => router.push('/cart')} className="flex items-center gap-2">
                    <ArrowLeft size={14} /> Back to Bag
                  </Button>
                  <Button type="submit" variant="primary" className="flex-1 flex items-center justify-center gap-2 border-glow-blue">
                    Select Payment <ArrowRight size={14} />
                  </Button>
                </div>
              </div>

              {/* Sidebar cart summary */}
              <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-white/5 h-fit flex flex-col gap-4">
                <h3 className="font-extrabold text-white text-xs uppercase tracking-wider border-b border-white/5 pb-3">Purchase Summary</h3>
                <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={`${item.productId}-${item.size}`} className="flex justify-between items-center text-xs">
                      <div className="flex flex-col truncate max-w-[70%]">
                        <span className="text-white font-extrabold uppercase truncate">{item.name}</span>
                        <span className="text-white/40">Size: {item.size} x {item.quantity}</span>
                      </div>
                      <span className="font-bold text-white/70 font-mono">₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/5 pt-4 flex flex-col gap-2.5 text-xs text-white/50">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-white font-mono">₹{subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-accent">
                      <span>Discount</span>
                      <span className="font-bold font-mono">-₹{discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}</span>
                  </div>
                </div>
                <div className="border-t border-white/5 pt-4 flex justify-between items-center font-bold text-white text-sm">
                  <span>Total Amount</span>
                  <span className="font-black text-lg text-glow-blue font-mono">₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </motion.form>
          )}

          {/* STAGE 2: PAYMENT CHOICES */}
          {stage === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              <div className="lg:col-span-8 flex flex-col gap-6">
                
                {/* Warnings / Error notifications */}
                {paymentError && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-start gap-2">
                    <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                    <div className="flex flex-col gap-1">
                      <span className="font-bold uppercase tracking-wider">Payment Failed</span>
                      <span>{paymentError}</span>
                    </div>
                  </div>
                )}

                {/* Shipping info review banner */}
                <div className="glass-panel p-5 rounded-2xl border border-white/5 flex items-start justify-between gap-4 bg-[#121214]/15">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-accent mt-0.5" size={18} />
                    <div className="flex flex-col gap-1 text-xs">
                      <span className="font-bold text-white uppercase">Deliver to:</span>
                      <p className="text-white/60 leading-relaxed font-light">{name} | {phone}<br />{addressLine}, {city}, {state} - {pincode}</p>
                    </div>
                  </div>
                  <button onClick={() => setStage('address')} className="text-xs font-semibold text-accent hover:text-accent-hover transition-all cursor-pointer">
                    Edit Address
                  </button>
                </div>

                {/* Gateway panels */}
                <div className="flex flex-col gap-4">
                  
                  {/* Razorpay checkout panel */}
                  <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <div className="flex items-center gap-3">
                        <CreditCard className="text-accent" size={20} />
                        <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Razorpay Payment Gateway</h3>
                      </div>
                      <Shield className="text-emerald-400" size={18} />
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed font-light">Pay securely via Credit/Debit Cards, UPI, NetBanking, and Wallets. Handled by verified Razorpay SDK layers.</p>
                    
                    <Button onClick={handleRazorpayPayment} disabled={loading} variant="primary" className="py-3.5 text-xs font-bold tracking-widest uppercase mt-2 border-glow-blue">
                      {loading ? 'Processing Gateways...' : `Pay Securely ₹${finalTotal.toFixed(2)}`}
                    </Button>
                  </div>

                  {/* Sandbox simulation panel */}
                  <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-4 bg-gradient-to-r from-accent/5 to-transparent">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <div className="flex items-center gap-3">
                        <Shield className="text-accent" size={20} />
                        <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Sandbox Pay (Development Mode)</h3>
                      </div>
                      <span className="text-[9px] bg-accent/25 text-white font-bold font-mono px-2 py-0.5 rounded-full">SANDBOX</span>
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed font-light">Simulates order creations and processes POD triggers immediately. Excellent for demonstration runs where keys are not set up.</p>
                    
                    <Button onClick={handleSandboxPayment} disabled={loading} variant="outline" className="py-3.5 text-xs font-bold tracking-widest uppercase mt-2 hover:bg-accent/10 hover:text-white transition-all">
                      {loading ? 'Processing Sandbox...' : 'Proceed with Sandbox Demo Pay'}
                    </Button>
                  </div>

                </div>

              </div>

              {/* Sidebar items */}
              <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-white/5 h-fit flex flex-col gap-4">
                <h3 className="font-extrabold text-white text-xs uppercase tracking-wider border-b border-white/5 pb-3">Invoice Details</h3>
                
                <div className="flex flex-col gap-2.5 text-xs text-white/50">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-white font-mono">₹{subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-accent">
                      <span>Discount Code</span>
                      <span className="font-bold font-mono">-₹{discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}</span>
                  </div>
                </div>
                <div className="border-t border-white/5 pt-4 flex justify-between items-center font-bold text-white text-sm">
                  <span>Final Total</span>
                  <span className="font-black text-lg text-glow-blue font-mono">₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: ORDER CONFIRMATION CELEBRATION */}
          {stage === 'success' && createdOrder && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 text-center flex flex-col items-center gap-6 shadow-2xl"
            >
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full animate-bounce">
                <CheckCircle size={44} />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[10px] text-accent font-bold tracking-widest uppercase font-mono">DROP ORDER SECURED</span>
                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">THANK YOU FOR YOUR ORDER!</h2>
                <p className="text-xs text-white/50 leading-relaxed font-light">Your order has been stored in MongoDB Atlas, and a print-on-demand request has been triggered with our provider drivers.</p>
              </div>

              {/* Order specifications card */}
              <div className="w-full bg-[#121214]/65 border border-white/5 p-6 rounded-2xl flex flex-col gap-4 text-left">
                <h4 className="font-extrabold text-xs text-white uppercase tracking-wider border-b border-white/5 pb-2.5">Receipt Information</h4>
                
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex flex-col">
                    <span className="text-white/40">Order Reference</span>
                    <span className="font-mono text-white font-bold">{createdOrder._id || createdOrder.id}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/40">Fulfillment Provider</span>
                    <span className="font-bold text-accent uppercase">{createdOrder.podProvider || 'sandbox'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/40">POD Print Order ID</span>
                    <span className="font-mono text-white font-bold">{createdOrder.podOrderId || 'Pending Queue'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/40">Total Amount Paid</span>
                    <span className="font-mono text-white font-bold text-accent">₹{createdOrder.totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                {createdOrder.trackingNumber && (
                  <div className="mt-2 p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between text-xs">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-white/40 uppercase tracking-wider font-semibold">Courier AWB Tracking Number</span>
                      <span className="font-mono text-white font-medium">{createdOrder.trackingNumber}</span>
                    </div>
                    <a href={createdOrder.trackingUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-accent hover:text-accent-hover hover:underline cursor-pointer">
                      Track Package
                    </a>
                  </div>
                )}
              </div>

              {/* Button controllers */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full mt-4">
                <Link href="/dashboard?tab=orders" className="w-full">
                  <Button variant="primary" fullWidth className="py-3.5 text-xs font-bold tracking-widest uppercase border-glow-blue rounded-full">
                    View Order Logs
                  </Button>
                </Link>
                <Link href="/shop" className="w-full">
                  <Button variant="outline" fullWidth className="py-3.5 text-xs font-bold tracking-widest uppercase rounded-full">
                    Continue Shopping
                  </Button>
                </Link>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </>
  );
}
