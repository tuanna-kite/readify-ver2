import { create } from "zustand";
import { persist } from "zustand/middleware";
import { IUser } from '@/context/AuthProvider';

interface AuthState {
  user: IUser | null;
  isAuthenticated: boolean;
  setUser: (user: AuthState["user"]) => void;
  signOut: () => void;
  token: string | null;
  setToken: (value: string) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      token: null,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setToken: (token) => set({ token }),
      signOut: () => set({ user: null, isAuthenticated: false, token: null }),
    }),
    {
      name: "auth-storage", // tên key trong localStorage
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated, 
        token: state.token 
      }), // chỉ lưu những field cần thiết
    }
  )
);
