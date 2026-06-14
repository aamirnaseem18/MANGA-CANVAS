'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { TrendingUp, ShoppingCart, Users, Package, Award, Plus, Calendar, ArrowRight, BarChart2 } from 'lucide-react';
import { Button } from '@/components/CustomUI';
import { useAuthStore } from '@/lib/store';

// We import Recharts components dynamically or wrap them to avoid SSR hydration anomalies
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function AdminDashboard() {
  const router = useRouter();
  const { profile } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    setMounted(true);

    // Safeguard: Ensure user is logged in & is an admin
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

    // Fetch analytics data
    fetch('/api/admin/analytics')
      .then((res) => res.json())
      .then((data) => setAnalytics(data))
      .catch((err) => console.error(err));
  }, [profile, router]);

  if (!mounted || !analytics) {
    return <div className="flex-grow flex items-center justify-center text-white/50">Compiling store metrics...</div>;
  }

  const { metrics, monthlySales, topSellers } = analytics;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full flex flex-col gap-10">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6 pb-6 border-b border-white/5">
        <div>
          <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">Control Terminal</span>
          <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">Admin Portal</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/admin/products">
            <Button size="sm" variant="outline">Products Console</Button>
          </Link>
          <Link href="/admin/orders">
            <Button size="sm" variant="outline">Orders Console</Button>
          </Link>
          <Link href="/admin/coupons">
            <Button size="sm" variant="outline">Coupons Console</Button>
          </Link>
          <Link href="/admin/customers">
            <Button size="sm" variant="outline">Customers</Button>
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Revenue */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between gap-4 border border-white/5 relative overflow-hidden bg-gradient-to-br from-accent/5 to-transparent">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Total Revenue</span>
            <span className="text-xl sm:text-2xl font-black text-white font-mono">₹{metrics.revenue.toLocaleString()}</span>
          </div>
          <div className="p-3 bg-accent/20 rounded-xl text-accent border border-accent/20">
            <TrendingUp size={20} />
          </div>
        </div>

        {/* Total Orders */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between gap-4 border border-white/5">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Processed Orders</span>
            <span className="text-xl sm:text-2xl font-black text-white font-mono">{metrics.orders}</span>
          </div>
          <div className="p-3 bg-white/5 rounded-xl text-white/70 border border-white/10">
            <ShoppingCart size={20} />
          </div>
        </div>

        {/* Total Customers */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between gap-4 border border-white/5">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Total Customers</span>
            <span className="text-xl sm:text-2xl font-black text-white font-mono">{metrics.customers}</span>
          </div>
          <div className="p-3 bg-white/5 rounded-xl text-white/70 border border-white/10">
            <Users size={20} />
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between gap-4 border border-white/5">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Conversion Rate</span>
            <span className="text-xl sm:text-2xl font-black text-accent font-mono">{metrics.conversionRate}%</span>
          </div>
          <div className="p-3 bg-accent/15 rounded-xl text-accent border border-accent/10">
            <BarChart2 size={20} />
          </div>
        </div>

      </div>

      {/* Visual Graphs Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recharts Monthly Sales */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-6 h-96">
          <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Revenue Growth Timeline</h3>
          
          <div className="flex-1 w-full h-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySales}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066ff" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0066ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip contentStyle={{ backgroundColor: '#121214', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="sales" stroke="#0066ff" fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products Rank */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-6 h-96">
          <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Top Selling Drops</h3>
          
          <div className="flex flex-col gap-4 overflow-y-auto pr-1">
            {topSellers.map((prod: any, idx: number) => (
              <div key={idx} className="flex flex-col gap-1 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-white uppercase truncate max-w-[75%]">{prod.name}</span>
                  <span className="font-bold text-accent font-mono">₹{prod.revenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] text-white/40">
                  <span>Sold: {prod.quantity} units</span>
                  <span>SKU Secured</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
