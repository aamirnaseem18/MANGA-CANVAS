'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, RefreshCw, Tag, Calendar, Sparkles } from 'lucide-react';
import { Button, Input, Select } from '@/components/CustomUI';

export default function AdminCouponsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Form states
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState('');
  const [usageLimit, setUsageLimit] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchCoupons = async () => {
    setLoading(true);
    // Simulate query or seeding initial coupons list
    const mockCouponsList = [
      { code: 'ANIME10', discountType: 'percentage', discountValue: 10, timesUsed: 42, usageLimit: 100, active: true },
      { code: 'OTAKU20', discountType: 'percentage', discountValue: 20, timesUsed: 15, usageLimit: 50, active: true },
      { code: 'FREE100', discountType: 'fixed', discountValue: 100, timesUsed: 8, usageLimit: 20, active: true },
    ];
    setCoupons(mockCouponsList);
    setLoading(false);
  };

  useEffect(() => {
    setMounted(true);

    const cachedProfile = localStorage.getItem('mc_profile');
    if (!cachedProfile) {
      router.push('/auth');
      return;
    }
    const parsed = JSON.parse(cachedProfile);
    if (parsed.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    fetchCoupons();
  }, [router]);

  if (!mounted) {
    return <div className="flex-grow flex items-center justify-center text-white/50">Loading Coupons...</div>;
  }

  const handleAddCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !discountValue) return;

    const newCoup = {
      code: code.trim().toUpperCase(),
      discountType,
      discountValue: parseFloat(discountValue),
      timesUsed: 0,
      usageLimit: usageLimit ? parseInt(usageLimit) : undefined,
      active: true,
    };

    setCoupons((prev) => [newCoup, ...prev]);

    // Clear Form
    setCode('');
    setDiscountValue('');
    setUsageLimit('');
    setShowAddForm(false);

    // Quick notification
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-6 z-50 glass-panel bg-accent text-white px-4 py-2.5 rounded-xl text-xs font-bold';
    toast.innerText = 'New promo coupon generated & integrated! 🏷️';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full flex flex-col gap-10">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6 pb-6 border-b border-white/5">
        <div className="flex items-center gap-4">
          <Link href="/admin" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-all">
            <ArrowLeft size={16} />
          </Link>
          <div className="flex flex-col">
            <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">Discount Control</span>
            <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight leading-none">Coupon Management</h1>
          </div>
        </div>

        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 rounded-xl py-2.5 px-5"
        >
          <Plus size={16} /> Create Coupon
        </Button>
      </div>

      {/* Forms Drawer Overlay */}
      {showAddForm && (
        <form onSubmit={handleAddCoupon} className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col gap-5">
          <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Configure New Coupon Code</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <Input label="Coupon Code" placeholder="E.g. OTAKU30" value={code} onChange={(e) => setCode(e.target.value)} required />
            
            <Select
              label="Deduction Type"
              options={[
                { value: 'percentage', label: 'Percentage (%)' },
                { value: 'fixed', label: 'Fixed Value (₹)' },
              ]}
              value={discountType}
              onChange={(e) => setDiscountType(e.target.value)}
            />

            <Input label="Deduction Value" placeholder="E.g. 25" type="number" value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} required />
            <Input label="Usage Limit" placeholder="E.g. 100 (Optional)" type="number" value={usageLimit} onChange={(e) => setUsageLimit(e.target.value)} />
          </div>

          <div className="flex gap-3">
            <Button type="submit" variant="primary" size="sm">Create Coupon</Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setShowAddForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      {/* Coupons Table List */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/5 bg-black/30 flex items-center justify-between">
          <span className="font-extrabold text-xs uppercase tracking-wider text-white">Active promo coupons</span>
          <button onClick={fetchCoupons} className="p-1.5 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-all cursor-pointer">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-white/40 uppercase font-mono text-[10px] tracking-wider bg-white/2">
                <th className="p-4">Coupon Code</th>
                <th className="p-4">Discount Details</th>
                <th className="p-4">Times Claimed</th>
                <th className="p-4">Max Claims Limit</th>
                <th className="p-4 text-right">Verification Status</th>
              </tr>
            </thead>
            <tbody>
              {coupons.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-white/40 italic">
                    No promo coupons active. Create one to provide discounts.
                  </td>
                </tr>
              ) : (
                coupons.map((c) => (
                  <tr key={c.code} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="p-2 bg-white/5 rounded-lg text-accent border border-white/5">
                        <Tag size={14} />
                      </div>
                      <span className="font-mono font-bold text-white text-sm">{c.code}</span>
                    </td>
                    <td className="p-4 font-bold text-white/80">
                      {c.discountType === 'percentage' ? `${c.discountValue}% Off` : `₹${c.discountValue} Off`}
                    </td>
                    <td className="p-4 font-mono text-white/50">{c.timesUsed} claims</td>
                    <td className="p-4 font-mono text-white/50">
                      {c.usageLimit ? `${c.usageLimit} total` : 'Unlimited'}
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase">
                        Active Code
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
