import React from "react";
import { View, StyleSheet, Animated } from "react-native";
import { EmailInput } from "./EmailInput";
import { PasswordInput } from "./PasswordInput";
import { ErrorMessage } from "./ErrorMessage";
import { AuthButton } from "./AuthButton";
import { TermsText } from "./TermsText";
import { FormDivider } from "./FormDivider";
import { LoginPrompt } from "./LoginPrompt";
import { AuthPrompt } from "./AuthPrompt";

interface AuthFormProps {
  mode: "signup" | "login";
  email: string;
  password: string;
  error: string;
  isLoading: boolean;
  emailFocused: boolean;
  passwordFocused: boolean;
  buttonScale: Animated.Value;
  progressAnim?: Animated.Value; 
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setEmailFocused: (focused: boolean) => void;
  setPasswordFocused: (focused: boolean) => void;
  onSubmit: () => void;
  onNavigateToAlt: () => void; 
}

export const AuthForm: React.FC<AuthFormProps> = ({
  mode,
  email,
  password,
  error,
  isLoading,
  emailFocused,
  passwordFocused,
  buttonScale,
  progressAnim,
  setEmail,
  setPassword,
  setEmailFocused,
  setPasswordFocused,
  onSubmit,
  onNavigateToAlt,
}) => {
  const isSignup = mode === "signup";

  return (
    <View style={styles.formContainer}>
      <EmailInput
        value={email}
        focused={emailFocused}
        hasError={!!error}
        onChangeText={setEmail}
        onFocus={() => setEmailFocused(true)}
        onBlur={() => setEmailFocused(false)}
      />

      <PasswordInput
        value={password}
        focused={passwordFocused}
        hasError={!!error}
        progressAnim={isSignup ? progressAnim : undefined}
        onChangeText={setPassword}
        onFocus={() => setPasswordFocused(true)}
        onBlur={() => setPasswordFocused(false)}
      />

      {error && <ErrorMessage message={error} />}

      <AuthButton 
        isLoading={isLoading}
        buttonScale={buttonScale}
        onPress={onSubmit}
        label={isSignup ? "Sign Up" : "Sign In"}
      />

      {isSignup && <TermsText />}

      <FormDivider />

      <AuthPrompt mode={mode} onPress={onNavigateToAlt} />
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    width: "100%",
  },
});
