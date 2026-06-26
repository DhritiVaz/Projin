import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

function ghHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = { "User-Agent": "projin-app" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

async function ghFetch(path: string) {
  const res = await fetch(`https://api.github.com${path}`, { headers: ghHeaders() });
  if (!res.ok) {
    const msg = res.status === 404 ? "Repository not found" : `GitHub API error: ${res.status}`;
    throw new Error(msg);
  }
  return res.json();
}

export async function GET(req: NextRequest) {
  const repo = req.nextUrl.searchParams.get("repo");
  if (!repo || !/^[\w.\-]+\/[\w.\-]+$/.test(repo)) {
    return NextResponse.json({ error: "Invalid repo format. Use owner/repo." }, { status: 400 });
  }

  try {
    const [info, languages, contributors, commits] = await Promise.all([
      ghFetch(`/repos/${repo}`),
      ghFetch(`/repos/${repo}/languages`),
      ghFetch(`/repos/${repo}/contributors?per_page=6&anon=false`).catch(() => []),
      ghFetch(`/repos/${repo}/commits?per_page=8`).catch(() => []),
    ]);

    const totalBytes = Object.values(languages as Record<string, number>).reduce(
      (a, b) => a + (b as number),
      0
    );
    const languageBreakdown = Object.entries(languages as Record<string, number>)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 8)
      .map(([name, bytes]) => ({
        name,
        bytes,
        pct: totalBytes > 0 ? Math.round((bytes / totalBytes) * 100) : 0,
      }));

    const topContributors = (Array.isArray(contributors) ? contributors : [])
      .slice(0, 6)
      .map((c: Record<string, unknown>) => ({
        login: c.login as string,
        avatar: c.avatar_url as string,
        contributions: c.contributions as number,
        url: c.html_url as string,
      }));

    const recentCommits = (Array.isArray(commits) ? commits : [])
      .slice(0, 8)
      .map((c: Record<string, unknown>) => {
        const commit = c.commit as Record<string, unknown>;
        const author = commit.author as Record<string, unknown>;
        const committer = c.committer as Record<string, unknown> | null;
        return {
          sha: (c.sha as string).slice(0, 7),
          message: (commit.message as string).split("\n")[0].slice(0, 80),
          author: author?.name as string,
          date: author?.date as string,
          avatar: committer ? (committer.avatar_url as string) : null,
          url: c.html_url as string,
        };
      });

    return NextResponse.json({
      name: info.name,
      fullName: info.full_name,
      description: info.description,
      url: info.html_url,
      stars: info.stargazers_count,
      forks: info.forks_count,
      openIssues: info.open_issues_count,
      watchers: info.watchers_count,
      defaultBranch: info.default_branch,
      visibility: info.private ? "private" : "public",
      createdAt: info.created_at,
      pushedAt: info.pushed_at,
      license: info.license?.name ?? null,
      topics: info.topics ?? [],
      size: info.size,
      languageBreakdown,
      topContributors,
      recentCommits,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch repo" },
      { status: 500 }
    );
  }
}
