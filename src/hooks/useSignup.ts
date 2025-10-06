import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useSignup = (setToken: (token: string | null) => void) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSignup = async (
    onError: () => void,
    onPress: () => void
  ) => {
    if (!email || !password) {
      setError("All fields are required");
      onError();
      return;
    }

    setIsLoading(true);
    setError("");
    onPress();

    // Simulate account creation
    setTimeout(async () => {
      await AsyncStorage.setItem("userEmail", email);
      await AsyncStorage.setItem("userPassword", password);

      setShowSuccess(true);

      // Auto-login after signup
      setTimeout(async () => {
        const fakeToken = "sample-token";
        await AsyncStorage.setItem("authToken", fakeToken);
        setToken(fakeToken);
      }, 1000);
    }, 800);
  };

  return {
    email,
    password,
    error,
    isLoading,
    emailFocused,
    passwordFocused,
    showSuccess,
    setEmail,
    setPassword,
    setEmailFocused,
    setPasswordFocused,
    handleSignup,
  };
};