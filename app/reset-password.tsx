import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { GradientButton } from "../components/ui/GradientButton";
import { AnimatedCard } from "../components/ui/AnimatedCard";
import { useAnimatedEntry } from "../hooks/useAnimatedEntry";
import { COLORS } from "../utils/constants";
import { supabase } from "../@api/supabaseClient";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();
  const cardStyle = useAnimatedEntry(0);

  const handleReset = async () => {
    setError("");
    setSuccess("");
    if (!password || !confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) setError(error.message);
    else {
      setSuccess("Password updated! You can now log in.");
      setTimeout(() => router.replace("/login"), 2000);
    }
  };

  return (
    <View style={styles.container}>
      <AnimatedCard animatedStyle={cardStyle} style={styles.card}>
        <Text style={styles.title}>Reset Password</Text>
        <TextInput
          style={styles.input}
          placeholder="New Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor={COLORS.textSecondary}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          placeholderTextColor={COLORS.textSecondary}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {success ? <Text style={styles.success}>{success}</Text> : null}
        <GradientButton
          title="Update Password"
          onPress={handleReset}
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
  success: {
    color: COLORS.accent,
    marginBottom: 8,
    textAlign: "center",
    fontFamily: "DMSans_400Regular",
  },
  button: {
    marginTop: 8,
  },
});
