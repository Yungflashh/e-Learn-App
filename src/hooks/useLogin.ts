import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useLogin(setToken: (token: string | null) => void) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    setError("");

    const savedEmail = await AsyncStorage.getItem("userEmail");
    const savedPassword = await AsyncStorage.getItem("userPassword");

    setTimeout(async () => {
      if (email === savedEmail && password === savedPassword) {
        const fakeToken = "sample-token";
        await AsyncStorage.setItem("authToken", fakeToken);
        setToken(fakeToken);
      } else {
        setError("Invalid credentials");
        setIsLoading(false);
      }
    }, 800);
  };

  return {
    email,
    password,
    error,
    isLoading,
    emailFocused,
    passwordFocused,
    setEmail,
    setPassword,
    setEmailFocused,
    setPasswordFocused,
    handleLogin,
  };
}
