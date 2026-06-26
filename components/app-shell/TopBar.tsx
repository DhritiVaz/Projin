import { Search, Gift, Bell } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function TopBar({ breadcrumb }: { breadcrumb?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-10 bg-bg">
      <div className="h-16 px-6 flex items-center justify-center gap-4">
        {breadcrumb ? (
          <div className="flex-1 min-w-0">{breadcrumb}</div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="w-[360px] relative">
              <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                placeholder="Search projects, competitors, docs..."
                className="w-full bg-surface border border-border rounded-md pl-9 pr-12 py-2 text-sm focus:outline-none focus:border-text-primary/30"
                disabled
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-secondary border border-border rounded-sm px-1.5 py-0.5">
                ⌘K
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Gift className="w-4 h-4 text-text-secondary" />
              <Bell className="w-4 h-4 text-text-secondary" />
              <ThemeToggle defaultDark={false} />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
