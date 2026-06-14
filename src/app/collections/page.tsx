'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Compass, Cpu, Camera, Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/CustomUI';

export default function CollectionsPage() {
  const collections = [
    {
      id: 'shonen',
      name: 'Shonen Collection',
      description: 'Streetwear themed after action, flame effects, and protagonist overdrive power levels. Hype up your look.',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=500&auto=format&fit=crop',
      count: 2,
      icon: <Zap size={24} />,
      link: '/shop?category=shonen',
    },
    {
      id: 'seinen',
      name: 'Seinen Collection',
      description: 'Dark fantasy designs, lone swordsmen, and heavy ink crosshatching. Detailed and mature panels.',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop',
      count: 1,
      icon: <Compass size={24} />,
      link: '/shop?category=seinen',
    },
    {
      id: 'cyberpunk',
      name: 'Cyberpunk Mecha',
      description: 'Neon cyborgs, giant mechas, and cockpit wireframes. High-contrast futuristic layouts.',
      image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=500&auto=format&fit=crop',
      count: 1,
      icon: <Cpu size={24} />,
      link: '/shop?category=cyberpunk',
    },
    {
      id: 'retro-manga',
      name: 'Retro Manga',
      description: 'Vintage 80s and 90s panel outlines, classic cel-shaded style prints, and giant kaiju posters.',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=500&auto=format&fit=crop',
      count: 2,
      icon: <Camera size={24} />,
      link: '/shop?category=retro-manga',
    },
    {
      id: 'kawaii-chibi',
      name: 'Kawaii & Chibi',
      description: 'Cute cat-girls, stars, and mascot prints. Comfy and charming designs.',
      image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=500&auto=format&fit=crop',
      count: 2,
      icon: <Heart size={24} />,
      link: '/shop?category=kawaii-chibi',
    },
    {
      id: 'kawaii-chibi',
      name: 'Magical Girl Drop',
      description: 'Shojo style stars, wands, and soft pastel decals printed on heavyweight apparel.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=500&auto=format&fit=crop',
      count: 1,
      icon: <Sparkles size={24} />,
      link: '/shop?category=kawaii-chibi',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full flex flex-col gap-12">
      
      {/* Header Info */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase">THE COLLECTIONS</h1>
        <p className="text-sm text-white/50">Explore custom themed capsules curated for your favorite anime genre.</p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {collections.map((col, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="glass-panel glass-panel-hover rounded-2xl overflow-hidden shadow-2xl flex flex-col group"
          >
            {/* Collection Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 z-10" />
              <img
                src={col.image}
                alt={col.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3">
                <div className="p-2.5 bg-black/60 border border-white/10 text-accent rounded-xl">
                  {col.icon}
                </div>
                <div className="flex flex-col">
                  <h3 className="font-extrabold text-white text-lg leading-tight uppercase group-hover:text-accent transition-colors duration-200">
                    {col.name}
                  </h3>
                  <span className="text-[10px] font-mono text-white/40 font-bold uppercase tracking-wider">{col.count} Drops AVAILABLE</span>
                </div>
              </div>
            </div>

            {/* Collection Info */}
            <div className="p-6 flex flex-col justify-between flex-grow gap-6">
              <p className="text-xs text-white/50 leading-relaxed font-light">{col.description}</p>
              
              <Link href={col.link} className="mt-auto">
                <Button variant="outline" fullWidth className="text-xs uppercase font-bold tracking-widest flex items-center gap-2 rounded-xl py-3 group-hover:bg-accent group-hover:text-white group-hover:border-transparent transition-all">
                  Browse Drop <ArrowRight size={14} />
                </Button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
