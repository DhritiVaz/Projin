"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { NoveltyGauge } from "@/components/pipeline/NoveltyGauge";
import { useReport, type Report } from "@/lib/hooks/useReport";
import { PIPELINE_STEPS, type PipelineStepName } from "@/lib/pipeline/types";

const STEP_LABELS: Record<PipelineStepName, string> = {
  novelty: "Novelty rating",
  competitors: "Competitor discovery",
  prosCons: "Pros & cons",
  noveltySuggestions: "Differentiation ideas",
  gapAnalysis: "Gap analysis",
  userBaseWtp: "User base & pricing",
  techStack: "Tech stack",
};

export default function ProjectOverviewPage() {
  const { reportId } = useParams<{ reportId: string }>();
  const { report, setReport, error, refetch } = useReport(reportId);
  const [runError, setRunError] = useState<string | null>(null);
  const [failedStep, setFailedStep] = useState<PipelineStepName | null>(null);
  const runningRef = useRef(false);

  async function runPipeline(seed?: Report) {
    if (runningRef.current) return;
    runningRef.current = true;
    setRunError(null);
    setFailedStep(null);

    let current = seed ?? (await refetch());
    if (!current) {
      runningRef.current = false;
      return;
    }

    for (const step of PIPELINE_STEPS) {
      if (current.data?.[step]) continue;

      const res = await fetch("/api/pipeline/step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportId, step }),
      });
      const json = await res.json();

      if (!res.ok) {
        setRunError(json.error ?? `Step "${step}" failed`);
        setFailedStep(step);
        runningRef.current = false;
        return;
      }

      current = {
        ...current,
        data: { ...current.data, [step]: json.result },
        status: json.isLastStep ? "completed" : current.status,
      };
      setReport(current);
    }

    runningRef.current = false;
  }

  useEffect(() => {
    runPipeline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reportId]);

  if (error && !report) {
    return <p className="text-red-500">{error}</p>;
  }
  if (!report) {
    return <p className="text-text-secondary animate-pulse">Loading project…</p>;
  }

  const completedCount = PIPELINE_STEPS.filter((s) => report.data?.[s]).length;
  const allDone = completedCount === PIPELINE_STEPS.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">{report.title}</h1>
        <p className="text-text-secondary text-sm">{report.raw_idea}</p>
      </div>

      {!allDone && (
        <Card>
          <p className="font-medium text-sm mb-3">Running AI research…</p>
          <ProgressBar current={completedCount} total={PIPELINE_STEPS.length} />
          <ul className="mt-4 space-y-1.5 text-sm">
            {PIPELINE_STEPS.map((step) => (
              <li key={step} className="flex items-center gap-2">
                {report.data?.[step] ? (
                  <Badge tone="success">Done</Badge>
                ) : step === failedStep ? (
                  <Badge tone="danger">Failed</Badge>
                ) : (
                  <Badge tone="neutral">Waiting</Badge>
                )}
                {STEP_LABELS[step]}
              </li>
            ))}
          </ul>
          {runError && (
            <div className="mt-3 flex items-center gap-3">
              <p className="text-red-500 text-sm">{runError}</p>
              <Button variant="secondary" onClick={() => runPipeline(report)}>
                Retry
              </Button>
            </div>
          )}
        </Card>
      )}

      {report.data.novelty && (
        <Card>
          <p className="font-semibold text-sm mb-3">Novelty Rating</p>
          <NoveltyGauge novelty={report.data.novelty} />
        </Card>
      )}

      {report.data.prosCons && (
        <Card>
          <p className="font-semibold text-sm mb-3">Pros &amp; Cons</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-text-secondary text-xs mb-2">Pros</p>
              <ul className="list-disc list-inside space-y-1">
                {report.data.prosCons.pros.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <div>
              <p className="text-text-secondary text-xs mb-2">Cons</p>
              <ul className="list-disc list-inside space-y-1">
                {report.data.prosCons.cons.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {report.data.noveltySuggestions && (
        <Card>
          <p className="font-semibold text-sm mb-3">Ways to Differentiate</p>
          <ul className="space-y-2 text-sm">
            {report.data.noveltySuggestions.map((s) => (
              <li key={s.suggestion} className="flex items-start gap-2">
                <Badge tone={s.difficulty === "Easy" ? "success" : s.difficulty === "Medium" ? "warning" : "danger"}>
                  {s.difficulty}
                </Badge>
                <span>{s.suggestion}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {allDone && (
        <Card className="border border-border">
          <p className="font-semibold text-sm mb-1">Research complete</p>
          <p className="text-text-secondary text-sm mb-3">
            Explore Competitors, Market Insights, and Tech Stack in the sidebar, then head to PRD &amp;
            Prompts to generate your build plan.
          </p>
          <Link href={`/dashboard/${reportId}/competitors`}>
            <Button>View Competitors →</Button>
          </Link>
        </Card>
      )}
    </div>
  );
}
