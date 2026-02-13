import React, { useRef, useState, useEffect } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { Animated } from "react-native";
import { COLORS } from "../../utils/constants";

interface CodeInputProps {
  length?: number;
  onComplete: (code: string) => void;
  error?: boolean;
  success?: boolean;
}

export function CodeInput({
  length = 6,
  onComplete,
  error = false,
  success = false,
}: CodeInputProps) {
  const [code, setCode] = useState<string[]>(Array(length).fill(""));
  const [focusedIndex, setFocusedIndex] = useState(0);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const shakeX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (error) {
      Animated.sequence([
        Animated.timing(shakeX, {
          toValue: -10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeX, {
          toValue: 10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeX, {
          toValue: -10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeX, {
          toValue: 10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeX, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [error, shakeX]);

  const handleChange = (text: string, index: number) => {
    if (!/^\d*$/.test(text)) return;

    const newCode = [...code];

    if (text.length >= 1) {
      newCode[index] = text[text.length - 1];
      setCode(newCode);

      // Auto-advance to next input
      if (index < length - 1) {
        inputRefs.current[index + 1]?.focus();
        setFocusedIndex(index + 1);
      } else {
        inputRefs.current[index]?.blur();
        setFocusedIndex(-1);
      }

      // Check if code is complete
      if (newCode.every((digit) => digit !== "")) {
        onComplete(newCode.join(""));
      }
    } else {
      newCode[index] = "";
      setCode(newCode);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && code[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setFocusedIndex(index - 1);
    }
  };

  const handleFocus = (index: number) => {
    setFocusedIndex(index);
  };

  const reset = () => {
    setCode(Array(length).fill(""));
    inputRefs.current[0]?.focus();
    setFocusedIndex(0);
  };

  // Expose reset method
  useEffect(() => {
    if (error) {
      setTimeout(reset, 500);
    }
  }, [error]);

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateX: shakeX }] }]}
    >
      {code.map((digit, index) => (
        <CodeDigitBox
          key={index}
          value={digit}
          focused={focusedIndex === index}
          error={error}
          success={success}
          inputRef={(ref) => (inputRefs.current[index] = ref)}
          onChangeText={(text) => handleChange(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          onFocus={() => handleFocus(index)}
        />
      ))}
    </Animated.View>
  );
}

interface CodeDigitBoxProps {
  value: string;
  focused: boolean;
  error: boolean;
  success: boolean;
  inputRef: (ref: TextInput | null) => void;
  onChangeText: (text: string) => void;
  onKeyPress: (e: any) => void;
  onFocus: () => void;
}

function CodeDigitBox({
  value,
  focused,
  error,
  success,
  inputRef,
  onChangeText,
  onKeyPress,
  onFocus,
}: CodeDigitBoxProps) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (value !== "") {
      Animated.sequence([
        Animated.spring(scale, {
          toValue: 1.1,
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
    }
  }, [value, scale]);

  const getBorderColor = () => {
    if (success) return COLORS.accent;
    if (error) return COLORS.danger;
    if (focused) return COLORS.primary;
    if (value !== "") return COLORS.primary;
    return COLORS.border;
  };

  return (
    <Animated.View style={[styles.digitContainer, { transform: [{ scale }] }]}>
      <View
        style={[
          styles.digitBox,
          {
            borderColor: getBorderColor(),
            borderWidth: focused ? 2 : 1,
            backgroundColor: value !== "" ? COLORS.surface2 : COLORS.surface,
          },
        ]}
      >
        <TextInput
          ref={inputRef}
          style={styles.digitInput}
          value={value}
          onChangeText={onChangeText}
          onKeyPress={onKeyPress}
          onFocus={onFocus}
          keyboardType="number-pad"
          maxLength={1}
          selectTextOnFocus
          caretHidden
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  digitContainer: {
    width: 48,
    height: 56,
  },
  digitBox: {
    flex: 1,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  digitInput: {
    width: "100%",
    height: "100%",
    textAlign: "center",
    fontSize: 24,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
  },
});
