export const typography = {
  display: {
    size: "2.5rem",
    lineHeight: "1.1",
    weight: "700",
    letterSpacing: "-0.025em",
  },
  h1: {
    size: "2rem",
    lineHeight: "1.2",
    weight: "700",
    letterSpacing: "-0.02em",
  },
  h2: {
    size: "1.5rem",
    lineHeight: "1.3",
    weight: "600",
    letterSpacing: "-0.015em",
  },
  h3: {
    size: "1.25rem",
    lineHeight: "1.4",
    weight: "600",
    letterSpacing: "-0.01em",
  },
  title: {
    size: "1rem",
    lineHeight: "1.5",
    weight: "600",
    letterSpacing: "-0.005em",
  },
  subtitle: {
    size: "0.875rem",
    lineHeight: "1.5",
    weight: "500",
    letterSpacing: "0",
  },
  body: {
    size: "1rem",
    lineHeight: "1.6",
    weight: "400",
    letterSpacing: "0",
  },
  caption: {
    size: "0.8125rem",
    lineHeight: "1.5",
    weight: "400",
    letterSpacing: "0.01em",
  },
  small: {
    size: "0.75rem",
    lineHeight: "1.5",
    weight: "400",
    letterSpacing: "0.02em",
  },
} as const;

export type TypographyVariant = keyof typeof typography;
