import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Define structures
export interface CartItem {
  productId: string;
  sku: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface CouponData {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
}

interface CartState {
  cart: CartItem[];
  coupon: CouponData | null;
  shippingFee: number;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (coupon: CouponData) => void;
  removeCoupon: () => void;
  getCartTotal: () => number;
  getDiscountAmount: () => number;
  getFinalTotal: () => number;
}

interface WishlistState {
  wishlist: { id: string; name: string; price: number; image: string }[];
  toggleWishlist: (product: { id: string; name: string; price: number; image: string }) => void;
  isInWishlist: (productId: string) => boolean;
}

interface RecentlyViewedState {
  recentlyViewed: { id: string; name: string; price: number; image: string; category: string }[];
  addProductToRecentlyViewed: (product: { id: string; name: string; price: number; image: string; category: string }) => void;
}

interface AuthState {
  user: any | null;
  profile: any | null;
  setAuth: (user: any, profile: any) => void;
  clearAuth: () => void;
}

// Persisted Cart Store
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      coupon: null,
      shippingFee: 100, // Standard shipping fee
      addToCart: (item) => {
        const currentCart = get().cart;
        const existingItemIndex = currentCart.findIndex(
          (i) => i.productId === item.productId && i.size === item.size && i.color === item.color
        );

        if (existingItemIndex > -1) {
          const newCart = [...currentCart];
          newCart[existingItemIndex].quantity += item.quantity;
          set({ cart: newCart });
        } else {
          set({ cart: [...currentCart, item] });
        }
      },
      removeFromCart: (productId, size, color) => {
        set({
          cart: get().cart.filter(
            (i) => !(i.productId === productId && i.size === size && i.color === color)
          ),
        });
      },
      updateQuantity: (productId, size, color, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, size, color);
          return;
        }
        set({
          cart: get().cart.map((i) =>
            i.productId === productId && i.size === size && i.color === color
              ? { ...i, quantity }
              : i
          ),
        });
      },
      clearCart: () => set({ cart: [], coupon: null }),
      applyCoupon: (coupon) => set({ coupon }),
      removeCoupon: () => set({ coupon: null }),
      getCartTotal: () => {
        return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      getDiscountAmount: () => {
        const subtotal = get().getCartTotal();
        const coup = get().coupon;
        if (!coup) return 0;
        if (coup.discountType === 'percentage') {
          return parseFloat(((subtotal * coup.discountValue) / 100).toFixed(2));
        } else {
          return Math.min(coup.discountValue, subtotal);
        }
      },
      getFinalTotal: () => {
        const subtotal = get().getCartTotal();
        const discount = get().getDiscountAmount();
        const shipping = subtotal > 0 ? get().shippingFee : 0;
        return Math.max(0, subtotal - discount + shipping);
      },
    }),
    {
      name: 'manga-canvas-cart',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Persisted Wishlist Store
export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlist: [],
      toggleWishlist: (product) => {
        const currentList = get().wishlist;
        const exists = currentList.some((item) => item.id === product.id);
        if (exists) {
          set({ wishlist: currentList.filter((item) => item.id !== product.id) });
        } else {
          set({ wishlist: [...currentList, product] });
        }
      },
      isInWishlist: (productId) => {
        return get().wishlist.some((item) => item.id === productId);
      },
    }),
    {
      name: 'manga-canvas-wishlist',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Persisted Recently Viewed Store
export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      recentlyViewed: [],
      addProductToRecentlyViewed: (product) => {
        const list = get().recentlyViewed.filter((item) => item.id !== product.id);
        set({ recentlyViewed: [product, ...list].slice(0, 5) });
      },
    }),
    {
      name: 'manga-canvas-recent',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Auth Store (Non-persistent to rely on direct Supabase session synchronization on mount)
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  setAuth: (user, profile) => set({ user, profile }),
  clearAuth: () => set({ user: null, profile: null }),
}));
