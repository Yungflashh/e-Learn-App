import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";

type Props = {
  avatarScale: Animated.Value;
  email: string;
  memberSince: string;
};

export function ProfileHeader({ avatarScale, email, memberSince }: Props) {
  const getInitials = (email: string) => email?.charAt(0).toUpperCase() || "U";
  const name = email?.split("@")[0] || "User";

  return (
    <View style={styles.header}>
      <Animated.View style={[styles.avatarContainer, { transform: [{ scale: avatarScale }] }]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(email)}</Text>
        </View>
        <View style={styles.statusDot} />
      </Animated.View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text>
      <View style={styles.memberBadge}>
        <Text style={styles.memberText}>Member since {memberSince}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "rgba(99, 102, 241, 0.3)",
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  statusDot: {
    position: "absolute",
    bottom: 5,
    right: 5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#10B981",
    borderWidth: 3,
    borderColor: "#0F172A",
  },
  name: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  email: {
    fontSize: 16,
    color: "#94A3B8",
    marginBottom: 12,
  },
  memberBadge: {
    backgroundColor: "rgba(139, 92, 246, 0.15)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(139, 92, 246, 0.3)",
  },
  memberText: {
    fontSize: 13,
    color: "#A78BFA",
    fontWeight: "600",
  },
});
