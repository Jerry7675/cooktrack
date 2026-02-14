import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { resetPassword } from "../@api/auth";
import { useRouter } from "expo-router";
import { useAuthStore } from "../store/useAuthStore";
import { AnimatedCard } from "../components/ui/AnimatedCard";
import { GradientButton } from "../components/ui/GradientButton";
import { useAnimatedEntry } from "../hooks/useAnimatedEntry";
import { COLORS } from "../utils/constants";
import { useCookStore } from "../store/useCookStore";
import { useWalletStore } from "../store/useWalletStore";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMsg, setForgotMsg] = useState("");
  const router = useRouter();
  const signIn = useAuthStore((state) => state.signIn);
  const fetchAndSetCookEntries = useCookStore(
    (state) => state.fetchAndSetCookEntries,
  );
  const fetchAndSetTransactions = useWalletStore(
    (state) => state.fetchAndSetTransactions,
  );

  const cardStyle = useAnimatedEntry(0);
  const handleLogin = async () => {
    setError("");
    const success = await signIn(email, password);
    if (success) {
      // Always get the latest user state after sign in
      const user = useAuthStore.getState().user;
      if (user?.id) {
        try {
          await fetchAndSetCookEntries(user.id);
        } catch (e) {
          // Optionally log or handle fetch error
        }
        try {
          await fetchAndSetTransactions(user.id);
        } catch (e) {
          // Optionally log or handle fetch error
        }
      }
      router.replace("/(tabs)");
    } else {
      setError("Invalid credentials or network error.");
    }
  };

  const handleForgotPassword = async () => {
    setForgotMsg("");
    if (!forgotEmail) {
      setForgotMsg("Please enter your email.");
      return;
    }
    const { error } = await resetPassword(forgotEmail);
    if (error) setForgotMsg(error.message);
    else
      setForgotMsg(
        "Password reset email sent! Please check your inbox and follow the link to set a new password. After resetting, return here to log in.",
      );
  };

  return (
    <View style={styles.container}>
      <AnimatedCard animatedStyle={cardStyle} style={styles.card}>
        <Text style={styles.title}>Login</Text>
        {showForgot ? (
          <>
            <Text style={styles.subtitle}>Forgot Password</Text>
            {forgotMsg && forgotMsg.startsWith("Password reset email sent") ? (
              <>
                <Text style={styles.success}>{forgotMsg}</Text>
                <GradientButton
                  title="Back to Login"
                  onPress={() => setShowForgot(false)}
                  style={styles.button}
                />
              </>
            ) : (
              <>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  value={forgotEmail}
                  onChangeText={setForgotEmail}
                  autoCapitalize="none"
                  placeholderTextColor={COLORS.textSecondary}
                />
                {forgotMsg ? (
                  <Text style={styles.error}>{forgotMsg}</Text>
                ) : null}
                <GradientButton
                  title="Send Reset Email"
                  onPress={handleForgotPassword}
                  style={styles.button}
                />
                <TouchableOpacity onPress={() => setShowForgot(false)}>
                  <Text style={styles.link}>Back to Login</Text>
                </TouchableOpacity>
              </>
            )}
          </>
        ) : (
          <>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              placeholderTextColor={COLORS.textSecondary}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor={COLORS.textSecondary}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <GradientButton
              title="Login"
              onPress={handleLogin}
              style={styles.button}
            />
            <TouchableOpacity onPress={() => router.push("/signin")}>
              <Text style={styles.link}>Don't have an account? Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowForgot(true)}>
              <Text style={styles.link}>Forgot Password?</Text>
            </TouchableOpacity>
          </>
        )}
      </AnimatedCard>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: 20,
  },
  success: {
    color: COLORS.accent,
    marginBottom: 8,
    textAlign: "center",
    fontFamily: "DMSans_400Regular",
  },
  subtitle: {
    fontSize: 18,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 12,
    textAlign: "center",
  },
  link: {
    color: COLORS.primary,
    fontFamily: "DMSans_400Regular",
    textAlign: "center",
    marginTop: 8,
    textDecorationLine: "underline",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
    paddingVertical: 32,
    paddingHorizontal: 24,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: "Syne_700Bold",
    color: COLORS.primary,
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface2,
    color: COLORS.textPrimary,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    fontSize: 16,
    fontFamily: "DMSans_400Regular",
  },
  error: {
    color: COLORS.danger,
    marginBottom: 8,
    textAlign: "center",
    fontFamily: "DMSans_400Regular",
  },
  button: {
    marginTop: 8,
  },
});
