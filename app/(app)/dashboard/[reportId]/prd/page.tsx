"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Download, Copy, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { VibePromptCard } from "@/components/prd/VibePromptCard";
import { useReport } from "@/lib/hooks/useReport";
import type { Prd } from "@/lib/pipeline/types";

const TABS = ["PRD", "User Stories", "Technical Specs", "Change Log"] as const;

function prdToMarkdown(prd: Prd, title: string): string {
  return `# ${prd.title}

## Overview
${prd.overview}

## Goals
${prd.goals.map((g) => `- ${g}`).join("\n")}

## Target Users
${(prd.targetUsers ?? []).map((u) => `- ${u}`).join("\n")}

## Key Features
${(prd.features ?? []).map((f) => `- ${f}`).join("\n")}

## User Stories
${(prd.userStories ?? []).map((s) => `- ${s}`).join("\n")}

## Acceptance Criteria
${(prd.acceptanceCriteria ?? []).map((a) => `- ${a}`).join("\n")}

## Tech Stack
${prd.techStackSummary}

## Success Metrics
${prd.successMetrics.map((m) => `- ${m}`).join("\n")}

## Vibe Coding Prompts
${(prd.vibePrompts ?? [])
  .map((s, i) => `### ${i + 1}. ${s.title}\n${s.description}\n\n\`\`\`\n${s.prompt}\n\`\`\``)
  .join("\n\n")}
