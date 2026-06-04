import type { Post, SentimentSummary, HashtagData, KeywordData, TimeSeriesPoint, SubredditData, AnalyticsData } from "@/types";

const STOPWORDS = new Set(["the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "of", "with", "by", "from", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did", "will", "would", "could", "should", "may", "might", "shall", "this", "that", "these", "those", "it", "its", "post", "new", "can", "more", "also", "all", "about", "out", "up", "into", "so", "as", "if", "than", "then", "there", "their", "they", "we", "you", "he", "she", "his", "her", "our", "your", "my", "me", "us", "him", "them", "not", "no", "only", "just", "over", "after", "before", "through", "between", "each", "every", "very"]);

export function computeSummary(posts: Post[]): SentimentSummary {
  const pos = posts.filter(p => p.sentiment === "positive").length;
  const neg = posts.filter(p => p.sentiment === "negative").length;
  const neu = posts.filter(p => p.sentiment === "neutral").length;
  const total = posts.length;
  const avgScore = total > 0 ? Math.round(posts.reduce((s, p) => s + p.score, 0) / total) : 0;

  return {
    positive: pos, negative: neg, neutral: neu, total,
    positivePct: total > 0 ? Math.round((pos / total) * 1000) / 10 : 0,
    negativePct: total > 0 ? Math.round((neg / total) * 1000) / 10 : 0,
    neutralPct:  total > 0 ? Math.round((neu / total) * 1000) / 10 : 0,
    avgScore,
  };
}

export function computeHashtags(posts: Post[], topN = 20): HashtagData[] {
  const counts: Record<string, number> = {};
  for (const post of posts) {
    for (const tag of post.hashtags) {
      const key = tag.toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
    }
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([hashtag, count]) => ({ hashtag, count }));
}

export function computeKeywords(posts: Post[], topN = 50): KeywordData[] {
  const counts: Record<string, number> = {};
  for (const post of posts) {
    const words = post.text.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/);
    for (const word of words) {
      if (word.length > 3 && !STOPWORDS.has(word)) {
        counts[word] = (counts[word] || 0) + 1;
      }
    }
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([keyword, count]) => ({ keyword, count, value: count }));
}

export function computeTimeSeries(posts: Post[]): TimeSeriesPoint[] {
  const buckets: Record<string, { positive: number; negative: number; neutral: number; totalScore: number }> = {};

  for (const post of posts) {
    const d = new Date(post.createdUtc);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:00`;
    if (!buckets[key]) buckets[key] = { positive: 0, negative: 0, neutral: 0, totalScore: 0 };
    buckets[key][post.sentiment || "neutral"]++;
    buckets[key].totalScore += post.score;
  }

  return Object.entries(buckets)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([time, data]) => ({ time, ...data }));
}

export function computeSubredditStats(posts: Post[]): SubredditData[] {
  const stats: Record<string, SubredditData> = {};

  for (const post of posts) {
    const sub = post.subreddit;
    if (!stats[sub]) stats[sub] = { subreddit: sub, postCount: 0, avgScore: 0, positive: 0, negative: 0, neutral: 0 };
    stats[sub].postCount++;
    stats[sub].avgScore += post.score;
    stats[sub][post.sentiment || "neutral"]++;
  }

  return Object.values(stats)
    .map(s => ({ ...s, avgScore: Math.round(s.avgScore / s.postCount) }))
    .sort((a, b) => b.postCount - a.postCount);
}

export function buildAnalytics(posts: Post[]): AnalyticsData {
  return {
    posts,
    summary: computeSummary(posts),
    hashtags: computeHashtags(posts),
    keywords: computeKeywords(posts),
    timeSeries: computeTimeSeries(posts),
    subredditStats: computeSubredditStats(posts),
    lastUpdated: new Date().toISOString(),
  };
}
