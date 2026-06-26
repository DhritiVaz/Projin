"use client";

import { useState } from "react";
import { Copy, Check, ChevronDown } from "lucide-react";
import type { Prd } from "@/lib/pipeline/types";

export function VibePromptCard({
  step,
  index,
  defaultOpen,
}: {
  step: Prd["vibePrompts"][number];
  index: number;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen ?? index === 0);
  const [copied, setCopied] = useState(false);

  function handleCopy(e: React.MouseEvent) {
    e.stopPropagation();
    navigator.clipboard.writeText(step.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="border border-border rounded-md overflow-hidden">
      <button onClick={() => setOpen((o) => !o)} className="w-full flex items-center justify-between px-4 py-3 text-left">
        <div>
          <p className="font-medium text-sm">
            {index + 1}. {step.title}
          </p>
          <p className="text-text-secondary text-xs mt-0.5">{step.description}</p>
        </div>
        <ChevronDown className={`w-4 h-4 text-text-secondary shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="border-t border-border p-3">
          <div className="relative">
            <pre className="bg-bg border border-border rounded-md p-3 text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
              {step.prompt}
            </pre>
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 bg-bg border border-border rounded-sm hover:bg-surface"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-text-primary" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
