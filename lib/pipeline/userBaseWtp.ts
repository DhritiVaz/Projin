import { runJsonStep } from "./runJsonStep";
import { UserBaseWtpSchema, type UserBaseWtp } from "./types";

export async function runUserBaseWtp(idea: string): Promise<UserBaseWtp> {
  const prompt = `Project idea:\n"""${idea}"""\n\nEstimate the addressable user base for this idea and the willingness to pay, based on competitor pricing and market signals.\n\nReturn JSON: { "addressableUserBase": "approximate number/range with unit, e.g. '500k-2M potential users'", "userBaseReasoning": "2-3 sentences explaining the estimate", "willingnessToPay": "free | $X/mo | $Y one-time, with brief reasoning" }`;
  return runJsonStep(prompt, UserBaseWtpSchema);
}
