import { CODE_WINDOW_MINUTES, SHARED_SECRET } from "./constants";

// Use a numeric secret for predictability
function getSecretNumber(secret: string = SHARED_SECRET): number {
  // Convert secret string to a number (sum char codes)
  let num = 0;
  for (let i = 0; i < secret.length; i++) {
    num += secret.charCodeAt(i);
  }
  return num || 123456; // fallback if secret is empty
}

function generateCodeForWindow(secret: string, timeWindow: number): string {
  const secretNum = getSecretNumber(secret);
  // Predictable formula: (timeWindow * secretNum) % 900000 + 100000
  const code = ((timeWindow * secretNum) % 900000) + 100000;
  return String(code).padStart(6, "0");
}

export function getCurrentTimeWindow(): number {
  // Use only minutes, ignore seconds
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  return Math.floor(minutes / CODE_WINDOW_MINUTES);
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
