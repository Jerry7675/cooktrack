// Haptic feedback is disabled app-wide.
// To re-enable, uncomment the Haptics imports and function bodies below.

// import * as Haptics from "expo-haptics";

const noop = () => {};

export function useHaptic() {
  return {
    light: noop,
    medium: noop,
    heavy: noop,
    success: noop,
    warning: noop,
    error: noop,
    selection: noop,
  };
}
