import React, { useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, StatusBar } from "react-native";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/AppNavigator";
import { useModuleDetail } from "../hooks/useModuleDetail";
import { TopicDetailView } from "../components/TopicDetailView";
import { ModuleOverview } from "../components/ModuleOverView";
import { BackgroundGradient } from "../components/BackgroundGradient";
import { useAnimations } from "../hooks/useAnimations";

/**
 * The ModuleDetailScreen for ELearn
 * 
 * Displays details for a selected learning module, including:
 * - Module progress tracking
 * - List of topics with completion status
 * - Interactive quiz per topic
 */

type ModuleDetailRoute = RouteProp<RootStackParamList, "ModuleDetail">;

export default function ModuleDetailScreen() {
  const route = useRoute<ModuleDetailRoute>();
  const navigation = useNavigation();
  const { id } = route.params;

  const {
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
  } = useModuleDetail(id);

  const { fadeAnim, slideAnim, startAnimations } = useAnimations();

  useEffect(() => {
    startAnimations();
  }, [id]);

  if (!module) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.errorText}>Module not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <BackgroundGradient />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {selectedTopic ? (
          <TopicDetailView
            topic={selectedTopic}
            selectedAnswer={selectedAnswer}
            showResult={showResult}
            fadeAnim={fadeAnim}
            onBack={() => {
              setSelectedTopic(null);
              setSelectedAnswer(null);
              setShowResult(false);
            }}
            onAnswerSelect={handleAnswerSelect}
            onSubmitAnswer={handleSubmitAnswer}
          />
        ) : (
          <ModuleOverview
            module={module}
            completedTopics={completedTopics}
            fadeAnim={fadeAnim}
            slideAnim={slideAnim}
            onBack={() => navigation.goBack()}
            onTopicSelect={setSelectedTopic}
            onResetProgress={resetProgress}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  scrollView: {
    flex: 1,
  },
  errorText: {
    fontSize: 18,
    color: "#EF4444",
    textAlign: "center",
    marginTop: 100,
  },
});