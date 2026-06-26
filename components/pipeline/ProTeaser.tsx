import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";

export function ProTeaser({
  title,
  description,
  preview,
}: {
  title: string;
  description: string;
  preview?: ReactNode;
}) {
  return (
    <div className="relative border border-border rounded-md overflow-hidden">
      <div className="px-5 py-4 pointer-events-none select-none blur-sm opacity-50">
        <p className="font-semibold text-sm mb-2">{title}</p>
        {preview ?? (
          <div className="space-y-2">
            <div className="h-3 bg-border rounded-sm w-3/4" />
            <div className="h-3 bg-border rounded-sm w-1/2" />
            <div className="h-3 bg-border rounded-sm w-2/3" />
          </div>
        )}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-bg/40">
        <Badge tone="accent">Pro</Badge>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-text-secondary text-center max-w-xs px-4">
          {description}
        </p>
        <button
          disabled
          className="mt-1 text-xs px-3 py-1.5 rounded-md bg-text-primary text-bg opacity-50 cursor-not-allowed"
          title="Pro upgrades are coming soon"
        >
          Upgrade to Pro
        </button>
      </div>
    </div>
  );
}
