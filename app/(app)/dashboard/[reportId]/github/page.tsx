"use client";

import { useState } from "react";
import { GitBranch, Star, GitFork, AlertCircle, Eye, Clock, ExternalLink, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type RepoData = {
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  openIssues: number;
  watchers: number;
  defaultBranch: string;
  visibility: "public" | "private";
  createdAt: string;
  pushedAt: string;
  license: string | null;
  topics: string[];
  size: number;
  languageBreakdown: { name: string; bytes: number; pct: number }[];
  topContributors: { login: string; avatar: string; contributions: number; url: string }[];
  recentCommits: {
    sha: string;
    message: string;
    author: string;
    date: string;
    avatar: string | null;
    url: string;
  }[];
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#dea584",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Ruby: "#701516",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Shell: "#89e051",
  Vue: "#41b883",
  PHP: "#4F5D95",
};

function fmt(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function relativeDate(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

function parseRepoUrl(input: string): string | null {
  const clean = input.trim().replace(/\/$/, "");
  const ghMatch = clean.match(/github\.com\/([^/]+\/[^/]+)/);
  if (ghMatch) return ghMatch[1].replace(/\.git$/, "");
  if (/^[\w.\-]+\/[\w.\-]+$/.test(clean)) return clean;
  return null;
}

export default function GithubPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<RepoData | null>(null);

  async function analyze() {
    const repo = parseRepoUrl(input);
    if (!repo) {
      setError("Enter a GitHub URL or owner/repo (e.g. vercel/next.js)");
      return;
    }
    setLoading(true);
    setError(null);
    setData(null);
    const res = await fetch(`/api/github?repo=${encodeURIComponent(repo)}`);
    const json = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(json.error ?? "Failed to fetch repo");
    } else {
      setData(json);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-1">GitHub Analysis</h1>
          <p className="text-text-secondary text-sm">
            Analyze any public GitHub repository — languages, contributors, activity, and more.
          </p>
        </div>
      </div>

      {/* Input */}
      <Card>
        <p className="font-medium text-sm mb-3">Repository URL or owner/repo</p>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !loading && analyze()}
            placeholder="https://github.com/vercel/next.js  or  vercel/next.js"
            className="flex-1 bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-text-primary/40"
          />
          <Button onClick={analyze} disabled={loading || !input.trim()}>
            {loading ? "Analyzing…" : "Analyze"}
          </Button>
        </div>
        {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
      </Card>

      {data && (
        <>
          {/* Repo header */}
          <Card>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <GitBranch className="w-4 h-4 text-text-secondary shrink-0" />
                  <a
                    href={data.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:underline flex items-center gap-1"
                  >
                    {data.fullName}
                    <ExternalLink className="w-3 h-3 text-text-secondary" />
                  </a>
                  <Badge tone={data.visibility === "public" ? "success" : "neutral"}>
                    {data.visibility}
                  </Badge>
                </div>
                {data.description && (
                  <p className="text-text-secondary text-sm mb-2">{data.description}</p>
                )}
                {data.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {data.topics.slice(0, 8).map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded-full bg-surface text-text-secondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm shrink-0">
                <span className="flex items-center gap-1 text-text-secondary">
                  <Star className="w-4 h-4" />
                  <span className="font-medium text-text-primary">{fmt(data.stars)}</span>
                </span>
                <span className="flex items-center gap-1 text-text-secondary">
                  <GitFork className="w-4 h-4" />
                  <span className="font-medium text-text-primary">{fmt(data.forks)}</span>
                </span>
                <span className="flex items-center gap-1 text-text-secondary">
                  <AlertCircle className="w-4 h-4" />
                  <span className="font-medium text-text-primary">{fmt(data.openIssues)}</span>
                </span>
                <span className="flex items-center gap-1 text-text-secondary">
                  <Eye className="w-4 h-4" />
                  <span className="font-medium text-text-primary">{fmt(data.watchers)}</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 border-t border-border text-sm">
              <div>
                <p className="text-text-secondary text-xs mb-0.5">Default branch</p>
                <p className="font-medium">{data.defaultBranch}</p>
              </div>
              <div>
                <p className="text-text-secondary text-xs mb-0.5">Last push</p>
                <p className="font-medium">{relativeDate(data.pushedAt)}</p>
              </div>
              <div>
                <p className="text-text-secondary text-xs mb-0.5">Created</p>
                <p className="font-medium">{new Date(data.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-text-secondary text-xs mb-0.5">Size</p>
                <p className="font-medium">
                  {data.size >= 1024 ? `${(data.size / 1024).toFixed(1)} MB` : `${data.size} KB`}
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Recent commits */}
              <Card className="!p-0 overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                  <Clock className="w-4 h-4 text-text-secondary" />
                  <p className="font-semibold text-sm">Recent Commits</p>
                </div>
                <div>
                  {data.recentCommits.map((c, i) => (
                    <a
                      key={c.sha}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-start gap-3 px-4 py-3 hover:bg-surface group ${
                        i < data.recentCommits.length - 1 ? "border-b border-border" : ""
                      }`}
                    >
                      {c.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.avatar} alt={c.author} className="w-6 h-6 rounded-full shrink-0 mt-0.5" />
                      ) : (
                        <span className="w-6 h-6 rounded-full bg-surface flex items-center justify-center text-xs shrink-0 mt-0.5">
                          {c.author?.[0]?.toUpperCase() ?? "?"}
                        </span>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate group-hover:text-text-primary">{c.message}</p>
                        <p className="text-xs text-text-secondary mt-0.5">
                          <code className="font-mono">{c.sha}</code> · {c.author} ·{" "}
                          {relativeDate(c.date)}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              {/* Languages */}
              {data.languageBreakdown.length > 0 && (
                <Card>
                  <p className="font-semibold text-sm mb-3">Languages</p>
                  {/* Stacked bar */}
                  <div className="flex h-2 rounded-full overflow-hidden mb-3 gap-px">
                    {data.languageBreakdown.map((l) => (
                      <div
                        key={l.name}
                        style={{
                          width: `${l.pct}%`,
                          backgroundColor: LANG_COLORS[l.name] ?? "#888",
                        }}
                      />
                    ))}
                  </div>
                  <div className="space-y-1.5">
                    {data.languageBreakdown.map((l) => (
                      <div key={l.name} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: LANG_COLORS[l.name] ?? "#888" }}
                          />
                          <span className="text-text-primary">{l.name}</span>
                        </div>
                        <span className="text-text-secondary text-xs">{l.pct}%</span>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Contributors */}
              {data.topContributors.length > 0 && (
                <Card>
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-4 h-4 text-text-secondary" />
                    <p className="font-semibold text-sm">Top Contributors</p>
                  </div>
                  <div className="space-y-2">
                    {data.topContributors.map((c) => (
                      <a
                        key={c.login}
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 hover:bg-surface rounded-md px-1 py-1 -mx-1"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.avatar} alt={c.login} className="w-6 h-6 rounded-full shrink-0" />
                        <span className="text-sm flex-1 truncate">{c.login}</span>
                        <span className="text-xs text-text-secondary shrink-0">
                          {fmt(c.contributions)} commits
                        </span>
                      </a>
                    ))}
                  </div>
                </Card>
              )}

              {/* Meta */}
              <Card>
                <p className="font-semibold text-sm mb-3">Info</p>
                <div className="space-y-2 text-sm">
                  {data.license && (
                    <div className="flex justify-between">
                      <span className="text-text-secondary">License</span>
                      <span className="font-medium">{data.license}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Open Issues</span>
                    <span className="font-medium">{fmt(data.openIssues)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Forks</span>
                    <span className="font-medium">{fmt(data.forks)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Stars</span>
                    <span className="font-medium">{fmt(data.stars)}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
