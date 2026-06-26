import type { LucideIcon } from "lucide-react";

export function IconCircle({ icon: Icon, size = "md" }: { icon: LucideIcon; size?: "sm" | "md" }) {
  const dims = size === "sm" ? "w-9 h-9" : "w-11 h-11";
  const iconDims = size === "sm" ? "w-4 h-4" : "w-5 h-5";
  return (
    <span
      className={`inline-flex items-center justify-center ${dims} rounded-md border border-border bg-bg text-text-primary shrink-0`}
    >
      <Icon className={iconDims} strokeWidth={1.75} />
    </span>
  );
}
