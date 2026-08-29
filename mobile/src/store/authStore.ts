import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "../types";
import { registerRequest, loginRequest, meRequest } from "../services/authService";
import { setUnauthorizedHandler } from "../services/api";
import { AUTH_TOKEN_KEY, AUTH_USER_KEY } from "../constants";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRestoring: boolean;
  error: string | null;
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  isRestoring: true,
  error: null,

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { user, token } = await registerRequest(name, email, password);
      await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
      await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      set({ user, token, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { user, token } = await loginRequest(email, password);
      await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
      await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      set({ user, token, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    await AsyncStorage.removeItem(AUTH_USER_KEY);
    set({ user: null, token: null, isAuthenticated: false });
  },

  // Called once on app start (from the Splash screen) so the user isn't forced
  // to log in every time they reopen the app.
  restoreSession: async () => {
    set({ isRestoring: true });
    try {
      const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
      if (!token) {
        set({ isRestoring: false });
        return;
      }
      const user = await meRequest();
      set({ user, token, isAuthenticated: true, isRestoring: false });
    } catch {
      // Token invalid/expired - clear it and fall back to the login screen.
      await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
      await AsyncStorage.removeItem(AUTH_USER_KEY);
      set({ user: null, token: null, isAuthenticated: false, isRestoring: false });
    }
  },
}));

// If any API call comes back 401 (expired/invalid token), clear the session so the
// navigator drops the user back to the Login screen instead of showing broken data.
setUnauthorizedHandler(() => {
  useAuthStore.getState().logout();
});
