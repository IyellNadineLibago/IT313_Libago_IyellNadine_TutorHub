import { create } from 'zustand';
import { CategoryFilter } from '@/utils/filterSessions';

type FilterState = {
  query: string;
  category: CategoryFilter;
  setQuery: (query: string) => void;
  setCategory: (category: CategoryFilter) => void;
  clear: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  query: '',
  category: 'All',
  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
  clear: () => set({ query: '', category: 'All' }),
}));