import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const TermsText: React.FC = () => (
  <View style={styles.termsContainer}>
    <Text style={styles.termsText}>
      By signing up, you agree to our{" "}
      <Text style={styles.termsLink}>Terms</Text> and{" "}
      <Text style={styles.termsLink}>Privacy Policy</Text>
    </Text>
  </View>
);

const styles = StyleSheet.create({
  termsContainer: {
    marginTop: 16,
    paddingHorizontal: 8,
  },
  termsText: {
    color: "#64748B",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
  },
  termsLink: {
    color: "#8B5CF6",
    fontWeight: "600",
  },
});