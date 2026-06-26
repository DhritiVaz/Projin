import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { PIPELINE_STEPS, type PipelineStepName, type ReportData } from "@/lib/pipeline/types";
import { runNovelty } from "@/lib/pipeline/novelty";
import { runCompetitors } from "@/lib/pipeline/competitors";
import { runProsCons } from "@/lib/pipeline/prosCons";
import { runNoveltySuggestions } from "@/lib/pipeline/noveltySuggestions";
import { runGapAnalysis } from "@/lib/pipeline/gapAnalysis";
import { runUserBaseWtp } from "@/lib/pipeline/userBaseWtp";
import { runTechStack } from "@/lib/pipeline/techStack";

const STEP_RUNNERS: Record<
  PipelineStepName,
  (idea: string) => Promise<unknown>
> = {
  novelty: runNovelty,
  competitors: runCompetitors,
  prosCons: runProsCons,
  noveltySuggestions: runNoveltySuggestions,
  gapAnalysis: runGapAnalysis,
  userBaseWtp: runUserBaseWtp,
  techStack: runTechStack,
};

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { reportId, step } = await request.json();
  if (!reportId || !PIPELINE_STEPS.includes(step)) {
    return NextResponse.json({ error: "Invalid reportId or step" }, { status: 400 });
  }

  const { data: report, error: fetchError } = await supabase
    .from("reports")
    .select("raw_idea, data")
    .eq("id", reportId)
    .single();

  if (fetchError || !report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  let stepResult: unknown;
  try {
    stepResult = await STEP_RUNNERS[step as PipelineStepName](report.raw_idea);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Pipeline step failed" },
      { status: 502 }
    );
  }

  const existingData = (report.data ?? {}) as ReportData;
  const updatedData: ReportData = { ...existingData, [step]: stepResult };

  const isLastStep = PIPELINE_STEPS.every((s) => s in updatedData);

  const { error: updateError } = await supabase
    .from("reports")
    .update({
      data: updatedData,
      ...(isLastStep ? { status: "completed" } : {}),
    })
    .eq("id", reportId);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  return NextResponse.json({ step, result: stepResult, isLastStep });
}
