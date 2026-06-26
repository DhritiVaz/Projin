import { type TextareaHTMLAttributes } from "react";

export function Textarea({
  className = "",
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`w-full bg-bg border border-border rounded-md px-4 py-3 text-base text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-text-primary/30 resize-none ${className}`}
      {...props}
    />
  );
}
