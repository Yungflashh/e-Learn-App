export interface PasswordStrength {
  strength: number;
  label: string;
  color: string;
}

export const getPasswordStrength = (password: string): PasswordStrength => {
  if (password.length === 0) {
    return { strength: 0, label: "", color: "#334155" };
  }
  if (password.length < 6) {
    return { strength: 0.33, label: "Weak", color: "#EF4444" };
  }
  if (password.length < 10) {
    return { strength: 0.66, label: "Medium", color: "#F59E0B" };
  }
  return { strength: 1, label: "Strong", color: "#10B981" };
};