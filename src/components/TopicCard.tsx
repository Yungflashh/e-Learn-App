import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Topic } from "../data/modules";

interface TopicCardProps {
  topic: Topic;
  index: number;
  isCompleted: boolean;
  onPress: () => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({
  topic,
  index,
  isCompleted,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.topicCard}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.topicNumber}>
        {isCompleted ? (
          <Text style={styles.checkmarkIcon}>✓</Text>
        ) : (
          <Text style={styles.topicNumberText}>{index + 1}</Text>
        )}
      </View>
      <View style={styles.topicInfo}>
        <Text style={styles.topicCardTitle}>{topic.title}</Text>
        <Text style={styles.topicStatus}>
          {isCompleted ? "Completed" : "Start Learning"}
        </Text>
      </View>
      <Text style={styles.arrowIcon}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  topicCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  topicNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(139, 92, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  topicNumberText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#8B5CF6",
  },
  checkmarkIcon: {
    fontSize: 20,
    color: "#10B981",
  },
  topicInfo: {
    flex: 1,
  },
  topicCardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  topicStatus: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "500",
  },
  arrowIcon: {
    fontSize: 24,
    color: "#64748B",
    fontWeight: "300",
  },
});