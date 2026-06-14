'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, RefreshCw, Users, Shield, Award } from 'lucide-react';
import { Button } from '@/components/CustomUI';

export default function AdminCustomersPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCustomers = async () => {
    setLoading(true);
    // Simulate query or list active users
    const mockUsersList = [
      { name: 'SASUKE U.', email: 'sasuke@uchiharogue.com', phone: '9876543210', loyaltyPoints: 269, joined: '10 June 2026', ordersCount: 1 },
      { name: 'NEZUKO K.', email: 'nezuko@demoncorps.io', phone: '9988776655', loyaltyPoints: 120, joined: '08 June 2026', ordersCount: 1 },
      { name: 'ALPHONSE E.', email: 'alphonse@elric.org', phone: '9999888877', loyaltyPoints: 400, joined: '01 June 2026', ordersCount: 3 },
    ];
    setCustomers(mockUsersList);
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

    fetchCustomers();
  }, [router]);

  if (!mounted) {
    return <div className="flex-grow flex items-center justify-center text-white/50">Loading Customer Ledger...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full flex flex-col gap-10">
      
      {/* Top Header */}
      <div className="flex items-center gap-4 pb-6 border-b border-white/5">
        <Link href="/admin" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-all">
          <ArrowLeft size={16} />
        </Link>
        <div className="flex flex-col">
          <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">User Directory</span>
          <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight leading-none">Customer Management</h1>
        </div>
      </div>

      {/* Customers Table List */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/5 bg-black/30 flex items-center justify-between">
          <span className="font-extrabold text-xs uppercase tracking-wider text-white">Registered accounts database</span>
          <button onClick={fetchCustomers} className="p-1.5 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-all cursor-pointer">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-white/40 uppercase font-mono text-[10px] tracking-wider bg-white/2">
                <th className="p-4">Customer Name</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4">Registration Date</th>
                <th className="p-4">Fulfillment Logs</th>
                <th className="p-4 text-right">Loyalty Balance</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-white/40 italic">
                    No accounts registered in database directory.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.email} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent/20 border border-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-xs uppercase">
                        {c.name.charAt(0)}
                      </div>
                      <span className="font-extrabold text-white uppercase">{c.name}</span>
                    </td>
                    <td className="p-4 text-white/60">
                      <div className="flex flex-col">
                        <span className="font-mono text-white/80">{c.email}</span>
                        <span className="text-[10px] text-white/40 font-mono">Mobile: {c.phone}</span>
                      </div>
                    </td>
                    <td className="p-4 text-white/50">{c.joined}</td>
                    <td className="p-4 font-bold text-white/60 font-mono">
                      {c.ordersCount} checkouts
                    </td>
                    <td className="p-4 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-accent font-mono bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-lg">
                        <Award size={12} /> {c.loyaltyPoints} PTS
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
