'use client';

import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Truck, Calendar, RefreshCw, Star, Shield, ArrowLeft, Plus, Minus, Send } from 'lucide-react';
import { Button, Badge, Input } from '@/components/CustomUI';
import ProductCard from '@/components/ProductCard';
import { mockProducts } from '@/lib/mockData';
import { useCartStore, useWishlistStore, useRecentlyViewedStore } from '@/lib/store';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailsPage({ params }: PageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  // Retrieve product
  const product = mockProducts.find((p) => p.id === productId);

  // States
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Black');
  const [quantity, setQuantity] = useState(1);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%' });

  // Reviews local state
  const [reviews, setReviews] = useState<{ name: string; rating: number; comment: string; date: string }[]>([]);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  // Zustand stores
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist);
  const addProductToRecentlyViewed = useRecentlyViewedStore((state) => state.addProductToRecentlyViewed);

  // Load reviews on mount
  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
      setSelectedSize(product.sizes[0] || 'M');
      setSelectedColor(product.colors[0] || 'Black');
      
      // Log to recently viewed
      addProductToRecentlyViewed({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        category: product.category,
      });

      // Default mock reviews
      setReviews([
        { name: 'Sasuke U.', rating: 5, comment: 'The material is thick and print quality is insane! Absolute premium vibe. Will buy more.', date: '10 June 2026' },
        { name: 'Nezuko K.', rating: 4, comment: 'Sizing fits exactly as described. Love the electric blue design detailing.', date: '08 June 2026' }
      ]);
    }
  }, [productId, product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <span className="text-4xl">🤷‍♂️</span>
        <h2 className="font-extrabold text-white text-xl uppercase">Product Not Found</h2>
        <p className="text-sm text-white/50">This drop may have expired or been deactivated.</p>
        <Link href="/shop">
          <Button variant="primary" size="sm">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  // Delivery calculations: Today + 5 Days
  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  // Image Zoom handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', backgroundPosition: '0% 0%' });
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      price: product.price,
      image: selectedImage || product.images[0],
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-6 z-50 glass-panel bg-accent/90 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-all animate-bounce shadow-lg';
    toast.innerText = `Added ${quantity}x ${product.name} (${selectedSize}/${selectedColor}) to cart! 🛍️`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      price: product.price,
      image: selectedImage || product.images[0],
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    router.push('/checkout');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) return;

    setReviews((prev) => [
      {
        name: newReviewName,
        rating: newReviewRating,
        comment: newReviewComment,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
      },
      ...prev,
    ]);

    setNewReviewName('');
    setNewReviewComment('');
    setNewReviewRating(5);
  };

  const relatedProducts = mockProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const activeWish = isInWishlist(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full flex flex-col gap-16">
      
      {/* Back Button */}
      <div>
        <Link href="/shop" className="inline-flex items-center gap-2 text-xs text-white/50 hover:text-white transition-all font-semibold uppercase tracking-wider">
          <ArrowLeft size={14} /> Back to Catalog
        </Link>
      </div>

      {/* Main product view split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Mockups / Images */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Main Zoomable Image */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="aspect-[4/5] w-full rounded-2xl overflow-hidden glass-panel bg-black/40 relative cursor-zoom-in"
          >
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {/* Magnifier container */}
            <div
              className="absolute inset-0 pointer-events-none border border-white/10 rounded-2xl"
              style={{
                ...zoomStyle,
                backgroundImage: `url(${selectedImage})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: '200%',
              }}
            />
          </div>

          {/* Image Carousels / Selector dots */}
          {product.images.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 aspect-[4/5] rounded-xl overflow-hidden glass-panel transition-all border ${
                    selectedImage === img ? 'border-accent shadow-lg shadow-accent/25' : 'border-white/5 hover:border-white/20'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Right Side: Product Details & Purchase Forms */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Header & Badges */}
          <div className="flex flex-col gap-2.5">
            <div className="flex gap-2">
              <Badge variant="primary">{product.category}</Badge>
              {product.inventory < 15 && <Badge variant="danger">Low Stock</Badge>}
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">{product.name}</h1>
            <p className="text-2xl font-black text-accent tracking-tight">₹{product.price.toFixed(2)}</p>
          </div>

          <p className="text-sm text-white/60 leading-relaxed font-light">{product.description}</p>

          <div className="border-t border-white/5 pt-6 flex flex-col gap-6">
            
            {/* Color variants selector */}
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase text-white/50 tracking-wider font-semibold">Select Color</span>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all flex items-center gap-2 cursor-pointer ${
                      selectedColor === color
                        ? 'border-accent bg-accent/10 text-white'
                        : 'border-white/10 text-white/50 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        backgroundColor:
                          color === 'Electric Blue'
                            ? '#0066ff'
                            : color === 'Black'
                            ? '#000000'
                            : color === 'White'
                            ? '#ffffff'
                            : '#888888',
                      }}
                    />
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size variants selector */}
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase text-white/50 tracking-wider font-semibold">Select Size</span>
              <div className="flex items-center gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`w-10 h-10 text-xs font-bold rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-white text-black border-transparent'
                        : 'border-white/10 text-white/60 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity select */}
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase text-white/50 tracking-wider font-semibold">Quantity</span>
              <div className="flex items-center gap-3 border border-white/10 w-fit rounded-lg overflow-hidden p-1 bg-black/20">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-white/50 hover:text-white transition-all cursor-pointer"
                >
                  <Minus size={12} />
                </button>
                <span className="text-xs font-bold text-white px-3 w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-white/50 hover:text-white transition-all cursor-pointer"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>

            {/* Purchase CTA Actions */}
            <div className="flex gap-4 mt-2">
              <Button
                variant="outline"
                className="w-14 h-14 rounded-full flex items-center justify-center p-0 cursor-pointer"
                onClick={() => toggleWishlist({ id: product.id, name: product.name, price: product.price, image: product.images[0] })}
              >
                <Heart size={20} className={activeWish ? 'fill-red-500 text-red-500' : 'text-white'} />
              </Button>
              <Button onClick={handleAddToCart} variant="outline" className="flex-1 flex items-center gap-2 rounded-full py-4 text-xs font-bold tracking-widest uppercase">
                <ShoppingBag size={16} /> Add to Cart
              </Button>
              <Button onClick={handleBuyNow} variant="primary" className="flex-1 rounded-full py-4 text-xs font-bold tracking-widest uppercase shadow-lg shadow-accent/20 border-glow-blue">
                Buy It Now
              </Button>
            </div>

            {/* Trust Details list */}
            <div className="border-t border-white/5 pt-6 flex flex-col gap-4 mt-2">
              <div className="flex items-center gap-3 text-xs text-white/60">
                <Calendar size={16} className="text-accent" />
                <span>Estimated Delivery: <strong className="text-white">{getDeliveryDate()}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/60">
                <Truck size={16} className="text-accent" />
                <span>Free shipping on orders above ₹999</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/60">
                <RefreshCw size={16} className="text-accent" />
                <span>10-Day replacement policy for defects</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/60">
                <Shield size={16} className="text-accent" />
                <span>Quality assured. 100% Cotton combed comfort</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Customer Reviews Section */}
      <section className="border-t border-white/5 pt-12">
        <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-8">Customer Reviews</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Reviews list */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {reviews.length === 0 ? (
              <p className="text-xs text-white/40 italic">Be the first to review this product!</p>
            ) : (
              reviews.map((rev, index) => (
                <div key={index} className="glass-panel p-5 rounded-xl flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-sm text-white">{rev.name}</span>
                    <span className="text-[10px] text-white/40">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-1 text-accent">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={12} className="fill-accent" />
                    ))}
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed font-light">{rev.comment}</p>
                </div>
              ))
            )}
          </div>

          {/* Add a review form */}
          <div className="lg:col-span-1 glass-panel p-6 rounded-2xl flex flex-col gap-5 h-fit">
            <h3 className="font-bold text-sm text-white uppercase tracking-wide">Write a Review</h3>
            
            <form onSubmit={handleAddReview} className="flex flex-col gap-4">
              <Input
                label="Your Name"
                placeholder="Your name..."
                value={newReviewName}
                onChange={(e) => setNewReviewName(e.target.value)}
                required
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-white/50 font-semibold">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNewReviewRating(num)}
                      className="text-white hover:scale-115 transition-all cursor-pointer"
                    >
                      <Star
                        size={20}
                        className={num <= newReviewRating ? 'fill-accent text-accent' : 'text-white/25'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-white/50 font-semibold">Comment</label>
                <textarea
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Review comment..."
                  className="w-full bg-black/40 border border-white/10 hover:border-white/25 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent rounded-lg px-4 py-3 text-xs text-white placeholder-white/30 transition-all h-24"
                  required
                />
              </div>

              <Button type="submit" variant="primary" className="text-xs uppercase font-bold tracking-widest py-3">
                Submit Review
              </Button>
            </form>
          </div>

        </div>
      </section>

      {/* Recommendations Slider */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-white/5 pt-12">
          <h2 className="text-xl font-extrabold text-white uppercase tracking-wider mb-8">Related Drops</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
