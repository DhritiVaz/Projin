import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#features", label: "Product", chevron: true },
  { href: "#how-it-works", label: "Templates", chevron: false },
  { href: "#cta", label: "Pricing", chevron: false },
  { href: "#showcase", label: "Resources", chevron: true },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-20 bg-bg/95 backdrop-blur-sm border-b border-border">
      <div className="w-full px-8 h-[56px] flex items-center justify-between">
        <Link href="/">
          <Logo size={64} />
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="inline-flex items-center gap-0.5 text-sm text-text-primary hover:text-text-secondary transition-colors"
            >
              {l.label}
              {l.chevron && <ChevronDown className="w-3.5 h-3.5 text-text-secondary" />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle defaultDark={false} />
          <Link href="/login" className="text-sm text-text-primary hover:text-text-secondary hidden sm:inline">
            Log in
          </Link>
          <Link href="/login">
            <Button className="px-3.5 py-1.5 text-sm">Get Projin free</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
