"use client";

import type { KeywordData } from "@/types";

interface Props { keywords: KeywordData[]; topN?: number; }

const SIZE_CLASSES = [
  "text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl"
];

const COLOR_CLASSES = [
  "text-blue-500", "text-purple-500", "text-emerald-500", "text-rose-500",
  "text-amber-500", "text-cyan-500", "text-indigo-500", "text-teal-500",
  "text-fuchsia-500", "text-orange-500"
];

export default function WordCloudView({ keywords, topN = 40 }: Props) {
  const data = keywords.slice(0, topN);
  const maxCount = data[0]?.count || 1;

  const getSize = (count: number) => {
    const ratio = count / maxCount;
    const idx = Math.floor(ratio * (SIZE_CLASSES.length - 1));
    return SIZE_CLASSES[idx];
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">☁️ Keyword Word Cloud</h3>
      <div className="flex flex-wrap gap-2 items-center justify-center min-h-[200px] p-4">
        {data.map((kw, i) => (
          <span
            key={kw.keyword}
            className={`${getSize(kw.count)} ${COLOR_CLASSES[i % COLOR_CLASSES.length]} font-semibold cursor-default hover:opacity-70 transition-opacity`}
            title={`${kw.keyword}: ${kw.count} mentions`}
          >
            {kw.keyword}
          </span>
        ))}
      </div>
    </div>
  );
}
