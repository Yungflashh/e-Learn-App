import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import DashboardScreen from "../screens/DashboardScreen";
import ProfileScreen from "../screens/ProfileScreen";


/**
 * The MainTabs Navigator for the App (ELearn)
 * 
 * Provides bottom tab navigation for authenticated users.
 * 
 * Features:
 * - Two primary tabs: Dashboard (Home) and Profile
 * - Custom icons using Ionicons
 * - Styled dark-themed tab bar with active/inactive states
 * - Passes `setToken` prop to both screens for logout or token handling
 * 
 * Tabs:
 * - Home: Displays the main dashboard via `DashboardScreen`
 * - Profile: Shows user profile and settings via `ProfileScreen`
 * 
 * Notes:
 * - Tab icons change based on the current route
 * - Header is hidden for all tabs
 */


export type TabParamList = {
  Home: undefined;
  Profile: undefined;
};

type Props = {
  setToken: (token: string | null) => void;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function MainTabs({ setToken }: Props) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Home") {
            iconName = "home-outline";
          } else {
            iconName = "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#8B5CF6",
        tabBarInactiveTintColor: "#64748B",
        tabBarStyle: {
          backgroundColor: "#1E293B",
          borderTopColor: "rgba(255, 255, 255, 0.1)",
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      })}
    >
      <Tab.Screen
        name="Home"
        options={{ title: "Dashboard" }}
      >
        {() => <DashboardScreen setToken={setToken} />}
      </Tab.Screen>
      <Tab.Screen name="Profile">
        {() => <ProfileScreen setToken={setToken} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}