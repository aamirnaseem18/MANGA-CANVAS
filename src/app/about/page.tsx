'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Heart, Compass, Palette, Zap } from 'lucide-react';

export default function AboutPage() {
  const cards = [
    {
      icon: <Palette size={22} className="text-accent" />,
      title: 'Built by Otakus',
      desc: 'We live and breathe anime. From late-night ink-sketching to celebrating the absolute hype of shonen episodes and dark seinen lore.',
    },
    {
      icon: <Compass size={22} className="text-accent" />,
      title: 'Our Mission',
      desc: 'To design custom, ultra-comfortable streetwear that lets manga lovers, anime fans, and creators showcase their culture in premium style.',
    },
    {
      icon: <Sparkles size={22} className="text-accent" />,
      title: 'Our Vision',
      desc: 'Merging classic ink manga panels, mecha aesthetics, and cyber-punk prints with premium streetwear. Print-on-demand without compromises.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 flex-1 w-full flex flex-col gap-16">
      
      {/* Brand Story */}
      <div className="flex flex-col gap-6 text-center sm:text-left">
        <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">Our Origin</span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-none">THE MANGA CANVAS STORY</h1>
        <p className="text-sm text-white/50 leading-relaxed font-light mt-2">
          Founded in 2026, Manga Canvas started in a small drawing circle when a couple of manga illustrators and anime fans got tired of wearing cheap, generic merch that lost its shape after a single wash. We wanted something that was minimal, high-contrast, inspired by high-end brands like Nike and Apple, but paid homage to the detailed ink sketches and intense action frames that inspired us.
        </p>
        <p className="text-sm text-white/50 leading-relaxed font-light">
          Today, we partner with top-tier print-on-demand services across India and globally to print and deliver premium organic cotton t-shirts, heavy sweatshirts, and high-quality canvas art to anime fans worldwide.
        </p>
      </div>

      {/* Grid: Values / Mission */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-panel p-6 rounded-2xl flex flex-col gap-4"
          >
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl w-fit">
              {c.icon}
            </div>
            <h3 className="font-extrabold text-white text-base uppercase tracking-tight">{c.title}</h3>
            <p className="text-xs text-white/50 leading-relaxed font-light">{c.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Founder Section */}
      <div className="border-t border-white/5 pt-12 flex flex-col sm:flex-row items-center gap-8">
        <div className="w-32 h-32 rounded-full overflow-hidden glass-panel border-glow-blue flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300&auto=format&fit=crop"
            alt="Founder profile"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-3 text-center sm:text-left">
          <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">From The Founder</span>
          <h3 className="font-extrabold text-lg text-white uppercase tracking-wide">Devon Archer</h3>
          <p className="text-sm text-white/50 italic font-light leading-relaxed">
            "Manga is not just entertainment; it is an incredible form of artistic expression. At Manga Canvas, we bring those raw ink panel aesthetics onto high-end materials so you can wear your anime culture with absolute pride. Keep sketching."
          </p>
        </div>
      </div>

    </div>
  );
}
