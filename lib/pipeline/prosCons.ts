import { runJsonStep } from "./runJsonStep";
import { ProsConsSchema, type ProsCons } from "./types";

export async function runProsCons(idea: string): Promise<ProsCons> {
  const prompt = `Project idea:\n"""${idea}"""\n\nGive an honest (not feel-good) assessment of the pros and cons of building in this space right now.\n\nReturn JSON: { "pros": string[3-6 items], "cons": string[3-6 items] }`;
  return runJsonStep(prompt, ProsConsSchema);
}
