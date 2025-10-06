import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface LoginPromptProps {
  onPress: () => void;
}

export const LoginPrompt: React.FC<LoginPromptProps> = ({ onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={styles.loginContainer}
    activeOpacity={0.7}
  >
    <Text style={styles.loginText}>
      Already have an account?
      <Text style={styles.loginLink}> Sign In</Text>
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  loginContainer: {
    alignItems: "center",
  },
  loginText: {
    color: "#94A3B8",
    fontSize: 15,
    fontWeight: "500",
  },
  loginLink: {
    color: "#8B5CF6",
    fontWeight: "700",
  },
});