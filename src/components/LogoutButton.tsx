import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface LogoutButtonProps {
  onPress: () => void;
}

export const LogoutButton: React.FC<LogoutButtonProps> = ({ onPress }) => (
  <TouchableOpacity
    style={styles.logoutButton}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={styles.logoutIcon}>⎋</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  logoutButton: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
  },
  logoutIcon: {
    fontSize: 20,
    color: "#EF4444",
  },
});