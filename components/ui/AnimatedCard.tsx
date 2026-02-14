import React from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { Animated } from "react-native";
import { COLORS } from "../../utils/constants";

interface AnimatedCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  animatedStyle?: any;
}

export function AnimatedCard({
  children,
  style,
  animatedStyle,
}: AnimatedCardProps) {
  return (
    <Animated.View style={[styles.card, style, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10,
  },
});
