import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface BackButtonProps {
  onPress: () => void;
  text?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({ onPress, text = "Back" }) => (
  <TouchableOpacity style={styles.backButton} onPress={onPress}>
    <Text style={styles.backIcon}>←</Text>
    <Text style={styles.backText}>{text}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  backIcon: {
    fontSize: 24,
    color: "#8B5CF6",
    marginRight: 8,
  },
  backText: {
    fontSize: 16,
    color: "#8B5CF6",
    fontWeight: "600",
  },
});