import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { signUp } from "../@api/auth";
import { useAuthStore } from "../store/useAuthStore";
import { useCookStore } from "../store/useCookStore";
import { useWalletStore } from "../store/useWalletStore";
import { AnimatedCard } from "../components/ui/AnimatedCard";
import { GradientButton } from "../components/ui/GradientButton";
import { useAnimatedEntry } from "../hooks/useAnimatedEntry";
import { COLORS } from "../utils/constants";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const fetchAndSetCookEntries = useCookStore(
    (state) => state.fetchAndSetCookEntries,
  );
  const fetchAndSetTransactions = useWalletStore(
    (state) => state.fetchAndSetTransactions,
  );

  const cardStyle = useAnimatedEntry(0);
  const handleSignUp = async () => {
    setError("");
    const { data, error } = await signUp(email, password);
    if (error) {
      setError(error.message);
      return;
    }
    setUser(data.user);
    // Always get the latest user state after sign up
    const user = data.user;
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
  };

  return (
    <View style={styles.container}>
      <AnimatedCard animatedStyle={cardStyle} style={styles.card}>
        <Text style={styles.title}>Sign Up</Text>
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
          title="Sign Up"
          onPress={handleSignUp}
          style={styles.button}
        />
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
