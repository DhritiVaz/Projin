import { runJsonStep } from "./runJsonStep";
import { GapAnalysisSchema, type Gap } from "./types";

export async function runGapAnalysis(idea: string): Promise<Gap[]> {
  const prompt = `Project idea:\n"""${idea}"""\n\nIdentify gaps in existing competitor offerings in this space, and explain how this idea could fill each gap. Rank each by priority.\n\nReturn JSON: { "gaps": [ { "gap": string, "howIdeaFills": string, "priority": "High"|"Medium"|"Low" } ] } with 3-6 items.`;
  const result = await runJsonStep(prompt, GapAnalysisSchema);
  return result.gaps;
}
