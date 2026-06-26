export function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  return (
    <div className="w-full">
      <div className="h-1.5 w-full bg-border rounded-sm overflow-hidden">
        <div
          className="h-full bg-text-primary transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-text-secondary">
        Step {Math.min(current, total)} of {total}
      </p>
    </div>
  );
}
