import { Star, Search, BarChart3, Target, Layers, FileText, GitBranch, MessageCircleQuestion } from "lucide-react";
import { IconCircle } from "./IconCircle";
import { DashboardMock } from "./DashboardMock";

const ITEMS = [
  {
    icon: Star,
    title: "Idea analysis & rating",
    description: "Instant rating based on market saturation, demand, and uniqueness.",
  },
  {
    icon: Search,
    title: "Competitor deep dive",
    description: "Find existing competitors and get a complete breakdown of their product.",
  },
  {
    icon: BarChart3,
    title: "Market & monetization",
    description: "User base estimates, willingness to pay, pricing models, and revenue potential.",
  },
  {
    icon: Target,
    title: "Novelty & gap finder",
    description: "Discover gaps in the market and ways to make your project different.",
  },
  {
    icon: Layers,
    title: "Tech stack & resources",
    description: "Recommended stack, cost estimation, free APIs, and UI inspiration.",
  },
  {
    icon: FileText,
    title: "PRD & build prompts",
    description: "Generate PRD and ready-to-use prompts to kickstart development.",
  },
  {
    icon: GitBranch,
    title: "GitHub integration",
    description: "Connect repos, get AI analysis, suggestions, and improvement ideas.",
  },
  {
    icon: MessageCircleQuestion,
    title: "AI idea coach",
    description: "Answer guided questions and let AI help you shape the perfect project.",
  },
];

export function HowItWorksShowcase() {
  return (
    <section id="how-it-works" className="w-full px-8 py-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: text + feature list */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] mb-3">
            Validate, plan, and build better
          </h2>
          <p className="text-text-secondary mb-10 leading-relaxed text-lg">
            A structured workflow from first idea to shipped product — no guesswork.
          </p>

          <ul className="space-y-6">
            {ITEMS.map((item, i) => (
              <li key={item.title} className="flex items-start gap-4">
                <span className="text-sm font-medium text-text-secondary w-5 shrink-0 pt-0.5 tabular-nums">
                  {i + 1}.
                </span>
                <IconCircle icon={item.icon} size="sm" />
                <div>
                  <p className="font-semibold text-sm mb-0.5">{item.title}</p>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: product screenshot — sticky so it follows scroll */}
        <div className="lg:sticky lg:top-24">
          <div className="rounded-xl border border-border shadow-[0_12px_40px_rgba(0,0,0,0.08)] overflow-hidden">
            <DashboardMock />
          </div>
        </div>
      </div>
    </section>
  );
}
