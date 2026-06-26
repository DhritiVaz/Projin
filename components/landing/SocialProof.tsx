const LOGOS = ["OpenAI", "Figma", "Vercel", "Cursor", "Linear", "Stripe"];

export function SocialProof() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <p className="text-center text-xs text-text-secondary mb-6">
        Trusted by builders shipping better projects
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {LOGOS.map((name) => (
          <span key={name} className="text-sm font-medium text-text-secondary/70 tracking-tight">
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
