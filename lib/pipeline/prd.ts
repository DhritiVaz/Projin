import { runJsonStep } from "./runJsonStep";
import { PrdSchema, type Prd } from "./types";
import type { ReportData } from "./types";

export async function runPrd(idea: string, data: ReportData, feedback?: string): Promise<Prd> {
  const prompt = `Project idea:\n"""${idea}"""\n\nResearch summary so far (use it to ground the PRD, don't repeat it verbatim):\n${JSON.stringify(
    data
  )}\n\n${feedback ? `The user reviewed a previous draft and asked for these changes: """${feedback}"""\n\n` : ""}Write a concise PRD and a sequence of vibe-coding prompts for this project.\n\nReturn JSON: {\n  "title": "short product name",\n  "overview": "2-3 sentence product overview",\n  "goals": string[3-5 goals],\n  "targetUsers": string[2-4 target user segments, each 1 short phrase e.g. \\"Students (high school, college)\\"],\n  "features": string[5-10 core features, ordered by build priority],\n  "userStories": string[4-8 user stories in 'As a ... I want ... so that ...' form],\n  "acceptanceCriteria": string[4-8 concrete, testable acceptance criteria],\n  "techStackSummary": "1-3 sentence summary of recommended stack",\n  "successMetrics": string[3-5 measurable metrics],\n  "vibePrompts": [ { "title": "short step name e.g. 'Project Setup Prompt'", "description": "1 sentence describing what this prompt builds", "prompt": "a complete, ready-to-paste prompt for Claude Code/Cursor/Bolt covering just this step" } ] with 4-5 sequential steps, the first always being project scaffolding + tech stack setup, the last being a core feature or polish pass\n}`;
  return runJsonStep(prompt, PrdSchema);
}
