import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Topic } from "../data/modules";
import { BackButton } from "./BackButton";
import { QuizSection } from "./QuizSection";

interface TopicDetailViewProps {
  topic: Topic;
  selectedAnswer: number | null;
  showResult: boolean;
  fadeAnim: Animated.Value;
  onBack: () => void;
  onAnswerSelect: (index: number) => void;
  onSubmitAnswer: () => void;
}

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  selectedAnswer,
  showResult,
  fadeAnim,
  onBack,
  onAnswerSelect,
  onSubmitAnswer,
}) => {
  return (
    <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
      <BackButton onPress={onBack} text="Back to Topics" />

      <View style={styles.topicHeader}>
        <Text style={styles.topicTitle}>{topic.title}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>📚 Learn</Text>
        <Text style={styles.topicContent}>{topic.content}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>💻 Example</Text>
        <View style={styles.codeBlock}>
          <Text style={styles.codeText}>{topic.example}</Text>
        </View>
      </View>

      <QuizSection
        quiz={topic.quiz}
        selectedAnswer={selectedAnswer}
        showResult={showResult}
        onAnswerSelect={onAnswerSelect}
        onSubmit={onSubmitAnswer}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 24,
    paddingTop: 60,
  },
  topicHeader: {
    marginBottom: 32,
  },
  topicTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    lineHeight: 36,
  },
  section: {
    marginBottom: 32,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  topicContent: {
    fontSize: 16,
    color: "#CBD5E1",
    lineHeight: 26,
  },
  codeBlock: {
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(139, 92, 246, 0.3)",
  },
  codeText: {
    fontFamily: "monospace",
    fontSize: 14,
    color: "#E2E8F0",
    lineHeight: 22,
  },
});