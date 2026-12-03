import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ItemsStore {
  search: string;
  setSearch: (search: string) => void;
  favoriteIds: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

export const useItemsStore = create<ItemsStore>()(
  persist(
    (set, get) => ({
      search: '',
      setSearch: (search) => set({ search }),
      favoriteIds: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(id)
            ? state.favoriteIds.filter((fId) => fId !== id)
            : [...state.favoriteIds, id],
        })),
      isFavorite: (id) => get().favoriteIds.includes(id),
    }),
    { name: 'items-storage' }
  )
);