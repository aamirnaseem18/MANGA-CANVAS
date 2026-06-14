'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, Cpu, Compass, Camera, Heart, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/CustomUI';
import ProductCard from '@/components/ProductCard';
import { mockProducts, mockTestimonials, mockInstagramFeed } from '@/lib/mockData';

export default function HomePage() {
  // Select best sellers & trending
  const bestSellers = mockProducts.filter((p) => p.isBestseller).slice(0, 4);
  const trendingProducts = mockProducts.filter((p) => p.isTrending).slice(0, 4);

  const categories = [
    {
      id: 'shonen',
      name: 'Shonen Drop',
      icon: <Zap size={22} />,
      desc: 'Action illustrations, flame brushwork, and hero modes',
      color: 'from-orange-600/20 to-red-600/5',
      glow: 'shadow-orange-500/10',
    },
    {
      id: 'seinen',
      name: 'Seinen Drop',
      icon: <Compass size={22} />,
      desc: 'Dark fantasy designs, swordsmen, and detailed ink sketches',
      color: 'from-zinc-700/20 to-stone-800/5',
      glow: 'shadow-stone-500/10',
    },
    {
      id: 'cyberpunk',
      name: 'Cyberpunk Mecha',
      icon: <Cpu size={22} />,
      desc: 'Sci-fi mecha nodes, cockpit prints, and neon accents',
      color: 'from-cyan-600/20 to-blue-600/5',
      glow: 'shadow-cyan-500/10',
    },
    {
      id: 'retro-manga',
      name: 'Retro Manga',
      icon: <Camera size={22} />,
      desc: 'Classic 80s and 90s vintage anime panels and kaiju cityprints',
      color: 'from-purple-600/20 to-pink-600/5',
      glow: 'shadow-purple-500/10',
    },
    {
      id: 'kawaii-chibi',
      name: 'Kawaii & Chibi',
      icon: <Heart size={22} />,
      desc: 'Cute neko cat-girls, magical stars, and cartoon mascot prints',
      color: 'from-emerald-600/20 to-teal-600/5',
      glow: 'shadow-emerald-500/10',
    },
  ];

  return (
    <div className="flex flex-col w-full min-h-screen relative overflow-hidden">
      
      {/* Background ambient glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[800px] right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-20 border-b border-white/5">
        <div className="max-w-4xl flex flex-col items-center gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 tracking-widest font-mono uppercase mb-2 shadow-inner"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Limited Drop: Version 1.0.0
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-white leading-none uppercase"
          >
            CODE BY NIGHT<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-400 to-accent text-glow-blue">
              ANIME BY CHOICE
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-white/50 max-w-2xl leading-relaxed font-light"
          >
            Premium, high-contrast streetwear designed specifically for manga fans, anime lovers, and Shonen Otakus. Tailored fits, luxury combed cotton, printed on-demand.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-6"
          >
            <Link href="/shop">
              <Button size="lg" variant="primary" className="shadow-accent/40 shadow-xl border-glow-blue">
                Shop The Drop <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
            <Link href="/collections">
              <Button size="lg" variant="outline">
                Explore Collections
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col gap-2 mb-12 text-center sm:text-left">
          <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">Curated Drops</span>
          <h2 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">Featured Categories</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/shop?category=${cat.id}`}
                className={`glass-panel glass-panel-hover flex flex-col justify-between h-48 p-6 rounded-2xl bg-gradient-to-br ${cat.color} hover:${cat.glow} group transition-all duration-300 relative overflow-hidden`}
              >
                <div className="p-3 bg-black/40 text-accent rounded-xl w-fit group-hover:scale-110 transition-all border border-white/5 group-hover:border-accent/30 shadow-lg">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-lg tracking-tight group-hover:text-accent transition-colors duration-200">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-white/40 mt-1 line-clamp-2 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity text-accent">
                  <ArrowRight size={16} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="border-t border-white/5 bg-black/40 py-20 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">The Community Favorites</span>
              <h2 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">Best Sellers</h2>
            </div>
            <Link href="/shop" className="text-sm font-semibold text-accent hover:text-accent-hover transition-all flex items-center gap-1.5 self-center sm:self-auto cursor-pointer">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Drops */}
      <section className="py-20 w-full border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">HOT RIGHT NOW</span>
              <h2 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">Trending Drops</h2>
            </div>
            <Link href="/shop?sort=latest" className="text-sm font-semibold text-accent hover:text-accent-hover transition-all flex items-center gap-1.5 self-center sm:self-auto cursor-pointer">
              View Latest <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-white/5 bg-black/40 py-20 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 mb-12 text-center">
            <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">Dev Endorsements</span>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">What the Crew Says</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockTestimonials.map((t, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-panel p-6 rounded-2xl flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1 text-accent">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-accent" />
                    ))}
                  </div>
                  <p className="text-sm text-white/70 italic leading-relaxed">
                    "{t.comment}"
                  </p>
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-sm text-white">{t.name}</span>
                  <span className="text-xs text-white/40">{t.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-20 w-full border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 mb-12 text-center">
            <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">#MangaCanvasStyle</span>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl flex items-center justify-center gap-2">
              <Camera size={24} /> Styled on Feed
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {mockInstagramFeed.map((img, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden glass-panel relative group">
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <Camera size={20} className="text-white" />
                </div>
                <img
                  src={img}
                  alt="Manga Canvas aesthetic"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
