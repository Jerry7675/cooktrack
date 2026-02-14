import React from "react";
import { StyleSheet, ScrollView, View, Text } from "react-native";
import { Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { CookCalendar } from "../../components/calendar/CookCalendar";
import { AnimatedCard } from "../../components/ui/AnimatedCard";
import { useCookStore } from "../../store/useCookStore";
import { useWalletStore } from "../../store/useWalletStore";
import { useAnimatedEntry } from "../../hooks/useAnimatedEntry";
import { COLORS } from "../../utils/constants";
import { getCurrentMonth } from "../../utils/dateHelpers";
import { useAuthStore } from "../../store/useAuthStore";
import { calculateMonthCookRate } from "../../utils/calculations";

export default function CalendarScreen() {
  const router = useRouter();
  const entries = useCookStore((state) => state.entries);
  const isDateCooked = useCookStore((state) => state.isDateCooked);
  const getMonthEntries = useCookStore((state) => state.getMonthEntries);
  const getMonthlyTotal = useWalletStore((state) => state.getMonthlyTotal);
  const addCookEntry = useCookStore((state) => state.addCookEntry);
  const addEarning = useWalletStore((state) => state.addEarning);
  const ratePerCook = useWalletStore((state) => state.ratePerCook);
  const user = useAuthStore((state) => state.user);

  const card1Style = useAnimatedEntry(0);
  const card2Style = useAnimatedEntry(100);

  // Separate cooked and delayed dates
  const cookedDates = entries
    .filter((e) => e.type === "normal")
    .map((entry) => entry.date);
  const delayedDates = entries
    .filter((e) => e.type === "delayed")
    .map((entry) => entry.date);

  const handleDayPress = (date: string) => {
    if (isDateCooked(date)) {
      return;
    }
    const today = new Date();
    const pressed = new Date(date);
    const isDelayed =
      pressed <
      new Date(today.getFullYear(), today.getMonth(), today.getDate());
    // Always require verification, pass delayed flag if past date
    router.push({
      pathname: "/modal/verify-cook",
      params: { date, delayed: isDelayed ? "1" : undefined },
    });
  };

  const currentMonth = getCurrentMonth();
  const monthEntries = getMonthEntries(currentMonth.year, currentMonth.month);
  const monthEarnings = getMonthlyTotal(currentMonth.year, currentMonth.month);
  const cookRate = calculateMonthCookRate(
    entries,
    currentMonth.year,
    currentMonth.month,
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Calendar</Text>

        <Animated.View style={card1Style}>
          <CookCalendar
            cookedDates={cookedDates}
            delayedDates={delayedDates}
            onDayPress={handleDayPress}
          />
        </Animated.View>

        {/* Monthly Summary */}
        <AnimatedCard style={styles.summaryCard} animatedStyle={card2Style}>
          <Text style={styles.summaryTitle}>This Month</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{monthEntries.length}</Text>
              <Text style={styles.summaryLabel}>Days Cooked</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryValue, { color: COLORS.secondary }]}>
                R{monthEarnings}
              </Text>
              <Text style={styles.summaryLabel}>Earned</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{cookRate}%</Text>
              <Text style={styles.summaryLabel}>Cook Rate</Text>
            </View>
          </View>
        </AnimatedCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  summaryCard: {
    marginTop: 24,
    borderRadius: 16,
    backgroundColor: COLORS.surface2,
    padding: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  summaryItem: {
    flex: 1,
    alignItems: "center",
  },
  summaryValue: {
    fontSize: 24,
    fontFamily: "Syne_700Bold",
    color: COLORS.primary,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },
});
