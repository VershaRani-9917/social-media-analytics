import { NextResponse } from "next/server";
import { generateSamplePosts } from "@/lib/sampleData";
import { buildAnalytics } from "@/lib/analytics";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const count = Math.min(parseInt(searchParams.get("count") || "300"), 500);

  const posts = generateSamplePosts(count);
  const analytics = buildAnalytics(posts);

  return NextResponse.json(analytics);
}
