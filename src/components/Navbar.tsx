'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User, Search, Menu, X, LogOut, LayoutDashboard, ShoppingCart } from 'lucide-react';
import { useCartStore, useWishlistStore, useAuthStore } from '../lib/store';
import { Button } from './CustomUI';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const cart = useCartStore((state) => state.cart);
  const wishlist = useWishlistStore((state) => state.wishlist);
  const { user, profile, clearAuth } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting for client-side mounting
  useEffect(() => {
    setMounted(true);
    
    // Simulate active session from localStorage if present
    const cachedUser = localStorage.getItem('mc_user');
    const cachedProfile = localStorage.getItem('mc_profile');
    if (cachedUser && cachedProfile && !user) {
      useAuthStore.getState().setAuth(JSON.parse(cachedUser), JSON.parse(cachedProfile));
    }
  }, [user]);

  const handleLogout = () => {
    clearAuth();
    localStorage.removeItem('mc_user');
    localStorage.removeItem('mc_profile');
    router.push('/');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const cartCount = mounted ? cart.reduce((total, item) => total + item.quantity, 0) : 0;
  const wishlistCount = mounted ? wishlist.length : 0;

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
    { label: 'Collections', path: '/collections' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full transition-all duration-300 border-b border-white/5 bg-black/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-black text-xl tracking-tighter text-white">
              MANGA <span className="text-accent text-glow-blue transition-all group-hover:text-accent-hover">CANVAS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`text-sm font-medium transition-all relative py-1 ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/5 transition-all cursor-pointer"
            >
              <Search size={19} />
            </button>

            {/* Wishlist */}
            <Link
              href="/dashboard?tab=wishlist"
              className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/5 transition-all relative hidden sm:inline-block"
            >
              <Heart size={19} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-accent text-white font-bold text-[9px] w-4 h-4 flex items-center justify-center rounded-full scale-90">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/5 transition-all relative"
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-accent text-white font-bold text-[9px] w-4 h-4 flex items-center justify-center rounded-full scale-90 border-glow-blue">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Authentication / Dashboard */}
            {mounted && user ? (
              <div className="relative group py-2">
                <button className="flex items-center gap-2 p-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all cursor-pointer">
                  <div className="w-7 h-7 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-xs uppercase">
                    {profile?.name?.charAt(0) || user.email?.charAt(0) || 'U'}
                  </div>
                </button>
                
                {/* Profile Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-48 glass-panel rounded-xl py-2 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col">
                  <div className="px-4 py-2 border-b border-white/5">
                    <p className="text-xs text-white/40 uppercase tracking-wider font-semibold">Account</p>
                    <p className="text-sm font-bold text-white truncate">{profile?.name || 'User'}</p>
                  </div>
                  <Link href="/dashboard" className="px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 flex items-center gap-2">
                    <LayoutDashboard size={14} /> Dashboard
                  </Link>
                  {profile?.role === 'admin' && (
                    <Link href="/admin" className="px-4 py-2.5 text-sm text-accent hover:text-accent-hover hover:bg-white/5 flex items-center gap-2 font-medium">
                      <LayoutDashboard size={14} /> Admin Portal
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut size={14} /> Log Out
                  </button>
                </div>
              </div>
            ) : (
              <Link href="/auth" className="hidden sm:inline-block">
                <Button size="sm" variant="outline">Sign In</Button>
              </Link>
            )}

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/5 md:hidden transition-all cursor-pointer"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-panel border-x-0 border-t border-white/5 bg-black"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm font-semibold tracking-wide py-2 border-b border-white/5 ${
                      pathname === link.path ? 'text-accent' : 'text-white/70'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                {!user && (
                  <Link href="/auth" onClick={() => setIsOpen(false)} className="w-full mt-2">
                    <Button variant="primary" fullWidth size="sm">Sign In</Button>
                  </Link>
                )}
                {user && (
                  <>
                    <Link href="/dashboard" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-white/70 py-2 border-b border-white/5 flex items-center gap-2">
                      <LayoutDashboard size={16} /> User Dashboard
                    </Link>
                    {profile?.role === 'admin' && (
                      <Link href="/admin" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-accent py-2 border-b border-white/5 flex items-center gap-2">
                        <LayoutDashboard size={16} /> Admin Portal
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left text-sm font-semibold text-red-400 py-2 flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut size={16} /> Log Out
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-6 right-6 p-2 text-white/50 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
            >
              <X size={20} />
            </button>
            <div className="w-full max-w-2xl">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search products (e.g. Shonen, Seinen, Cyberpunk)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-white border-b-2 border-white/20 hover:border-white/40 focus:border-accent focus:outline-none py-4 text-xl sm:text-2xl font-light transition-all placeholder-white/20"
                  autoFocus
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-white/55 hover:text-accent transition-all cursor-pointer">
                  <Search size={28} />
                </button>
              </form>
              <p className="text-xs text-white/30 mt-4 font-mono">PRESS ENTER TO SEARCH FOR STREETWEAR, HOODIES AND CANVAS ART</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
