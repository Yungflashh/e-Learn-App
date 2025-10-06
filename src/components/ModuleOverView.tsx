import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Module, Topic } from "../data/modules";
import { ProgressCard } from "./ProgressCard";
import { TopicCard } from "./TopicCard";
import { BackButton } from "./BackButton";
import { ResetButton } from "./ResetButton";

interface ModuleOverviewProps {
  module: Module;
  completedTopics: Set<string>;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onBack: () => void;
  onTopicSelect: (topic: Topic) => void;
  onResetProgress: () => void;
}

export const ModuleOverview: React.FC<ModuleOverviewProps> = ({
  module,
  completedTopics,
  fadeAnim,
  slideAnim,
  onBack,
  onTopicSelect,
  onResetProgress,
}) => {
  let animatedStyle;
  try {
    animatedStyle = {
      opacity: fadeAnim,
      transform: [{translateY: 50 }],
    };
  } catch (error) {
    console.error("❌ Error applying animation styles in ModuleOverview:", error);
    animatedStyle = {
      opacity: 1,
      transform: [],
    };
  }

  return (
    <Animated.View style={[styles.content, animatedStyle]}>
      <BackButton onPress={onBack} />

      <Text style={styles.moduleTitle}>{module.title}</Text>
      <Text style={styles.moduleDescription}>{module.description}</Text>

      <ProgressCard
        progress={module.progress}
        completedCount={completedTopics.size}
        totalCount={module.topics.length}
      />

      <Text style={styles.sectionTitle}>Topics</Text>
      {module.topics.map((topic, index) => (
        <TopicCard
          key={topic.id}
          topic={topic}
          index={index}
          isCompleted={completedTopics.has(topic.id)}
          onPress={() => onTopicSelect(topic)}
        />
      ))}

      {completedTopics.size > 0 && (
        <ResetButton onPress={onResetProgress} />
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 24,
    paddingTop: 60,
  },
  moduleTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  moduleDescription: {
    fontSize: 16,
    color: "#94A3B8",
    lineHeight: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 16,
  },
});
