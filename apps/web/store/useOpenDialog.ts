import { create } from "zustand";
import { IProduct } from '@/hooks/useProduct';

interface DialogState {
  openSignIn: boolean;
  setOpenSignIn: (open: boolean) => void;
  openSignUp: boolean;
  setOpenSignUp: (open: boolean) => void;
}

export const useOpenDialogStore = create<DialogState>((set) => ({
  openSignIn: false,
  openSignUp: false,
  setOpenSignIn: (open: boolean) => set({ openSignIn: open }),
  setOpenSignUp: (open: boolean) => set({ openSignUp: open }),
}));

