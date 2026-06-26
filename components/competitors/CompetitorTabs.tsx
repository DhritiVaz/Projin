"use client";

import { useState, type ReactNode } from "react";

const TABS = ["Overview", "Comparison Table", "Gaps Analysis", "Feature Matrix", "SWOT Analysis"] as const;
export type CompetitorTab = (typeof TABS)[number];

export function CompetitorTabs({
  children,
}: {
  children: (active: CompetitorTab) => ReactNode;
}) {
  const [active, setActive] = useState<CompetitorTab>("Overview");

  return (
    <div>
      <div className="flex items-center gap-5 border-b border-border mb-6">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`pb-3 text-sm -mb-px border-b-2 ${
              active === tab
                ? "border-text-primary font-medium text-text-primary"
                : "border-transparent text-text-secondary hover:text-text-primary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      {children(active)}
    </div>
  );
}

export function ComingSoonTab({ label }: { label: string }) {
  return (
    <div className="border border-dashed border-border rounded-md py-16 text-center">
      <p className="font-medium mb-1">{label} coming soon</p>
      <p className="text-text-secondary text-sm">This view needs a dedicated research step we haven&apos;t built yet.</p>
    </div>
  );
}
