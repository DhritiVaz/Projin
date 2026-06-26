"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/AppShell";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export default function NewProjectPage() {
  const router = useRouter();
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const prefilled = sessionStorage.getItem("prefilledIdea");
    if (prefilled) {
      setIdea(prefilled);
      sessionStorage.removeItem("prefilledIdea");
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (idea.trim().length < 5) {
      setError("Tell me a bit more about your idea (at least a sentence).");
      return;
    }
    setLoading(true);
    setError(null);

    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea }),
    });
    const json = await res.json();

    if (!res.ok) {
      setError(json.error ?? "Something went wrong");
      setLoading(false);
      return;
    }

    router.push(`/dashboard/${json.id}`);
  }

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto py-8">
        <h1 className="text-2xl font-semibold mb-2">Describe your project idea</h1>
        <p className="text-text-secondary text-sm mb-6">
          Raw, half-baked, or fully formed — paste whatever you have.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Textarea
            rows={8}
            placeholder="Describe your project idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            disabled={loading}
          />
          {error && <p className="text-sm text-text-primary">{error}</p>}
          <div className="flex items-center justify-between">
            <Link href="/interview" className="text-sm text-text-secondary hover:text-text-primary">
              I don&apos;t have an idea yet →
            </Link>
            <Button type="submit" disabled={loading}>
              {loading ? "Starting…" : "Run research pipeline"}
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
