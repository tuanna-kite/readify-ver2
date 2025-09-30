import { create } from "zustand";
import { IUser } from '@/context/AuthProvider';
import { deleteCookie } from 'cookies-next';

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
  signOut: async () => {
    // Xóa cookies ở phía client
    deleteCookie('accessToken');
    deleteCookie('refreshToken');
    
    set({ user: null, isAuthenticated: false })
  },
}));
