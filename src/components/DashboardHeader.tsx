import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { LogoutButton } from "./LogoutButton";
import { StatsCard } from "./StatsCard";

interface DashboardHeaderProps {
  greeting: string;
  userEmail: string;
  overallProgress: number;
  completedCount: number;
  totalModules: number;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onLogout: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  greeting,
  userEmail,
  overallProgress,
  completedCount,
  totalModules,
  fadeAnim,
  slideAnim,
  onLogout,
}) => {
  const userName = userEmail.split("@")[0] || "Learner";
  const inProgressCount = totalModules - completedCount;

  let animatedStyles;
  try {
    animatedStyles = {
      opacity: fadeAnim,
      transform: [{ translateY: 50 }], 
    };
  } catch (error) {
    console.error("❌ Error applying transform in DashboardHeader:", error);
    animatedStyles = {
      opacity: 1,
      transform: [{ translateY: 0 }],
    };
  }

  return (
    <Animated.View style={[styles.header, animatedStyles]}>
      <View style={styles.headerTop}>
        <View>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.userName}>{userName}</Text>
        </View>
        <LogoutButton onPress={onLogout} />
      </View>

      <View style={styles.statsContainer}>
        <StatsCard value={`${overallProgress}%`} label="Overall Progress" />
        <StatsCard value={`${completedCount}/${totalModules}`} label="Completed" />
        <StatsCard value={`${inProgressCount}`} label="In Progress" />
      </View>

      <Text style={styles.sectionTitle}>Your Training Modules</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 24,
    paddingTop: 60,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: "#94A3B8",
    fontWeight: "500",
    marginBottom: 4,
  },
  userName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 16,
  },
});
