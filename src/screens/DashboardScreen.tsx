import React, { useEffect } from "react";
import { View, StyleSheet, FlatList, StatusBar, RefreshControl } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";
import { useDashboard } from "../hooks/useDashboard";
import { useAnimations } from "../hooks/useAnimations";
import { DashboardHeader } from "../components/DashboardHeader";
import { ModuleCard } from "../components/ModuleCard";
import { BackgroundGradient } from "../components/BackgroundGradient";
import { Module } from "../data/modules";

/**
 * The APP DashboardScreen
 * 
 * The main landing screen after login.
 * 
 * Features:
 * - Personalized greeting based on time.
 * - Displays training modules with progress.
 * - Pull-to-refresh support.
 * - Animations for smoother UX.
 * - Logout button clears auth token and redirects.
 */

type Props = {
  setToken: (token: string | null) => void;
};

type DashboardNav = NativeStackNavigationProp<RootStackParamList, "Dashboard">;

export default function DashboardScreen({ setToken }: Props) {
  const navigation = useNavigation<DashboardNav>();
  const {
    modules,
    refreshing,
    greeting,
    userEmail,
    onRefresh,
    handleLogout,
    getOverallProgress,
    getCompletedCount,
  } = useDashboard(setToken);

  const { fadeAnim, slideAnim, startAnimations } = useAnimations();

  useEffect(() => {
    startAnimations();
  }, []);

  const renderModuleCard = ({ item, index }: { item: Module; index: number }) => (
    <ModuleCard item={item} index={index} navigation={navigation} />
  );

  const renderHeader = () => (
    <DashboardHeader
      greeting={greeting}
      userEmail={userEmail}
      overallProgress={getOverallProgress()}
      completedCount={getCompletedCount()}
      totalModules={modules.length}
      fadeAnim={fadeAnim}
      slideAnim={slideAnim}
      onLogout={handleLogout}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <BackgroundGradient />

      <FlatList
        data={modules}
        keyExtractor={(item) => item.id}
        renderItem={renderModuleCard}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#8B5CF6"
            colors={["#8B5CF6"]}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
});