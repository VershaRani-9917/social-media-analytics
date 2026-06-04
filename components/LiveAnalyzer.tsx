"use client";

import { useState } from "react";

interface Result {
  sentiment: string;
  score: number;
  comparative: number;
  subjectivity: number;
}

const sentimentStyle: Record<string, string> = {
  positive: "bg-emerald-50 border-emerald-200 text-emerald-700",
  negative: "bg-rose-50 border-rose-200 text-rose-700",
  neutral:  "bg-slate-50 border-slate-200 text-slate-600",
};

export default function LiveAnalyzer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-2">🔍 Live Sentiment Analyzer</h3>
      <p className="text-sm text-slate-500 mb-4">Type any text to analyze its sentiment in real-time</p>
      <textarea
        className="w-full border border-slate-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
        rows={3}
        placeholder="Enter any text to analyze sentiment..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        onClick={analyze}
        disabled={loading || !text.trim()}
        className="mt-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium px-6 py-2 rounded-xl text-sm transition-colors"
      >
        {loading ? "Analyzing..." : "Analyze Sentiment"}
      </button>

      {result && (
        <div className={`mt-4 rounded-xl border p-4 ${sentimentStyle[result.sentiment] || sentimentStyle.neutral}`}>
          <div className="flex gap-4 flex-wrap">
            <div>
              <p className="text-xs font-medium uppercase opacity-60">Sentiment</p>
              <p className="text-xl font-bold capitalize">{result.sentiment}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase opacity-60">Score</p>
              <p className="text-xl font-bold">{result.score}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase opacity-60">Comparative</p>
              <p className="text-xl font-bold">{result.comparative.toFixed(3)}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase opacity-60">Subjectivity</p>
              <p className="text-xl font-bold">{(result.subjectivity * 100).toFixed(1)}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
