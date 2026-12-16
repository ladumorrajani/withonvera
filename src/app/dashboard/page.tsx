"use client";

import Link from "next/link";
import { ArrowUpRight, TrendingUp, AlertTriangle, Clock, ChevronRight } from "lucide-react";
import { dashboardStats, mockBusinesses, mockRFIs } from "@/data/mock-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const kpis = [
  { label: "Total Applications", value: "78", change: "+12", period: "this month" },
  { label: "Approval Rate", value: "82%", change: "+5%", period: "vs last month" },
  { label: "Avg Processing", value: "2.1d", change: "-0.5d", period: "vs last month" },
  { label: "Open RFIs", value: "3", change: "-2", period: "vs last month" },
];

const stageData = [
  { name: "Draft", count: dashboardStats.byStage.draft },
  { name: "In Progress", count: dashboardStats.byStage.in_progress },
  { name: "Submitted", count: dashboardStats.byStage.submitted },
  { name: "Review", count: dashboardStats.byStage.under_review },
  { name: "RFI", count: dashboardStats.byStage.rfi_pending },
  { name: "Approved", count: dashboardStats.byStage.approved },
  { name: "Rejected", count: dashboardStats.byStage.rejected },
];

const statusColors: Record<string, string> = {
  draft: "bg-zinc-100 text-zinc-600",
  in_progress: "bg-indigo-50 text-indigo-600",
  submitted: "bg-purple-50 text-purple-600",
  under_review: "bg-amber-50 text-amber-700",
  rfi_pending: "bg-red-50 text-red-600",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-zinc-100 text-zinc-500",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8 max-w-[1200px]">
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white tracking-tight">Overview</h1>
        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-0.5">Your onboarding pipeline at a glance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] p-5 hover:shadow-sm transition-shadow">
            <p className="text-[12px] text-zinc-500 dark:text-zinc-400 font-medium">{kpi.label}</p>
            <p className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight mt-1">{kpi.value}</p>
            <div className="flex items-center gap-1 mt-2">
              <ArrowUpRight className="w-3 h-3 text-emerald-500" />
              <span className="text-[11px] font-medium text-emerald-600">{kpi.change}</span>
              <span className="text-[11px] text-zinc-400 dark:text-zinc-500">{kpi.period}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-5 gap-6">
        <div className="col-span-2 bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] p-5">
          <h3 className="text-[13px] font-medium text-zinc-900 dark:text-white mb-4">Pipeline by Stage</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stageData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#141419", border: "none", borderRadius: "8px", fontSize: "12px", color: "#fff" }} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="col-span-3 bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] p-5">
          <h3 className="text-[13px] font-medium text-zinc-900 dark:text-white mb-4">Monthly Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dashboardStats.monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#141419", border: "none", borderRadius: "8px", fontSize: "12px", color: "#fff" }} />
              <Line type="monotone" dataKey="applications" stroke="#6366f1" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="approved" stroke="#22c55e" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="rfi" stroke="#f59e0b" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent + Actions */}
      <div className="grid grid-cols-5 gap-6">
        <div className="col-span-3 bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06]">
          <div className="px-5 py-4 border-b border-zinc-100 dark:border-white/[0.06] flex items-center justify-between">
            <h3 className="text-[13px] font-medium text-zinc-900 dark:text-white">Recent Applications</h3>
            <Link href="/dashboard/applications" className="text-[12px] text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-0.5">
              View all <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
            {mockBusinesses.slice(0, 5).map((biz) => (
              <Link key={biz.id} href={`/dashboard/applications/${biz.id}`} className="flex items-center px-5 py-3 hover:bg-zinc-50/80 dark:hover:bg-white/[0.03] transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-zinc-900 dark:text-white truncate">{biz.legalName}</p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">{biz.country} &middot; {biz.industry}</p>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusColors[biz.status]}`}>
                    {biz.status.replace(/_/g, " ")}
                  </span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                    biz.riskScore > 70 ? "bg-red-50 text-red-600" : biz.riskScore > 40 ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                  }`}>{biz.riskScore}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="col-span-2 space-y-4">
          <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-500/10 flex items-center justify-center"><AlertTriangle className="w-3.5 h-3.5 text-red-500" /></div>
              <div><p className="text-[13px] font-medium text-zinc-900 dark:text-white">Open RFIs</p><p className="text-[11px] text-zinc-500 dark:text-zinc-400">{mockRFIs.filter(r => r.status === "open").length} need response</p></div>
            </div>
            <div className="space-y-2">
              {mockRFIs.filter(r => r.status !== "resolved").slice(0, 2).map((rfi) => (
                <div key={rfi.id} className="p-2.5 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-100 dark:border-white/[0.06]">
                  <p className="text-[12px] font-medium text-zinc-800 dark:text-zinc-200 line-clamp-1">{rfi.businessName}</p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">{rfi.category} &middot; {rfi.partner}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center"><Clock className="w-3.5 h-3.5 text-amber-500" /></div>
              <div><p className="text-[13px] font-medium text-zinc-900 dark:text-white">Pending Review</p><p className="text-[11px] text-zinc-500 dark:text-zinc-400">{dashboardStats.pendingReview} waiting</p></div>
            </div>
            {mockBusinesses.filter(b => b.status === "under_review" || b.status === "submitted").slice(0, 2).map((biz) => (
              <div key={biz.id} className="p-2.5 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-100 dark:border-white/[0.06] mt-2">
                <p className="text-[12px] font-medium text-zinc-800 dark:text-zinc-200">{biz.tradeName}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">{biz.country} &middot; Score: {biz.riskScore}</p>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center"><TrendingUp className="w-3.5 h-3.5 text-emerald-500" /></div>
              <p className="text-[13px] font-medium text-zinc-900 dark:text-white">This Month</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-100 dark:border-white/[0.06] text-center">
                <p className="text-lg font-semibold text-zinc-900 dark:text-white">{dashboardStats.approvedNoRFI}</p>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400">No-RFI approvals</p>
              </div>
              <div className="p-2.5 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-100 dark:border-white/[0.06] text-center">
                <p className="text-lg font-semibold text-zinc-900 dark:text-white">{dashboardStats.expiringDocuments}</p>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Expiring docs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
