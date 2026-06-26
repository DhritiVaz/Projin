import { z } from "zod";

export const NoveltySchema = z.object({
  score: z.number().min(0).max(100),
  label: z.enum(["Highly Novel", "Moderately Novel", "Crowded", "Redundant"]),
  reasoning: z.string(),
  marketPotential: z.enum(["High", "Medium", "Low"]),
  competition: z.enum(["High", "Medium", "Low"]),
  uniqueness: z.enum(["High", "Medium", "Low"]),
  implementationComplexity: z.enum(["High", "Medium", "Low"]),
});

export const CompetitorSchema = z.object({
  name: z.string(),
  type: z.enum(["direct", "indirect", "adjacent"]),
  rating: z.number().min(0).max(10),
  workflow: z.string(),
  userBase: z.string(),
  keyFeatures: z.array(z.string()),
  pricingFree: z.string(),
  pricingPaid: z.string(),
  gaps: z.array(z.string()),
  uiDescription: z.string(),
  demoLink: z.string().nullable(),
});

export const CompetitorsSchema = z.object({
  competitors: z.array(CompetitorSchema),
});

export const ProsConsSchema = z.object({
  pros: z.array(z.string()),
  cons: z.array(z.string()),
});

export const NoveltySuggestionSchema = z.object({
  suggestion: z.string(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
});

export const NoveltySuggestionsSchema = z.object({
  suggestions: z.array(NoveltySuggestionSchema),
});

export const GapSchema = z.object({
  gap: z.string(),
  howIdeaFills: z.string(),
  priority: z.enum(["High", "Medium", "Low"]),
});

export const GapAnalysisSchema = z.object({
  gaps: z.array(GapSchema),
});

export const UserBaseWtpSchema = z.object({
  addressableUserBase: z.string(),
  userBaseReasoning: z.string(),
  willingnessToPay: z.string(),
});

export const TechStackSchema = z.object({
  frontend: z.string(),
  backend: z.string(),
  database: z.string(),
  auth: z.string(),
  aiLayer: z.string(),
  hosting: z.string(),
  uiFramework: z.string(),
  openSourceTools: z.array(z.string()),
  costAt0Users: z.string(),
  costAt100Users: z.string(),
  costAt1000Users: z.string(),
  freeApis: z.array(z.object({ name: z.string(), link: z.string() })),
});

export const VibePromptStepSchema = z.object({
  title: z.string(),
  description: z.string(),
  prompt: z.string(),
});

export const PrdSchema = z.object({
  title: z.string(),
  overview: z.string(),
  goals: z.array(z.string()),
  targetUsers: z.array(z.string()),
  features: z.array(z.string()),
  userStories: z.array(z.string()),
  acceptanceCriteria: z.array(z.string()),
  techStackSummary: z.string(),
  successMetrics: z.array(z.string()),
  vibePrompts: z.array(VibePromptStepSchema),
});

export const InterviewQuestionSchema = z.object({
  done: z.literal(false),
  question: z.string(),
  field: z.string(),
  suggestion: z.string().nullable(),
});

export const InterviewDoneSchema = z.object({
  done: z.literal(true),
  ideaBrief: z.string(),
});

export type Novelty = z.infer<typeof NoveltySchema>;
export type Competitor = z.infer<typeof CompetitorSchema>;
export type ProsCons = z.infer<typeof ProsConsSchema>;
export type NoveltySuggestion = z.infer<typeof NoveltySuggestionSchema>;
export type Gap = z.infer<typeof GapSchema>;
export type UserBaseWtp = z.infer<typeof UserBaseWtpSchema>;
export type TechStack = z.infer<typeof TechStackSchema>;
export type Prd = z.infer<typeof PrdSchema>;

export type PipelineStepName =
  | "novelty"
  | "competitors"
  | "prosCons"
  | "noveltySuggestions"
  | "gapAnalysis"
  | "userBaseWtp"
  | "techStack";

export const PIPELINE_STEPS: PipelineStepName[] = [
  "novelty",
  "competitors",
  "prosCons",
  "noveltySuggestions",
  "gapAnalysis",
  "userBaseWtp",
  "techStack",
];

export type ReportData = {
  novelty?: Novelty;
  competitors?: Competitor[];
  prosCons?: ProsCons;
  noveltySuggestions?: NoveltySuggestion[];
  gapAnalysis?: Gap[];
  userBaseWtp?: UserBaseWtp;
  techStack?: TechStack;
};
