import React from "react";
import { View, Text, StyleSheet } from "react-native";

export function ProfileStats() {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.value}>12</Text>
        <Text style={styles.label}>Modules</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.box}>
        <Text style={styles.value}>8</Text>
        <Text style={styles.label}>Completed</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.box}>
        <Text style={styles.value}>67%</Text>
        <Text style={styles.label}>Progress</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  box: {
    flex: 1,
    alignItems: "center",
  },
  value: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  label: {
    fontSize: 13,
    color: "#94A3B8",
    fontWeight: "600",
  },
  divider: {
    width: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    marginHorizontal: 16,
  },
});
