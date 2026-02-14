import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CookEntry } from "../types";
import { uploadCookEntries, fetchCookEntries } from "../@api/sync";
import { RATE_PER_COOK } from "../utils/constants";
import { formatDate, getTodayString, getNextDate } from "../utils/dateHelpers";
import { calculateBestStreak, calculateStreak } from "../utils/calculations";

const zustandStorage = {
  setItem: (name: string, value: string) => {
    return AsyncStorage.setItem(name, value);
  },
  getItem: (name: string) => {
    return AsyncStorage.getItem(name);
  },
  removeItem: (name: string) => {
    return AsyncStorage.removeItem(name);
  },
};

interface CookStoreState {
  entries: CookEntry[];
  addCookEntry: (
    date: string,
    userId?: string,
    type?: "normal" | "delayed",
  ) => Promise<void>;
  fetchAndSetCookEntries: (userId: string) => Promise<void>;
  removeCookEntry: (date: string) => void;
  isDateCooked: (date: string) => boolean;
  getMonthEntries: (year: number, month: number) => CookEntry[];
  getTotalCooked: () => number;
  getCurrentStreak: () => number;
  getBestStreak: () => number;
  getRecentEntries: (limit: number) => CookEntry[];
}

export const useCookStore = create<CookStoreState>()(
  persist(
    (set, get) => ({
      entries: [],

      addCookEntry: async (
        date: string,
        userId?: string,
        type: "normal" | "delayed" = "normal",
      ) => {
        const exists = get().entries.some((entry) => entry.date === date);
        if (exists) return;

        const newEntry: CookEntry = {
          id: `${date}-${Date.now()}`,
          date,
          timestamp: Date.now(),
          verified: true,
          amount: RATE_PER_COOK,
          type,
        };

        set((state) => ({
          entries: [...state.entries, newEntry].sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
          ),
        }));

        // Sync to Supabase in background if userId present
        if (userId) {
          try {
            const result = await uploadCookEntries(userId, [newEntry]);
            console.log("Supabase uploadCookEntries result:", result);
            if (result.error) {
              console.error("Supabase uploadCookEntries error:", result.error);
            }
          } catch (e) {
            // Keep local data even if upload fails (offline support)
            console.warn("Failed to sync cook entry to Supabase:", e);
          }
        }
      },

      fetchAndSetCookEntries: async (userId: string) => {
        try {
          const { data } = await fetchCookEntries(userId);
          if (data) set({ entries: data });
        } catch (e) {
          // Optionally handle error
        }
      },

      removeCookEntry: (date: string) => {
        set((state) => ({
          entries: state.entries.filter((entry) => entry.date !== date),
        }));
      },

      isDateCooked: (date: string) => {
        return get().entries.some((entry) => entry.date === date);
      },

      getMonthEntries: (year: number, month: number) => {
        return get().entries.filter((entry) => {
          const entryDate = new Date(entry.date);
          return (
            entryDate.getFullYear() === year && entryDate.getMonth() === month
          );
        });
      },

      getTotalCooked: () => {
        return get().entries.length;
      },

      getCurrentStreak: () => {
        return calculateStreak(get().entries);
      },

      getBestStreak: () => {
        return calculateBestStreak(get().entries);
      },

      getRecentEntries: (limit: number) => {
        return get().entries.slice(0, limit);
      },
    }),
    {
      name: "cook-storage",
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
