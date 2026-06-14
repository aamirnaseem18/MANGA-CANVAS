'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShoppingBag, MapPin, Heart, Settings, Award, Copy, Check, Plus, Trash2, ShieldAlert } from 'lucide-react';
import { Button, Input, Tabs } from '@/components/CustomUI';
import { useAuthStore, useWishlistStore, useCartStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, profile, setAuth } = useAuthStore();
  const wishlist = useWishlistStore((state) => state.wishlist);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const addToCart = useCartStore((state) => state.addToCart);

  // States
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'overview');
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Profile forms
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');

  // Address form
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAddressLine, setNewAddressLine] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPincode, setNewPincode] = useState('');

  // Simulated Orders state
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    setMounted(true);
    
    // Auth Redirect if not logged in
    const cachedUser = localStorage.getItem('mc_user');
    const cachedProfile = localStorage.getItem('mc_profile');
    
    if (!cachedUser) {
      router.push('/auth');
      return;
    }

    if (cachedUser && cachedProfile && !user) {
      const parsedUser = JSON.parse(cachedUser);
      const parsedProfile = JSON.parse(cachedProfile);
      setAuth(parsedUser, parsedProfile);
      setProfileName(parsedProfile.name || '');
      setProfilePhone(parsedProfile.phone || '');
    } else if (profile) {
      setProfileName(profile.name || '');
      setProfilePhone(profile.phone || '');
    }

    // Load mock order history
    setOrders([
      {
        id: 'ord_sb_492048',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        totalAmount: 1499.00,
        paymentStatus: 'paid',
        orderStatus: 'processing',
        podProvider: 'sandbox',
        podOrderId: 'POD-SB-382942',
        trackingNumber: 'AWBSB9482038481',
        trackingUrl: 'https://track.delhivery.com/tracking/find?awb=AWBSB9482038481',
        items: [
          { name: 'Manga Git Commit Premium Hoodie', quantity: 1, size: 'L', color: 'Black', priceAtPurchase: 1499.00 }
        ]
      }
    ]);
  }, [user, profile, router]);

  // Sync tab with url search parameter
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) setActiveTab(tabParam);
  }, [searchParams]);

  if (!mounted || !user) {
    return <div className="flex-grow flex items-center justify-center text-white/50">Loading dashboard context...</div>;
  }

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(profile?.referralCode || 'MANGA-CANVAS-CODE');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile = {
      ...profile,
      name: profileName,
      phone: profilePhone,
    };
    setAuth(user, updatedProfile);
    localStorage.setItem('mc_profile', JSON.stringify(updatedProfile));
    
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-6 z-50 glass-panel bg-accent text-white px-4 py-2.5 rounded-xl text-xs shadow-lg font-bold';
    toast.innerText = 'Account settings saved! 💾';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone || !newAddressLine || !newCity || !newState || !newPincode) return;

    const newAddress = {
      name: newName,
      phone: newPhone,
      addressLine: newAddressLine,
      city: newCity,
      state: newState,
      country: 'India',
      pincode: newPincode,
      isDefault: profile.addresses?.length === 0,
    };

    const updatedAddresses = [...(profile.addresses || []), newAddress];
    const updatedProfile = { ...profile, addresses: updatedAddresses };
    
    setAuth(user, updatedProfile);
    localStorage.setItem('mc_profile', JSON.stringify(updatedProfile));

    // Clear form
    setNewName('');
    setNewPhone('');
    setNewAddressLine('');
    setNewCity('');
    setNewState('');
    setNewPincode('');
    setShowAddressForm(false);
  };

  const handleDeleteAddress = (index: number) => {
    const updatedAddresses = profile.addresses.filter((_: any, i: number) => i !== index);
    const updatedProfile = { ...profile, addresses: updatedAddresses };
    setAuth(user, updatedProfile);
    localStorage.setItem('mc_profile', JSON.stringify(updatedProfile));
  };

  const dashboardTabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: 'Order History' },
    { id: 'addresses', label: 'Address Book' },
    { id: 'wishlist', label: 'Wishlist' },
    { id: 'settings', label: 'Account Settings' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full flex flex-col gap-10">
      
      {/* Header Profile Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-[#121214]/40 border border-white/5 p-6 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-accent/20 border border-accent/20 rounded-full flex items-center justify-center text-accent text-xl font-bold uppercase">
            {profile?.name?.charAt(0) || user.email?.charAt(0)}
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight leading-none">{profile?.name || 'Otaku'}</h1>
            <span className="text-xs text-white/50 mt-1 font-mono">{user.email}</span>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center gap-3">
            <Award className="text-accent" size={20} />
            <div className="flex flex-col">
              <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Loyalty Points</span>
              <span className="text-sm font-bold text-white font-mono">{profile?.loyaltyPoints || 0} PTS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation side panel */}
        <div className="lg:col-span-1 flex flex-col gap-1.5 h-fit bg-[#121214]/25 border border-white/5 p-4 rounded-2xl">
          {dashboardTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                router.push(`/dashboard?tab=${tab.id}`);
              }}
              className={`text-left text-xs font-semibold px-4 py-3 rounded-xl transition-all cursor-pointer flex items-center gap-2.5 ${
                activeTab === tab.id
                  ? 'bg-accent text-white shadow-md shadow-accent/15'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.id === 'overview' && <User size={14} />}
              {tab.id === 'orders' && <ShoppingBag size={14} />}
              {tab.id === 'addresses' && <MapPin size={14} />}
              {tab.id === 'wishlist' && <Heart size={14} />}
              {tab.id === 'settings' && <Settings size={14} />}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content body split */}
        <div className="lg:col-span-3">
          
          <AnimatePresence mode="wait">
            
            {/* 1. OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-col gap-6"
              >
                {/* Referral system Card */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden bg-gradient-to-r from-accent/10 to-transparent">
                  <div className="flex flex-col gap-1 text-center sm:text-left">
                    <h3 className="font-extrabold text-white text-base uppercase tracking-tight">Referral Network</h3>
                    <p className="text-xs text-white/50 leading-relaxed font-light">Share your code with friends. They get 10% off their checkout, and you earn 200 Loyalty Points!</p>
                  </div>
                  
                  <div className="flex items-center gap-2 bg-black/40 border border-white/10 p-1.5 rounded-xl">
                    <span className="font-mono text-xs font-extrabold text-white px-3">{profile?.referralCode || 'MANGA-CANVAS'}</span>
                    <button
                      onClick={handleCopyReferral}
                      className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all cursor-pointer"
                    >
                      {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>

                {/* Dashboard summary grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3">
                    <h4 className="font-bold text-xs text-white/50 uppercase tracking-wider">Default shipping address</h4>
                    {profile?.addresses?.length > 0 ? (
                      <div className="flex flex-col text-xs leading-relaxed gap-1">
                        <span className="font-bold text-white uppercase">{profile.addresses[0].name}</span>
                        <span className="text-white/60">{profile.addresses[0].addressLine}</span>
                        <span className="text-white/60">{profile.addresses[0].city}, {profile.addresses[0].state} - {profile.addresses[0].pincode}</span>
                        <span className="text-white/40 mt-1">Phone: {profile.addresses[0].phone}</span>
                      </div>
                    ) : (
                      <p className="text-xs text-white/40 italic">No saved addresses. Set up your book to speed checkout.</p>
                    )}
                  </div>

                  <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3">
                    <h4 className="font-bold text-xs text-white/50 uppercase tracking-wider">Default referral rewards</h4>
                    <p className="text-xs text-white/60 leading-relaxed font-light">
                      Earned total points: <strong className="text-accent font-mono">{profile?.loyaltyPoints || 0} pts</strong>. Redeemed discounts: <strong className="text-white font-mono">₹0.00</strong>.
                    </p>
                  </div>
                </div>

              </motion.div>
            )}

            {/* 2. ORDER HISTORY TAB */}
            {activeTab === 'orders' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-col gap-6"
              >
                {orders.length === 0 ? (
                  <div className="glass-panel text-center py-12 rounded-xl flex flex-col items-center gap-2">
                    <span className="text-2xl">🛍️</span>
                    <h4 className="font-bold text-white text-sm">No orders found</h4>
                    <p className="text-xs text-white/40">You haven't placed any orders yet. Visit the catalog to checkout!</p>
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div key={ord.id} className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-6">
                      
                      {/* Order info header */}
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b border-white/5">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-white/40 uppercase tracking-wider">Order ID</span>
                          <span className="text-sm font-bold text-white font-mono">{ord.id}</span>
                        </div>
                        <div className="flex gap-4">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-white/40 uppercase tracking-wider">Placed On</span>
                            <span className="text-xs font-semibold text-white">{ord.createdAt}</span>
                          </div>
                          <div className="flex flex-col text-right">
                            <span className="text-[10px] text-white/40 uppercase tracking-wider">Total</span>
                            <span className="text-xs font-bold text-accent font-mono">₹{ord.totalAmount.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Items details */}
                      <div className="flex flex-col gap-3">
                        {ord.items.map((item: any, i: number) => (
                          <div key={i} className="flex justify-between items-center text-xs">
                            <div className="flex flex-col gap-1">
                              <span className="font-extrabold text-white uppercase">{item.name}</span>
                              <span className="text-white/40">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</span>
                            </div>
                            <span className="font-bold text-white/80 font-mono">₹{item.priceAtPurchase.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tracker info */}
                      <div className="border-t border-white/5 pt-4 flex flex-col gap-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/50">Payment: <strong className="text-emerald-400 capitalize">{ord.paymentStatus}</strong></span>
                          <span className="text-white/50">Status: <strong className="text-accent uppercase tracking-wide">{ord.orderStatus}</strong></span>
                        </div>

                        {ord.trackingNumber && (
                          <div className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between text-xs mt-1">
                            <div className="flex flex-col">
                              <span className="text-[9px] text-white/40 uppercase tracking-wider font-semibold">Courier Tracking</span>
                              <span className="font-mono text-white font-medium">{ord.trackingNumber}</span>
                            </div>
                            <a href={ord.trackingUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-accent hover:text-accent-hover hover:underline cursor-pointer">
                              Track Shipments
                            </a>
                          </div>
                        )}
                      </div>

                    </div>
                  ))
                )}
              </motion.div>
            )}

            {/* 3. ADDRESS BOOK TAB */}
            {activeTab === 'addresses' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-col gap-6"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-extrabold text-white text-base uppercase tracking-tight">Saved Addresses</h3>
                  <Button
                    onClick={() => setShowAddressForm(!showAddressForm)}
                    size="sm"
                    className="flex items-center gap-1.5 rounded-xl py-2 px-4"
                  >
                    <Plus size={14} /> Add Address
                  </Button>
                </div>

                {/* Add Address Form overlay */}
                {showAddressForm && (
                  <form onSubmit={handleAddAddress} className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col gap-4">
                    <h4 className="font-bold text-xs text-white uppercase tracking-wider">New Shipping Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input label="Name" placeholder="Receiver name..." value={newName} onChange={(e) => setNewName(e.target.value)} required />
                      <Input label="Phone" placeholder="Mobile..." value={newPhone} onChange={(e) => setNewPhone(e.target.value)} required />
                    </div>
                    <Input label="Address Line" placeholder="Flat, Street, Area..." value={newAddressLine} onChange={(e) => setNewAddressLine(e.target.value)} required />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <Input label="City" placeholder="City" value={newCity} onChange={(e) => setNewCity(e.target.value)} required />
                      <Input label="State" placeholder="State" value={newState} onChange={(e) => setNewState(e.target.value)} required />
                      <Input label="Pincode" placeholder="Pincode" value={newPincode} onChange={(e) => setNewPincode(e.target.value)} required />
                    </div>
                    <div className="flex gap-3 mt-2">
                      <Button type="submit" variant="primary" size="sm">Save Address</Button>
                      <Button type="button" variant="outline" size="sm" onClick={() => setShowAddressForm(false)}>Cancel</Button>
                    </div>
                  </form>
                )}

                {/* Saved list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {(!profile.addresses || profile.addresses.length === 0) ? (
                    <p className="text-xs text-white/40 italic col-span-2">No address registers yet.</p>
                  ) : (
                    profile.addresses.map((addr: any, index: number) => (
                      <div key={index} className="glass-panel p-5 rounded-2xl flex flex-col justify-between gap-4 border border-white/5 relative">
                        <div className="flex flex-col text-xs leading-relaxed gap-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white uppercase">{addr.name}</span>
                            {addr.isDefault && <span className="text-[9px] bg-accent/20 text-accent font-bold px-2 py-0.5 rounded-full">DEFAULT</span>}
                          </div>
                          <span className="text-white/60">{addr.addressLine}</span>
                          <span className="text-white/60">{addr.city}, {addr.state} - {addr.pincode}</span>
                          <span className="text-white/40 mt-1">Mobile: {addr.phone}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteAddress(index)}
                          className="absolute bottom-4 right-4 p-2 text-white/30 hover:text-red-400 bg-white/5 rounded-lg hover:bg-red-500/10 transition-all cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

              </motion.div>
            )}

            {/* 4. WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-col gap-6"
              >
                {wishlist.length === 0 ? (
                  <div className="glass-panel text-center py-12 rounded-xl flex flex-col items-center gap-2">
                    <span className="text-2xl">❤️</span>
                    <h4 className="font-bold text-white text-sm">Wishlist is empty</h4>
                    <p className="text-xs text-white/40">Keep track of your favorite prints by clicking the heart button on items.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {wishlist.map((item) => (
                      <div key={item.id} className="relative group">
                        <ProductCard product={{
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          image: item.image,
                          category: 'shonen',
                          sku: 'WSH-001',
                        }} />
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* 5. ACCOUNT SETTINGS TAB */}
            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-6"
              >
                <h3 className="font-extrabold text-white text-base uppercase tracking-tight">Account Parameters</h3>
                
                <form onSubmit={handleSaveSettings} className="flex flex-col gap-4 max-w-md">
                  <Input
                    label="Profile Name"
                    placeholder="Luffy D. Monkey"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    required
                  />
                  <Input
                    label="Phone Number"
                    placeholder="9876543210"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    required
                  />
                  <Button type="submit" variant="primary" className="text-xs uppercase font-bold tracking-widest py-3 mt-2 border-glow-blue">
                    Save Changes
                  </Button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}

export default function UserDashboard() {
  return (
    <Suspense fallback={<div className="flex-grow flex items-center justify-center text-white/50 text-xs font-semibold tracking-wider uppercase">Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
