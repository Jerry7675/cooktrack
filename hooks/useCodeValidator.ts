import { useState } from "react";
import { validateCode } from "../utils/codeGenerator";

export function useCodeValidator() {
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = async (code: string): Promise<boolean> => {
    setIsValidating(true);
    setError(null);

    // Use the local time-based code validation (matches codeGenerator output)
    const isValid = validateCode(code);

    if (isValid) {
      setIsValidating(false);
      return true;
    } else {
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
