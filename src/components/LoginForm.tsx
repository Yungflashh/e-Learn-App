
import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import { useLogin } from "../hooks/useLogin";
import { useLoginAnimations } from "../hooks/useLoginAnimations";
import { BackgroundGradient } from "../components/BackgroundGradient";
import { LoginHeader } from "../components/LoginHeader";
import { AuthForm } from "../components/AuthForm"; 

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Login"
>;

type Props = {
  setToken: (token: string | null) => void;
};

export default function LoginScreen({ setToken }: Props) {
  const navigation = useNavigation<LoginScreenNavigationProp>();

  const {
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
  } = useLogin(setToken);

  const {
    fadeAnim,
    slideAnim,
    shakeAnim,
    buttonScale,
    startEntranceAnimation,
    triggerShakeAnimation,
    triggerButtonPressAnimation,
  } = useLoginAnimations();

  useEffect(() => {
    startEntranceAnimation();
    
  }, []);

  const onLogin = () => {
    handleLogin();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <BackgroundGradient variant="default" />

        <View
          style={[
            styles.contentContainer,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { translateX: shakeAnim },
              ],
            },
          ]}
        >
          <LoginHeader />

          <AuthForm
            mode="login" 
            email={email}
            password={password}
            error={error}
            isLoading={isLoading}
            emailFocused={emailFocused}
            passwordFocused={passwordFocused}
            buttonScale={buttonScale}
            setEmail={setEmail}
            setPassword={setPassword}
            setEmailFocused={setEmailFocused}
            setPasswordFocused={setPasswordFocused}
            onSubmit={onLogin} 
            onNavigateToAlt={() => navigation.navigate("Signup")} 
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
  },
});
