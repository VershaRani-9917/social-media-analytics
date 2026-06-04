"use client";

import type { Post } from "@/types";

interface Props { posts: Post[]; limit?: number; }

const sentimentStyle = {
  positive: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  negative: "bg-rose-100 text-rose-700 border border-rose-200",
  neutral:  "bg-slate-100 text-slate-600 border border-slate-200",
};

const sentimentEmoji = { positive: "😊", negative: "😞", neutral: "😐" };

function formatNumber(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export default function PostsTable({ posts, limit = 20 }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">📋 Recent Posts with Sentiment</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left py-3 px-2 text-slate-500 font-medium">Community</th>
              <th className="text-left py-3 px-2 text-slate-500 font-medium">Post Title</th>
              <th className="text-center py-3 px-2 text-slate-500 font-medium">Score</th>
              <th className="text-center py-3 px-2 text-slate-500 font-medium">Comments</th>
              <th className="text-center py-3 px-2 text-slate-500 font-medium">Sentiment</th>
            </tr>
          </thead>
          <tbody>
            {posts.slice(0, limit).map((post) => (
              <tr key={post.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-2 px-2">
                  <span className="bg-indigo-50 text-indigo-700 rounded-full px-2 py-0.5 text-xs font-medium">
                    r/{post.subreddit}
                  </span>
                </td>
                <td className="py-2 px-2 text-slate-700 max-w-xs">
                  <p className="truncate">{post.title}</p>
                </td>
                <td className="py-2 px-2 text-center text-slate-600 font-medium">{formatNumber(post.score)}</td>
                <td className="py-2 px-2 text-center text-slate-500">{formatNumber(post.numComments)}</td>
                <td className="py-2 px-2 text-center">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${sentimentStyle[post.sentiment || "neutral"]}`}>
                    {sentimentEmoji[post.sentiment || "neutral"]} {post.sentiment}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
