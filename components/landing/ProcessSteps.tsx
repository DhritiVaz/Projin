import { ArrowRight } from "lucide-react";

const STEPS = [
  { title: "Share your idea", description: "Paste your project idea or let AI help you brainstorm" },
  { title: "AI analysis", description: "We analyze market, competitors, and opportunities" },
  { title: "Get insights", description: "Receive comprehensive analysis and recommendations" },
  { title: "Plan & design", description: "Create PRD, designs, and technical specifications" },
  { title: "Build", description: "Use our prompts and guides for building" },
  { title: "Iterate & improve", description: "Get feedback and continue improving your project" },
];

export function ProcessSteps() {
  return (
    <section id="process" className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-surface rounded-lg px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
            Simple process, powerful results
          </h2>
        </div>

        <div className="flex flex-wrap items-start justify-center gap-x-2 gap-y-10">
          {STEPS.map((step, i) => (
            <div key={step.title} className="flex items-start">
              <div className="flex flex-col items-center text-center w-32">
                <span className="w-8 h-8 rounded-full bg-text-primary text-bg flex items-center justify-center text-sm font-semibold mb-3">
                  {i + 1}
                </span>
                <p className="font-semibold text-sm mb-1">{step.title}</p>
                <p className="text-text-secondary text-xs leading-snug">{step.description}</p>
              </div>
              {i < STEPS.length - 1 && (
                <ArrowRight className="w-4 h-4 text-text-secondary mt-3.5 mx-1 hidden sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
