"use client";

import { useParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CompetitorCard } from "@/components/pipeline/CompetitorCard";
import { CompetitorTabs, ComingSoonTab } from "@/components/competitors/CompetitorTabs";
import { SnapshotTable } from "@/components/competitors/SnapshotTable";
import { PositioningChart } from "@/components/competitors/PositioningChart";
import { OpportunityCards } from "@/components/competitors/OpportunityCards";
import { useReport } from "@/lib/hooks/useReport";
import { formatRating } from "@/lib/pipeline/format";

export default function CompetitorsPage() {
  const { reportId } = useParams<{ reportId: string }>();
  const { report, error } = useReport(reportId);

  if (error && !report) return <p className="text-red-500">{error}</p>;
  if (!report) return <p className="text-text-secondary animate-pulse">Loading…</p>;

  const { competitors, novelty, gapAnalysis } = report.data;

  if (!competitors) {
    return (
      <Card>
        <p className="text-text-secondary text-sm">
          Competitor research hasn&apos;t run yet — head to AI Research to kick off the pipeline.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-1">Competitors</h1>
          <p className="text-text-secondary text-sm">Deep analysis of existing solutions in the market</p>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1">
        <Card className="min-w-[180px] shrink-0 border border-border bg-surface">
          <p className="text-xs text-text-secondary mb-1">Your Project</p>
          <p className="font-semibold text-sm mb-2">{report.title}</p>
          <p className="font-medium text-sm">{novelty ? `${(novelty.score / 10).toFixed(1)}/10` : "—"}</p>
        </Card>
        {competitors.map((c) => (
          <Card key={c.name} className="min-w-[180px] shrink-0">
            <div className="flex items-center justify-between mb-1">
              <p className="font-semibold text-sm">{c.name}</p>
              <Badge tone={c.type === "direct" ? "danger" : c.type === "indirect" ? "warning" : "neutral"}>
                {c.type}
              </Badge>
            </div>
            <p className="text-text-secondary text-xs mb-2 line-clamp-2">{c.workflow}</p>
            <p className="font-medium text-sm">{formatRating(c.rating)}</p>
          </Card>
        ))}
      </div>

      <CompetitorTabs>
        {(active) => {
          if (active === "Overview") {
            return (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <p className="font-semibold text-sm mb-1">Competitor Snapshot</p>
                    <p className="text-text-secondary text-xs mb-4">Side-by-side overview of key metrics</p>
                    <SnapshotTable competitors={competitors} novelty={novelty} projectTitle={report.title} />
                  </Card>
                  <Card>
                    <p className="font-semibold text-sm mb-1">Market Positioning</p>
                    <p className="text-text-secondary text-xs mb-4">Based on rating and feature completeness</p>
                    <PositioningChart competitors={competitors} novelty={novelty} projectTitle={report.title} />
                  </Card>
                </div>

                {gapAnalysis && (
                  <div>
                    <p className="font-semibold mb-1">What you can learn</p>
                    <p className="text-text-secondary text-sm mb-4">Top opportunities and gaps in the market</p>
                    <OpportunityCards gaps={gapAnalysis} />
                  </div>
                )}

                <div>
                  <p className="font-semibold mb-3">Top Competitors Deep Dive</p>
                  <div className="space-y-2">
                    {competitors.map((c) => (
                      <CompetitorCard key={c.name} competitor={c} />
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          if (active === "Comparison Table") {
            return (
              <Card>
                <SnapshotTable competitors={competitors} novelty={novelty} projectTitle={report.title} />
              </Card>
            );
          }

          if (active === "Gaps Analysis") {
            return gapAnalysis ? (
              <ul className="space-y-3 text-sm">
                {gapAnalysis.map((g) => (
                  <Card key={g.gap}>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge tone={g.priority === "High" ? "danger" : g.priority === "Medium" ? "warning" : "neutral"}>
                        {g.priority}
                      </Badge>
                      <span className="font-medium">{g.gap}</span>
                    </div>
                    <p className="text-text-secondary">{g.howIdeaFills}</p>
                  </Card>
                ))}
              </ul>
            ) : (
              <p className="text-text-secondary text-sm">Gap analysis hasn&apos;t run yet.</p>
            );
          }

          return <ComingSoonTab label={active} />;
        }}
      </CompetitorTabs>
    </div>
  );
}
