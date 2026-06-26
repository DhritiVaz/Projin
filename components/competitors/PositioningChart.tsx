import type { Competitor, Novelty } from "@/lib/pipeline/types";

const DOT_COLORS = ["#37352f", "#787774", "#9b9a97", "#55534e", "#6b6b6b", "#444444"];

export function PositioningChart({
  competitors,
  novelty,
  projectTitle,
}: {
  competitors: Competitor[];
  novelty?: Novelty;
  projectTitle: string;
}) {
  const maxFeatures = Math.max(...competitors.map((c) => c.keyFeatures.length), 1);

  const points = competitors.map((c, i) => ({
    name: c.name,
    x: (c.keyFeatures.length / maxFeatures) * 90 + 5,
    y: 100 - ((c.rating ?? 0) / 10) * 90 - 5,
    color: DOT_COLORS[i % DOT_COLORS.length],
  }));

  const yourPoint = novelty ? { x: 50, y: 100 - (novelty.score / 100) * 90 - 5 } : null;

  return (
    <div>
      <div className="relative w-full aspect-[4/3] border border-border rounded-md bg-surface">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <line x1="50" y1="0" x2="50" y2="100" stroke="var(--color-border)" strokeWidth="0.3" strokeDasharray="1,1" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="var(--color-border)" strokeWidth="0.3" strokeDasharray="1,1" />

          {points.map((p) => (
            <g key={p.name}>
              <circle cx={p.x} cy={p.y} r="2" fill={p.color} />
              <text x={p.x} y={p.y - 3} fontSize="3" textAnchor="middle" fill="var(--color-text-secondary)">
                {p.name}
              </text>
            </g>
          ))}

          {yourPoint && (
            <g>
              <circle cx={yourPoint.x} cy={yourPoint.y} r="2.4" fill="none" stroke="var(--color-text-primary)" strokeWidth="0.6" />
              <circle cx={yourPoint.x} cy={yourPoint.y} r="1" fill="var(--color-text-primary)" />
              <text x={yourPoint.x} y={yourPoint.y - 4} fontSize="3" fontWeight="600" textAnchor="middle" fill="var(--color-text-primary)">
                {projectTitle} (You)
              </text>
            </g>
          )}
        </svg>
      </div>
      <div className="flex justify-between text-xs text-text-secondary mt-2">
        <span>Fewer features</span>
        <span>Feature completeness (est.)</span>
        <span>More features</span>
      </div>
      <p className="text-xs text-text-secondary mt-1">
        Y-axis: AI-rated competitor quality. Your project&apos;s position is estimated from its novelty
        score until you&apos;ve shipped real features.
      </p>
    </div>
  );
}
