
import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import ModuleDetailScreen from "../screens/ModuleDetailScreen";
import MainTabs from "./MainTab"; 


/**
 * The AppNavigator for tee app ELearn
 * 
 * 
 * Features:
 * - Uses React Navigation with a Native Stack Navigator
 * - Conditionally renders authenticated or unauthenticated routes
 * - Persists auth token using AsyncStorage for session continuity
 * - Automatically redirects users to Login/Signup or Dashboard on app launch
 * 
 * Routes:
 * - Login: Login screen for existing users
 * - Signup: Signup screen for new users
 * - Dashboard: Main tab-based interface for authenticated users
 * - ModuleDetail: Detailed view for a specific course/module (via route param `id`)
 * 
 */


export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Dashboard: undefined; 
  ModuleDetail: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      const savedToken = await AsyncStorage.getItem("authToken");
      if (savedToken) setToken(savedToken);
      setLoading(false);
    };
    loadToken();
  }, []);

  if (loading) return null; 

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token ? (
          <>
            <Stack.Screen name="Dashboard">
  {() => <MainTabs setToken={setToken} />}
</Stack.Screen>
            <Stack.Screen name="ModuleDetail" component={ModuleDetailScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login">
              {() => <LoginScreen setToken={setToken} />}
            </Stack.Screen>
            <Stack.Screen name="Signup">
              {() => <SignupScreen setToken={setToken} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
