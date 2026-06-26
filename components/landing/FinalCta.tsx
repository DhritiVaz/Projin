import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section id="cta" className="max-w-3xl mx-auto px-6 py-24 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] mb-4">
        Ready to turn your idea into reality?
      </h2>
      <p className="text-text-secondary max-w-md mx-auto mb-8 leading-relaxed text-lg">
        Join builders who ship better projects with data-driven insights and AI guidance.
      </p>
      <div className="flex items-center justify-center gap-3 mb-5">
        <Link href="/login">
          <Button className="px-6 py-2.5 text-base">Get Projin free</Button>
        </Link>
        <a href="#showcase">
          <Button variant="outline" className="px-6 py-2.5 text-base">
            See how it works
          </Button>
        </a>
      </div>
      <p className="text-xs text-text-secondary">
        No credit card required · Free to start
      </p>
    </section>
  );
}
