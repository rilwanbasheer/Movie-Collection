import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: window.sessionStorage.getItem("authToken"),
  isAuthenticated: Boolean(
    window.sessionStorage.getItem("authToken")
  ),

  login: (token) => {
    window.sessionStorage.setItem("authToken", token);

    set({
      token,
      isAuthenticated: true,
    });
  },

  logout: () => {
    window.sessionStorage.removeItem("authToken");

    set({
      token: null,
      isAuthenticated: false,
    });
  },
}));