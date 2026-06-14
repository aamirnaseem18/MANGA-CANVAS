'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { useCartStore, useWishlistStore } from '../lib/store';
import { Badge } from './CustomUI';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image?: string;
    images?: string[];
    category: string;
    sku: string;
    isBestseller?: boolean;
    isTrending?: boolean;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const [mounted, setMounted] = useState(false);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist);
  const addToCart = useCartStore((state) => state.addToCart);

  const cardImage = product.image || product.images?.[0] || '';

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: cardImage,
    });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      price: product.price,
      image: cardImage,
      size: 'M', // default size
      color: 'Black', // default color
      quantity: 1,
    });
    
    // Quick alert/feedback
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-6 z-50 glass-panel bg-accent/90 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-all animate-bounce shadow-lg shadow-accent/25';
    toast.innerText = `Added ${product.name} (Size M) to cart! 🛍️`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  const activeWish = mounted ? isInWishlist(product.id) : false;

  const categoryLabels: Record<string, string> = {
    shonen: 'Shonen Drop',
    seinen: 'Seinen Drop',
    cyberpunk: 'Cyberpunk Drop',
    'retro-manga': 'Retro Manga',
    'kawaii-chibi': 'Kawaii/Chibi',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-panel glass-panel-hover group relative rounded-2xl overflow-hidden shadow-xl flex flex-col h-full bg-[#121214]/65 transition-all duration-300"
    >
      {/* Product Image Link */}
      <Link href={`/product/${product.id}`} className="relative block aspect-[4/5] w-full overflow-hidden bg-black/20">
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.isBestseller && <Badge variant="primary">BEST SELLER</Badge>}
          {product.isTrending && <Badge variant="success">TRENDING</Badge>}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 z-10 p-2.5 bg-black/60 hover:bg-black/80 rounded-full transition-all border border-white/5 active:scale-90 hover:scale-105 cursor-pointer"
        >
          <Heart
            size={16}
            className={`transition-all duration-300 ${
              activeWish ? 'fill-red-500 text-red-500 scale-110 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'text-white/70 hover:text-white'
            }`}
          />
        </button>

        {/* Hover action overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-5">
          <span className="p-3 bg-white text-black rounded-full hover:bg-gray-200 transition-all cursor-pointer">
            <Eye size={18} />
          </span>
        </div>

        {/* Product Image */}
        <img
          src={cardImage}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
      </Link>

      {/* Info Body */}
      <div className="p-4 flex flex-col flex-grow justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
            {categoryLabels[product.category] || product.category}
          </span>
          <Link href={`/product/${product.id}`} className="hover:underline">
            <h3 className="font-semibold text-sm text-white line-clamp-1 group-hover:text-accent transition-colors duration-200">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-center justify-between mt-1 pt-2 border-t border-white/5">
          <span className="font-black text-white text-base">
            ₹{product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className="p-2.5 bg-white/5 hover:bg-accent text-white hover:text-white rounded-full transition-all border border-white/10 hover:border-transparent active:scale-95 cursor-pointer"
            title="Quick Add to Cart"
          >
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
