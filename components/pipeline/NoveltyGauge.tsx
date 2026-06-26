import type { Novelty } from "@/lib/pipeline/types";
import { Badge } from "@/components/ui/Badge";

const LABEL_TONE: Record<Novelty["label"], "success" | "accent" | "warning" | "danger"> = {
  "Highly Novel": "success",
  "Moderately Novel": "accent",
  Crowded: "warning",
  Redundant: "danger",
};

const LEVEL_TONE: Record<"High" | "Medium" | "Low", "success" | "warning" | "danger"> = {
  High: "success",
  Medium: "warning",
  Low: "danger",
};

const BADGES: Array<{ key: keyof Novelty; label: string }> = [
  { key: "marketPotential", label: "Market Potential" },
  { key: "competition", label: "Competition" },
  { key: "uniqueness", label: "Uniqueness" },
  { key: "implementationComplexity", label: "Implementation" },
];

export function NoveltyGauge({ novelty }: { novelty: Novelty }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="text-3xl font-semibold">{novelty.score}</span>
        <span className="text-text-secondary text-sm">/ 100</span>
        <Badge tone={LABEL_TONE[novelty.label]}>{novelty.label}</Badge>
      </div>
      <div className="h-2 w-full bg-border rounded-sm overflow-hidden">
        <div className="h-full bg-text-primary" style={{ width: `${novelty.score}%` }} />
      </div>
      <p className="text-sm text-text-secondary leading-relaxed">{novelty.reasoning}</p>

      {novelty.marketPotential && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
          {BADGES.map((b) => {
            const value = novelty[b.key] as "High" | "Medium" | "Low";
            return (
              <div key={b.key} className="border border-border rounded-sm p-2.5">
                <Badge tone={LEVEL_TONE[value]}>{value}</Badge>
                <p className="text-text-secondary text-xs mt-1">{b.label}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
