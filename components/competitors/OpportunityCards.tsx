import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Gap } from "@/lib/pipeline/types";

export function OpportunityCards({ gaps }: { gaps: Gap[] }) {
  const top = [...gaps].sort((a, b) => priorityWeight(b.priority) - priorityWeight(a.priority)).slice(0, 4);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {top.map((g) => (
        <Card key={g.gap} className="space-y-2">
          <Badge tone={g.priority === "High" ? "danger" : g.priority === "Medium" ? "warning" : "neutral"}>
            {g.priority} priority
          </Badge>
          <p className="font-medium text-sm">{g.gap}</p>
          <p className="text-text-secondary text-xs leading-relaxed">{g.howIdeaFills}</p>
        </Card>
      ))}
    </div>
  );
}

function priorityWeight(p: Gap["priority"]) {
  return p === "High" ? 2 : p === "Medium" ? 1 : 0;
}
