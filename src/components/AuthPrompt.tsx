import React from "react";
import { Text, StyleSheet, TouchableOpacity } from "react-native";

interface AuthPromptProps {
  mode: "login" | "signup";
  onPress: () => void;
}

export const AuthPrompt: React.FC<AuthPromptProps> = ({ mode, onPress }) => {
  const isLogin = mode === "login";

  return (
    <TouchableOpacity onPress={onPress} style={styles.promptContainer} activeOpacity={0.7}>
      <Text style={styles.promptText}>
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <Text style={styles.promptLink}> {isLogin ? "Sign Up" : "Sign In"}</Text>
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  promptContainer: {
    alignItems: "center",
    marginTop: 16,
  },
  promptText: {
    color: "#94A3B8",
    fontSize: 15,
    fontWeight: "500",
  },
  promptLink: {
    color: "#6366F1",
    fontWeight: "700",
  },
});
