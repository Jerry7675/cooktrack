import { useState } from "react";
import { useCodeStore } from "../store/useCodeStore";
import { useHaptic } from "./useHaptic";

export function useCodeValidator() {
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const validateCode = useCodeStore((state) => state.validateCode);
  const haptic = useHaptic();

  const validate = async (code: string): Promise<boolean> => {
    setIsValidating(true);
    setError(null);

    // Simulate a brief validation delay for UX
    await new Promise((resolve) => setTimeout(resolve, 500));

    const isValid = validateCode(code);

    if (isValid) {
      haptic.success();
      setIsValidating(false);
      return true;
    } else {
      haptic.error();
      setError("Invalid code. Please try again.");
      setIsValidating(false);
      return false;
    }
  };

  const clearError = () => setError(null);

  return {
    validate,
    isValidating,
    error,
    clearError,
  };
}
