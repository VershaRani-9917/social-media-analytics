"use client";

import { useState, useEffect, useCallback } from "react";
import type { AnalyticsData } from "@/types";
import MetricCard from "@/components/MetricCard";
import SentimentPieChart from "@/components/SentimentPieChart";
import HashtagChart from "@/components/HashtagChart";
import TimeSeriesChart from "@/components/TimeSeriesChart";
import SubredditChart from "@/components/SubredditChart";
import WordCloudView from "@/components/WordCloudView";
import PostsTable from "@/components/PostsTable";
import LiveAnalyzer from "@/components/LiveAnalyzer";

const SUBREDDITS = ["technology", "worldnews", "science", "artificial", "datascience", "MachineLearning", "programming"];

function formatNumber(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

export default function Dashboard() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"sample" | "live">("sample");
  const [subreddit, setSubreddit] = useState("technology");
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let url = "/api/data?count=300";
      if (mode === "live") {
        url = `/api/reddit?subreddit=${subreddit}&limit=100&t=day`;
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error(await res.text());
      const json: AnalyticsData = await res.json();
      setData(json);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }, [mode, subreddit]);

  useEffect(() => { loadData(); }, [loadData]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 text-white px-6 py-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">📊 Social Media Analytics</h1>
              <p className="text-indigo-200 text-sm mt-1">Real-Time Sentiment Analysis & Trend Detection</p>
              <p className="text-indigo-300 text-xs mt-0.5">M.Sc Data Science — Major Project | Chandigarh University</p>
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex bg-white/10 rounded-xl p-1 gap-1">
                <button
                  onClick={() => setMode("sample")}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === "sample" ? "bg-white text-indigo-900" : "text-white hover:bg-white/10"}`}
                >
                  Demo Data
                </button>
                <button
                  onClick={() => setMode("live")}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === "live" ? "bg-white text-indigo-900" : "text-white hover:bg-white/10"}`}
                >
                  🔴 Live Reddit
                </button>
              </div>

              {mode === "live" && (
                <select
                  value={subreddit}
                  onChange={e => setSubreddit(e.target.value)}
                  className="bg-white/10 border border-white/20 text-white rounded-xl px-3 py-1.5 text-sm"
                >
                  {SUBREDDITS.map(s => (
                    <option key={s} value={s} className="text-slate-900">r/{s}</option>
                  ))}
                </select>
              )}

              <button
                onClick={loadData}
                disabled={loading}
                className="bg-white text-indigo-900 hover:bg-indigo-50 font-medium px-4 py-1.5 rounded-xl text-sm transition-colors disabled:opacity-60"
              >
                {loading ? "⟳ Loading..." : "↺ Refresh"}
              </button>
            </div>
          </div>
          {lastUpdated && (
            <p className="text-indigo-300 text-xs mt-2">Last updated: {lastUpdated}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-4 mb-6 text-sm">
            ⚠️ {error}. Showing demo data instead.
          </div>
        )}

        {loading && !data && (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="inline-block w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-slate-500">Analyzing social media data...</p>
            </div>
          </div>
        )}

        {data && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              <MetricCard title="Total Posts" value={formatNumber(data.summary.total)} icon="📝" color="purple" />
              <MetricCard title="Positive" value={`${data.summary.positivePct}%`} subtitle={`${data.summary.positive} posts`} icon="😊" color="green" />
              <MetricCard title="Negative" value={`${data.summary.negativePct}%`} subtitle={`${data.summary.negative} posts`} icon="😞" color="red" />
              <MetricCard title="Neutral" value={`${data.summary.neutralPct}%`} subtitle={`${data.summary.neutral} posts`} icon="😐" color="gray" />
              <MetricCard title="Avg Score" value={formatNumber(data.summary.avgScore)} subtitle="per post" icon="⬆️" color="blue" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <SentimentPieChart summary={data.summary} />
              <HashtagChart hashtags={data.hashtags} topN={12} />
            </div>

            <div className="mb-6">
              <TimeSeriesChart data={data.timeSeries} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <WordCloudView keywords={data.keywords} topN={40} />
              <SubredditChart data={data.subredditStats} />
            </div>

            <div className="mb-6">
              <LiveAnalyzer />
            </div>

            <div className="mb-6">
              <PostsTable posts={data.posts} limit={25} />
            </div>

            <div className="text-center text-slate-400 text-xs mt-8 pb-4">
              Built with Next.js · TypeScript · Tailwind CSS · Recharts | M.Sc Data Science Major Project — Versha Rani, Chandigarh University
            </div>
          </>
        )}
      </div>
    </div>
  );
}
