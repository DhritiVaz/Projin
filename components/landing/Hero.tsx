"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const router = useRouter();
  const [idea, setIdea] = useState("");

  function handleAnalyze() {
    if (idea.trim().length > 0) {
      sessionStorage.setItem("prefilledIdea", idea.trim());
    }
    router.push("/login?redirect=/dashboard/new");
  }

  return (
    <section className="w-full px-8 pt-20 pb-8">
      <div className="max-w-4xl mx-auto text-center mb-14">
        <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] font-bold tracking-[-0.03em] leading-[1.05] text-text-primary mb-6">
          From idea to implementation,
          <br />
          the right way.
        </h1>

        <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
          Paste your idea. Projin researches the market, analyzes competitors, and builds
          everything you need to launch a project people actually want.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-5">
          <Link href="/login">
            <Button className="px-7 py-3 text-base">Get Projin free</Button>
          </Link>
          <Link href="#how-it-works">
            <Button variant="outline" className="px-7 py-3 text-base">
              Request a demo
            </Button>
          </Link>
        </div>

        <button
          onClick={() => router.push("/login?redirect=/interview")}
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary"
        >
          Not sure what to build? <Lightbulb className="w-3.5 h-3.5" /> Brainstorm with AI
        </button>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 border border-border rounded-lg bg-bg px-2 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <input
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
            placeholder="Paste your project idea here..."
            className="flex-1 bg-transparent px-3 py-2.5 text-sm focus:outline-none placeholder:text-text-secondary"
          />
          <Button onClick={handleAnalyze} className="shrink-0 px-4 py-2.5">
            Analyze idea
          </Button>
        </div>
      </div>
    </section>
  );
}
