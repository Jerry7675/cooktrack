import React from "react";
import { StyleSheet, ScrollView, View, Text } from "react-native";
import { Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { AnimatedCard } from "../../components/ui/AnimatedCard";
import { GradientButton } from "../../components/ui/GradientButton";
import { useWalletStore } from "../../store/useWalletStore";
import { useAnimatedEntry } from "../../hooks/useAnimatedEntry";
import { COLORS } from "../../utils/constants";
import { formatDisplayDate } from "../../utils/dateHelpers";
import { Feather } from "@expo/vector-icons";

export default function WalletScreen() {
  const router = useRouter();
  const balance = useWalletStore((state) => state.balance);
  const transactions = useWalletStore((state) => state.transactions);
  const ratePerCook = useWalletStore((state) => state.ratePerCook);

  const card1Style = useAnimatedEntry(0);
  const card2Style = useAnimatedEntry(100);

  const handleCashOut = () => {
    if (balance > 0) {
      router.push("/modal/cashout");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Wallet</Text>

        {/* Wallet Card */}
        <Animated.View style={card1Style}>
          <View style={styles.walletCard}>
            <LinearGradient
              colors={["rgba(255,209,102,0.1)", "rgba(255,107,53,0.1)"]}
              style={styles.walletGradient}
            >
              <View style={styles.walletBorder}>
                <View style={styles.walletContent}>
                  <Text style={styles.balanceLabel}>Available Balance</Text>
                  <Text style={styles.balanceValue}>Rs.{balance}</Text>
                  <Text style={styles.rateText}>Rs.{ratePerCook} per cook</Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        </Animated.View>

        {/* Cash Out Button */}
        <Animated.View style={card1Style}>
          <GradientButton
            title={balance > 0 ? "Cash Out" : "No Balance to Cash Out"}
            onPress={handleCashOut}
            disabled={balance <= 0}
            gradientColors={[COLORS.secondary, "#FFE699"]}
            style={styles.cashOutButton}
          />
        </Animated.View>

        {/* Transaction History */}
        <AnimatedCard
          style={styles.transactionsCard}
          animatedStyle={card2Style}
        >
          <Text style={styles.transactionsTitle}>Transaction History</Text>

          {transactions.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="inbox" size={48} color={COLORS.textSecondary} />
              <Text style={styles.emptyText}>No transactions yet</Text>
              <Text style={styles.emptySubtext}>
                Mark your first cook to get started!
              </Text>
            </View>
          ) : (
            <View style={styles.transactionsList}>
              {transactions.map((transaction, index) => (
                <View
                  key={transaction.id}
                  style={[
                    styles.transactionItem,
                    index === transactions.length - 1 &&
                      styles.transactionItemLast,
                  ]}
                >
                  <View style={styles.transactionIcon}>
                    {transaction.type === "cook" ? (
                      <Feather
                        name="plus-circle"
                        size={24}
                        color={COLORS.accent}
                      />
                    ) : (
                      <Feather
                        name="arrow-up-circle"
                        size={24}
                        color={COLORS.danger}
                      />
                    )}
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionType}>
                      {transaction.type === "cook"
                        ? "Cook Verified"
                        : "Cash Out"}
                    </Text>
                    <Text style={styles.transactionDate}>
                      {formatDisplayDate(new Date(transaction.date))}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.transactionAmount,
                      transaction.type === "cook"
                        ? styles.transactionAmountPositive
                        : styles.transactionAmountNegative,
                    ]}
                  >
                    {transaction.type === "cook" ? "+" : ""}R
                    {Math.abs(transaction.amount)}
                  </Text>
                </View>
              ))}
            </View>
          )}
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
  walletCard: {
    borderRadius: 20,
    overflow: "hidden",
  },
  walletGradient: {
    padding: 2,
  },
  walletBorder: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,209,102,0.3)",
    overflow: "hidden",
  },
  walletContent: {
    padding: 32,
    alignItems: "center",
    backgroundColor: "rgba(19,19,26,0.95)",
  },
  balanceLabel: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  balanceValue: {
    fontSize: 48,
    fontFamily: "Syne_700Bold",
    color: COLORS.secondary,
    marginBottom: 8,
  },
  rateText: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
  cashOutButton: {
    marginTop: 8,
  },
  transactionsCard: {
    marginTop: 8,
  },
  transactionsTitle: {
    fontSize: 20,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: "Syne_700Bold",
    color: COLORS.textSecondary,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  transactionsList: {
    gap: 0,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  transactionItemLast: {
    borderBottomWidth: 0,
  },
  transactionIcon: {
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionType: {
    fontSize: 14,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
  transactionAmount: {
    fontSize: 16,
    fontFamily: "Syne_700Bold",
  },
  transactionAmountPositive: {
    color: COLORS.accent,
  },
  transactionAmountNegative: {
    color: COLORS.danger,
  },
});
