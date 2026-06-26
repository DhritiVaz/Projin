import { Settings } from "lucide-react";
import { Logo } from "./Logo";
import { Badge } from "@/components/ui/Badge";

const SIDEBAR_ITEMS = [
  "Overview",
  "Analysis",
  "Competitors",
  "Market Insights",
  "Tech Stack",
  "PRD & Prompts",
  "GitHub Analysis",
  "AI Coach",
];

const COMPETITORS = [
  { name: "Habitica", userBase: "2M+", pricing: "Free + $5/mo", rating: "7.2/10" },
  { name: "Streaks", userBase: "500K+", pricing: "$4.99", rating: "6.8/10" },
  { name: "Loop Habit Tracker", userBase: "1M+", pricing: "Free", rating: "6.5/10" },
  { name: "Fabulous", userBase: "10M+", pricing: "Free + $39.99/yr", rating: "7.8/10" },
];

const RATING_BADGES = [
  { label: "Market Potential", value: "High" },
  { label: "Competition", value: "Moderate" },
  { label: "Uniqueness", value: "High" },
  { label: "Implementation", value: "Medium" },
];

export function DashboardMock() {
  return (
    <div className="bg-bg overflow-hidden text-left">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <Logo />
        <Settings className="w-4 h-4 text-text-secondary" />
      </div>

      <div className="flex">
        <div className="hidden sm:block w-36 bg-surface border-r border-border py-3 shrink-0">
          {SIDEBAR_ITEMS.map((item, i) => (
            <p
              key={item}
              className={`px-4 py-1.5 text-xs ${
                i === 1 ? "text-text-primary font-medium bg-bg/60" : "text-text-secondary"
              }`}
            >
              {item}
            </p>
          ))}
        </div>

        <div className="flex-1 p-4 space-y-4 min-w-0">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-sm">AI Project Analysis</p>
            <Badge>Analysis complete</Badge>
          </div>

          <div className="rounded-md p-3 space-y-3">
            <div>
              <p className="font-semibold text-sm">AI Habit Tracker</p>
              <p className="text-text-secondary text-xs">Productivity · Health · AI</p>
            </div>

            <div>
              <p className="text-text-secondary text-xs mb-0.5">Overall rating</p>
              <p className="text-text-primary font-bold text-lg">8.6/10</p>
              <p className="text-text-secondary text-xs leading-snug mt-1">
                High potential project with strong market demand and good differentiation
                opportunities.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {RATING_BADGES.map((b) => (
                <div key={b.label} className="rounded-sm p-2 bg-surface">
                  <p className="text-[11px] font-medium">{b.value}</p>
                  <p className="text-text-secondary text-[10px] mt-0.5 leading-snug">{b.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-semibold text-sm mb-2">Top competitors found</p>
            <div className="space-y-1">
              {COMPETITORS.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between text-xs px-1 py-2 hover:bg-surface rounded-sm"
                >
                  <span className="font-medium">{c.name}</span>
                  <span className="text-text-secondary hidden sm:inline">{c.userBase}</span>
                  <span className="text-text-secondary hidden sm:inline">{c.pricing}</span>
                  <span className="font-medium">{c.rating}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-2 text-xs text-center py-2 text-text-secondary hover:text-text-primary">
              View all competitors →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
