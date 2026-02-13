import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Animated, Easing } from "react-native";
import { COLORS } from "../../utils/constants";
import { useHaptic } from "../../hooks/useHaptic";
import { Feather } from "@expo/vector-icons";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface DayCellProps {
  date: Date;
  isCooked: boolean;
  isToday: boolean;
  isFuture: boolean;
  onPress: () => void;
}

export function DayCell({
  date,
  isCooked,
  isToday,
  isFuture,
  onPress,
}: DayCellProps) {
  const scale = React.useRef(new Animated.Value(1)).current;
  const haptic = useHaptic();

  const animatedStyle = {
    transform: [{ scale }],
  };

  useEffect(() => {
    if (isCooked) {
      Animated.sequence([
        Animated.spring(scale, {
          toValue: 0.8,
          useNativeDriver: true,
          friction: 5,
          tension: 80,
        }),
        Animated.spring(scale, {
          toValue: 1.1,
          useNativeDriver: true,
          friction: 4,
          tension: 80,
        }),
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 5,
          tension: 80,
        }),
      ]).start();
    }
  }, [isCooked, scale]);

  const handlePress = () => {
    if (!isFuture) {
      haptic.light();
      Animated.sequence([
        Animated.spring(scale, {
          toValue: 0.9,
          useNativeDriver: true,
          friction: 5,
          tension: 80,
        }),
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 5,
          tension: 80,
        }),
      ]).start();
      onPress();
    }
  };

  const dayNumber = date.getDate();

  return (
    <AnimatedTouchable
      onPress={handlePress}
      disabled={isFuture}
      style={[styles.container, animatedStyle]}
      activeOpacity={0.7}
    >
      <Animated.View
        style={[
          styles.cell,
          isCooked && styles.cookedCell,
          isToday && !isCooked && styles.todayCell,
          isFuture && styles.futureCell,
        ]}
      >
        <Text
          style={[
            styles.dayText,
            isCooked && styles.cookedText,
            isFuture && styles.futureText,
            isToday && !isCooked && styles.todayText,
          ]}
        >
          {dayNumber}
        </Text>
        {isCooked && (
          <Feather
            name="check"
            size={14}
            color={COLORS.textPrimary}
            style={styles.checkIcon}
          />
        )}
      </Animated.View>
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    margin: 4,
  },
  cell: {
    flex: 1,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "transparent",
  },
  cookedCell: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  todayCell: {
    borderColor: COLORS.accent,
    borderWidth: 2,
  },
  futureCell: {
    opacity: 0.3,
  },
  dayText: {
    fontSize: 14,
    fontFamily: "DMSans_700Bold",
    color: COLORS.textPrimary,
  },
  cookedText: {
    color: COLORS.textPrimary,
  },
  todayText: {
    color: COLORS.accent,
  },
  futureText: {
    color: COLORS.textSecondary,
  },
  checkIcon: {
    position: "absolute",
    bottom: 2,
    right: 2,
  },
});
