import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ICON_TILE_LG } from "@/lib/ui/iconTile";

export function StatCard({
  icon: Icon,
  label,
  value,
  sublabel,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  sublabel: string;
  index?: number;
}) {
  return (
    <Card className="flex items-start justify-between border border-border">
      <div>
        <p className="text-sm text-text-secondary mb-2">{label}</p>
        <p className="text-2xl font-semibold mb-1">{value}</p>
        <p className="text-xs text-text-secondary">{sublabel}</p>
      </div>
      <span className={ICON_TILE_LG}>
        <Icon className="w-5 h-5" />
      </span>
    </Card>
  );
}
