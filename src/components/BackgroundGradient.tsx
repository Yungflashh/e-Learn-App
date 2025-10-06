import React from "react";
import { View, StyleSheet } from "react-native";

interface BackgroundGradientProps {
  variant?: "default" | "signup" | "login";
}

export const BackgroundGradient: React.FC<BackgroundGradientProps> = ({
  variant = "default",
}) => {
  if (variant === "signup") {
    return (
      <View style={styles.backgroundGradient}>
        <View style={styles.signupCircle1} />
        <View style={styles.signupCircle2} />
        <View style={styles.signupCircle3} />
      </View>
    );
  }

  if (variant === "login") {
    return (
      <View style={styles.backgroundGradient}>
        <View style={styles.loginCircle1} />
        <View style={styles.loginCircle2} />
      </View>
    );
  }

  return (
    <View style={styles.backgroundGradient}>
      <View style={styles.circle1} />
      <View style={styles.circle2} />
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundGradient: {
    position: "absolute",
    width: "100%",
    height: "100%",
    overflow: "hidden",
  },
  circle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(139, 92, 246, 0.08)",
    top: -50,
    right: -50,
  },
  circle2: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "rgba(99, 102, 241, 0.06)",
    bottom: 100,
    left: -70,
  },
  signupCircle1: {
    position: "absolute",
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: "rgba(139, 92, 246, 0.12)",
    top: -100,
    right: -80,
  },
  signupCircle2: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    bottom: -80,
    left: -60,
  },
  signupCircle3: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(168, 85, 247, 0.08)",
    top: "40%",
    left: "50%",
  },
  loginCircle1: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    top: -100,
    right: -100,
  },
  loginCircle2: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(139, 92, 246, 0.1)",
    bottom: -50,
    left: -50,
  },
});