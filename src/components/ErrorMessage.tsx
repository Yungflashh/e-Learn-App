import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <Animated.View style={styles.errorContainer}>
    <Text style={styles.errorIcon}>⚠️</Text>
    <Text style={styles.error}>{message}</Text>
  </Animated.View>
);

const styles = StyleSheet.create({
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    borderLeftWidth: 3,
    borderLeftColor: "#EF4444",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  errorIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  error: {
    color: "#FCA5A5",
    fontSize: 14,
    fontWeight: "500",
  },
});