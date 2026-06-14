'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ArrowUpDown, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button, Input, Select } from '@/components/CustomUI';
import ProductCard from '@/components/ProductCard';
import { mockProducts } from '@/lib/mockData';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL parameters sync
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'all';

  // Filter States
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<number>(2500);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('popular');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // Sync state if URL changes
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setSelectedCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  // Size list
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  // Color list
  const colors = ['Black', 'White', 'Electric Blue', 'Gray'];

  // Categories list
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'shonen', label: 'Shonen Drop' },
    { value: 'seinen', label: 'Seinen Drop' },
    { value: 'cyberpunk', label: 'Cyberpunk Mecha' },
    { value: 'retro-manga', label: 'Retro Manga' },
    { value: 'kawaii-chibi', label: 'Kawaii & Chibi' },
  ];

  // Reset Filters handler
  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setPriceRange(2500);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSortBy('popular');
    setPage(1);
    router.push('/shop');
  };

  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
    setPage(1);
  };

  const handleColorToggle = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
    setPage(1);
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return mockProducts
      .filter((product) => {
        // Search filter
        if (search && !product.name.toLowerCase().includes(search.toLowerCase()) && !product.description.toLowerCase().includes(search.toLowerCase())) {
          return false;
        }
        // Category filter
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }
        // Price filter
        if (product.price > priceRange) {
          return false;
        }
        // Size filter
        if (selectedSizes.length > 0 && !product.sizes.some((s) => selectedSizes.includes(s))) {
          return false;
        }
        // Color filter
        if (selectedColors.length > 0 && !product.colors.some((c) => selectedColors.includes(c))) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'popular') return b.rating - a.rating; // mock popularity by rating
        if (sortBy === 'latest') return b.isTrending ? 1 : -1;
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        return 0;
      });
  }, [search, selectedCategory, priceRange, selectedSizes, selectedColors, sortBy]);

  // Pagination config
  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full flex flex-col gap-8">
      
      {/* Header Info */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase">THE CATALOGUE</h1>
        <p className="text-sm text-white/50">Browse and filter our custom Anime and Otaku clothing prints.</p>
      </div>

      {/* Main Search Bar & Toggle */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#121214]/40 border border-white/5 rounded-2xl p-4">
        
        {/* Search */}
        <div className="w-full relative">
          <Input
            type="text"
            placeholder="Search anime tees, sweatshirts..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-11"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
        </div>

        <div className="flex w-full sm:w-auto items-center gap-3 justify-between">
          {/* Sorting */}
          <div className="w-44">
            <Select
              options={[
                { value: 'popular', label: 'Popularity' },
                { value: 'latest', label: 'Latest Drops' },
                { value: 'price-low', label: 'Price: Low to High' },
                { value: 'price-high', label: 'Price: High to Low' },
              ]}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            />
          </div>

          {/* Filter toggle button */}
          <Button
            variant="outline"
            className="flex items-center gap-2 shrink-0 py-[11px]"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={14} /> Filters
          </Button>
        </div>

      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side Filters Pane (Collapsible/Desktop side panel) */}
        <AnimatePresence>
          {(showFilters || typeof window !== 'undefined' && window.innerWidth >= 1024) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:col-span-1 flex flex-col gap-6 lg:h-fit p-6 bg-[#121214]/35 border border-white/5 rounded-2xl ${
                !showFilters ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-bold text-sm tracking-wide uppercase text-white">Refine Drop</span>
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-white/40 hover:text-accent flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <RotateCcw size={10} /> Reset
                </button>
              </div>

              {/* Category selector */}
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase text-white/50 tracking-wider font-semibold">Category</span>
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => {
                        setSelectedCategory(cat.value);
                        setPage(1);
                      }}
                      className={`text-left text-xs font-semibold px-3 py-2 rounded-lg transition-all ${
                        selectedCategory === cat.value
                          ? 'bg-accent text-white shadow-md shadow-accent/10'
                          : 'text-white/60 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="uppercase text-white/50 tracking-wider">Max Price</span>
                  <span className="text-white">₹{priceRange}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="2500"
                  step="100"
                  value={priceRange}
                  onChange={(e) => {
                    setPriceRange(parseInt(e.target.value));
                    setPage(1);
                  }}
                  className="w-full accent-accent h-1 bg-white/10 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/30 font-mono">
                  <span>₹500</span>
                  <span>₹2500</span>
                </div>
              </div>

              {/* Size Selectors */}
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase text-white/50 tracking-wider font-semibold">Sizes</span>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((sz) => {
                    const isSelected = selectedSizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        onClick={() => handleSizeToggle(sz)}
                        className={`w-9 h-9 text-xs font-bold rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-white text-black border-transparent'
                            : 'border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Selectors */}
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase text-white/50 tracking-wider font-semibold">Colors</span>
                <div className="flex flex-col gap-2">
                  {colors.map((col) => {
                    const isSelected = selectedColors.includes(col);
                    return (
                      <button
                        key={col}
                        onClick={() => handleColorToggle(col)}
                        className={`flex items-center justify-between text-xs px-3 py-2 rounded-lg border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-accent/10 text-white border-accent'
                            : 'border-white/5 text-white/60 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{col}</span>
                        <span
                          className={`w-3.5 h-3.5 rounded-full border border-white/20`}
                          style={{
                            backgroundColor:
                              col === 'Electric Blue'
                                ? '#0066ff'
                                : col === 'Black'
                                ? '#000000'
                                : col === 'White'
                                ? '#ffffff'
                                : '#888888',
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Side Products Grid */}
        <div className={`lg:col-span-3 flex flex-col gap-8`}>
          
          {filteredProducts.length === 0 ? (
            <div className="glass-panel text-center py-20 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-4">
              <span className="text-3xl">🏜️</span>
              <h3 className="font-extrabold text-white text-lg uppercase">No items match your filters</h3>
              <p className="text-xs text-white/50 max-w-sm">Try resetting filters, searching for something else, or sliding the price range bar up.</p>
              <Button onClick={handleResetFilters} variant="primary" size="sm">
                Reset All Filters
              </Button>
            </div>
          ) : (
            <>
              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-4">
                  <span className="text-xs text-white/40">
                    Showing page <strong className="text-white">{page}</strong> of <strong className="text-white">{totalPages}</strong>
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="px-3"
                      disabled={page === 1}
                      onClick={() => setPage(page - 1)}
                    >
                      <ChevronLeft size={16} />
                    </Button>
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          page === i + 1
                            ? 'bg-accent text-white'
                            : 'bg-white/5 hover:bg-white/10 text-white/60 hover:text-white'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      className="px-3"
                      disabled={page === totalPages}
                      onClick={() => setPage(page + 1)}
                    >
                      <ChevronRight size={16} />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center py-20 text-white/50">
        Loading Drop Catalog...
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
