"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SECTION_LABELS: Record<string, string> = {
  "": "AI Research",
  competitors: "Competitors",
  "market-insights": "Market Insights",
  "tech-stack": "Tech Stack",
  prd: "PRD & Prompts",
  excalidraw: "Excalidraw",
  github: "GitHub Analysis",
};

export function Breadcrumb({ projectTitle, reportId }: { projectTitle: string; reportId: string }) {
  const pathname = usePathname();
  const suffix = pathname.replace(`/dashboard/${reportId}`, "").replace(/^\//, "");
  const sectionLabel = SECTION_LABELS[suffix] ?? "AI Research";

  return (
    <nav className="flex items-center gap-1.5 text-sm">
      <Link href="/projects" className="text-text-secondary hover:text-text-primary">
        Projects
      </Link>
      <span className="text-text-secondary">›</span>
      <Link href={`/dashboard/${reportId}`} className="text-text-secondary hover:text-text-primary truncate max-w-[160px]">
        {projectTitle}
      </Link>
      <span className="text-text-secondary">›</span>
      <span className="font-medium truncate">{sectionLabel}</span>
    </nav>
  );
}
