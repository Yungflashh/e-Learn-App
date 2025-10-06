import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Text,
  Animated,
} from "react-native";
import { useProfile } from "../hooks/useProfile";
import { ProfileHeader } from "../components/ProfileHeader";
import { ProfileStats } from "../components/ProfileStats";
import { ProfileOptions } from "../components/ProfileOptions";
import { BackgroundGradient } from "../components/BackgroundGradient";

type Props = {
  setToken: (token: string | null) => void;
};

export default function ProfileScreen({ setToken }: Props) {
  const {
    fadeAnim,
    slideAnim,
    avatarScale,
    userEmail,
    memberSince,
    isLoggingOut,
    handleLogout,
    profileOptions,
  } = useProfile(setToken);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <BackgroundGradient variant="default" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View
          style={{
            paddingTop: 60,
            paddingHorizontal: 24,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <ProfileHeader
            avatarScale={avatarScale}
            email={userEmail}
            memberSince={memberSince}
          />

          <ProfileStats />

          <ProfileOptions options={profileOptions} />

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.8}
            disabled={isLoggingOut}
          >
            <Text style={styles.logoutIcon}>⎋</Text>
            <Text style={styles.logoutText}>
              {isLoggingOut ? "Logging out..." : "Logout"}
            </Text>
          </TouchableOpacity>

          <Text style={styles.version}>Version 1.0.0</Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  logoutButton: {
    flexDirection: "row",
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderRadius: 16,
    padding: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
    marginBottom: 24,
  },
  logoutIcon: {
    fontSize: 20,
    color: "#EF4444",
    marginRight: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#EF4444",
    letterSpacing: 0.5,
  },
  version: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    fontWeight: "500",
  },
});
