import { z } from "zod";
import { chatComplete, parseJsonResponse, type ChatMessage } from "@/lib/openrouter";

const JSON_SYSTEM_PROMPT =
  "You are a senior product strategist and market researcher helping a builder " +
  "plan a software project. Always respond with a single valid JSON object and " +
  "nothing else — no markdown, no commentary, no code fences. The JSON must match " +
  "exactly the schema described in the user prompt.";

/**
 * Runs one pipeline step: sends a JSON-only prompt to OpenRouter, parses and
 * validates the response against `schema`, retrying once with the validation
 * error fed back to the model if the first response doesn't match.
 */
export async function runJsonStep<T>(
  userPrompt: string,
  schema: z.ZodType<T>
): Promise<T> {
  const messages: ChatMessage[] = [
    { role: "system", content: JSON_SYSTEM_PROMPT },
    { role: "user", content: userPrompt },
  ];

  let lastError: unknown;

  for (let attempt = 0; attempt < 2; attempt++) {
    const raw = await chatComplete(messages, {
      temperature: 0.6,
      responseFormat: "json_object",
    });

    try {
      const parsed = parseJsonResponse<unknown>(raw);
      return schema.parse(parsed);
    } catch (err) {
      lastError = err;
      messages.push({ role: "assistant", content: raw });
      messages.push({
        role: "user",
        content: `That response did not match the required JSON schema (${
          err instanceof Error ? err.message : String(err)
        }). Reply again with ONLY a corrected JSON object.`,
      });
    }
  }

  throw new Error(
    `Model failed to produce valid JSON after retry: ${
      lastError instanceof Error ? lastError.message : String(lastError)
    }`
  );
}
