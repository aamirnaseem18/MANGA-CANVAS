'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShieldAlert, LogIn, UserPlus, HelpCircle, CheckCircle } from 'lucide-react';
import { Button, Input, Tabs } from '@/components/CustomUI';
import { supabase, mockLogin } from '@/lib/supabase';
import { useAuthStore } from '@/lib/store';

export default function AuthPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('login');
  
  // Forms States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [referral, setReferral] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const setAuth = useAuthStore((state) => state.setAuth);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (activeTab === 'login') {
        if (supabase) {
          // Real Supabase Sign In
          const { data, error: sbErr } = await supabase.auth.signInWithPassword({ email, password });
          if (sbErr) throw sbErr;
          
          // Fetch Mongoose Profile from /api/profile or similar (we simulate or fetch)
          // For integration speed, we fetch or sync it:
          const profileRes = await fetch(`/api/profile?userId=${data.user?.id}`);
          let profile = null;
          if (profileRes.ok) {
            profile = await profileRes.json();
          }
          
          setAuth(data.user, profile);
          localStorage.setItem('mc_user', JSON.stringify(data.user));
          localStorage.setItem('mc_profile', JSON.stringify(profile));
        } else {
          // Fallback Sandbox Login
          const { user, profile } = await mockLogin(email);
          setAuth(user, profile);
          localStorage.setItem('mc_user', JSON.stringify(user));
          localStorage.setItem('mc_profile', JSON.stringify(profile));
        }
        
        router.push('/dashboard');
      } else if (activeTab === 'signup') {
        if (supabase) {
          // Real Supabase Sign Up
          const { data, error: sbErr } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { name, phone } },
          });
          if (sbErr) throw sbErr;
          setSuccess('Account created! Please verify your email.');
        } else {
          // Sandbox mock sign up -> auto log in
          const { user, profile } = await mockLogin(email);
          // Overwrite custom data
          profile.name = name.toUpperCase();
          profile.phone = phone;
          if (referral) {
            profile.referredBy = referral;
            profile.loyaltyPoints = 200; // bonus points for referral!
          }
          
          setAuth(user, profile);
          localStorage.setItem('mc_user', JSON.stringify(user));
          localStorage.setItem('mc_profile', JSON.stringify(profile));
          router.push('/dashboard');
        }
      } else if (activeTab === 'forgot') {
        if (supabase) {
          const { error: sbErr } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/auth?tab=reset`,
          });
          if (sbErr) throw sbErr;
          setSuccess('Password reset link sent to email!');
        } else {
          await new Promise((resolve) => setTimeout(resolve, 800));
          setSuccess(`Recovery instructions dispatched to ${email}!`);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      if (supabase) {
        const { error: sbErr } = await supabase.auth.signInWithOAuth({ provider: 'google' });
        if (sbErr) throw sbErr;
      } else {
        // Sandbox Mock google login
        const { user, profile } = await mockLogin('otaku.crew@mangacanvas.com');
        setAuth(user, profile);
        localStorage.setItem('mc_user', JSON.stringify(user));
        localStorage.setItem('mc_profile', JSON.stringify(profile));
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'OAuth registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'login', label: 'Sign In' },
    { id: 'signup', label: 'Register' },
    { id: 'forgot', label: 'Forgot Key' },
  ];

  return (
    <div className="max-w-md mx-auto px-4 py-20 flex-1 w-full flex flex-col justify-center">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="glass-panel p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col gap-6"
      >
        <div className="text-center flex flex-col gap-1">
          <h2 className="text-2xl font-black text-white uppercase tracking-tight">CANVAS ENTRYPORT</h2>
          <p className="text-xs text-white/40">Secure verification gateway</p>
        </div>

        {/* Tab Selection */}
        <Tabs tabs={tabs} activeTab={activeTab} onChange={(id) => {
          setActiveTab(id);
          setError('');
          setSuccess('');
        }} />

        {/* Alerts */}
        {error && (
          <div className="p-3.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2">
            <ShieldAlert size={16} />
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle size={16} />
            <span>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
          
          {activeTab === 'signup' && (
            <Input
              label="Full Name"
              placeholder="E.g. Luffy D. Monkey"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <Input
            label="Email Address"
            type="email"
            placeholder="otaku@mangacanvas.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {activeTab !== 'forgot' && (
            <Input
              label="Secret Key (Password)"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          )}

          {activeTab === 'signup' && (
            <>
              <Input
                label="Phone Number"
                placeholder="9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <Input
                label="Referral Code (Optional)"
                placeholder="MANGA-XXXX"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
              />
            </>
          )}

          <Button type="submit" disabled={loading} className="py-3.5 text-xs font-bold tracking-widest uppercase mt-2 border-glow-blue">
            {loading ? 'Processing...' : activeTab === 'login' ? 'Authenticate' : activeTab === 'signup' ? 'Create Account' : 'Request Link'}
          </Button>

        </form>

        {/* Divider */}
        {activeTab !== 'forgot' && (
          <>
            <div className="flex items-center gap-4 text-[10px] text-white/20 uppercase tracking-widest font-mono">
              <div className="h-[1px] bg-white/10 flex-1" />
              <span>OR</span>
              <div className="h-[1px] bg-white/10 flex-1" />
            </div>

            {/* Google OAuth Button */}
            <Button
              onClick={handleGoogleLogin}
              variant="outline"
              type="button"
              className="flex items-center gap-2.5 py-3 rounded-full text-xs font-semibold text-white/80 hover:text-white"
            >
              <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.7 0 3.3.6 4.6 1.8l2.4-2.4C17.3 1.6 14.9 1 12.24 1 6.58 1 2 5.58 2 11.24s4.58 10.24 10.24 10.24c5.79 0 10.24-4.06 10.24-10.24 0-.62-.07-1.21-.24-1.956H12.24z"/>
              </svg>
              Google verification gateway
            </Button>
          </>
        )}

        {/* Mode info disclaimer */}
        <p className="text-[10px] text-white/20 text-center leading-relaxed font-mono">
          {!supabase && '⚙️ DEMONSTRATION MODE ACTIVE. LOG IN WITH THE REGISTERED OWNER EMAIL TO ACCESS THE ADMIN PORTAL.'}
        </p>

      </motion.div>
    </div>
  );
}
