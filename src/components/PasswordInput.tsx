import React, { useEffect } from "react";
import { View, Text, TextInput, StyleSheet, Animated } from "react-native";
import { getPasswordStrength } from "../utils/passwordUtils";

interface PasswordInputProps {
  value: string;
  focused: boolean;
  hasError: boolean;
  progressAnim: Animated.Value;
  onChangeText: (text: string) => void;
  onFocus: () => void;
  onBlur: () => void;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  value,
  focused,
  hasError,
  progressAnim,
  onChangeText,
  onFocus,
  onBlur,
}) => {
  const passwordStrength = getPasswordStrength(value);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: passwordStrength.strength,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [value]);

  return (
    <View style={styles.inputWrapper}>
      <Text style={[styles.label, focused && styles.labelFocused]}>
        Password
      </Text>
      <TextInput
        placeholder="Create a password"
        placeholderTextColor="#A0AEC0"
        secureTextEntry
        value={value}
        onChangeText={onChangeText}
        onFocus={onFocus}
        onBlur={onBlur}
        style={[
          styles.input,
          focused && styles.inputFocused,
          hasError && styles.inputError,
        ]}
      />

      {value.length > 0 && (
        <View style={styles.strengthContainer}>
          <View style={styles.strengthBar}>
            <Animated.View
              style={[
                styles.strengthProgress,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0%", "100%"],
                  }),
                  backgroundColor: passwordStrength.color,
                },
              ]}
            />
          </View>
          <Text style={[styles.strengthLabel, { color: passwordStrength.color }]}>
            {passwordStrength.label}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputWrapper: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#94A3B8",
    marginBottom: 8,
  },
  labelFocused: {
    color: "#8B5CF6",
  },
  input: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.1)",
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    color: "#FFFFFF",
  },
  inputFocused: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderColor: "#8B5CF6",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  inputError: {
    borderColor: "#EF4444",
  },
  strengthContainer: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  strengthBar: {
    flex: 1,
    height: 4,
    backgroundColor: "#334155",
    borderRadius: 2,
    marginRight: 12,
    overflow: "hidden",
  },
  strengthProgress: {
    height: "100%",
    borderRadius: 2,
  },
  strengthLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});