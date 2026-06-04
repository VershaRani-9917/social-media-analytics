"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { SubredditData } from "@/types";

interface Props { data: SubredditData[]; }

export default function SubredditChart({ data }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">📱 Sentiment by Community</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data.slice(0, 8)} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="subreddit" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="positive" stackId="a" fill="#10b981" name="Positive" radius={[0, 0, 0, 0]} />
          <Bar dataKey="neutral"  stackId="a" fill="#94a3b8" name="Neutral" />
          <Bar dataKey="negative" stackId="a" fill="#f43f5e" name="Negative" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
