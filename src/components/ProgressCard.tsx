import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";

interface ProgressCardProps {
  progress: number;
  completedCount: number;
  totalCount: number;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({
  progress,
  completedCount,
  totalCount,
}) => (
  <View style={styles.progressContainer}>
    <View style={styles.progressHeader}>
      <Text style={styles.progressLabel}>Your Progress</Text>
      <Text style={styles.progressPercentage}>{progress}%</Text>
    </View>
    <View style={styles.progressBar}>
      <Animated.View style={[styles.progressFill, { width: `${progress}%` }]} />
    </View>
    <Text style={styles.progressText}>
      {completedCount} of {totalCount} topics completed
    </Text>
  </View>
);

const styles = StyleSheet.create({
  progressContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  progressLabel: {
    fontSize: 14,
    color: "#94A3B8",
    fontWeight: "600",
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  progressBar: {
    height: 8,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "500",
  },
});