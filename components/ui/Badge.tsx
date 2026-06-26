import { type HTMLAttributes } from "react";

type Tone = "neutral" | "accent" | "success" | "warning" | "danger";

const TONE_CLASSES: Record<Tone, string> = {
  neutral: "bg-[var(--color-tag)] text-text-secondary",
  accent: "bg-[var(--color-tag)] text-text-primary",
  success: "bg-[var(--color-tag)] text-text-secondary",
  warning: "bg-[var(--color-tag)] text-text-secondary",
  danger: "bg-[var(--color-tag)] text-text-secondary",
};

export function Badge({
  tone = "neutral",
  className = "",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-sm ${TONE_CLASSES[tone]} ${className}`}
      {...props}
    />
  );
}
