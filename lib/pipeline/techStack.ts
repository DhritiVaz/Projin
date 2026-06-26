import { runJsonStep } from "./runJsonStep";
import { TechStackSchema, type TechStack } from "./types";

export async function runTechStack(idea: string): Promise<TechStack> {
  const prompt = `Project idea:\n"""${idea}"""\n\nRecommend a practical tech stack for building an MVP of this idea, optimized for a solo builder or small team shipping fast with free/cheap tiers.\n\nReturn JSON: { "frontend": string, "backend": string, "database": string, "auth": string, "aiLayer": string, "hosting": string, "uiFramework": string, "openSourceTools": string[2-5 relevant open-source tools/libraries], "costAt0Users": "monthly cost estimate at 0 users", "costAt100Users": "monthly cost estimate at 100 users", "costAt1000Users": "monthly cost estimate at 1000 users", "freeApis": [ { "name": string, "link": string url } ] with 2-5 free APIs relevant to this specific project }`;
  return runJsonStep(prompt, TechStackSchema);
}
