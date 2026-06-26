"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Folder, Plus, MoreHorizontal, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { createClient } from "@/lib/supabase/client";

type Project = {
  id: string;
  title: string;
  raw_idea: string;
  status: "in_progress" | "completed" | "approved";
  updated_at: string;
  hasPrd: boolean;
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return `${days}d ago`;
}

function greet(name: string) {
  const h = new Date().getHours();
  const period = h < 12 ? "morning" : h < 17 ? "afternoon" : h < 21 ? "evening" : "night";
  return `Good ${period}, ${name}`;
}

export default function HomePage() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    createClient().auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    fetch("/api/reports")
      .then(r => r.json())
      .then(json => setProjects(json.reports ?? []))
      .catch(() => setProjects([]));
  }, []);

  async function handleLogout() {
    await createClient().auth.signOut();
    router.push("/login");
  }

  const rawName = email?.split("@")[0]?.split(/[._\-+]/)[0] ?? "";
  const name = rawName.charAt(0).toUpperCase() + rawName.slice(1);

  return (
    <div
      className="h-screen bg-bg flex flex-col overflow-hidden"
      onClick={() => setUserMenuOpen(false)}
    >
      {/* ── Top bar ── */}
      <header className="w-full px-6 h-14 flex items-center justify-end shrink-0">
        <div className="flex items-center gap-2">
          <ThemeToggle defaultDark={false} />
          <div className="relative">
            <button
              onClick={e => { e.stopPropagation(); setUserMenuOpen(o => !o); }}
              className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-sm font-semibold text-text-secondary hover:bg-surface/80"
            >
              {name?.[0] ?? email?.[0]?.toUpperCase() ?? "?"}
            </button>
            {userMenuOpen && (
              <div
                className="absolute right-0 top-11 w-48 bg-bg border border-border rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.08)] overflow-hidden z-50"
                onClick={e => e.stopPropagation()}
              >
                <div className="px-4 py-2.5 border-b border-border">
                  <p className="text-xs text-text-secondary truncate">{email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-surface"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Scrollable content ── */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-6 pt-10 pb-10">

          {/* Greeting */}
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-tight mb-2">
            {name ? greet(name) : "Welcome back"}
          </h1>
          <p className="text-text-secondary text-base mb-10">
            Let&apos;s turn your ideas into real, well-documented projects.
          </p>

          {/* Projects header */}
          <div className="mb-4 flex items-center justify-between">
            <p className="font-semibold text-lg">Your Projects</p>
            {projects && projects.length > 5 && (
              <Link
                href="/projects"
                className="text-sm text-text-secondary hover:text-text-primary flex items-center gap-1"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          <div className="space-y-2">
            {projects === null ? (
              [1, 2, 3].map(i => (
                <div key={i} className="border border-border rounded-2xl p-4 h-[72px] animate-pulse bg-surface" />
              ))
            ) : projects.length === 0 ? (
              <div className="border border-border border-dashed rounded-2xl px-6 py-12 text-center">
                <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center mx-auto mb-4">
                  <Folder className="w-5 h-5 text-text-secondary" />
                </div>
                <p className="font-semibold mb-1">No projects yet</p>
                <p className="text-text-secondary text-sm mb-5">
                  Start with an idea — we&apos;ll turn it into a full project plan.
                </p>
                <Link
                  href="/dashboard/new"
                  className="inline-flex items-center gap-2 bg-text-primary text-bg px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-85 transition-opacity"
                >
                  <Plus className="w-4 h-4" /> New Project
                </Link>
              </div>
            ) : (
              <>
                {projects.slice(0, 5).map(p => (
                  <Link key={p.id} href={`/dashboard/${p.id}`}>
                    <div className="group border border-border rounded-2xl px-4 py-3.5 hover:bg-surface transition-colors cursor-pointer flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center shrink-0">
                        <Folder className="w-4.5 h-4.5 text-text-secondary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm leading-snug truncate">{p.title}</p>
                        <p className="text-text-secondary text-xs mt-0.5 line-clamp-1 leading-relaxed">
                          {p.raw_idea?.slice(0, 90) ?? "No description"}
                          {(p.raw_idea?.length ?? 0) > 90 ? "…" : ""}
                        </p>
                      </div>
                      <div className="shrink-0 flex items-center gap-3">
                        <span className="text-xs text-text-secondary whitespace-nowrap hidden sm:inline">
                          {timeAgo(p.updated_at)}
                        </span>
                        <button
                          onClick={e => e.preventDefault()}
                          className="p-1 rounded-md text-text-secondary opacity-0 group-hover:opacity-100 hover:bg-border transition-all"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}

                <Link href="/dashboard/new">
                  <div className="border border-dashed border-border rounded-2xl px-4 py-3.5 hover:bg-surface transition-colors flex items-center gap-4 cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center shrink-0">
                      <Plus className="w-4 h-4 text-text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">New Project</p>
                      <p className="text-text-secondary text-xs mt-0.5">Start a new project from scratch</p>
                    </div>
                  </div>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
