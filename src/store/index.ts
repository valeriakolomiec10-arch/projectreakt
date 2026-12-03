import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartItem } from '../types';

// Хранилище фильтров и избранного
interface ItemsStore {
  search: string;
  favoriteIds: number[];
  setSearch: (search: string) => void;
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

export const useItemsStore = create<ItemsStore>()(
  persist(
    (set, get) => ({
      search: '',
      favoriteIds: [],
      setSearch: (search) => set({ search }),
      toggleFavorite: (id) => set((state) => ({
        favoriteIds: state.favoriteIds.includes(id)
          ? state.favoriteIds.filter((fId) => fId !== id)
          : [...state.favoriteIds, id],
      })),
      isFavorite: (id) => get().favoriteIds.includes(id),
    }),
    { name: 'items-storage' }
  )
);

// Хранилище корзины
interface CartStore {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (product) => set((state) => {
        const existing = state.items.find((i) => i.id === product.id);
        if (existing) {
          return { items: state.items.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) };
        }
        return { items: [...state.items, { ...product, quantity: 1 }] };
      }),
      removeFromCart: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      increaseQuantity: (id) => set((state) => ({
        items: state.items.map((i) => i.id === id ? { ...i, quantity: i.quantity + 1 } : i),
      })),
      decreaseQuantity: (id) => set((state) => ({
        items: state.items.map((i) => i.id === id ? { ...i, quantity: i.quantity - 1 } : i).filter((i) => i.quantity > 0),
      })),
      getTotalPrice: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      getTotalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'cart-storage' }
  )
);