import AsyncStorage from "@react-native-async-storage/async-storage";
import { defaultModules, Module } from "../data/modules";

const MODULES_KEY = "modulesProgress";
const COMPLETED_TOPICS_PREFIX = "completed_topics_";

export const loadModule = async (moduleId: string): Promise<Module | null> => {
  try {
    const saved = await AsyncStorage.getItem(MODULES_KEY);
    const modules: Module[] = saved ? JSON.parse(saved) : defaultModules;
    return modules.find((m) => m.id === moduleId) || null;
  } catch (error) {
    console.error("Error loading module:", error);
    return null;
  }
};

export const loadCompletedTopics = async (moduleId: string): Promise<Set<string>> => {
  try {
    const completedKey = `${COMPLETED_TOPICS_PREFIX}${moduleId}`;
    const completedData = await AsyncStorage.getItem(completedKey);
    return completedData ? new Set(JSON.parse(completedData)) : new Set();
  } catch (error) {
    console.error("Error loading completed topics:", error);
    return new Set();
  }
};

export const saveCompletedTopics = async (
  moduleId: string, 
  completedTopics: Set<string>
): Promise<void> => {
  try {
    const completedKey = `${COMPLETED_TOPICS_PREFIX}${moduleId}`;
    await AsyncStorage.setItem(
      completedKey, 
      JSON.stringify(Array.from(completedTopics))
    );
  } catch (error) {
    console.error("Error saving completed topics:", error);
  }
};

export const updateModuleProgress = async (
  moduleId: string,
  newProgress: number
): Promise<Module | null> => {
  try {
    const saved = await AsyncStorage.getItem(MODULES_KEY);
    const modules: Module[] = saved ? JSON.parse(saved) : defaultModules;

    const updated = modules.map((m) => {
      if (m.id === moduleId) {
        return { ...m, progress: newProgress };
      }
      return m;
    });

    await AsyncStorage.setItem(MODULES_KEY, JSON.stringify(updated));
    return updated.find((m) => m.id === moduleId) || null;
  } catch (error) {
    console.error("Error updating module progress:", error);
    return null;
  }
};