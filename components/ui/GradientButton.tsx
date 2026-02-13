import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Animated } from "react-native";
import { COLORS } from "../../utils/constants";
import { useHaptic } from "../../hooks/useHaptic";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  gradientColors?: string[];
}

export function GradientButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  style,
  gradientColors = [COLORS.primary, "#FF8C42"],
}: GradientButtonProps) {
  const scale = React.useRef(new Animated.Value(1)).current;
  const haptic = useHaptic();

  const animatedStyle = {
    transform: [{ scale }],
  };

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      friction: 5,
      tension: 80,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
      tension: 80,
    }).start();
  };

  const handlePress = () => {
    if (!disabled && !loading) {
      haptic.medium();
      onPress();
    }
  };

  return (
    <AnimatedTouchable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled || loading}
      style={[
        styles.container,
        style,
        // @ts-ignore: AnimatedTouchable expects animated style prop
        animatedStyle,
      ]}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={disabled ? [COLORS.surface2, COLORS.surface2] : gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.textPrimary} />
        ) : (
          <Text style={styles.text}>{title}</Text>
        )}
      </LinearGradient>
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  gradient: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontFamily: "Syne_700Bold",
    letterSpacing: 0.5,
  },
});
