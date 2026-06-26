import { runJsonStep } from "./runJsonStep";
import { NoveltySchema, type Novelty } from "./types";

export async function runNovelty(idea: string): Promise<Novelty> {
  const prompt = `Project idea:\n"""${idea}"""\n\nRate this idea's novelty in the current market.\nReturn JSON: { "score": number 0-100, "label": one of "Highly Novel" | "Moderately Novel" | "Crowded" | "Redundant", "reasoning": a 2-4 sentence explanation covering number of direct competitors, how saturated the market is, and how differentiated the idea is, "marketPotential": "High"|"Medium"|"Low", "competition": "High"|"Medium"|"Low" (how much competition exists), "uniqueness": "High"|"Medium"|"Low", "implementationComplexity": "High"|"Medium"|"Low" (how hard this is to build) }.`;
  return runJsonStep(prompt, NoveltySchema);
}
