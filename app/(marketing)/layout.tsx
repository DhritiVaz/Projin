import type { Metadata } from "next";
import { newsreader, jetbrainsMono } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Project Initializer — Paste your idea, get a build-ready plan",
  description:
    "Competitor intelligence, novelty scoring, gap analysis, tech stack, and a full PRD — generated in minutes.",
};

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg text-text-primary">
        {children}
      </body>
    </html>
  );
}
