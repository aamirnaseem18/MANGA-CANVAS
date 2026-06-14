import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create a real client only if variables are supplied
export const supabase = SUPABASE_URL && SUPABASE_ANON_KEY 
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// Mock login helper that resolves immediately for quick demonstrations
export async function mockLogin(email: string) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  const mockUser = {
    id: `usr_sb_${Math.floor(100000 + Math.random() * 900000)}`,
    email,
    user_metadata: { name: email.split('@')[0] },
  };

  // Check if it's admin (matches environment variable or default owner email)
  const adminEmailsString = process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'owner@mangacanvas.com';
  const adminEmails = adminEmailsString.split(',').map(e => e.trim().toLowerCase());
  const isAdmin = adminEmails.includes(email.toLowerCase());

  const mockProfile = {
    userId: mockUser.id,
    name: email.split('@')[0].toUpperCase(),
    email: email,
    phone: '9876543210',
    role: isAdmin ? 'admin' : 'user',
    addresses: [
      {
        name: email.split('@')[0].toUpperCase(),
        phone: '9876543210',
        addressLine: '123 Cyberpunk Plaza, Electronic City',
        city: 'Bengaluru',
        state: 'Karnataka',
        country: 'India',
        pincode: '560100',
        isDefault: true,
      }
    ],
    loyaltyPoints: 120,
    referralCode: `MANGA-${mockUser.id.slice(-4).toUpperCase()}`,
    referredBy: undefined as string | undefined,
  };

  return { user: mockUser, profile: mockProfile };
}
