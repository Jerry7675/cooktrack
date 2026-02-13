import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  parseISO,
  differenceInDays,
  addDays,
  isFuture,
  isToday,
  subMonths,
} from "date-fns";

export function formatDate(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function formatDisplayDate(date: Date): string {
  return format(date, "MMMM d, yyyy");
}

export function formatTime(date: Date): string {
  return format(date, "h:mm a");
}

export function getMonthDays(year: number, month: number): Date[] {
  const start = startOfMonth(new Date(year, month, 1));
  const end = endOfMonth(new Date(year, month, 1));
  return eachDayOfInterval({ start, end });
}

export function isSameDateString(date1: string, date2: string): boolean {
  try {
    return isSameDay(parseISO(date1), parseISO(date2));
  } catch {
    return false;
  }
}

export function getTodayString(): string {
  return formatDate(new Date());
}

export function isFutureDate(dateString: string): boolean {
  try {
    return isFuture(parseISO(dateString)) && !isToday(parseISO(dateString));
  } catch {
    return false;
  }
}

export function getDateFromString(dateString: string): Date {
  return parseISO(dateString);
}

export function getDaysDifference(date1: string, date2: string): number {
  return differenceInDays(parseISO(date1), parseISO(date2));
}

export function getNextDate(dateString: string): string {
  return formatDate(addDays(parseISO(dateString), 1));
}

export function getPreviousDate(dateString: string): string {
  return formatDate(addDays(parseISO(dateString), -1));
}

export function getLastNMonths(
  n: number,
): Array<{ year: number; month: number; label: string }> {
  const result = [];
  for (let i = n - 1; i >= 0; i--) {
    const date = subMonths(new Date(), i);
    result.push({
      year: date.getFullYear(),
      month: date.getMonth(),
      label: format(date, "MMM"),
    });
  }
  return result;
}

export function getMonthYear(year: number, month: number): string {
  return format(new Date(year, month, 1), "MMMM yyyy");
}

export function getShortMonthYear(year: number, month: number): string {
  return format(new Date(year, month, 1), "MMM yyyy");
}

export function getCurrentMonth(): { year: number; month: number } {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth(),
  };
}

export function getPreviousMonth(
  year: number,
  month: number,
): { year: number; month: number } {
  const date = subMonths(new Date(year, month, 1), 1);
  return {
    year: date.getFullYear(),
    month: date.getMonth(),
  };
}

export function getNextMonth(
  year: number,
  month: number,
): { year: number; month: number } {
  const date = new Date(year, month + 1, 1);
  return {
    year: date.getFullYear(),
    month: date.getMonth(),
  };
}
