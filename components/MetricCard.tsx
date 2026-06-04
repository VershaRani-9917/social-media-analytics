"use client";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color: "blue" | "green" | "red" | "gray" | "purple";
  icon: string;
}

const colorMap = {
  blue:   "from-blue-500 to-blue-700",
  green:  "from-emerald-500 to-emerald-700",
  red:    "from-rose-500 to-rose-700",
  gray:   "from-slate-400 to-slate-600",
  purple: "from-purple-500 to-purple-700",
};

export default function MetricCard({ title, value, subtitle, color, icon }: MetricCardProps) {
  return (
    <div className={`bg-gradient-to-br ${colorMap[color]} rounded-2xl p-5 text-white shadow-lg`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-sm font-medium opacity-80">{title}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
      {subtitle && <p className="text-xs opacity-70 mt-1">{subtitle}</p>}
    </div>
  );
}
