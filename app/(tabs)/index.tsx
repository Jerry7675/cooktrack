import React, { useEffect } from "react";
import { StyleSheet, ScrollView, View, Text } from "react-native";
import { Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { AnimatedCard } from "../../components/ui/AnimatedCard";
import { GradientButton } from "../../components/ui/GradientButton";
import { StatBadge } from "../../components/ui/StatBadge";
import { useCookStore } from "../../store/useCookStore";
import { useWalletStore } from "../../store/useWalletStore";
import { useAnimatedEntry } from "../../hooks/useAnimatedEntry";
import { COLORS } from "../../utils/constants";
import {
  getCurrentMonth,
  formatDisplayDate,
  getTodayString,
} from "../../utils/dateHelpers";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { getWeekDayCooks } from "../../utils/calculations";

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const animatedValue = React.useRef(new Animated.Value(0)).current;
  const [display, setDisplay] = React.useState(`${prefix}0${suffix}`);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [value, animatedValue]);

  useEffect(() => {
    const id = animatedValue.addListener(({ value: v }) => {
      setDisplay(`${prefix}${Math.floor(v)}${suffix}`);
    });
    return () => animatedValue.removeListener(id);
  }, [animatedValue, prefix, suffix]);

  return <Text style={styles.earningsValue}>{display}</Text>;
}

export default function HomeScreen() {
  const router = useRouter();
  const entries = useCookStore((state) => state.entries);
  const isDateCooked = useCookStore((state) => state.isDateCooked);
  const getCurrentStreak = useCookStore((state) => state.getCurrentStreak);
  const getTotalCooked = useCookStore((state) => state.getTotalCooked);
  const getRecentEntries = useCookStore((state) => state.getRecentEntries);
  const getMonthlyTotal = useWalletStore((state) => state.getMonthlyTotal);

  const card1Style = useAnimatedEntry(0);
  const card2Style = useAnimatedEntry(100);
  const card3Style = useAnimatedEntry(200);
  const card4Style = useAnimatedEntry(300);

  const currentMonth = getCurrentMonth();
  const monthEarnings = getMonthlyTotal(currentMonth.year, currentMonth.month);
  const currentStreak = getCurrentStreak();
  const totalCooked = getTotalCooked();
  const recentEntries = getRecentEntries(5);
  const todayCooked = isDateCooked(getTodayString());
  const weekCooks = getWeekDayCooks(entries);
  const thisWeekCount = weekCooks.filter((c) => c === 1).length;

  const handleMarkToday = () => {
    router.push({
      pathname: "/modal/verify-cook",
      params: { date: getTodayString() },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>Hello! 👋</Text>
          <Text style={styles.date}>{formatDisplayDate(new Date())}</Text>
        </View>

        {/* Earnings Card */}
        <AnimatedCard style={styles.earningsCard} animatedStyle={card1Style}>
          <LinearGradient
            colors={[COLORS.surface, COLORS.surface2]}
            style={styles.earningsGradient}
          >
            <View style={styles.earningsHeader}>
              <Feather name="trending-up" size={24} color={COLORS.secondary} />
              <Text style={styles.earningsLabel}>This Month</Text>
            </View>
            <AnimatedCounter value={monthEarnings} prefix="R" />
            <Text style={styles.earningsSubtext}>Total Earnings</Text>
          </LinearGradient>
        </AnimatedCard>

        {/* Streak Tracker */}
        <AnimatedCard style={styles.streakCard} animatedStyle={card2Style}>
          <View style={styles.streakContent}>
            <View style={styles.streakIconContainer}>
              <Text style={styles.streakIcon}>🔥</Text>
            </View>
            <View style={styles.streakInfo}>
              <Text style={styles.streakValue}>{currentStreak} Days</Text>
              <Text style={styles.streakLabel}>Current Streak</Text>
            </View>
          </View>
        </AnimatedCard>

        {/* Quick Stats */}
        <Animated.View style={[styles.quickStatsContainer, card3Style]}>
          <StatBadge
            label={todayCooked ? "Cooked ✓" : "Not Yet"}
            value={todayCooked ? "✓" : "—"}
            icon={<Feather name="calendar" size={24} color={COLORS.primary} />}
          />
          <StatBadge
            label="This Week"
            value={thisWeekCount}
            icon={<Feather name="activity" size={24} color={COLORS.accent} />}
          />
          <StatBadge
            label="All Time"
            value={totalCooked}
            icon={<Feather name="award" size={24} color={COLORS.secondary} />}
          />
        </Animated.View>

        {/* Mark Today Button */}
        {!todayCooked && (
          <Animated.View style={card4Style}>
            <GradientButton
              title="Mark Today as Cooked"
              onPress={handleMarkToday}
              style={styles.markButton}
            />
          </Animated.View>
        )}

        {/* Recent Activity */}
        {recentEntries.length > 0 && (
          <AnimatedCard style={styles.activityCard} animatedStyle={card4Style}>
            <Text style={styles.activityTitle}>Recent Activity</Text>
            {recentEntries.map((entry, index) => (
              <View key={entry.id} style={styles.activityItem}>
                <View style={styles.activityDot} />
                <View style={styles.activityInfo}>
                  <Text style={styles.activityDate}>
                    {formatDisplayDate(new Date(entry.date))}
                  </Text>
                  <Text style={styles.activityAmount}>+R{entry.amount}</Text>
                </View>
              </View>
            ))}
          </AnimatedCard>
        )}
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
  greetingContainer: {
    marginBottom: 8,
  },
  greeting: {
    fontSize: 32,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
  },
  date: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  earningsCard: {
    padding: 0,
    overflow: "hidden",
  },
  earningsGradient: {
    padding: 24,
  },
  earningsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  earningsLabel: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
  earningsValue: {
    fontSize: 48,
    fontFamily: "Syne_700Bold",
    color: COLORS.secondary,
    marginBottom: 4,
  },
  earningsSubtext: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
  streakCard: {
    padding: 20,
  },
  streakContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  streakIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  streakIcon: {
    fontSize: 32,
  },
  streakInfo: {
    flex: 1,
  },
  streakValue: {
    fontSize: 28,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
  },
  streakLabel: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
  quickStatsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  markButton: {
    marginVertical: 8,
  },
  activityCard: {
    marginTop: 8,
  },
  activityTitle: {
    fontSize: 18,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  activityDate: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textPrimary,
  },
  activityAmount: {
    fontSize: 14,
    fontFamily: "Syne_700Bold",
    color: COLORS.secondary,
  },
});
