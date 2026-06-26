import {
  Star,
  Search,
  TrendingUp,
  Target,
  Layers,
  Calculator,
  Palette,
  Link2,
  FileText,
  Sparkles,
  GitBranch,
  MessageCircleQuestion,
} from "lucide-react";
import { IconCircle } from "./IconCircle";

const FEATURES = [
  { icon: Star, title: "Idea rating", description: "Instant score based on market demand, competition, and feasibility." },
  { icon: Search, title: "Competitor analysis", description: "Deep dive into features, pricing, user base, and strategies." },
  { icon: TrendingUp, title: "Market insights", description: "Market size, user base estimates, and monetization opportunities." },
  { icon: Target, title: "Gap analysis", description: "Find gaps and opportunities to make your project stand out." },
  { icon: Layers, title: "Tech stack", description: "AI suggests the best technologies, tools, and frameworks." },
  { icon: Calculator, title: "Cost estimation", description: "Accurate cost breakdowns for development and operations." },
  { icon: Palette, title: "UI inspiration", description: "Competitor UI patterns and design references." },
  { icon: Link2, title: "Free APIs & tools", description: "Curated list of free APIs, libraries, and tools." },
  { icon: FileText, title: "PRD generation", description: "Comprehensive PRDs with all the necessary details." },
  { icon: Sparkles, title: "Build prompts", description: "AI-generated prompts to start coding with confidence." },
  { icon: GitBranch, title: "GitHub integration", description: "Connect repos, analyze code, and get suggestions." },
  { icon: MessageCircleQuestion, title: "AI idea coach", description: "Guided questions and personalized project suggestions." },
];

export function FeatureGrid() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-lg mx-auto mb-14">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] mb-3">
          Everything you need in one place
        </h2>
        <p className="text-text-secondary leading-relaxed">
          From ideation to implementation — research, plan, and build with AI-powered tools.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {FEATURES.map((f) => (
          <div key={f.title} className="space-y-2.5">
            <IconCircle icon={f.icon} size="sm" />
            <p className="font-semibold text-sm">{f.title}</p>
            <p className="text-text-secondary text-sm leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
