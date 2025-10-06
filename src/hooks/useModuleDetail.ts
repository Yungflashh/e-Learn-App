import { useState, useEffect } from "react";
import { Alert } from "react-native";
import { Module, Topic } from "../data/modules";
import { 
  loadModule, 
  loadCompletedTopics, 
  saveCompletedTopics,
  updateModuleProgress 
} from "../services/storageService";

export const useModuleDetail = (moduleId: string) => {
  const [module, setModule] = useState<Module | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    loadModuleData();
  }, [moduleId]);

  const loadModuleData = async () => {
    const foundModule = await loadModule(moduleId);
    if (foundModule) {
      setModule(foundModule);
      const completed = await loadCompletedTopics(moduleId);
      setCompletedTopics(completed);
    }
  };

  const markTopicComplete = async (topicId: string) => {
    const newCompleted = new Set(completedTopics);
    newCompleted.add(topicId);
    setCompletedTopics(newCompleted);

    await saveCompletedTopics(moduleId, newCompleted);

    if (module) {
      const progress = Math.round((newCompleted.size / module.topics.length) * 100);
      const updatedModule = await updateModuleProgress(moduleId, progress);
      if (updatedModule) setModule(updatedModule);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || !selectedTopic) return;

    setShowResult(true);

    if (selectedAnswer === selectedTopic.quiz.correctAnswer) {
      setTimeout(() => {
        Alert.alert(
          "Correct! 🎉",
          "Great job! You've mastered this topic.",
          [
            {
              text: "Continue",
              onPress: () => {
                markTopicComplete(selectedTopic.id);
                setSelectedTopic(null);
                setSelectedAnswer(null);
                setShowResult(false);
              }
            }
          ]
        );
      }, 500);
    } else {
      setTimeout(() => {
        Alert.alert(
          "Not Quite",
          "Review the topic and try again!",
          [
            {
              text: "Try Again",
              onPress: () => {
                setSelectedAnswer(null);
                setShowResult(false);
              }
            }
          ]
        );
      }, 500);
    }
  };

  const resetProgress = async () => {
    Alert.alert(
      "Reset Progress",
      "Are you sure you want to reset your progress for this module?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            setCompletedTopics(new Set());
            await saveCompletedTopics(moduleId, new Set());
            const updatedModule = await updateModuleProgress(moduleId, 0);
            if (updatedModule) setModule(updatedModule);
          }
        }
      ]
    );
  };

  return {
    module,
    selectedTopic,
    completedTopics,
    selectedAnswer,
    showResult,
    setSelectedTopic,
    setSelectedAnswer,
    setShowResult,
    handleAnswerSelect,
    handleSubmitAnswer,
    resetProgress,
  };
};