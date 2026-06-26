// OpenRouter periodically retires/renames ":free" model slugs and the free
// pool is shared across all OpenRouter users, so individual models get
// transiently 429'd under load. Verify with `curl https://openrouter.ai/api/v1/models`
// if this chain starts 404ing, and feel free to widen it further.
const MODEL_FALLBACK_CHAIN = [
  "openai/gpt-oss-120b:free",
  "google/gemma-4-26b-a4b-it:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "qwen/qwen3-next-80b-a3b-instruct:free",
  "nvidia/nemotron-nano-9b-v2:free",
];

const FULL_CHAIN_RETRY_DELAYS_MS = [2000, 5000];

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type ChatCompleteOptions = {
  temperature?: number;
  responseFormat?: "json_object";
};

async function tryChain(
  messages: ChatMessage[],
  options: ChatCompleteOptions,
  apiKey: string
): Promise<{ content: string } | { error: Error }> {
  let lastError: unknown;

  for (const model of MODEL_FALLBACK_CHAIN) {
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: options.temperature ?? 0.7,
          ...(options.responseFormat
            ? { response_format: { type: options.responseFormat } }
            : {}),
        }),
      });

      if (res.status === 429 || res.status >= 500) {
        lastError = new Error(`OpenRouter ${model} returned ${res.status}`);
        continue;
      }

      if (!res.ok) {
        const body = await res.text();
        lastError = new Error(`OpenRouter ${model} error ${res.status}: ${body}`);
        continue;
      }

      const json = await res.json();
      const content = json.choices?.[0]?.message?.content;
      if (!content) {
        lastError = new Error(`OpenRouter ${model} returned no content`);
        continue;
      }
      return { content: content as string };
    } catch (err) {
      lastError = err;
    }
  }

  return {
    error: lastError instanceof Error ? lastError : new Error(String(lastError)),
  };
}

/**
 * Calls OpenRouter chat completions, walking the free-model fallback chain
 * on 429/5xx. If every model in the chain is rate-limited (common on the
 * shared free pool), waits briefly and retries the whole chain a couple of
 * times before giving up.
 */
export async function chatComplete(
  messages: ChatMessage[],
  options: ChatCompleteOptions = {}
): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not set");
  }

  let lastError: Error | undefined;

  for (let pass = 0; pass <= FULL_CHAIN_RETRY_DELAYS_MS.length; pass++) {
    const result = await tryChain(messages, options, apiKey);
    if ("content" in result) {
      return result.content;
    }
    lastError = result.error;

    if (pass < FULL_CHAIN_RETRY_DELAYS_MS.length) {
      await new Promise((r) => setTimeout(r, FULL_CHAIN_RETRY_DELAYS_MS[pass]));
    }
  }

  throw new Error(`All OpenRouter models failed: ${lastError?.message}`);
}

/** Strips markdown code fences and parses the result as JSON. */
export function parseJsonResponse<T>(raw: string): T {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\n?/, "")
    .replace(/\n?```$/, "");
  return JSON.parse(cleaned) as T;
}
