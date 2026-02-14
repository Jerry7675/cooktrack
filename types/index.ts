export interface CookEntry {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  timestamp: number; // Unix ms
  verified: boolean;
  amount: number; // Calculated at entry: RATE_PER_COOK
  type: "normal" | "delayed"; // normal = verified today, delayed = marked for past day
}

export interface Transaction {
  id: string;
  type: "cook" | "cashout";
  amount: number;
  date: string;
  timestamp: number;
}

export interface CookStore {
  entries: CookEntry[];
  addCookEntry: (date: string) => void;
  removeCookEntry: (date: string) => void;
  isDateCooked: (date: string) => boolean;
  getMonthEntries: (year: number, month: number) => CookEntry[];
  getTotalCooked: () => number;
  getCurrentStreak: () => number;
  getBestStreak: () => number;
}

export interface WalletStore {
  balance: number;
  transactions: Transaction[];
  ratePerCook: number; // Default: set in constants, user can configure
  addEarning: (amount: number, date: string) => void;
  cashOut: () => void;
  getMonthlyTotal: (year: number, month: number) => number;
  getAllTimeEarnings: () => number;
}

export interface CodeStore {
  currentCode: string;
  timeRemaining: number;
  refreshCode: () => void;
  validateCode: (input: string) => boolean;
}
