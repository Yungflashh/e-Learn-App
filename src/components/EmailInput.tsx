import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

interface EmailInputProps {
  value: string;
  focused: boolean;
  hasError: boolean;
  onChangeText: (text: string) => void;
  onFocus: () => void;
  onBlur: () => void;
}

export const EmailInput: React.FC<EmailInputProps> = ({
  value,
  focused,
  hasError,
  onChangeText,
  onFocus,
  onBlur,
}) => (
  <View style={styles.inputWrapper}>
    <Text style={[styles.label, focused && styles.labelFocused]}>
      Email Address
    </Text>
    <TextInput
      placeholder="Enter your email"
      placeholderTextColor="#A0AEC0"
      value={value}
      onChangeText={onChangeText}
      onFocus={onFocus}
      onBlur={onBlur}
      style={[
        styles.input,
        focused && styles.inputFocused,
        hasError && styles.inputError,
      ]}
      autoCapitalize="none"
      keyboardType="email-address"
    />
  </View>
);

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
});