import { type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "invert" | "outline";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-text-primary text-bg hover:opacity-90",
  secondary: "bg-bg text-text-primary border border-border hover:bg-surface",
  ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface",
  invert: "bg-text-primary text-bg hover:opacity-90",
  outline: "bg-bg text-text-primary border border-border hover:bg-surface",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}
