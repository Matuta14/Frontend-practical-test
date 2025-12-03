import { passStrength } from "../types";

export interface PasswordValidation {
  isValid: boolean;
  errors: string[];
  strength: passStrength;
}

export const validatePassword = (password: string): PasswordValidation => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("At least 8 characters");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("At least 1 uppercase letter");
  }

  if (!/[a-z]/.test(password)) {
    errors.push("At least 1 lowercase letter");
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push("At least 1 special character");
  }

  const isValid = errors.length === 0;

  let strength: passStrength = "weak";

  if (password.length >= 12 && /[0-9]/.test(password) && isValid) {
    strength = "strong";
  } else if (password.length >= 8 && isValid) {
    strength = "medium";
  }

  return { isValid, errors, strength };
};
