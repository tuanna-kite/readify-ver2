import { create } from "zustand";
import { IProduct } from '@/hooks/useProduct';

interface CartState {
  count: number;
  listCart: IProduct[];
  setCount: (count: number) => void;
  setListCart: (list: IProduct[]) => void;
  pushToCart: (product: IProduct) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  qrCodeUrl: string;
  setQrCodeUrl: (url: string) => void;
}

export const useCartStore = create<CartState>((set) => ({
  count: 0,
  listCart: [],
  qrCodeUrl: '',
  setQrCodeUrl: (url: string) => {
    console.log("setQrCodeUrl---", url);
    return set({ qrCodeUrl: url })
  },
  setCount: (count: number) => set({ count }),
  setListCart: (list: IProduct[]) => set({ listCart: [...list], count: list?.length}),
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

