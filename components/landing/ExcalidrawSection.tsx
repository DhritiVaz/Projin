import { MousePointer2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const BULLETS = [
  "Draw user flows and wireframes",
  "Plan system architecture",
  "Collaborate and iterate",
  "Export and share your diagrams",
];

const NODES = [
  { label: "User", x: 8, y: 6 },
  { label: "Web App", x: 38, y: 6 },
  { label: "Start Service", x: 70, y: 6 },
  { label: "Auth Service", x: 22, y: 42 },
  { label: "Data Service", x: 54, y: 42 },
  { label: "User Service", x: 38, y: 76 },
];

function FlowchartMock() {
  return (
    <div className="rounded-md border border-border bg-bg overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-2 px-4 py-2.5 text-text-secondary">
        <MousePointer2 className="w-3.5 h-3.5" />
        <span className="text-xs">Excalidraw canvas</span>
      </div>
      <div className="relative h-64 p-4 bg-surface">
        {NODES.map((n) => (
          <div
            key={n.label}
            className="absolute border border-border bg-bg rounded-sm px-3 py-1.5 text-[11px] font-medium -translate-x-1/2"
            style={{ left: `${n.x + 10}%`, top: `${n.y}%` }}
          >
            {n.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExcalidrawSection() {
  return (
    <section id="showcase" className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] mb-4">
            Plan visually with Excalidraw
          </h2>
          <p className="text-text-secondary leading-relaxed mb-5">
            Map out your ideas, user flows, and system architecture with our integrated
            Excalidraw canvas.
          </p>
          <ul className="space-y-2 mb-6">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-text-secondary">
                <span className="w-1 h-1 rounded-full bg-text-secondary" />
                {b}
              </li>
            ))}
          </ul>
          <Link href="/login">
            <Button>Try Excalidraw</Button>
          </Link>
        </div>

        <FlowchartMock />
      </div>
    </section>
  );
}
