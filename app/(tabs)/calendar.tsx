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
import { calculateMonthCookRate } from "../../utils/calculations";

export default function CalendarScreen() {
  const router = useRouter();
  const entries = useCookStore((state) => state.entries);
  const isDateCooked = useCookStore((state) => state.isDateCooked);
  const getMonthEntries = useCookStore((state) => state.getMonthEntries);
  const getMonthlyTotal = useWalletStore((state) => state.getMonthlyTotal);

  const card1Style = useAnimatedEntry(0);
  const card2Style = useAnimatedEntry(100);

  const cookedDates = entries.map((entry) => entry.date);

  const handleDayPress = (date: string) => {
    if (isDateCooked(date)) {
      // Show a toast or details about the cooked entry
      return;
    }
    // Open verify cook modal
    router.push({
      pathname: "/modal/verify-cook",
      params: { date },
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
          <CookCalendar cookedDates={cookedDates} onDayPress={handleDayPress} />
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
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 32,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  summaryCard: {
    marginTop: 16,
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
