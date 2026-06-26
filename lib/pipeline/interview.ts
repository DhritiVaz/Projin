import { z } from "zod";
import { runJsonStep } from "./runJsonStep";

export type InterviewTurn = {
  field: string;
  question: string;
  answer: string; // user's answer, or "skip" / "idk"
};

const InterviewResponseSchema = z.discriminatedUnion("done", [
  z.object({
    done: z.literal(false),
    field: z.string(),
    question: z.string(),
    suggestion: z.string().nullable(),
  }),
  z.object({
    done: z.literal(true),
    ideaBrief: z.string(),
  }),
]);

export type InterviewResponse = z.infer<typeof InterviewResponseSchema>;

const FIELDS_TO_COVER =
  "niche/problem domain, target audience, 3-5 core features, tech stack preference, " +
  "UI style (colors/fonts/layout), monetization model, complexity/timeline";

export async function runInterviewTurn(
  history: InterviewTurn[]
): Promise<InterviewResponse> {
  const transcript = history
    .map((t) => `Q (${t.field}): ${t.question}\nA: ${t.answer}`)
    .join("\n\n");

  const prompt = `You are interviewing a builder who has no project idea yet, to help them form one.\nFields you must cover, in order, if not already covered: ${FIELDS_TO_COVER}.\n\nConversation so far:\n${
    transcript || "(nothing yet — ask the first question)"
  }\n\nRules:\n- If the user's last answer was "skip" or "idk", and a suggestion was offered, treat their next answer as confirm/adjust.\n- If fewer than 7 fields have been answered (skip/idk counts as answered if a suggestion was accepted), ask the next single question.\n- Every question should be answerable in a sentence; if the user might not know, include a helpful "suggestion" (your best-guess default answer) so they can just confirm it. If no good suggestion applies, set "suggestion" to null.\n- Once all fields are covered, set "done": true and synthesize a complete, well-formed idea brief (3-6 sentences) combining all answers, ready to feed into a research pipeline.\n\nReturn JSON in ONE of these two shapes:\n{ "done": false, "field": string, "question": string, "suggestion": string|null }\nor\n{ "done": true, "ideaBrief": string }`;

  return runJsonStep(prompt, InterviewResponseSchema);
}
