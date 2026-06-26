import Link from "next/link";
import { Lightbulb, Users, TrendingUp, FileText, PenTool } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ICON_TILE } from "@/lib/ui/iconTile";

const ITEMS = [
  { icon: Lightbulb, title: "Analyze Idea", description: "Paste your idea and get AI analysis" },
  { icon: Users, title: "Find Competitors", description: "Discover competitors and market gaps" },
  { icon: TrendingUp, title: "Market Insights", description: "Get market size and user insights" },
  { icon: FileText, title: "Generate PRD", description: "Get PRD and prompts to start building" },
  { icon: PenTool, title: "Excalidraw", description: "Plan your app flow and architecture" },
];

export function QuickStartGrid() {
  return (
    <div>
      <p className="font-semibold mb-1">Quick start</p>
      <p className="text-text-secondary text-sm mb-4">Start a new project in minutes</p>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {ITEMS.map((item) => (
          <Link key={item.title} href="/dashboard/new">
            <Card className="h-full hover:bg-surface transition-colors space-y-2 border border-border">
              <span className={ICON_TILE}>
                <item.icon className="w-4 h-4" />
              </span>
              <p className="font-medium text-sm">{item.title}</p>
              <p className="text-text-secondary text-xs leading-snug">{item.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
