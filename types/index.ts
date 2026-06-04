export interface Post {
  id: string;
  subreddit: string;
  title: string;
  text: string;
  score: number;
  numComments: number;
  upvoteRatio: number;
  createdUtc: string;
  author: string;
  url: string;
  hashtags: string[];
  sentiment?: "positive" | "negative" | "neutral";
  sentimentScore?: number;
  subjectivity?: number;
}

export interface SentimentSummary {
  positive: number;
  negative: number;
  neutral: number;
  total: number;
  positivePct: number;
  negativePct: number;
  neutralPct: number;
  avgScore: number;
}

export interface HashtagData {
  hashtag: string;
  count: number;
}

export interface KeywordData {
  keyword: string;
  count: number;
  value: number;
}

export interface TimeSeriesPoint {
  time: string;
  positive: number;
  negative: number;
  neutral: number;
  totalScore: number;
}

export interface SubredditData {
  subreddit: string;
  postCount: number;
  avgScore: number;
  positive: number;
  negative: number;
  neutral: number;
}

export interface AnalyticsData {
  posts: Post[];
  summary: SentimentSummary;
  hashtags: HashtagData[];
  keywords: KeywordData[];
  timeSeries: TimeSeriesPoint[];
  subredditStats: SubredditData[];
  lastUpdated: string;
}
