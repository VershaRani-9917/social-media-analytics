import { NextResponse } from "next/server";
import { analyzeSentiment, getSubjectivity } from "@/lib/sentiment";
import { buildAnalytics } from "@/lib/analytics";
import type { Post } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const subreddit = searchParams.get("subreddit") || "technology";
  const limit = Math.min(parseInt(searchParams.get("limit") || "100"), 100);
  const timeFilter = searchParams.get("t") || "day";

  try {
    const url = `https://www.reddit.com/r/${subreddit}/top.json?limit=${limit}&t=${timeFilter}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "SocialMediaAnalytics/1.0" },
      next: { revalidate: 300 },
    });

    if (!res.ok) throw new Error(`Reddit API error: ${res.status}`);

    const json = await res.json();
    const redditPosts = json?.data?.children || [];

    const posts: Post[] = redditPosts.map((item: { data: Record<string, unknown> }) => {
      const d = item.data;
      const fullText = `${d.title} ${d.selftext || ""}`.trim();
      const hashtags = (fullText.match(/#\w+/g) || []).map((h: string) => h.toLowerCase());
      const sentResult = analyzeSentiment(fullText);
      const subjectivity = getSubjectivity(fullText);

      return {
        id: d.id as string,
        subreddit: subreddit,
        title: (d.title as string).substring(0, 200),
        text: fullText,
        score: d.score as number,
        numComments: d.num_comments as number,
        upvoteRatio: d.upvote_ratio as number,
        createdUtc: new Date((d.created_utc as number) * 1000).toISOString(),
        author: String(d.author),
        url: `https://reddit.com${d.permalink}`,
        hashtags,
        sentiment: sentResult.label,
        sentimentScore: Math.round(sentResult.comparative * 1000) / 1000,
        subjectivity: Math.round(subjectivity * 100) / 100,
      };
    });

    const analytics = buildAnalytics(posts);
    return NextResponse.json({ ...analytics, source: "reddit_live" });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
