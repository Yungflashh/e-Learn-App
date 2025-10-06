import { useEffect, useRef, useState } from "react";
import { Alert, Animated } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useProfile(setToken: (token: string | null) => void) {
  const [userEmail, setUserEmail] = useState("");
  const [memberSince, setMemberSince] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const avatarScale = useRef(new Animated.Value(0)).current;

  const profileOptions = [
    { icon: "👤", title: "Edit Profile", subtitle: "Update your information", color: "#6366F1" },
    { icon: "🔔", title: "Notifications", subtitle: "Manage notification settings", color: "#8B5CF6" },
    { icon: "🔒", title: "Privacy & Security", subtitle: "Control your privacy", color: "#EC4899" },
    { icon: "❓", title: "Help & Support", subtitle: "Get help with your account", color: "#10B981" },
    { icon: "⚙️", title: "Settings", subtitle: "App preferences", color: "#F59E0B" },
  ];

  useEffect(() => {
    loadUserData();
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 25,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(avatarScale, {
        toValue: 1,
        tension: 20,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const loadUserData = async () => {
    const email = await AsyncStorage.getItem("userEmail");
    if (email) setUserEmail(email);

    const date = new Date();
    setMemberSince(date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }));
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            setIsLoggingOut(true);
            Animated.timing(fadeAnim, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }).start();

            await AsyncStorage.clear();
            setTimeout(() => setToken(null), 300);
          },
        },
      ]
    );
  };

  return {
    fadeAnim,
    slideAnim,
    avatarScale,
    userEmail,
    memberSince,
    isLoggingOut,
    handleLogout,
    profileOptions,
  };
}
