import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Animated } from "react-native";
import { Module } from "../data/modules";
import { getProgressColor, getStatusIcon, getStatusText } from "../utils/moduleUtils";

interface ModuleCardProps {
  item: Module;
  index: number;
  navigation: any;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ item, index, navigation }) => {
  const cardAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    try {
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    } catch (error) {
      console.error("❌ Animation error in ModuleCard:", error);
    }
  }, [cardAnim, index]);

  let animatedStyle;
  try {
    animatedStyle = {
      opacity: cardAnim,
      transform: [
        {
          translateY: cardAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [30, 0],
          }),
        },
      ],
    };
  } catch (error) {
    console.error("❌ Error applying animation styles in ModuleCard:", error);
    animatedStyle = {
      opacity: 1,
      transform: [],
    };
  }

  const progressColor = getProgressColor(item.progress);
  const statusIcon = getStatusIcon(item.progress);
  const statusText = getStatusText(item.progress);

  return (
    <Animated.View style={[styles.cardWrapper, animatedStyle]}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("ModuleDetail", { id: item.id })}
        activeOpacity={0.7}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.statusBadge, { backgroundColor: progressColor + "20" }]}>
            <Text style={[styles.statusIcon, { color: progressColor }]}>
              {statusIcon}
            </Text>
          </View>
          <View style={styles.cardTitleContainer}>
            <Text style={styles.moduleTitle}>{item.title}</Text>
            <Text style={styles.moduleDesc} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${item.progress}%`,
                  backgroundColor: progressColor,
                },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: progressColor }]}>
            {item.progress}%
          </Text>
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.continueText}>{statusText}</Text>
          <Text style={styles.arrow}>→</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: 16,
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: "row",
    marginBottom: 16,
  },
  statusBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  statusIcon: {
    fontSize: 20,
    fontWeight: "700",
  },
  cardTitleContainer: {
    flex: 1,
    justifyContent: "center",
  },
  moduleTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  moduleDesc: {
    fontSize: 14,
    color: "#94A3B8",
    lineHeight: 20,
  },
  progressSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 4,
    overflow: "hidden",
    marginRight: 12,
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "700",
    minWidth: 45,
    textAlign: "right",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
  },
  continueText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8B5CF6",
  },
  arrow: {
    fontSize: 18,
    color: "#8B5CF6",
    fontWeight: "700",
  },
});
