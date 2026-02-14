import React from "react";
import { StyleSheet, ScrollView, View, Text, Dimensions } from "react-native";
import { Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AnimatedCard } from "../../components/ui/AnimatedCard";
import { StatBadge } from "../../components/ui/StatBadge";
import { useCookStore } from "../../store/useCookStore";
import { useWalletStore } from "../../store/useWalletStore";
import { useAnimatedEntry } from "../../hooks/useAnimatedEntry";
import { COLORS } from "../../utils/constants";
import { getLastNMonths, getCurrentMonth } from "../../utils/dateHelpers";
import {
  getWeekDayCooks,
  calculateMonthCookRate,
} from "../../utils/calculations";
import { Feather } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const chartWidth = width - 80;

export default function StatsScreen() {
  const entries = useCookStore((state) => state.entries);
  const getTotalCooked = useCookStore((state) => state.getTotalCooked);
  const getBestStreak = useCookStore((state) => state.getBestStreak);
  const getMonthlyTotal = useWalletStore((state) => state.getMonthlyTotal);
  const getAllTimeEarnings = useWalletStore(
    (state) => state.getAllTimeEarnings,
  );

  const card1Style = useAnimatedEntry(0);
  const card2Style = useAnimatedEntry(100);
  const card3Style = useAnimatedEntry(200);
  const card4Style = useAnimatedEntry(300);

  const totalCooked = getTotalCooked();
  const allTimeEarnings = getAllTimeEarnings();
  const bestStreak = getBestStreak();

  const weekCooks = getWeekDayCooks(entries);
  const last6Months = getLastNMonths(6);
  const monthlyEarnings = last6Months.map(({ year, month }) => ({
    label:
      getLastNMonths(6).find((m) => m.year === year && m.month === month)
        ?.label || "",
    value: getMonthlyTotal(year, month),
  }));

  const currentMonth = getCurrentMonth();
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
        <Text style={styles.title}>Analytics</Text>

        {/* Summary Stats */}
        <Animated.View style={[styles.statsRow, card1Style]}>
          <StatBadge
            label="Total Cooked"
            value={totalCooked}
            icon={<Feather name="award" size={24} color={COLORS.primary} />}
          />
          <StatBadge
            label="All Time"
            value={`Rs.${allTimeEarnings}`}
            icon={
              <Feather name="dollar-sign" size={24} color={COLORS.secondary} />
            }
          />
        </Animated.View>

        <Animated.View style={[styles.statsRow, card1Style]}>
          <StatBadge
            label="Best Streak"
            value={`${bestStreak} 🔥`}
            icon={
              <Feather name="trending-up" size={24} color={COLORS.accent} />
            }
          />
        </Animated.View>

        {/* Weekly Bar Chart */}
        <AnimatedCard style={styles.chartCard} animatedStyle={card2Style}>
          <Text style={styles.chartTitle}>This Week</Text>
          <View style={styles.weekChart}>
            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
              <View key={index} style={styles.weekDayContainer}>
                <View style={styles.barContainer}>
                  <View
                    style={[
                      styles.bar,
                      weekCooks[index] === 1 && styles.barFilled,
                    ]}
                  />
                </View>
                <Text style={styles.weekDayLabel}>{day}</Text>
              </View>
            ))}
          </View>
        </AnimatedCard>

        {/* Monthly Earnings Line Chart (Simplified) */}
        <AnimatedCard style={styles.chartCard} animatedStyle={card3Style}>
          <Text style={styles.chartTitle}>Last 6 Months Earnings</Text>
          <View style={styles.monthChart}>
            {monthlyEarnings.map((item, index) => {
              const maxValue = Math.max(
                ...monthlyEarnings.map((m) => m.value),
                1,
              );
              const height = (item.value / maxValue) * 120;

              return (
                <View key={index} style={styles.monthColumn}>
                  <View style={styles.monthBarContainer}>
                    <View style={[styles.monthBar, { height: height || 2 }]} />
                  </View>
                  <Text style={styles.monthLabel}>{item.label}</Text>
                  <Text style={styles.monthValue}>R{item.value}</Text>
                </View>
              );
            })}
          </View>
        </AnimatedCard>

        {/* Cook Rate Donut  */}
        <AnimatedCard style={styles.chartCard} animatedStyle={card4Style}>
          <Text style={styles.chartTitle}>This Month Cook Rate</Text>
          <View style={styles.donutContainer}>
            <View style={styles.donutChart}>
              <View style={styles.donutInner}>
                <Text style={styles.donutValue}>{cookRate}%</Text>
                <Text style={styles.donutLabel}>Cooked</Text>
              </View>
            </View>
            <View style={styles.donutLegend}>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: COLORS.primary },
                  ]}
                />
                <Text style={styles.legendText}>Cooked</Text>
              </View>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: COLORS.surface2 },
                  ]}
                />
                <Text style={styles.legendText}>Not Cooked</Text>
              </View>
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
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  chartCard: {
    marginTop: 8,
  },
  chartTitle: {
    fontSize: 18,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 20,
  },
  weekChart: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 150,
  },
  weekDayContainer: {
    flex: 1,
    alignItems: "center",
    gap: 8,
  },
  barContainer: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  bar: {
    width: "100%",
    maxWidth: 32,
    height: 40,
    backgroundColor: COLORS.surface2,
    borderRadius: 8,
  },
  barFilled: {
    backgroundColor: COLORS.primary,
    height: 100,
  },
  weekDayLabel: {
    fontSize: 12,
    fontFamily: "DMSans_700Bold",
    color: COLORS.textSecondary,
  },
  monthChart: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 180,
  },
  monthColumn: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  monthBarContainer: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 2,
  },
  monthBar: {
    width: "100%",
    maxWidth: 40,
    backgroundColor: COLORS.secondary,
    borderRadius: 6,
    minHeight: 2,
  },
  monthLabel: {
    fontSize: 10,
    fontFamily: "DMSans_700Bold",
    color: COLORS.textSecondary,
  },
  monthValue: {
    fontSize: 10,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
  donutContainer: {
    alignItems: "center",
    gap: 24,
  },
  donutChart: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: COLORS.surface2,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 20,
    borderColor: COLORS.primary,
  },
  donutInner: {
    alignItems: "center",
  },
  donutValue: {
    fontSize: 40,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
  },
  donutLabel: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
  donutLegend: {
    flexDirection: "row",
    gap: 24,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textPrimary,
  },
});
