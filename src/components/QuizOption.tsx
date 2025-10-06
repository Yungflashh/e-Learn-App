import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

interface QuizOptionProps {
  option: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean;
  showResult: boolean;
  onPress: () => void;
}

export const QuizOption: React.FC<QuizOptionProps> = ({
  option,
  index,
  isSelected,
  isCorrect,
  showResult,
  onPress,
}) => {
  const showCorrect = showResult && isCorrect;
  const showWrong = showResult && isSelected && !isCorrect;

  return (
    <TouchableOpacity
      style={[
        styles.optionButton,
        isSelected && !showResult && styles.optionSelected,
        showCorrect && styles.optionCorrect,
        showWrong && styles.optionWrong,
      ]}
      onPress={onPress}
      disabled={showResult}
    >
      <View style={styles.optionContent}>
        <View
          style={[
            styles.optionCircle,
            isSelected && !showResult && styles.optionCircleSelected,
            showCorrect && styles.optionCircleCorrect,
            showWrong && styles.optionCircleWrong,
          ]}
        >
          {showCorrect && <Text style={styles.checkmark}>✓</Text>}
          {showWrong && <Text style={styles.crossmark}>✗</Text>}
        </View>
        <Text
          style={[
            styles.optionText,
            (showCorrect || showWrong) && styles.optionTextBold,
          ]}
        >
          {option}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  optionButton: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  optionSelected: {
    borderColor: "#8B5CF6",
    backgroundColor: "rgba(139, 92, 246, 0.1)",
  },
  optionCorrect: {
    borderColor: "#10B981",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
  },
  optionWrong: {
    borderColor: "#EF4444",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
  },
  optionContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  optionCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  optionCircleSelected: {
    borderColor: "#8B5CF6",
    backgroundColor: "#8B5CF6",
  },
  optionCircleCorrect: {
    borderColor: "#10B981",
    backgroundColor: "#10B981",
  },
  optionCircleWrong: {
    borderColor: "#EF4444",
    backgroundColor: "#EF4444",
  },
  checkmark: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  crossmark: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  optionText: {
    fontSize: 15,
    color: "#CBD5E1",
    flex: 1,
    lineHeight: 22,
  },
  optionTextBold: {
    fontWeight: "600",
    color: "#FFFFFF",
  },
});