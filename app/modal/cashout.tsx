import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { CodeInput } from "../../components/ui/CodeInput";
import { useWalletStore } from "../../store/useWalletStore";
import { useCodeValidator } from "../../hooks/useCodeValidator";
import { useCodeStore } from "../../store/useCodeStore";
import { COLORS } from "../../utils/constants";
import { Feather } from "@expo/vector-icons";

export default function CashOutModal() {
  const router = useRouter();

  const [code, setCode] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const balance = useWalletStore((state) => state.balance);
  const cashOut = useWalletStore((state) => state.cashOut);
  const timeRemaining = useCodeStore((state) => state.timeRemaining);
  const updateTimeRemaining = useCodeStore(
    (state) => state.updateTimeRemaining,
  );

  const { validate, isValidating, error, clearError } = useCodeValidator();

  useEffect(() => {
    const interval = setInterval(() => {
      updateTimeRemaining();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleCodeComplete = async (enteredCode: string) => {
    setCode(enteredCode);
    clearError();

    const isValid = await validate(enteredCode);

    if (isValid) {
      // Process cash out
      cashOut();

      setShowSuccess(true);

      // Close modal after success animation
      setTimeout(() => {
        router.back();
      }, 2000);
    } else {
      // Reset code input on error
      setCode("");
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.closeButton}
          >
            <Feather name="x" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Cash Out</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Balance Display */}
        <View style={styles.balanceContainer}>
          <Feather name="dollar-sign" size={48} color={COLORS.secondary} />
          <Text style={styles.balanceLabel}>Cash Out Amount</Text>
          <Text style={styles.balanceValue}>Rs.{balance}</Text>
        </View>

        {/* Warning */}
        <View style={styles.warningContainer}>
          <Feather name="alert-triangle" size={16} color={COLORS.danger} />
          <Text style={styles.warningText}>
            This will reset your balance to Rs. 0 Enter verification code to
            confirm.
          </Text>
        </View>

        {/* Instructions */}
        <Text style={styles.instructions}>
          Enter the 6-digit verification code to confirm cash out
        </Text>

        {/* Code Input */}
        <View style={styles.codeInputContainer}>
          <CodeInput
            onComplete={handleCodeComplete}
            error={!!error}
            success={showSuccess}
          />
        </View>

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Feather name="alert-circle" size={16} color={COLORS.danger} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Success Message */}
        {showSuccess && (
          <View style={styles.successContainer}>
            <Feather name="check-circle" size={64} color={COLORS.accent} />
            <Text style={styles.successText}>Cash Out Successful!</Text>
            <Text style={styles.successSubtext}>R{balance} withdrawn</Text>
          </View>
        )}

        {/* Countdown Timer */}
        {!showSuccess && (
          <View style={styles.timerContainer}>
            <Text style={styles.timerLabel}>Code refreshes in</Text>
            <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
  },
  balanceContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  balanceLabel: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
    marginTop: 16,
    marginBottom: 8,
  },
  balanceValue: {
    fontSize: 48,
    fontFamily: "Syne_700Bold",
    color: COLORS.secondary,
  },
  warningContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    backgroundColor: COLORS.surface2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.danger,
    marginBottom: 24,
  },
  warningText: {
    flex: 1,
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: COLORS.danger,
  },
  instructions: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  codeInputContainer: {
    marginBottom: 24,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 12,
    backgroundColor: COLORS.surface2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.danger,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: COLORS.danger,
  },
  successContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  successText: {
    fontSize: 24,
    fontFamily: "Syne_700Bold",
    color: COLORS.accent,
    marginTop: 16,
  },
  successSubtext: {
    fontSize: 16,
    fontFamily: "DMSans_400Regular",
    color: COLORS.secondary,
    marginTop: 8,
  },
  timerContainer: {
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 24,
  },
  timerLabel: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  timerText: {
    fontSize: 32,
    fontFamily: "Syne_700Bold",
    color: COLORS.primary,
  },
});
