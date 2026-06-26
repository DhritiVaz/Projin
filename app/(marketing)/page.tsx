import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { HowItWorksShowcase } from "@/components/landing/HowItWorksShowcase";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { ExcalidrawSection } from "@/components/landing/ExcalidrawSection";
import { GithubSection } from "@/components/landing/GithubSection";
import { ProcessSteps } from "@/components/landing/ProcessSteps";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col">
      <Nav />
      <Hero />
      <HowItWorksShowcase />
      <FeatureGrid />
      <ExcalidrawSection />
      <GithubSection />
      <ProcessSteps />
      <FinalCta />
      <Footer />
    </div>
  );
}
