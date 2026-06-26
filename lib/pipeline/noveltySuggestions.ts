import { runJsonStep } from "./runJsonStep";
import { NoveltySuggestionsSchema, type NoveltySuggestion } from "./types";

export async function runNoveltySuggestions(
  idea: string
): Promise<NoveltySuggestion[]> {
  const prompt = `Project idea:\n"""${idea}"""\n\nSuggest 3-5 concrete ways this idea could differentiate itself from existing competitors.\n\nReturn JSON: { "suggestions": [ { "suggestion": string, "difficulty": "Easy"|"Medium"|"Hard" } ] }`;
  const result = await runJsonStep(prompt, NoveltySuggestionsSchema);
  return result.suggestions;
}
