import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  login: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem("authToken"),

  isAuthenticated: Boolean(localStorage.getItem("authToken")),

  login: () => {
    const token = `movie-token-${Date.now()}`;

    localStorage.setItem("authToken", token);

    set({
      token,
      isAuthenticated: true,
    });
  },

  logout: () => {
    localStorage.removeItem("authToken");

    set({
      token: null,
      isAuthenticated: false,
    });
  },
}));
