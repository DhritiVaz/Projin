"use client";

import { useState } from "react";
import Link from "next/link";
import { MoreVertical, Folder } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ICON_TILE } from "@/lib/ui/iconTile";

export type ProjectListItem = {
  id: string;
  title: string;
  raw_idea: string;
  status: "in_progress" | "completed" | "approved";
  updated_at: string;
  progressPct: number;
};

const STATUS_LABEL: Record<ProjectListItem["status"], string> = {
  in_progress: "In Progress",
  completed: "Completed",
  approved: "Completed",
};

const STATUS_TONE: Record<ProjectListItem["status"], "neutral" | "accent"> = {
  in_progress: "neutral",
  completed: "accent",
  approved: "accent",
};

function timeAgo(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `Updated ${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `Updated ${hours}h ago`;
  return `Updated ${Math.round(hours / 24)}d ago`;
}

export function ProjectRow({
  project,
  onDeleted,
}: {
  project: ProjectListItem;
  index: number;
  onDeleted?: (id: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const pct = project.progressPct;
  const circumference = 2 * Math.PI * 14;
  const offset = circumference * (1 - pct / 100);

  async function handleDelete() {
    setDeleting(true);
    const res = await fetch(`/api/reports/${project.id}`, { method: "DELETE" });
    if (res.ok) onDeleted?.(project.id);
    setDeleting(false);
    setMenuOpen(false);
  }

  return (
    <div className="flex items-center gap-4 px-4 py-3 hover:bg-surface rounded-md relative">
      <span className={ICON_TILE}>
        <Folder className="w-4 h-4" />
      </span>

      <Link href={`/dashboard/${project.id}`} className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{project.title}</p>
        <p className="text-text-secondary text-xs truncate">{project.raw_idea}</p>
      </Link>

      <Badge tone={STATUS_TONE[project.status]}>{STATUS_LABEL[project.status]}</Badge>
      <span className="text-xs text-text-secondary w-24 shrink-0">{timeAgo(project.updated_at)}</span>

      <svg width="32" height="32" className="shrink-0 -rotate-90">
        <circle cx="16" cy="16" r="14" fill="none" stroke="var(--color-border)" strokeWidth="3" />
        <circle
          cx="16"
          cy="16"
          r="14"
          fill="none"
          stroke="var(--color-text-primary)"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
        <text
          x="16"
          y="17"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="8"
          fill="var(--color-text-primary)"
          transform="rotate(90 16 16)"
        >
          {pct}%
        </text>
      </svg>

      <div className="relative shrink-0">
        <button onClick={() => setMenuOpen((o) => !o)} className="p-1 text-text-secondary hover:text-text-primary">
          <MoreVertical className="w-4 h-4" />
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-7 z-10 bg-bg border border-border rounded-md overflow-hidden w-32 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
            <Link
              href={`/dashboard/${project.id}`}
              className="block px-3 py-2 text-sm hover:bg-surface"
              onClick={() => setMenuOpen(false)}
            >
              Open
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="w-full text-left px-3 py-2 text-sm text-text-secondary hover:bg-surface"
            >
              {deleting ? "Deleting…" : "Delete"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