`;
}

export default function PrdPage() {
  const { reportId } = useParams<{ reportId: string }>();
  const { report, setReport, error } = useReport(reportId);
  const [tab, setTab] = useState<(typeof TABS)[number]>("PRD");
  const [approving, setApproving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [approveError, setApproveError] = useState<string | null>(null);

  if (error && !report) return <p className="text-red-500">{error}</p>;
  if (!report) return <p className="text-text-secondary animate-pulse">Loading…</p>;

  const allStepsDone = ["novelty", "competitors", "prosCons", "noveltySuggestions", "gapAnalysis", "userBaseWtp", "techStack"]
    .every((s) => (report.data as Record<string, unknown>)[s]);

  async function generate(withFeedback?: string) {
    setApproving(true);
    setApproveError(null);
    const res = await fetch(`/api/reports/${reportId}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feedback: withFeedback }),
    });
    const json = await res.json();
    setApproving(false);
    if (!res.ok) {
      setApproveError(json.error ?? "PRD generation failed");
      return;
    }
    setReport((r) => (r ? { ...r, prd: json.prd, status: "approved" } : r));
    setFeedback("");
  }

  function handleExport() {
    if (!report?.prd) return;
    const blob = new Blob([prdToMarkdown(report.prd, report.title)], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.title.replace(/\s+/g, "_")}_PRD.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleCopyAll() {
    if (!report?.prd) return;
    navigator.clipboard.writeText(prdToMarkdown(report.prd, report.title));
  }

  if (!allStepsDone) {
    return (
      <Card>
        <p className="text-text-secondary text-sm">
          PRD generation unlocks once all research steps finish — head to AI Research first.
        </p>
      </Card>
    );
  }

  const prd = report.prd;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-1">PRD &amp; Prompts</h1>
          <p className="text-text-secondary text-sm">Your product requirements document and AI prompts to build your project.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {prd && (
            <Button variant="secondary" onClick={() => generate(feedback || undefined)} disabled={approving}>
              {approving ? "Regenerating…" : "Regenerate PRD"}
            </Button>
          )}
          {!prd && (
            <Button onClick={() => generate()} disabled={approving}>
              {approving ? "Generating…" : "Approve & Generate PRD"}
            </Button>
          )}
        </div>
      </div>

      {approveError && <p className="text-red-500 text-sm">{approveError}</p>}

      {!prd ? (
        <Card>
          <p className="text-text-secondary text-sm">
            All research is done. Click &quot;Approve &amp; Generate PRD&quot; to write the PRD and vibe-coding
            prompts.
          </p>
        </Card>
      ) : (
        <>
          <div className="flex items-center gap-5 border-b border-border">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`pb-3 text-sm -mb-px border-b-2 ${
                  tab === t ? "border-text-primary font-medium" : "border-transparent text-text-secondary hover:text-text-primary"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                {tab === "PRD" && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{prd.title}</p>
                      <div className="flex gap-2">
                        <button onClick={handleCopyAll} className="text-text-secondary hover:text-text-primary" title="Copy all">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <Section title="1. Overview"><p className="text-sm leading-relaxed">{prd.overview}</p></Section>
                    <Section title="2. Goals"><BulletList items={prd.goals} /></Section>
                    {prd.targetUsers?.length ? <Section title="3. Target Users"><BulletList items={prd.targetUsers} /></Section> : null}
                    <Section title="4. Key Features"><BulletList items={prd.features} /></Section>
                    {prd.acceptanceCriteria?.length ? <Section title="5. Acceptance Criteria"><BulletList items={prd.acceptanceCriteria} /></Section> : null}
                    <Section title="6. Success Metrics"><BulletList items={prd.successMetrics} /></Section>
                  </div>
                )}

                {tab === "User Stories" && <BulletList items={prd.userStories} />}

                {tab === "Technical Specs" && (
                  <div className="space-y-4 text-sm">
                    <p className="leading-relaxed">{prd.techStackSummary}</p>
                    {report.data.techStack && (
                      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
                        <Field label="Frontend" value={report.data.techStack.frontend} />
                        <Field label="Backend" value={report.data.techStack.backend} />
                        <Field label="Database" value={report.data.techStack.database} />
                        <Field label="AI Layer" value={report.data.techStack.aiLayer} />
                        <Field label="Hosting" value={report.data.techStack.hosting} />
                        <Field label="Auth" value={report.data.techStack.auth} />
                      </div>
                    )}
                  </div>
                )}

                {tab === "Change Log" && (
                  <div className="text-sm">
                    <div className="flex items-center gap-2">
                      <Badge tone="success">v1.0</Badge>
                      <span>Generated {new Date().toLocaleDateString()}</span>
                    </div>
                    <p className="text-text-secondary text-xs mt-2">
                      Version history isn&apos;t tracked yet — regenerating overwrites the current PRD.
                    </p>
                  </div>
                )}
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-sm">Vibe Coding Prompts</p>
                  <Badge tone="accent">Beta</Badge>
                </div>
                <p className="text-text-secondary text-xs mb-3">Paste these into Claude Code, Cursor, or Bolt in order.</p>
                <div className="space-y-2">
                  {(prd.vibePrompts ?? []).length > 0 ? (
                    (prd.vibePrompts ?? []).map((step, i) => (
                      <VibePromptCard key={step.title} step={step} index={i} />
                    ))
                  ) : (
                    <p className="text-text-secondary text-xs">
                      No vibe prompts were saved with this PRD — try regenerating it.
                    </p>
                  )}
                </div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-semibold text-sm">PRD Status</p>
                  <Badge tone="success">{report.status === "approved" ? "Approved" : "Draft"}</Badge>
                </div>
                <p className="text-text-secondary text-xs mb-3">You can regenerate anytime with feedback below.</p>
                <Button variant="outline" onClick={handleExport} className="w-full justify-center flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5" /> Export as Markdown
                </Button>
              </Card>

              <Card className="border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-text-secondary" />
                  <p className="font-semibold text-sm">Need changes?</p>
                </div>
                <p className="text-text-secondary text-xs mb-3">
                  Tell the AI what to change and regenerate the PRD with your feedback.
                </p>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="e.g. Add a mobile app requirement, focus more on B2B users..."
                  rows={3}
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-xs focus:outline-none focus:border-text-primary/30 mb-2"
                />
                <Button
                  variant="invert"
                  className="w-full justify-center"
                  disabled={!feedback.trim() || approving}
                  onClick={() => generate(feedback)}
                >
                  {approving ? "Regenerating…" : "Regenerate with feedback"}
                </Button>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-medium text-sm mb-2">{title}</p>
      {children}
    </div>
  );
}

function BulletList({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="list-disc list-inside space-y-1 text-sm">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-text-secondary text-xs mb-0.5">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
