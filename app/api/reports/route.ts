import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { PIPELINE_STEPS, type ReportData } from "@/lib/pipeline/types";

export async function GET() {
  const supabase = await createClient();
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("reports")
    .select("id, title, raw_idea, status, created_at, updated_at, data, prd")
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const stats = {
    projects: data.length,
    ideasAnalyzed: data.filter((r) => (r.data as ReportData)?.novelty).length,
    competitorsFound: data.reduce(
      (sum, r) => sum + ((r.data as ReportData)?.competitors?.length ?? 0),
      0
    ),
    reportsGenerated: data.filter((r) => r.prd).length,
  };

  const reports = data.map(({ data: rowData, prd, ...rest }) => {
    const completedSteps = PIPELINE_STEPS.filter((s) => (rowData as ReportData)?.[s]).length;
    const progressPct = rest.status === "approved"
      ? 100
      : Math.round((completedSteps / PIPELINE_STEPS.length) * 100);
    return { ...rest, progressPct, hasPrd: Boolean(prd) };
  });

  return NextResponse.json({ reports, stats });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { idea } = await request.json();
  if (!idea || typeof idea !== "string" || idea.trim().length < 5) {
    return NextResponse.json({ error: "Idea text is required" }, { status: 400 });
  }

  const title = idea.trim().slice(0, 60);

  const { data, error } = await supabase
    .from("reports")
    .insert({ user_id: userData.user.id, raw_idea: idea.trim(), title })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ id: data.id });
}
