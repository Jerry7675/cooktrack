import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Transaction } from "../types";
import { uploadTransactions, fetchTransactions } from "../@api/sync";
import { RATE_PER_COOK } from "../utils/constants";
import { formatDate } from "../utils/dateHelpers";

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

interface WalletStoreState {
  balance: number;
  transactions: Transaction[];
  ratePerCook: number;
  addEarning: (amount: number, date: string, userId?: string) => Promise<void>;
  fetchAndSetTransactions: (userId: string) => Promise<void>;
  cashOut: () => void;
  getMonthlyTotal: (year: number, month: number) => number;
  getAllTimeEarnings: () => number;
}

export const useWalletStore = create<WalletStoreState>()(
  persist(
    (set, get) => ({
      balance: 0,
      transactions: [],
      ratePerCook: RATE_PER_COOK,

      addEarning: async (amount: number, date: string, userId?: string) => {
        const newTransaction: Transaction = {
          id: `earn-${Date.now()}`,
          type: "cook",
          amount,
          date,
          timestamp: Date.now(),
        };

        set((state) => ({
          balance: state.balance + amount,
          transactions: [newTransaction, ...state.transactions],
        }));

        // Sync to Supabase in background if userId present
        if (userId) {
          try {
            const result = await uploadTransactions(userId, [newTransaction]);
            console.log("Supabase uploadTransactions result:", result);
            if (result.error) {
              console.error("Supabase uploadTransactions error:", result.error);
            }
          } catch (e) {
            // Keep local data even if upload fails (offline support)
            console.warn("Failed to sync transaction to Supabase:", e);
          }
        }
      },

      fetchAndSetTransactions: async (userId: string) => {
        try {
          const { data } = await fetchTransactions(userId);
          if (data)
            set({
              transactions: data,
              balance: data.reduce((sum, t) => sum + t.amount, 0),
            });
        } catch (e) {
          // Optionally handle error
        }
      },

      cashOut: () => {
        const currentBalance = get().balance;
        if (currentBalance <= 0) return;

        const cashoutTransaction: Transaction = {
          id: `cashout-${Date.now()}`,
          type: "cashout",
          amount: -currentBalance,
          date: formatDate(new Date()),
          timestamp: Date.now(),
        };

        set((state) => ({
          balance: 0,
          transactions: [cashoutTransaction, ...state.transactions],
        }));
      },

      getMonthlyTotal: (year: number, month: number) => {
        return get()
          .transactions.filter((t) => {
            const tDate = new Date(t.date);
            return (
              t.type === "cook" &&
              tDate.getFullYear() === year &&
              tDate.getMonth() === month
            );
          })
          .reduce((sum, t) => sum + t.amount, 0);
      },

      getAllTimeEarnings: () => {
        return get()
          .transactions.filter((t) => t.type === "cook")
          .reduce((sum, t) => sum + t.amount, 0);
      },
    }),
    {
      name: "wallet-storage",
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
