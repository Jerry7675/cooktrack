import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { MonthHeader } from "./MonthHeader";
import { DayCell } from "./DayCell";
import { COLORS } from "../../utils/constants";
import {
  getMonthDays,
  formatDate,
  getTodayString,
  isFutureDate,
  getMonthYear,
  getPreviousMonth,
  getNextMonth,
  getCurrentMonth,
} from "../../utils/dateHelpers";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface CookCalendarProps {
  cookedDates: string[];
  delayedDates?: string[];
  onDayPress: (date: string) => void;
}

export function CookCalendar({
  cookedDates,
  delayedDates = [],
  onDayPress,
}: CookCalendarProps) {
  const currentMonth = getCurrentMonth();
  const [selectedMonth, setSelectedMonth] = useState(currentMonth.month);
  const [selectedYear, setSelectedYear] = useState(currentMonth.year);

  const days = getMonthDays(selectedYear, selectedMonth);
  const today = getTodayString();
  const monthYearLabel = getMonthYear(selectedYear, selectedMonth);

  const handlePrevious = () => {
    const prev = getPreviousMonth(selectedYear, selectedMonth);
    setSelectedYear(prev.year);
    setSelectedMonth(prev.month);
  };

  const handleNext = () => {
    const next = getNextMonth(selectedYear, selectedMonth);
    setSelectedYear(next.year);
    setSelectedMonth(next.month);
  };

  // Calculate padding for the first week to align with weekday
  const firstDayOfMonth = days[0];
  const firstDayWeekday = firstDayOfMonth.getDay(); // 0 = Sunday
  // Convert to Monday-based (0 = Monday, 6 = Sunday)
  const paddingDays = firstDayWeekday === 0 ? 6 : firstDayWeekday - 1;

  return (
    <View style={styles.container}>
      <MonthHeader
        monthYearLabel={monthYearLabel}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />

      {/* Weekday headers */}
      <View style={styles.weekdaysContainer}>
        {WEEKDAYS.map((day) => (
          <View key={day} style={styles.weekdayCell}>
            <Text style={styles.weekdayText}>{day}</Text>
          </View>
        ))}
      </View>

      {/* Days grid */}
      <View style={styles.daysContainer}>
        {/* Empty cells for padding */}
        {Array.from({ length: paddingDays }).map((_, index) => (
          <View key={`padding-${index}`} style={styles.emptyCell} />
        ))}

        {/* Actual day cells */}
        {days.map((day) => {
          const dateString = formatDate(day);
          const isCooked = cookedDates.includes(dateString);
          const isDelayed = delayedDates.includes(dateString);
          const isToday = dateString === today;
          const isFuture = isFutureDate(dateString);

          return (
            <DayCell
              key={dateString}
              date={day}
              isCooked={isCooked}
              isDelayed={isDelayed}
              isToday={isToday}
              isFuture={isFuture}
              onPress={() => onDayPress(dateString)}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  weekdaysContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 8,
  },
  weekdayCell: {
    width: 40,
    alignItems: "center",
    margin: 4,
  },
  weekdayText: {
    fontSize: 12,
    fontFamily: "DMSans_700Bold",
    color: COLORS.textSecondary,
  },
  daysContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  emptyCell: {
    width: 40,
    height: 40,
    margin: 4,
  },
});
