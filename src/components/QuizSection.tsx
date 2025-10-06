import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Quiz } from "../data/modules";
import { QuizOption } from "./QuizOption";

interface QuizSectionProps {
  quiz: Quiz;
  selectedAnswer: number | null;
  showResult: boolean;
  onAnswerSelect: (index: number) => void;
  onSubmit: () => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  quiz,
  selectedAnswer,
  showResult,
  onAnswerSelect,
  onSubmit,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>❓ Quiz</Text>
      <Text style={styles.quizQuestion}>{quiz.question}</Text>

      {quiz.options.map((option, index) => (
        <QuizOption
          key={index}
          option={option}
          index={index}
          isSelected={selectedAnswer === index}
          isCorrect={index === quiz.correctAnswer}
          showResult={showResult}
          onPress={() => onAnswerSelect(index)}
        />
      ))}

      {!showResult && (
        <TouchableOpacity
          style={[
            styles.submitButton,
            selectedAnswer === null && styles.submitButtonDisabled,
          ]}
          onPress={onSubmit}
          disabled={selectedAnswer === null}
        >
          <Text style={styles.submitButtonText}>Submit Answer</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 32,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  quizQuestion: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 16,
    lineHeight: 28,
  },
  submitButton: {
    backgroundColor: "#8B5CF6",
    borderRadius: 12,
    padding: 18,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonDisabled: {
    backgroundColor: "rgba(139, 92, 246, 0.3)",
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
});