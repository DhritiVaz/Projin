"use client";

import { useParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { useReport } from "@/lib/hooks/useReport";

export default function TechStackPage() {
  const { reportId } = useParams<{ reportId: string }>();
  const { report, error } = useReport(reportId);

  if (error && !report) return <p className="text-red-500">{error}</p>;
  if (!report) return <p className="text-text-secondary animate-pulse">Loading…</p>;

  const { techStack } = report.data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Tech Stack</h1>
        <p className="text-text-secondary text-sm">Recommended stack, cost estimate, and free APIs</p>
      </div>

      {!techStack ? (
        <Card>
          <p className="text-text-secondary text-sm">
            Tech stack research hasn&apos;t run yet — head to AI Research to kick off the pipeline.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          <Card>
            <p className="font-semibold text-sm mb-4">Recommended Stack</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <Field label="Frontend" value={techStack.frontend} />
              <Field label="Backend" value={techStack.backend} />
              <Field label="Database" value={techStack.database} />
              <Field label="Auth" value={techStack.auth} />
              <Field label="AI Layer" value={techStack.aiLayer} />
              <Field label="Hosting" value={techStack.hosting} />
              <Field label="UI Framework" value={techStack.uiFramework} />
            </div>
          </Card>

          <Card>
            <p className="font-semibold text-sm mb-3">Open-Source Tools</p>
            <div className="flex flex-wrap gap-2">
              {techStack.openSourceTools.map((tool) => (
                <span key={tool} className="text-sm border border-border rounded-sm px-2.5 py-1">
                  {tool}
                </span>
              ))}
            </div>
          </Card>

          <Card>
            <p className="font-semibold text-sm mb-4">Cost Estimate</p>
            <div className="grid grid-cols-3 gap-4">
              <Field label="At 0 users" value={techStack.costAt0Users} />
              <Field label="At 100 users" value={techStack.costAt100Users} />
              <Field label="At 1000 users" value={techStack.costAt1000Users} />
            </div>
          </Card>

          <Card>
            <p className="font-semibold text-sm mb-3">Free APIs &amp; Tools</p>
            <ul className="space-y-1.5">
              {techStack.freeApis.map((api) => (
                <li key={api.name}>
                  <a href={api.link} target="_blank" rel="noreferrer" className="text-text-secondary text-sm hover:text-text-primary underline">
                    {api.name}
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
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
