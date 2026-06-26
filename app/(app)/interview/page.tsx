"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/app-shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { InterviewTurn } from "@/lib/pipeline/interview";

type Turn = InterviewTurn;

export default function InterviewPage() {
  const router = useRouter();
  const [history, setHistory] = useState<Turn[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);
  const [currentField, setCurrentField] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ideaBrief, setIdeaBrief] = useState<string | null>(null);

  async function fetchNextTurn(nextHistory: Turn[]) {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/pipeline/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ history: nextHistory }),
    });
    const json = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(json.error ?? "Something went wrong");
      return;
    }

    if (json.done) {
      setIdeaBrief(json.ideaBrief);
    } else {
      setCurrentField(json.field);
      setCurrentQuestion(json.question);
      setSuggestion(json.suggestion);
      setAnswer("");
    }
  }

  function start() {
    setStarted(true);
    fetchNextTurn([]);
  }

  function submitAnswer(value: string) {
    if (!currentField || !currentQuestion) return;
    const turn: Turn = { field: currentField, question: currentQuestion, answer: value };
    const nextHistory = [...history, turn];
    setHistory(nextHistory);
    fetchNextTurn(nextHistory);
  }

  function continueToHome() {
    if (!ideaBrief) return;
    sessionStorage.setItem("prefilledIdea", ideaBrief);
    router.push("/dashboard/new");
  }

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto py-8">
        {!started && (
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-semibold">No idea yet? Let&apos;s find one.</h1>
            <p className="text-text-secondary text-sm max-w-md mx-auto">
              I&apos;ll ask a few quick questions about niche, audience, features, stack,
              UI, and monetization. Skip or say &quot;I don&apos;t know&quot; anytime — I&apos;ll
              suggest something.
            </p>
            <Button onClick={start}>Start the interview</Button>
          </div>
        )}

        {started && !ideaBrief && (
          <Card>
            {loading && <p className="text-text-secondary text-sm animate-pulse">Thinking…</p>}
            {error && <p className="text-sm text-text-primary">{error}</p>}
            {!loading && currentQuestion && (
              <div className="space-y-4">
                <p className="font-medium">{currentQuestion}</p>
                <input
                  autoFocus
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && answer.trim()) submitAnswer(answer.trim());
                  }}
                  placeholder="Your answer..."
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-text-primary/30"
                />
                <div className="flex items-center gap-2">
                  <Button onClick={() => answer.trim() && submitAnswer(answer.trim())}>
                    Next
                  </Button>
                  <Button variant="secondary" onClick={() => submitAnswer("skip")}>
                    Skip
                  </Button>
                  <Button variant="ghost" onClick={() => submitAnswer("idk")}>
                    I don&apos;t know
                  </Button>
                </div>
                {suggestion && (
                  <p className="text-xs text-text-secondary">
                    Suggestion: <span className="text-text-primary">{suggestion}</span> — say
                    &quot;I don&apos;t know&quot; to accept it.
                  </p>
                )}
              </div>
            )}
          </Card>
        )}

        {ideaBrief && (
          <Card className="space-y-4">
            <p className="font-semibold">Here&apos;s the idea we formed together:</p>
            <p className="text-sm leading-relaxed text-text-secondary">{ideaBrief}</p>
            <Button onClick={continueToHome}>Use this idea →</Button>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
