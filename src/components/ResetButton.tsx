import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface ResetButtonProps {
  onPress: () => void;
}

export const ResetButton: React.FC<ResetButtonProps> = ({ onPress }) => (
  <TouchableOpacity style={styles.resetButton} onPress={onPress}>
    <Text style={styles.resetIcon}>↻</Text>
    <Text style={styles.resetText}>Reset Progress</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  resetButton: {
    flexDirection: "row",
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
    marginTop: 24,
  },
  resetIcon: {
    fontSize: 20,
    color: "#EF4444",
    marginRight: 8,
  },
  resetText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#EF4444",
  },
});