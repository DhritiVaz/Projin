import { NextResponse } from "next/server";
import { runInterviewTurn, type InterviewTurn } from "@/lib/pipeline/interview";

export async function POST(request: Request) {
  const { history } = (await request.json()) as { history: InterviewTurn[] };

  if (!Array.isArray(history)) {
    return NextResponse.json({ error: "history must be an array" }, { status: 400 });
  }

  try {
    const response = await runInterviewTurn(history);
    return NextResponse.json(response);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Interview step failed" },
      { status: 502 }
    );
  }
}
