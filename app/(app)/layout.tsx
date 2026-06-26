import type { Metadata } from "next";
import { newsreader, jetbrainsMono } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Projin",
  description: "Paste your idea. Get everything you need to build it right.",
};

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text-primary">
        {children}
      </body>
    </html>
  );
}
