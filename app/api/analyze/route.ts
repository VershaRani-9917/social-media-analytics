import { NextResponse } from "next/server";
import { analyzeSentiment, getSubjectivity } from "@/lib/sentiment";

export async function POST(request: Request) {
  const { text } = await request.json();
  if (!text || typeof text !== "string") {
    return NextResponse.json({ error: "text field required" }, { status: 400 });
  }

  const result = analyzeSentiment(text);
  const subjectivity = getSubjectivity(text);

  return NextResponse.json({
    text: text.substring(0, 200),
    sentiment: result.label,
    score: result.score,
    comparative: result.comparative,
    subjectivity,
  });
}
