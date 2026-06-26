import { runJsonStep } from "./runJsonStep";
import { CompetitorsSchema, type Competitor } from "./types";

export async function runCompetitors(idea: string): Promise<Competitor[]> {
  const prompt = `Project idea:\n"""${idea}"""\n\nIdentify 5-8 real competitors for this idea (use your knowledge of the market — name actual products where you can). For each, classify as "direct", "indirect", or "adjacent", give an overall rating out of 10 reflecting how strong/polished the product is, and provide a deep dive.\n\nReturn JSON: { "competitors": [ { "name": string, "type": "direct"|"indirect"|"adjacent", "rating": number 0-10 (one decimal, e.g. 7.4), "workflow": "how the product works, 1-3 sentences", "userBase": "approximate user base, e.g. '~50k users' or 'unknown, early stage'", "keyFeatures": string[3-6 items], "pricingFree": "description of free tier or 'none'", "pricingPaid": "description of paid tiers and prices", "gaps": string[2-4 known weaknesses or complaints], "uiDescription": "1-2 sentence description of the UI/UX", "demoLink": string url or null } ] }`;
  const result = await runJsonStep(prompt, CompetitorsSchema);
  return result.competitors;
}
