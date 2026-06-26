"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ProjectRow, type ProjectListItem } from "@/components/app-shell/ProjectRow";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectListItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/reports")
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "Failed to load projects");
        setProjects(json.reports);
      })
      .catch((err) => setError(err.message));
  }, []);

  function handleDeleted(id: string) {
    setProjects((prev) => prev?.filter((p) => p.id !== id) ?? null);
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-1">Projects</h1>
            <p className="text-text-secondary text-sm">All your idea reports in one place.</p>
          </div>
          <Link href="/dashboard/new">
            <Button>+ New Project</Button>
          </Link>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <Card className="!p-0 overflow-hidden">
          {projects === null && !error && <p className="text-text-secondary text-sm p-4">Loading…</p>}
          {projects?.length === 0 && (
            <p className="text-text-secondary text-sm p-4">
              No projects yet. <Link href="/dashboard/new" className="text-text-secondary hover:text-text-primary underline">Start your first one</Link>.
            </p>
          )}
          <div className="p-1">
            {projects?.map((p, i) => (
              <ProjectRow key={p.id} project={p} index={i} onDeleted={handleDeleted} />
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
