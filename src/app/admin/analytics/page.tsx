"use client";

import { TrendingUp, BarChart3, PieChart as PieIcon, Users, Zap, Clock, Target } from "lucide-react";
import { dashboardStats } from "@/data/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

const funnelData = [
  { step: "Started", count: 100 },
  { step: "Business Info", count: 92 },
  { step: "Company Details", count: 85 },
  { step: "Owners Added", count: 78 },
  { step: "Additional Info", count: 72 },
  { step: "Docs Uploaded", count: 68 },
  { step: "Submitted", count: 65 },
];

const costData = [
  { month: "Jul", cost: 42 },
  { month: "Aug", cost: 65 },
  { month: "Sep", cost: 95 },
  { month: "Oct", cost: 120 },
  { month: "Nov", cost: 155 },
  { month: "Dec", cost: 180 },
];

const tooltipStyle = {
  background: "#141419",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "10px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
  fontSize: "12px",
  color: "#e4e4e7",
};

export default function AnalyticsPage() {
  return (
    <div className="max-w-[1100px] mx-auto space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <BarChart3 className="w-5 h-5 text-zinc-400" />
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
            Analytics
          </h1>
        </div>
        <p className="text-[12px] text-zinc-500">
          Platform performance and insights
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {[
          {
            label: "Total Applications",
            value: "78",
            change: "+12 this month",
            positive: true,
            icon: Target,
            iconColor: "text-indigo-400",
            iconBg: "bg-indigo-500/[0.08]",
          },
          {
            label: "Approval Rate",
            value: "82%",
            change: "+5% vs last month",
            positive: true,
            icon: TrendingUp,
            iconColor: "text-emerald-400",
            iconBg: "bg-emerald-500/[0.08]",
          },
          {
            label: "Avg Processing Time",
            value: "2.1d",
            change: "-0.5 days vs last month",
            positive: true,
            icon: Clock,
            iconColor: "text-blue-400",
            iconBg: "bg-blue-500/[0.08]",
          },
          {
            label: "RFI Rate",
            value: "18%",
            change: "-8% vs last month",
            positive: true,
            icon: Zap,
            iconColor: "text-amber-400",
            iconBg: "bg-amber-500/[0.08]",
          },
        ].map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-5 hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                {m.label}
              </span>
              <div
                className={`w-7 h-7 rounded-lg ${m.iconBg} flex items-center justify-center`}
              >
                <m.icon className={`w-3.5 h-3.5 ${m.iconColor}`} />
              </div>
            </div>
            <p className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              {m.value}
            </p>
            <p className="text-[11px] text-emerald-400 mt-1.5">{m.change}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Monthly Trend */}
        <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all">
          <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06]">
            <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
              Monthly Trend
            </h2>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Applications, approvals, and RFIs over time
            </p>
          </div>
          <div className="p-5">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={dashboardStats.monthlyTrend}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10, fill: "#71717a" }}
                  axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#71717a" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  iconSize={6}
                  iconType="circle"
                  wrapperStyle={{ fontSize: 11, color: "#a1a1aa" }}
                />
                <Line
                  type="monotone"
                  dataKey="applications"
                  stroke="#6366f1"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
                <Line
                  type="monotone"
                  dataKey="approved"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
                <Line
                  type="monotone"
                  dataKey="rfi"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RFI Reasons */}
        <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all">
          <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06]">
            <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
              RFI Reasons Distribution
            </h2>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Top categories triggering information requests
            </p>
          </div>
          <div className="p-5">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={dashboardStats.rfiReasons}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  dataKey="count"
                  nameKey="reason"
                  strokeWidth={0}
                  label={(props: any) =>
                    `${props.name}: ${(props.percent * 100).toFixed(0)}%`
                  }
                >
                  {dashboardStats.rfiReasons.map((_, i) => (
                    <Cell
                      key={i}
                      fill={COLORS[i % COLORS.length]}
                      opacity={0.85}
                    />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Drop-off Funnel */}
        <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all">
          <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06]">
            <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
              Onboarding Drop-off Funnel
            </h2>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Where applicants abandon the onboarding flow
            </p>
          </div>
          <div className="p-5">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tick={{ fontSize: 10, fill: "#71717a" }}
                  axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
                  tickLine={false}
                />
                <YAxis
                  dataKey="step"
                  type="category"
                  tick={{ fontSize: 9, fill: "#71717a" }}
                  width={90}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar
                  dataKey="count"
                  fill="#6366f1"
                  radius={[0, 6, 6, 0]}
                  opacity={0.85}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost Analysis */}
        <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all">
          <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06]">
            <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
              Vendor Check Costs (USD)
            </h2>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Monthly spend on third-party verification services
            </p>
          </div>
          <div className="p-5">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={costData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10, fill: "#71717a" }}
                  axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#71717a" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar
                  dataKey="cost"
                  fill="#22c55e"
                  radius={[6, 6, 0, 0]}
                  opacity={0.85}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Reviewer Performance */}
      <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all">
        <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-violet-500/[0.08] flex items-center justify-center">
              <Users className="w-3.5 h-3.5 text-violet-400" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
                Reviewer Performance
              </h2>
              <p className="text-[11px] text-zinc-500">
                Human vs. AI review metrics
              </p>
            </div>
          </div>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                name: "Rajani",
                subtitle: "Human Reviewer",
                cases: 45,
                avgTime: "8 min",
                accuracy: "98%",
                avatar: "RA",
                avatarColor: "bg-indigo-500/[0.15] text-indigo-400",
              },
              {
                name: "AI Auto-Review",
                subtitle: "Onvera AI Engine",
                cases: 120,
                avgTime: "< 1 min",
                accuracy: "94%",
                avatar: "AI",
                avatarColor: "bg-cyan-500/[0.15] text-cyan-400",
              },
              {
                name: "Total System",
                subtitle: "Combined Performance",
                cases: 165,
                avgTime: "3 min avg",
                accuracy: "96%",
                avatar: "SY",
                avatarColor: "bg-emerald-500/[0.15] text-emerald-400",
              },
            ].map((r) => (
              <div
                key={r.name}
                className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.015] p-5 hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-9 h-9 rounded-lg ${r.avatarColor} flex items-center justify-center text-[11px] font-bold`}
                  >
                    {r.avatar}
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-zinc-900 dark:text-white">
                      {r.name}
                    </p>
                    <p className="text-[11px] text-zinc-500">{r.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[12px] text-zinc-500">
                      Cases reviewed
                    </span>
                    <span className="text-[13px] text-zinc-900 dark:text-white font-medium">
                      {r.cases}
                    </span>
                  </div>
                  <div className="border-t border-zinc-200/80 dark:border-white/[0.04]" />
                  <div className="flex justify-between items-center">
                    <span className="text-[12px] text-zinc-500">
                      Avg review time
                    </span>
                    <span className="text-[13px] text-zinc-900 dark:text-white font-medium">
                      {r.avgTime}
                    </span>
                  </div>
                  <div className="border-t border-zinc-200/80 dark:border-white/[0.04]" />
                  <div className="flex justify-between items-center">
                    <span className="text-[12px] text-zinc-500">Accuracy</span>
                    <span className="text-[13px] text-emerald-400 font-medium">
                      {r.accuracy}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
