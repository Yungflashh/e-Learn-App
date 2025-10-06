import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const LoginHeader: React.FC = () => (
  <View style={styles.headerContainer}>
    <Text style={styles.title}>Welcome Back</Text>
    <Text style={styles.subtitle}>Sign in to continue</Text>
  </View>
);

const styles = StyleSheet.create({
  headerContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#94A3B8",
    fontWeight: "400",
  },
});