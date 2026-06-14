'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ArrowLeft, Plus, Edit2, Trash2, ShieldCheck, Database, RefreshCw, Upload } from 'lucide-react';
import { Button, Input, Select } from '@/components/CustomUI';
import { useAuthStore } from '@/lib/store';
import { mockProducts } from '@/lib/mockData';

export default function AdminProductsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Form controls
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('shonen');
  const [inventory, setInventory] = useState('100');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch current products list
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);

    const cachedProfile = localStorage.getItem('mc_profile');
    if (!cachedProfile) {
      router.push('/auth');
      return;
    }
    const parsed = JSON.parse(cachedProfile);
    if (parsed.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    fetchProducts();
  }, [router]);

  if (!mounted) {
    return <div className="flex-grow flex items-center justify-center text-white/50">Loading Products...</div>;
  }

  // Cloudinary Upload Simulation
  const handleSimulateCloudinaryUpload = () => {
    // Generate a random high-quality clothing photo from unsplash representing a product
    const urls = [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop',
    ];
    const picked = urls[Math.floor(Math.random() * urls.length)];
    setImageUrl(picked);
    
    // Quick notification
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-6 z-50 glass-panel bg-accent text-white px-4 py-2.5 rounded-xl text-xs font-bold';
    toast.innerText = 'Asset uploaded to Cloudinary sandbox! ☁️';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!name || !sku || !price || !imageUrl || !description) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      const payload = {
        name,
        sku,
        price: parseFloat(price),
        category,
        inventory: parseInt(inventory),
        description,
        images: [imageUrl],
      };

      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess('Product successfully created in MongoDB database.');
        setName('');
        setSku('');
        setPrice('');
        setImageUrl('');
        setDescription('');
        setShowAddForm(false);
        fetchProducts();
      } else {
        throw new Error(data.error || 'Failed to submit product.');
      }
    } catch (err: any) {
      setError(err.message || 'Error occurred.');
    }
  };

  const handleSeedDatabase = async () => {
    setSeeding(true);
    try {
      // Seed Database: send POST items
      for (const prod of mockProducts) {
        await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: prod.name,
            sku: prod.sku,
            price: prod.price,
            category: prod.category,
            inventory: prod.inventory,
            description: prod.description,
            images: prod.images,
          }),
        });
      }
      
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-24 left-6 z-50 glass-panel bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold';
      toast.innerText = 'Database populated with 8 premium products! ⚡';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2500);

      fetchProducts();
    } catch (err) {
      console.error(err);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full flex flex-col gap-10">
      
      {/* Top Header info */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6 pb-6 border-b border-white/5">
        <div className="flex items-center gap-4">
          <Link href="/admin" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-all">
            <ArrowLeft size={16} />
          </Link>
          <div className="flex flex-col">
            <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">Catalog Control</span>
            <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight leading-none">Product Management</h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={handleSeedDatabase}
            disabled={seeding}
            variant="outline"
            className="flex items-center gap-2 border-dashed border-accent hover:bg-accent/5 hover:text-white"
          >
            <Database size={14} className={seeding ? 'animate-spin' : ''} /> {seeding ? 'Seeding Catalog...' : 'Seed Mock Catalog'}
          </Button>
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 rounded-xl py-2.5 px-5"
          >
            <Plus size={16} /> Create Product
          </Button>
        </div>
      </div>

      {/* Forms Overlay */}
      {showAddForm && (
        <form onSubmit={handleAddProductSubmit} className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col gap-5">
          <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Configure New Store Drop</h3>
          
          {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl">{error}</div>}
          {success && <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl">{success}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input label="Product Name" placeholder="E.g. Anime Syntax Error Hoodie" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="SKU (Unique code)" placeholder="E.g. ANM-TE-4820" value={sku} onChange={(e) => setSku(e.target.value)} required />
            <Input label="Retail Price (INR)" placeholder="E.g. 1299" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select
              label="Store Niche Category"
              options={[
                { value: 'shonen', label: 'Shonen Drop' },
                { value: 'seinen', label: 'Seinen Drop' },
                { value: 'cyberpunk', label: 'Cyberpunk Drop' },
                { value: 'retro-manga', label: 'Retro Manga' },
                { value: 'kawaii-chibi', label: 'Kawaii/Chibi' },
              ]}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <Input label="Inventory Stock" type="number" value={inventory} onChange={(e) => setInventory(e.target.value)} required />
            
            {/* Cloudinary Image Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-wider text-white/50 font-semibold">Cloudinary Asset</label>
              <div className="flex gap-2">
                <Input
                  placeholder="URL endpoint..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="flex-1"
                  required
                />
                <Button
                  onClick={handleSimulateCloudinaryUpload}
                  type="button"
                  variant="outline"
                  className="px-4 py-2 text-xs flex items-center justify-center rounded-lg border-white/10"
                >
                  <Upload size={14} />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase tracking-wider text-white/50 font-semibold">Store Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a detailed print explanation..."
              className="w-full bg-black/40 border border-white/10 hover:border-white/25 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent rounded-lg px-4 py-3 text-xs text-white placeholder-white/30 transition-all h-24"
              required
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" variant="primary" size="sm">Create Drop</Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setShowAddForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      {/* Products list Table */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/5 bg-black/30 flex items-center justify-between">
          <span className="font-extrabold text-xs uppercase tracking-wider text-white">Active drops catalogue</span>
          <button onClick={fetchProducts} className="p-1.5 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-all cursor-pointer">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-white/40 uppercase font-mono text-[10px] tracking-wider bg-white/2">
                <th className="p-4">Drop Info</th>
                <th className="p-4">SKU</th>
                <th className="p-4">Category</th>
                <th className="p-4">Inventory</th>
                <th className="p-4">Price</th>
                <th className="p-4 text-right">Fulfillment</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-white/40 italic">
                    Catalog database is currently empty. Click "Seed Mock Catalog" to seed database automatically.
                  </td>
                </tr>
              ) : (
                products.map((prod) => (
                  <tr key={prod._id || prod.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-10 h-12 rounded-lg overflow-hidden bg-black/20 flex-shrink-0">
                        <img src={prod.images?.[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-extrabold text-white uppercase truncate max-w-xs">{prod.name}</span>
                    </td>
                    <td className="p-4 font-mono text-white/70">{prod.sku}</td>
                    <td className="p-4 text-white/60 capitalize">{prod.category}</td>
                    <td className="p-4">
                      <span className={`font-bold font-mono ${prod.inventory < 15 ? 'text-red-400' : 'text-white/60'}`}>
                        {prod.inventory} units
                      </span>
                    </td>
                    <td className="p-4 font-bold font-mono text-white">₹{prod.price.toFixed(2)}</td>
                    <td className="p-4 text-right">
                      <span className="text-[10px] bg-accent/10 border border-accent/20 text-accent font-bold px-2 py-0.5 rounded-full uppercase">
                        POD Ready
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
