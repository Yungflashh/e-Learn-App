import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";
import { useSignup } from "../hooks/useSignup";
import { useSignupAnimations } from "../hooks/useSignupAnimations";
import { BackgroundGradient } from "../components/BackgroundGradient";
import { SignupHeader } from "../components/SignupHeader";
import { AuthForm } from "../components/AuthForm";
import { SuccessOverlay } from "../components/SuccessOverlay";

type SignupScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Signup"
>;

type Props = {
  setToken: (token: string | null) => void;
};

export default function SignupScreen({ setToken }: Props) {
  const navigation = useNavigation<SignupScreenNavigationProp>();

  const {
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
  } = useSignup(setToken);

  const {
    fadeAnim,
    slideAnim,
    shakeAnim,
    buttonScale,
    successScale,
    progressAnim,
    startEntranceAnimation,
    triggerShakeAnimation,
    triggerButtonPressAnimation,
  } = useSignupAnimations();

  useEffect(() => {
    startEntranceAnimation();
  }, []);

  const onSignup = () => {
    handleSignup(triggerShakeAnimation, triggerButtonPressAnimation);
  };

 
  let animatedStyles;

  try {
 const animatedStyles = {
  opacity: fadeAnim,
  transform: [
    { translateY: slideAnim }, 
    { translateX: shakeAnim }, 
  ],
};
  } catch (error) {
    console.error("❌ Error applying transform in SignupScreen:", error);

  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <BackgroundGradient variant="signup" />

       <View style={[styles.contentContainer, animatedStyles]}>

          <SignupHeader />

          <AuthForm
            mode="signup"
            email={email}
            password={password}
            error={error}
            isLoading={isLoading}
            emailFocused={emailFocused}
            passwordFocused={passwordFocused}
            buttonScale={buttonScale}
            progressAnim={progressAnim}
            setEmail={setEmail}
            setPassword={setPassword}
            setEmailFocused={setEmailFocused}
            setPasswordFocused={setPasswordFocused}
            onSubmit={onSignup}
            onNavigateToAlt={() => navigation.navigate("Login")}
          />
        </View>

        {showSuccess && <SuccessOverlay successScale={successScale} />}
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
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
});
