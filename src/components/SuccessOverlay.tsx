import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";

interface SuccessOverlayProps {
  successScale: Animated.Value;
}

export const SuccessOverlay: React.FC<SuccessOverlayProps> = ({ successScale }) => (
  <Animated.View
    style={[styles.successOverlay, { transform: [{ scale: successScale }] }]}
  >
    <View style={styles.successCard}>
      <Text style={styles.successIcon}>✓</Text>
      <Text style={styles.successTitle}>Account Created!</Text>
      <Text style={styles.successMessage}>Redirecting you now...</Text>
    </View>
  </Animated.View>
);

const styles = StyleSheet.create({
  successOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  successCard: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 20,
    padding: 40,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  successIcon: {
    fontSize: 64,
    color: "#10B981",
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  successMessage: {
    fontSize: 16,
    color: "#94A3B8",
    fontWeight: "500",
  },
});