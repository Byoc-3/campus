type PasswordStrength = "none" | "weak" | "fair" | "strong" | "very-strong";

interface StrengthResult {
  strength: PasswordStrength;
  score: number;
  label: string;
  color: string;
}

export function evaluatePasswordStrength(password: string): StrengthResult {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1)
    return { strength: "weak", score: 1, label: "Weak", color: "bg-error" };
  if (score <= 2)
    return { strength: "fair", score: 2, label: "Fair", color: "bg-warning" };
  if (score <= 3)
    return { strength: "fair", score: 3, label: "Fair", color: "bg-warning" };
  if (score <= 4)
    return { strength: "strong", score: 4, label: "Strong", color: "bg-success" };
  return { strength: "very-strong", score: 5, label: "Very Strong", color: "bg-success" };
}

export const PASSWORD_REQUIREMENTS = [
  { label: "At least 8 characters", test: (pw: string) => pw.length >= 8 },
  { label: "At least 12 characters", test: (pw: string) => pw.length >= 12 },
  { label: "Uppercase letter", test: (pw: string) => /[A-Z]/.test(pw) },
  { label: "Lowercase letter", test: (pw: string) => /[a-z]/.test(pw) },
  { label: "Number", test: (pw: string) => /[0-9]/.test(pw) },
  { label: "Special character", test: (pw: string) => /[^A-Za-z0-9]/.test(pw) },
] as const;
