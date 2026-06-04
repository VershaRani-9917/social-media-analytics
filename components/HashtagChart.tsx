"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { HashtagData } from "@/types";

interface Props { hashtags: HashtagData[]; topN?: number; }

const GRADIENT_COLORS = ["#6366f1","#8b5cf6","#a78bfa","#c4b5fd","#818cf8","#7c3aed","#9333ea","#a21caf","#be185d","#e11d48","#f43f5e","#fb7185","#f97316","#fb923c","#fbbf24","#facc15","#a3e635","#4ade80","#34d399","#2dd4bf"];

export default function HashtagChart({ hashtags, topN = 15 }: Props) {
  const data = hashtags.slice(0, topN);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">🔥 Trending Hashtags</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="hashtag" width={110} tick={{ fontSize: 12 }} />
          <Tooltip formatter={(v) => [`${v} posts`, "Count"]} />
          <Bar dataKey="count" radius={[0, 6, 6, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={GRADIENT_COLORS[i % GRADIENT_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
