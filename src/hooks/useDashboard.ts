import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { defaultModules, Module } from "../data/modules";
import { getGreeting } from "../utils/timeUtils";

export const useDashboard = (setToken: (token: string | null) => void) => {
  const [modules, setModules] = useState<Module[]>(defaultModules);
  const [refreshing, setRefreshing] = useState(false);
  const [greeting, setGreeting] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {

    const saved = await AsyncStorage.getItem("modulesProgress");
    if (saved) {
      setModules(JSON.parse(saved));
    }

    const email = await AsyncStorage.getItem("userEmail");
    if (email) {
      setUserEmail(email);
    }

    setGreeting(getGreeting());
  };

  const onRefresh = async () => {
    setRefreshing(true);
    const saved = await AsyncStorage.getItem("modulesProgress");
    if (saved) {
      setModules(JSON.parse(saved));
    }
    setTimeout(() => setRefreshing(false), 800);
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("authToken");
    setToken(null);
  };

  const getOverallProgress = () => {
    const total = modules.reduce((sum, mod) => sum + mod.progress, 0);
    return Math.round(total / modules.length);
  };

  const getCompletedCount = () => {
    return modules.filter((mod) => mod.progress === 100).length;
  };

  return {
    modules,
    refreshing,
    greeting,
    userEmail,
    onRefresh,
    handleLogout,
    getOverallProgress,
    getCompletedCount,
  };
};