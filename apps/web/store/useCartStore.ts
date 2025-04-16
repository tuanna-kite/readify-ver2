import { create } from "zustand";
import { IProduct } from '@/hooks/useProduct';

interface CartState {
  count: number;
  listCart: IProduct[];
}

export const useCartStore = create<CartState>((set) => ({
  count: 0,
  listCart: [],
  setCount: (count: number) => set({ count }),
  setListCart: (list: IProduct[]) => set({ listCart: [...list]}),
  pushToCart: (product: IProduct) => set((state) => ({
    listCart: [...state.listCart, product],
    count: state.count + 1,
  })),
  removeFromCart: (productId: string) => set((state) => ({
    listCart: state.listCart.filter((item) => item.id !== productId),
    count: state.count - 1,
  })),
  clearCart: () => set({ listCart: [], count: 0} )
}));
