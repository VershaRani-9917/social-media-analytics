"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { SentimentSummary } from "@/types";

const COLORS = { positive: "#10b981", negative: "#f43f5e", neutral: "#94a3b8" };

interface Props { summary: SentimentSummary; }

export default function SentimentPieChart({ summary }: Props) {
  const data = [
    { name: "Positive 😊", value: summary.positive, pct: summary.positivePct },
    { name: "Negative 😞", value: summary.negative, pct: summary.negativePct },
    { name: "Neutral 😐",  value: summary.neutral,  pct: summary.neutralPct  },
  ];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderLabel = (props: any) => `${props.pct}%`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Sentiment Distribution</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" outerRadius={100} innerRadius={55}
            dataKey="value" label={renderLabel} labelLine={false}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name.split(" ")[0].toLowerCase() as keyof typeof COLORS] || "#94a3b8"} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
