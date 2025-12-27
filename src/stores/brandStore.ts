import { create } from 'zustand';
import { Brand } from '@/types/brand';
import brands from '@/data/brands.json';

interface BrandState {
  brands: Brand[];
  selectedBrand: Brand | null;
  selectBrand: (brandId: string) => void;
}

export const useBrandStore = create<BrandState>((set) => ({
  brands: brands,
  selectedBrand: brands[0] || null,
  selectBrand: (brandId) => {
    const brand = brands.find((b) => b.id === brandId);
    set({ selectedBrand: brand });
  },
}));
