import Link from "next/link";
import { Info } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Novelty } from "@/lib/pipeline/types";

export function ScoreOverviewCard({
  novelty,
  projectId,
}: {
  novelty: Novelty;
  projectId: string;
}) {
  const scoreOutOf10 = (novelty.score / 10).toFixed(1);

  return (
    <Card className="border border-border">
      <div className="flex items-center gap-1.5 mb-3">
        <p className="font-semibold text-sm">AI project score</p>
        <Info className="w-3.5 h-3.5 text-text-secondary" />
      </div>

      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-3xl font-bold text-text-primary">{scoreOutOf10}</span>
        <span className="text-text-secondary text-sm">/10</span>
      </div>
      <p className="text-sm font-medium mb-1">{novelty.label}</p>
      <p className="text-text-secondary text-xs leading-relaxed mb-4">{novelty.reasoning}</p>

      {(() => {
        const badges: [string, string | undefined][] = [
          ["Market", novelty.marketPotential as string | undefined],
          ["Competition", novelty.competition as string | undefined],
          ["Uniqueness", novelty.uniqueness as string | undefined],
          ["Complexity", novelty.implementationComplexity as string | undefined],
        ];
        if (!badges.some(([, v]) => v)) return null;
        return (
          <div className="grid grid-cols-2 gap-2 mb-4">
            {badges.map(([label, value]) => (
              <div key={label} className="rounded-sm p-2 bg-surface">
                <Badge>{value ?? "—"}</Badge>
                <p className="text-text-secondary text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        );
      })()}

      <Link href={`/dashboard/${projectId}`} className="text-text-secondary text-sm hover:text-text-primary underline-offset-2 hover:underline">
        View full project →
      </Link>
    </Card>
  );
}
