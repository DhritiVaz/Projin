import Link from "next/link";
import { Button } from "@/components/ui/Button";

const BULLETS = [
  "Code quality analysis",
  "Performance optimization tips",
  "Feature enhancement ideas",
  "Security vulnerability scanning",
  "Competitor comparison",
];

const METRICS = [
  { label: "Code Quality", score: 85, description: "Good code quality with room for improvement" },
  { label: "Performance", score: 72, description: "Some performance optimizations possible" },
  { label: "Security", score: 90, description: "No critical vulnerabilities found" },
  { label: "Maintainability", score: 78, description: "Good structure, could be more modular" },
];

const SUGGESTIONS = [
  "Add input validation",
  "Implement caching",
  "Add unit tests",
  "Optimize database queries",
  "Add API rate limiting",
];

function RepoAnalysisMock() {
  return (
    <div className="rounded-md border border-border bg-bg p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
      <p className="font-semibold text-sm mb-3">Repository analysis</p>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {METRICS.map((m) => (
          <div key={m.label} className="rounded-sm p-2.5 bg-surface">
            <p className="text-sm font-semibold">{m.score}/100</p>
            <p className="text-xs font-medium mt-1">{m.label}</p>
            <p className="text-text-secondary text-[11px] leading-snug mt-0.5">{m.description}</p>
          </div>
        ))}
      </div>
      <p className="font-semibold text-sm mb-2">Improvement suggestions</p>
      <ol className="space-y-1.5 mb-3">
        {SUGGESTIONS.map((s, i) => (
          <li key={s} className="text-xs text-text-secondary">
            {i + 1}. {s}
          </li>
        ))}
      </ol>
      <button className="w-full text-xs text-center py-2 text-text-secondary hover:text-text-primary">
        View full analysis →
      </button>
    </div>
  );
}

export function GithubSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] mb-4">
            Supercharge your existing projects
          </h2>
          <p className="text-text-secondary leading-relaxed mb-5">
            Connect your GitHub repositories and get AI-powered analysis and improvement
            suggestions.
          </p>
          <ul className="space-y-2 mb-6">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-text-secondary">
                <span className="w-1 h-1 rounded-full bg-text-secondary" />
                {b}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button>Connect GitHub</Button>
            </Link>
            <button className="text-sm text-text-secondary hover:text-text-primary">
              View example analysis
            </button>
          </div>
        </div>

        <RepoAnalysisMock />
      </div>
    </section>
  );
}
