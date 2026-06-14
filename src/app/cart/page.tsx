'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, X, Gift } from 'lucide-react';
import { Button, Input } from '@/components/CustomUI';
import { useCartStore } from '@/lib/store';

export default function CartPage() {
  const {
    cart,
    coupon,
    shippingFee,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    getCartTotal,
    getDiscountAmount,
    getFinalTotal,
  } = useCartStore();

  const [mounted, setMounted] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="flex-grow flex items-center justify-center text-white/50">Loading cart summary...</div>;
  }

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    // Mock coupon verification
    if (code === 'ANIME10') {
      applyCoupon({ code: 'ANIME10', discountType: 'percentage', discountValue: 10 });
      setCouponSuccess('Coupon applied: 10% discount! 🏷️');
      setCouponInput('');
    } else if (code === 'OTAKU20') {
      applyCoupon({ code: 'OTAKU20', discountType: 'percentage', discountValue: 20 });
      setCouponSuccess('Coupon applied: 20% discount! 🏷️');
      setCouponInput('');
    } else if (code === 'FREE100') {
      applyCoupon({ code: 'FREE100', discountType: 'fixed', discountValue: 100 });
      setCouponSuccess('Coupon applied: ₹100 discount! 🏷️');
      setCouponInput('');
    } else {
      setCouponError('Invalid promo code. Try ANIME10 or OTAKU20.');
    }
  };

  const subtotal = getCartTotal();
  const discount = getDiscountAmount();
  const finalShipping = subtotal >= 999 ? 0 : subtotal > 0 ? shippingFee : 0;
  const total = Math.max(0, subtotal - discount + finalShipping);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full flex flex-col gap-10">
      
      {/* Header */}
      <div className="flex items-center gap-3">
        <ShoppingBag className="text-accent" size={28} />
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase">SHOPPING BAG</h1>
      </div>

      {cart.length === 0 ? (
        <div className="glass-panel text-center py-20 rounded-2xl flex flex-col items-center gap-4">
          <span className="text-4xl">🛍️</span>
          <h3 className="font-extrabold text-white text-lg uppercase">Your bag is empty</h3>
          <p className="text-xs text-white/50 max-w-xs">Look through our drop catalogs and select some custom anime apparel.</p>
          <Link href="/shop">
            <Button variant="primary" size="sm">Go Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Side: Cart Items List */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {cart.map((item, i) => (
              <motion.div
                key={`${item.productId}-${item.size}-${item.color}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="glass-panel p-4 sm:p-5 rounded-2xl border border-white/5 flex gap-4 sm:gap-6 items-center"
              >
                {/* Thumb */}
                <div className="w-20 sm:w-24 aspect-[4/5] rounded-xl overflow-hidden bg-black/40 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-grow flex flex-col gap-1 sm:gap-1.5 min-w-0">
                  <Link href={`/product/${item.productId}`} className="hover:underline">
                    <h3 className="font-extrabold text-xs sm:text-sm text-white truncate uppercase tracking-tight">{item.name}</h3>
                  </Link>
                  <span className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">
                    Size: {item.size} | Color: {item.color} | SKU: {item.sku}
                  </span>
                  
                  {/* Quantity Counter */}
                  <div className="flex items-center gap-3 border border-white/10 w-fit rounded-lg overflow-hidden p-0.5 bg-black/20 mt-1">
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                      className="p-1 text-white/50 hover:text-white transition-all cursor-pointer"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="text-[11px] font-bold text-white w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                      className="p-1 text-white/50 hover:text-white transition-all cursor-pointer"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>

                {/* Pricing & Removal */}
                <div className="flex flex-col items-end gap-3 flex-shrink-0">
                  <span className="font-black text-white text-sm sm:text-base font-mono">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.productId, item.size, item.color)}
                    className="p-2 text-white/30 hover:text-red-400 bg-white/5 rounded-lg hover:bg-red-500/10 transition-all cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

              </motion.div>
            ))}
          </div>

          {/* Right Side: Order Summary & Coupon box */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Coupon Box */}
            <div className="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col gap-4">
              <h3 className="font-extrabold text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Tag size={13} className="text-accent" /> Apply Coupon Code
              </h3>
              
              {coupon ? (
                <div className="p-3 bg-accent/15 border border-accent/20 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Gift size={16} className="text-accent" />
                    <div>
                      <span className="font-mono text-xs font-black text-white">{coupon.code}</span>
                      <p className="text-[9px] text-white/50 uppercase">
                        {coupon.discountType === 'percentage' ? `${coupon.discountValue}% Off` : `₹${coupon.discountValue} Off`}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="p-1 bg-white/5 hover:bg-white/10 rounded-lg text-white/50 hover:text-white transition-all cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <Input
                    placeholder="Enter ANIME10..."
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="py-2.5 text-xs font-mono uppercase bg-black/80"
                  />
                  <Button type="submit" variant="primary" size="sm" className="px-5 text-xs uppercase font-bold tracking-wider rounded-lg">
                    Apply
                  </Button>
                </form>
              )}

              {couponError && <span className="text-[10px] text-red-500">{couponError}</span>}
              {couponSuccess && <span className="text-[10px] text-emerald-400">{couponSuccess}</span>}
              
              {!coupon && (
                <div className="text-[9px] text-white/30 font-mono flex flex-col gap-1.5 mt-1 border-t border-white/5 pt-2">
                  <span>💡 PROMO CODES:</span>
                  <span>- ANIME10 (10% OFF orders)</span>
                  <span>- OTAKU20 (20% OFF orders)</span>
                  <span>- FREE100 (₹100 OFF flat discount)</span>
                </div>
              )}

            </div>

            {/* Summarized Invoice */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
              <h3 className="font-extrabold text-white text-sm uppercase tracking-wider border-b border-white/5 pb-3">Bag Invoice</h3>
              
              <div className="flex flex-col gap-2.5 text-xs text-white/60">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-bold text-white font-mono">₹{subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-accent">
                    <span>Promo discount</span>
                    <span className="font-bold font-mono">-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  {subtotal >= 999 ? (
                    <span className="text-emerald-400 font-bold uppercase tracking-wider font-mono">FREE</span>
                  ) : (
                    <span className="font-bold text-white font-mono">₹{finalShipping.toFixed(2)}</span>
                  )}
                </div>
                {subtotal < 999 && subtotal > 0 && (
                  <p className="text-[9px] text-white/30 italic text-right mt-0.5">Add ₹{Math.max(0, 999 - subtotal).toFixed(2)} more for Free Shipping!</p>
                )}
              </div>

              <div className="border-t border-white/5 pt-4 mt-2 flex justify-between items-center">
                <span className="font-extrabold text-xs uppercase text-white">Total Amount</span>
                <span className="font-black text-xl text-white font-mono text-glow-blue">₹{total.toFixed(2)}</span>
              </div>

              <Link href="/checkout" className="mt-4">
                <Button variant="primary" fullWidth className="text-xs uppercase font-bold tracking-widest py-4 border-glow-blue rounded-full">
                  Proceed to Checkout <ArrowRight size={14} className="ml-2" />
                </Button>
              </Link>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
