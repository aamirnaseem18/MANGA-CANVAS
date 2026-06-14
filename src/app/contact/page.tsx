'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MessageSquare, ChevronDown, Send, CheckCircle } from 'lucide-react';
import { Button, Input } from '@/components/CustomUI';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // FAQ Expand state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'How long does printing and shipping take?',
      a: 'Since we print each item specifically for you (Print-on-Demand), production takes 2-3 business days. Domestic shipping takes an additional 3-5 days. Tracking is generated automatically on ship.',
    },
    {
      q: 'Can I request a custom design?',
      a: 'Yes! Send us your high-resolution graphic or code snippet through our contact form. Our design crew will draft mockups for you. We support custom orders above 5 units.',
    },
    {
      q: 'What is your refund / replacement policy?',
      a: 'If your package arrives damaged, misprinted, or with size anomalies, we offer a free 10-day replacement policy. Contact us with photos of the item within 10 days of delivery.',
    },
    {
      q: 'Is my payment transaction secure?',
      a: 'Absolutely. We process payments securely via Razorpay. We support Credit/Debit Cards, UPI, NetBanking, and popular Wallets. No card details are ever stored on our servers.',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setLoading(true);
    // Simulate contact dispatch
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSuccess(true);
    setLoading(false);
    setName('');
    setEmail('');
    setMessage('');
  };

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
      
      {/* Left Column: Form & Info */}
      <div className="lg:col-span-6 flex flex-col gap-8">
        
        <div className="flex flex-col gap-2">
          <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">Connect With Us</span>
          <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">GET IN TOUCH</h1>
          <p className="text-sm text-white/50 leading-relaxed font-light">
            Need help tracking a custom order or want to pitch a collaborative anime drop? Send us a message and we'll reply within 24 hours.
          </p>
        </div>

        {/* Contact info list */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-xl">
            <Mail className="text-accent" size={18} />
            <div className="flex flex-col">
              <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">General Inquiry</span>
              <span className="text-sm text-white font-mono font-medium">support@mangacanvas.com</span>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-xl">
            <Phone className="text-accent" size={18} />
            <div className="flex flex-col">
              <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Customer Support</span>
              <span className="text-sm text-white font-mono font-medium">+91 (800) 456-7890</span>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-2xl flex flex-col gap-6">
          <h3 className="font-extrabold text-white text-base uppercase tracking-tight">Send Message</h3>
          
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-center flex flex-col items-center gap-3"
            >
              <CheckCircle size={36} />
              <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
              <p className="text-xs text-emerald-400/80">Thank you. Our crew will review your ticket and reply shortly.</p>
              <Button onClick={() => setSuccess(false)} variant="outline" size="sm" className="mt-2 text-white">
                Send Another
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                label="Full Name"
                placeholder="Dev name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-white/50 font-semibold">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask us anything..."
                  className="w-full bg-black/40 border border-white/10 hover:border-white/25 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent rounded-lg px-4 py-3 text-xs text-white placeholder-white/30 transition-all h-32"
                  required
                />
              </div>

              <Button type="submit" disabled={loading} className="text-xs uppercase font-bold tracking-widest py-3 border-glow-blue">
                {loading ? 'Sending Ticket...' : 'Send Message'} <Send size={12} className="ml-2" />
              </Button>
            </form>
          )}

        </div>

      </div>

      {/* Right Column: FAQs Accordion */}
      <div className="lg:col-span-6 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">Instant Support</span>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">COMMON FAQS</h2>
          <p className="text-sm text-white/50 leading-relaxed font-light">
            Quick answers regarding production processes, bulk sizing, custom mecha panels, and order tracking.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isExpanded = expandedFaq === index;
            return (
              <div
                key={index}
                className={`glass-panel rounded-2xl overflow-hidden transition-all duration-300 border ${
                  isExpanded ? 'border-accent shadow-lg shadow-accent/5' : 'border-white/5'
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-5 text-left text-sm font-bold text-white uppercase tracking-tight cursor-pointer"
                >
                  {faq.q}
                  <ChevronDown
                    size={16}
                    className={`text-white/40 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 text-accent' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 text-xs text-white/60 leading-relaxed font-light border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
