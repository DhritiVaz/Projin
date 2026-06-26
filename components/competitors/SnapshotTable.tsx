import { Badge } from "@/components/ui/Badge";
import type { Competitor, Novelty } from "@/lib/pipeline/types";
import { formatRating } from "@/lib/pipeline/format";

export function SnapshotTable({
  competitors,
  novelty,
  projectTitle,
}: {
  competitors: Competitor[];
  novelty?: Novelty;
  projectTitle: string;
}) {
  const sorted = [...competitors].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-text-secondary text-xs border-b border-border">
            <th className="py-2 pr-4 font-medium">Competitor</th>
            <th className="py-2 pr-4 font-medium">Type</th>
            <th className="py-2 pr-4 font-medium">User Base</th>
            <th className="py-2 pr-4 font-medium">Free Tier</th>
            <th className="py-2 pr-4 font-medium">Rating</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border bg-surface">
            <td className="py-2.5 pr-4 font-medium">
              {projectTitle} <span className="text-text-secondary font-normal">(You)</span>
            </td>
            <td className="py-2.5 pr-4 text-text-secondary">—</td>
            <td className="py-2.5 pr-4 text-text-secondary">—</td>
            <td className="py-2.5 pr-4">
              <Badge tone="accent">Planned</Badge>
            </td>
            <td className="py-2.5 pr-4 font-medium">
              {novelty ? `${(novelty.score / 10).toFixed(1)}/10` : "—"}
            </td>
          </tr>
          {sorted.map((c) => (
            <tr key={c.name} className="border-b border-border">
              <td className="py-2.5 pr-4 font-medium">{c.name}</td>
              <td className="py-2.5 pr-4">
                <Badge tone={c.type === "direct" ? "danger" : c.type === "indirect" ? "warning" : "neutral"}>
                  {c.type}
                </Badge>
              </td>
              <td className="py-2.5 pr-4 text-text-secondary">{c.userBase}</td>
              <td className="py-2.5 pr-4 text-text-secondary">{c.pricingFree}</td>
              <td className="py-2.5 pr-4 font-medium">{formatRating(c.rating)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
