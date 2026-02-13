import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../utils/constants";

interface StatBadgeProps {
  label: string;
  value: string | number;
  color?: string;
  icon?: React.ReactNode;
}

export function StatBadge({
  label,
  value,
  color = COLORS.primary,
  icon,
}: StatBadgeProps) {
  return (
    <View style={styles.container}>
      {icon && <View style={styles.icon}>{icon}</View>}
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    flex: 1,
    minWidth: 100,
  },
  icon: {
    marginBottom: 8,
  },
  value: {
    fontSize: 24,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
  },
});
