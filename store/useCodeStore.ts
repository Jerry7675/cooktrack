import { create } from "zustand";
import {
  generateCurrentCode,
  validateCode,
  getTimeRemainingSeconds,
} from "../utils/codeGenerator";

interface CodeStoreState {
  currentCode: string;
  timeRemaining: number;
  refreshCode: () => void;
  validateCode: (input: string) => boolean;
  updateTimeRemaining: () => void;
}

export const useCodeStore = create<CodeStoreState>((set, get) => ({
  currentCode: generateCurrentCode(),
  timeRemaining: getTimeRemainingSeconds(),

  refreshCode: () => {
    set({
      currentCode: generateCurrentCode(),
      timeRemaining: getTimeRemainingSeconds(),
    });
  },

  validateCode: (input: string) => {
    return validateCode(input);
  },

  updateTimeRemaining: () => {
    const remaining = getTimeRemainingSeconds();
    set({ timeRemaining: remaining });

    // If time is up, refresh the code
    if (remaining <= 0) {
      get().refreshCode();
    }
  },
}));
