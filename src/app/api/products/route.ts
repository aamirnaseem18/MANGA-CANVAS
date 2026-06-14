import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Product } from '@/lib/models/Product';
import { mockProducts } from '@/lib/mockData';

export async function GET(request: Request) {
  try {
    const db = await connectDB();
    
    if (!db) {
      console.warn('[Products API] MongoDB is not connected. Serving mock products catalog.');
      return NextResponse.json(mockProducts);
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    
    const query: any = { active: true };
    if (category && category !== 'all') {
      query.category = category;
    }

    const dbProducts = await Product.find(query).sort({ createdAt: -1 });

    // If database is empty, seed it with mockProducts or return mockProducts
    if (dbProducts.length === 0) {
      console.log('[Products API] Seeding empty database with default mock products...');
      // Seed asynchronously
      await Product.insertMany(mockProducts.map(({ rating, reviewsCount, ...p }) => p));
      const seeded = await Product.find(query).sort({ createdAt: -1 });
      return NextResponse.json(seeded);
    }

    return NextResponse.json(dbProducts);
  } catch (error: any) {
    console.error('Products API Fetch Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch catalog.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ error: 'MongoDB database is not configured. Product creation locked.' }, { status: 400 });
    }

    const body = await request.json();
    const { name, sku, description, price, category, images, sizes, colors, inventory, isBestseller, isTrending } = body;

    if (!name || !sku || !price || !category || !images || images.length === 0) {
      return NextResponse.json({ error: 'Missing required product attributes.' }, { status: 400 });
    }

    const newProduct = await Product.create({
      name,
      sku,
      description,
      price,
      category,
      images,
      sizes: sizes || ['S', 'M', 'L', 'XL', 'XXL'],
      colors: colors || ['Black', 'White', 'Electric Blue', 'Gray'],
      inventory: inventory || 100,
      isBestseller: isBestseller || false,
      isTrending: isTrending || false,
      active: true,
    });

    return NextResponse.json({ success: true, product: newProduct });
  } catch (error: any) {
    console.error('Products API Create Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to create product.' }, { status: 500 });
  }
}
