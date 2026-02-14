import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";
import {
  signIn as supabaseSignIn,
  signOut as supabaseSignOut,
  getUser,
} from "../@api/auth";

interface AuthState {
  user: any;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<boolean>;
  setUser: (user: any) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      clearAuth: () => set({ user: null, isAuthenticated: false }),
      signIn: async (email, password) => {
        set({ loading: true, error: null });
        const { data, error } = await supabaseSignIn(email, password);
        if (error) {
          set({ error: error.message, loading: false });
          return false;
        }
        set({ user: data.user, isAuthenticated: true, loading: false });
        return true;
      },
      signOut: async () => {
        set({ loading: true, error: null });
        const netState = await NetInfo.fetch();
        if (!netState.isConnected) {
          set({ error: "Cannot logout while offline.", loading: false });
          return false;
        }
        // TODO: Backup data before clearing
        await supabaseSignOut();
        await AsyncStorage.clear();
        set({ user: null, isAuthenticated: false, loading: false });
        return true;
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
