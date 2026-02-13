import { CODE_WINDOW_MINUTES, SHARED_SECRET } from "./constants";

/**
 * Generate a time-based code using a simple hash function (TOTP-inspired)
 * Code changes every CODE_WINDOW_MINUTES (default 5 minutes)
 */

function simpleHash(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) + hash + str.charCodeAt(i);
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

function generateCodeForWindow(secret: string, timeWindow: number): string {
  const combined = `${secret}-${timeWindow}`;
  const hash = simpleHash(combined);
  // Always return 6 digits (100000 to 999999)
  return String((hash % 900000) + 100000);
}

export function getCurrentTimeWindow(): number {
  return Math.floor(Date.now() / (CODE_WINDOW_MINUTES * 60 * 1000));
}

export function generateCurrentCode(secret: string = SHARED_SECRET): string {
  const timeWindow = getCurrentTimeWindow();
  return generateCodeForWindow(secret, timeWindow);
}

export function validateCode(
  input: string,
  secret: string = SHARED_SECRET,
): boolean {
  // Check current window
  const currentCode = generateCurrentCode(secret);
  if (input === currentCode) {
    return true;
  }

  // Also check previous window to allow for slight timing differences
  const prevWindow = getCurrentTimeWindow() - 1;
  const prevCode = generateCodeForWindow(secret, prevWindow);

  return input === prevCode;
}

export function getTimeRemainingInWindow(): number {
  const now = Date.now();
  const windowMs = CODE_WINDOW_MINUTES * 60 * 1000;
  const elapsed = now % windowMs;
  return windowMs - elapsed;
}

export function getTimeRemainingSeconds(): number {
  return Math.floor(getTimeRemainingInWindow() / 1000);
}
