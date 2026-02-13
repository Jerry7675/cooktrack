import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Transaction } from "../types";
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
  addEarning: (amount: number, date: string) => void;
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

      addEarning: (amount: number, date: string) => {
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
