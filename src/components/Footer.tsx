'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MessageSquare, Send, Award, ShieldCheck, Truck, RefreshCw, Terminal, Globe } from 'lucide-react';
import { Button, Input } from './CustomUI';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubsubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate subscribe
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubsubscribed(true);
    setLoading(false);
    setEmail('');
  };

  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-white/5 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-3 bg-white/5 rounded-full text-accent">
              <Truck size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Fast Delivery</p>
              <p className="text-xs text-white/50">Print-on-Demand shipping</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-3 bg-white/5 rounded-full text-accent">
              <RefreshCw size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Easy Returns</p>
              <p className="text-xs text-white/50">10-day replacement policy</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-3 bg-white/5 rounded-full text-accent">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Secure Payment</p>
              <p className="text-xs text-white/50">100% verified Razorpay</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-3 bg-white/5 rounded-full text-accent">
              <Award size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Premium Quality</p>
              <p className="text-xs text-white/50">100% combed cotton garments</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12">
          
          {/* Brand Info */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link href="/" className="font-black text-xl tracking-tighter text-white">
              MANGA <span className="text-accent text-glow-blue">CANVAS</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed max-w-sm">
              We design and print premium, high-contrast streetwear for manga fans, anime lovers, and otaku collectors. Express your favorite panels in absolute comfort and luxury.
            </p>
            
            {/* Socials */}
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="p-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded-full transition-all">
                <Globe size={16} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded-full transition-all">
                <Terminal size={16} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded-full transition-all">
                <MessageSquare size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Collections</h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="/shop?category=shonen" className="text-sm text-white/50 hover:text-white transition-all">Shonen Drop</Link></li>
              <li><Link href="/shop?category=seinen" className="text-sm text-white/50 hover:text-white transition-all">Seinen Drop</Link></li>
              <li><Link href="/shop?category=cyberpunk" className="text-sm text-white/50 hover:text-white transition-all">Cyberpunk Mecha</Link></li>
              <li><Link href="/shop?category=retro-manga" className="text-sm text-white/50 hover:text-white transition-all">Retro Manga</Link></li>
            </ul>
          </div>

          {/* Legal Policies */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Policies</h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="/policies/privacy" className="text-sm text-white/50 hover:text-white transition-all">Privacy Policy</Link></li>
              <li><Link href="/policies/refund" className="text-sm text-white/50 hover:text-white transition-all">Refund Policy</Link></li>
              <li><Link href="/policies/shipping" className="text-sm text-white/50 hover:text-white transition-all">Shipping Policy</Link></li>
              <li><Link href="/policies/terms" className="text-sm text-white/50 hover:text-white transition-all">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-sm text-white/50">Subscribe to receive exclusive drops, panel art updates, and 15% off your first checkout.</p>
            {subscribed ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-xs font-medium">
                Welcome to the Canvas crew! 🚀 Check your email for a 15% discount code.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/80"
                  required
                />
                <Button type="submit" disabled={loading}>
                  <Send size={14} className={loading ? 'animate-pulse' : ''} />
                </Button>
              </form>
            )}
          </div>

        </div>

        {/* Legal Credit */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">&copy; {new Date().getFullYear()} Manga Canvas. All rights reserved.</p>
          <p className="text-xs text-white/30">Made with ❤️ for anime lovers and creators.</p>
        </div>

      </div>
    </footer>
  );
}
