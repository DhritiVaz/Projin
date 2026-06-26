import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/components/app-shell/AppShell";
import { Breadcrumb } from "@/components/app-shell/Breadcrumb";

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ reportId: string }>;
}) {
  const { reportId } = await params;
  const supabase = await createClient();
  const { data: report } = await supabase
    .from("reports")
    .select("title")
    .eq("id", reportId)
    .single();

  if (!report) notFound();

  return (
    <AppShell breadcrumb={<Breadcrumb projectTitle={report.title} reportId={reportId} />}>
      {children}
    </AppShell>
  );
}
