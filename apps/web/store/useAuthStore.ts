import { create } from "zustand";

interface AuthState {
  user: null | { id: string; email: string };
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
