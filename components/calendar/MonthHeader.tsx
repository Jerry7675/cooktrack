import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS } from "../../utils/constants";
import { useHaptic } from "../../hooks/useHaptic";

interface MonthHeaderProps {
  month: number;
  year: number;
  onPrevious: () => void;
  onNext: () => void;
  monthYearLabel: string;
}

export function MonthHeader({
  monthYearLabel,
  onPrevious,
  onNext,
}: MonthHeaderProps) {
  const haptic = useHaptic();

  const handlePrevious = () => {
    haptic.light();
    onPrevious();
  };

  const handleNext = () => {
    haptic.light();
    onNext();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handlePrevious} style={styles.button}>
        <Feather name="chevron-left" size={24} color={COLORS.textPrimary} />
      </TouchableOpacity>

      <Text style={styles.monthText}>{monthYearLabel}</Text>

      <TouchableOpacity onPress={handleNext} style={styles.button}>
        <Feather name="chevron-right" size={24} color={COLORS.textPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  monthText: {
    fontSize: 20,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
  },
  button: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: COLORS.surface2,
  },
});
