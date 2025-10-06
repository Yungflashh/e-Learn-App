import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

type Option = {
  icon: string;
  title: string;
  subtitle: string;
  color: string;
};

type Props = {
  options: Option[];
};

export function ProfileOptions({ options }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account</Text>
      {options.map((option, index) => (
        <TouchableOpacity key={index} style={styles.card}>
          <View style={[styles.icon, { backgroundColor: option.color + "20" }]}>
            <Text style={styles.emoji}>{option.icon}</Text>
          </View>
          <View style={styles.content}>
            <Text style={styles.optionTitle}>{option.title}</Text>
            <Text style={styles.subtitle}>{option.subtitle}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  emoji: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    color: "#94A3B8",
  },
  arrow: {
    fontSize: 24,
    color: "#64748B",
    fontWeight: "300",
  },
});
