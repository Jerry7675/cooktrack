import { CookEntry } from "../types";
import {
  formatDate,
  getDaysDifference,
  getNextDate,
  getTodayString,
} from "./dateHelpers";

export function calculateEarnings(entries: CookEntry[]): number {
  return entries.reduce((total, entry) => total + entry.amount, 0);
}

export function calculateMonthlyEarnings(
  entries: CookEntry[],
  year: number,
  month: number,
): number {
  const monthEntries = entries.filter((entry) => {
    const date = new Date(entry.date);
    return date.getFullYear() === year && date.getMonth() === month;
  });
  return calculateEarnings(monthEntries);
}

export function calculateStreak(entries: CookEntry[]): number {
  if (entries.length === 0) return 0;

  // Sort entries by date descending
  const sortedEntries = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const today = getTodayString();
  const yesterday = formatDate(new Date(Date.now() - 24 * 60 * 60 * 1000));

  // Check if the most recent entry is today or yesterday
  const mostRecentDate = sortedEntries[0].date;
  if (mostRecentDate !== today && mostRecentDate !== yesterday) {
    return 0; // Streak is broken
  }

  let streak = 0;
  let currentDate = mostRecentDate === today ? today : yesterday;

  // Count consecutive days backwards
  for (const entry of sortedEntries) {
    if (entry.date === currentDate) {
      streak++;
      currentDate = formatDate(
        new Date(new Date(currentDate).getTime() - 24 * 60 * 60 * 1000),
      );
    } else {
      const diff = getDaysDifference(currentDate, entry.date);
      if (diff > 0) {
        // Gap found, streak ends
        break;
      }
    }
  }

  return streak;
}

export function calculateBestStreak(entries: CookEntry[]): number {
  if (entries.length === 0) return 0;

  // Sort entries by date ascending
  const sortedEntries = [...entries].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  let maxStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sortedEntries.length; i++) {
    const prevDate = sortedEntries[i - 1].date;
    const currDate = sortedEntries[i].date;
    const expectedNextDate = getNextDate(prevDate);

    if (currDate === expectedNextDate) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  return maxStreak;
}

export function calculateCookRate(
  daysCooked: number,
  totalDays: number,
): number {
  if (totalDays === 0) return 0;
  return Math.round((daysCooked / totalDays) * 100);
}

export function calculateMonthCookRate(
  entries: CookEntry[],
  year: number,
  month: number,
): number {
  const monthEntries = entries.filter((entry) => {
    const date = new Date(entry.date);
    return date.getFullYear() === year && date.getMonth() === month;
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month;
  const totalDays = isCurrentMonth ? today.getDate() : daysInMonth;

  return calculateCookRate(monthEntries.length, totalDays);
}

export function getWeekDayCooks(entries: CookEntry[]): number[] {
  // Returns array of 7 numbers (0 or 1) for current week (Mon-Sun)
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday
  const monday = new Date(now);
  monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

  const weekCooks = Array(7).fill(0);

  for (let i = 0; i < 7; i++) {
    const checkDate = new Date(monday);
    checkDate.setDate(monday.getDate() + i);
    const dateString = formatDate(checkDate);

    const hasCooked = entries.some((entry) => entry.date === dateString);
    if (hasCooked && checkDate <= now) {
      weekCooks[i] = 1;
    }
  }

  return weekCooks;
}
