
import React from "react";
import { Text, StyleSheet, TouchableOpacity, Animated } from "react-native";

interface AuthButtonProps {
  isLoading: boolean;
  buttonScale: Animated.Value;
  onPress: () => void;
  label?: string;
}

export const AuthButton: React.FC<AuthButtonProps> = ({
  isLoading,
  onPress,
  label = "Submit",
}) => {
  return (
    <Animated.View>
      <TouchableOpacity
        onPress={onPress}
        style={[styles.button, isLoading && styles.loading]}
        disabled={isLoading}
        activeOpacity={0.8}
      >
        <Text style={styles.text}>
          {isLoading ? "Please wait..." : label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#6366F1",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  loading: {
    backgroundColor: "#4F46E5",
  },
  text: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
