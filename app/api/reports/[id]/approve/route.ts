import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { runPrd } from "@/lib/pipeline/prd";
import type { ReportData } from "@/lib/pipeline/types";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const feedback: string | undefined = body?.feedback;

  const { data: report, error: fetchError } = await supabase
    .from("reports")
    .select("raw_idea, data")
    .eq("id", id)
    .single();

  if (fetchError || !report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  let prd;
  try {
    prd = await runPrd(report.raw_idea, report.data as ReportData, feedback);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "PRD generation failed" },
      { status: 502 }
    );
  }

  const { error: updateError } = await supabase
    .from("reports")
    .update({ prd, status: "approved" })
    .eq("id", id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  return NextResponse.json({ prd });
}
