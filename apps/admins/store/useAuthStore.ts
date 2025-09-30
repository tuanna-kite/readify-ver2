import { create } from "zustand";
import { IUser } from '@/context/AuthProvider';

interface AuthState {
  user: IUser | null;
  isAuthenticated: boolean;
  setUser: (user: AuthState["user"]) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  signOut: () => set({ user: null, isAuthenticated: false }),
}));
