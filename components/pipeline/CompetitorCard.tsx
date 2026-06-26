"use client";

import { useState } from "react";
import type { Competitor } from "@/lib/pipeline/types";
import { formatRating } from "@/lib/pipeline/format";
import { Badge } from "@/components/ui/Badge";

const TYPE_TONE = {
  direct: "danger",
  indirect: "warning",
  adjacent: "neutral",
} as const;

export function CompetitorCard({ competitor }: { competitor: Competitor }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-border rounded-md overflow-hidden">
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-bg/50"
      >
        <span className="flex items-center gap-2">
          <span className="font-medium text-sm">{competitor.name}</span>
          <Badge tone={TYPE_TONE[competitor.type]}>{competitor.type}</Badge>
          <span className="text-text-secondary text-xs">{formatRating(competitor.rating)}</span>
        </span>
        <span className="text-text-secondary text-sm">{expanded ? "−" : "+"}</span>
      </button>
      {expanded && (
        <div className="px-4 pb-4 pt-1 border-t border-border space-y-3 text-sm">
          <Field label="Workflow" value={competitor.workflow} />
          <Field label="User base" value={competitor.userBase} />
          <div>
            <p className="text-text-secondary text-xs mb-1">Key features</p>
            <ul className="list-disc list-inside space-y-0.5">
              {competitor.keyFeatures.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <Field label="Free tier" value={competitor.pricingFree} />
          <Field label="Paid tiers" value={competitor.pricingPaid} />
          <div>
            <p className="text-text-secondary text-xs mb-1">Known gaps</p>
            <ul className="list-disc list-inside space-y-0.5">
              {competitor.gaps.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <Field label="UI" value={competitor.uiDescription} />
          {competitor.demoLink && (
            <a
              href={competitor.demoLink}
              target="_blank"
              rel="noreferrer"
              className="text-text-secondary text-sm hover:text-text-primary underline"
            >
              Demo link →
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-text-secondary text-xs mb-1">{label}</p>
      <p className="leading-relaxed">{value}</p>
    </div>
  );
}
