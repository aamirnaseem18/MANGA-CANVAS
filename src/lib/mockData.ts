export interface ProductData {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  category: 'shonen' | 'seinen' | 'cyberpunk' | 'retro-manga' | 'kawaii-chibi';
  images: string[];
  sizes: string[];
  colors: string[];
  inventory: number;
  isBestseller: boolean;
  isTrending: boolean;
  active: boolean;
  rating: number;
  reviewsCount: number;
}

export const mockProducts: ProductData[] = [
  {
    id: 'shonen-protagonist-hd-001',
    sku: 'SHN-HD-001',
    name: 'Shonen Protagonist Flame Hoodie',
    description: 'A premium heavyweight hoodie featuring an electric orange protagonist flame design in ink-stroke brushwork. Front panel reads "Overdrive Mode". 100% organic combed cotton, regular fit, ultra-thick inner fleece.',
    price: 1499.00,
    category: 'shonen',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Electric Blue', 'Gray'],
    inventory: 45,
    isBestseller: true,
    isTrending: true,
    active: true,
    rating: 4.8,
    reviewsCount: 34,
  },
  {
    id: 'mecha-cyberpunk-cnv-002',
    sku: 'CYB-CNV-002',
    name: 'Cyberpunk Mecha Combat Canvas Art',
    description: 'High-contrast minimalist canvas print showing a futuristic combat mecha head illuminated by electric blue city neon. Perfect wall art for fans of cybernetic sci-fi manga.',
    price: 899.00,
    category: 'cyberpunk',
    images: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop',
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['Electric Blue', 'Black'],
    inventory: 15,
    isBestseller: false,
    isTrending: true,
    active: true,
    rating: 4.9,
    reviewsCount: 12,
  },
  {
    id: 'chibi-neko-te-003',
    sku: 'NEK-TE-003',
    name: 'Kawaii Neko Mascot Luxury Tee',
    description: 'Medium-weight streetwear tee showcasing a cute chibi cat-girl mascot enjoying ramen. Ultra-soft luxury finish, screen-printed with precision inks.',
    price: 699.00,
    category: 'kawaii-chibi',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Gray'],
    inventory: 120,
    isBestseller: true,
    isTrending: false,
    active: true,
    rating: 4.7,
    reviewsCount: 56,
  },
  {
    id: 'retro-samurai-cnv-004',
    sku: 'RET-CNV-004',
    name: 'Retro Samurai Ink Canvas Art',
    description: 'Vintage-styled canvas print displaying a lone samurai drawing his katana, detailed in traditional manga hatching and dramatic ink washes. Acid-free museum quality canvas.',
    price: 1299.00,
    category: 'retro-manga',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop',
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['Black', 'Gray'],
    inventory: 8,
    isBestseller: false,
    isTrending: false,
    active: true,
    rating: 4.5,
    reviewsCount: 9,
  },
  {
    id: 'shinobi-eye-ss-005',
    sku: 'SHB-SS-005',
    name: 'Minimalist Shinobi Eyes Sweatshirt',
    description: 'A premium cotton sweatshirt with subtle electric blue rogue ninja eye patterns embroidered on the chest. Apple-inspired clean aesthetics, Nike-inspired fit comfort.',
    price: 1599.00,
    category: 'shonen',
    images: [
      'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=600&auto=format&fit=crop',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Gray'],
    inventory: 50,
    isBestseller: true,
    isTrending: true,
    active: true,
    rating: 4.9,
    reviewsCount: 22,
  },
  {
    id: 'swordsman-seinen-hd-006',
    sku: 'SEN-HD-006',
    name: 'Seinen Swordsman Heavy Hoodie',
    description: 'Heavyweight organic hoodie showing a dark runes swordsman panel detailed in detailed seinen manga hatching. Built for absolute warmth and durability during cold weather.',
    price: 1899.00,
    category: 'seinen',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop',
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Electric Blue'],
    inventory: 30,
    isBestseller: false,
    isTrending: true,
    active: true,
    rating: 4.8,
    reviewsCount: 15,
  },
  {
    id: 'kaiju-vintage-te-007',
    sku: 'KAJ-TE-007',
    name: 'Kaiju Destruction Vintage Tee',
    description: 'Fitted street tee showcasing a giant kaiju monster stomping through a retro manga cityscape. Soft-touch combed cotton with premium print quality.',
    price: 799.00,
    category: 'retro-manga',
    images: [
      'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=600&auto=format&fit=crop',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White'],
    inventory: 80,
    isBestseller: false,
    isTrending: false,
    active: true,
    rating: 4.6,
    reviewsCount: 20,
  },
  {
    id: 'magical-girl-ss-008',
    sku: 'MAG-SS-008',
    name: 'Magical Girl Star Sweatshirt',
    description: 'Electric blue graphic sweatshirt with pastel pink star motifs and a cute magical girl wand design. Cute and warm streetwear statement.',
    price: 1399.00,
    category: 'kawaii-chibi',
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Electric Blue', 'Black', 'Gray'],
    inventory: 65,
    isBestseller: true,
    isTrending: true,
    active: true,
    rating: 4.9,
    reviewsCount: 41,
  },
];

export const mockTestimonials = [
  {
    name: 'Marcus V.',
    role: 'Cosplay Designer',
    comment: 'The Shonen Protagonist Hoodie print is extremely detailed. The electric blue flames look brilliant under camera flashes. High comfort fits!',
    rating: 5,
  },
  {
    name: 'Yuki T.',
    role: 'Manga Collector',
    comment: 'Cyberpunk Mecha Canvas fits perfectly above my anime figure display shelves. True premium details and canvas texture.',
    rating: 5,
  },
  {
    name: 'Hana C.',
    role: 'Otaku Apparel Blogger',
    comment: 'Minimal Shinobi sweat is clean, comfy, and subtle. Excellent everyday otaku streetwear that matches high-end style setups.',
    rating: 5,
  },
];

export const mockInstagramFeed = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=300&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=300&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=300&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=300&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=300&auto=format&fit=crop',
];
