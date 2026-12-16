"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, Brain, AlertTriangle, CheckCircle2, Clock, Building2, ChevronRight, Filter } from "lucide-react";
import { mockBusinesses, mockTenants } from "@/data/mock-data";

const statusColors: Record<string, string> = {
  submitted: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  under_review: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  rfi_pending: "bg-red-500/10 text-red-400 border-red-500/20",
  approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  rejected: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  in_progress: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  draft: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20",
};

const riskColors: Record<string, string> = {
  low: "text-emerald-400",
  medium: "text-amber-400",
  high: "text-red-400",
  critical: "text-red-500",
};

const filters = ["All", "Needs Review", "RFI Response", "High Risk"];

export default function AdminPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const reviewable = mockBusinesses.filter(
    (b) => !["draft", "rejected", "approved"].includes(b.status)
  );

  const filtered = activeFilter === "All" ? reviewable :
    activeFilter === "Needs Review" ? reviewable.filter(b => b.status === "submitted" || b.status === "under_review") :
    activeFilter === "RFI Response" ? reviewable.filter(b => b.status === "rfi_pending") :
    activeFilter === "High Risk" ? reviewable.filter(b => b.riskScore > 60) :
    reviewable;

  // Group by tenant
  const groupedByTenant = new Map<string, typeof filtered>();
  filtered.forEach((biz) => {
    const existing = groupedByTenant.get(biz.tenantId) || [];
    existing.push(biz);
    groupedByTenant.set(biz.tenantId, existing);
  });

  return (
    <div className="space-y-6 max-w-[1100px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-zinc-900 dark:text-white tracking-tight">Review Queue</h1>
          <p className="text-[12px] text-zinc-500 mt-0.5">{filtered.length} cases across {groupedByTenant.size} neobanks</p>
        </div>
        <div className="flex items-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                activeFilter === f
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.06] hover:border-zinc-300 dark:hover:border-white/[0.1]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Neobank Summary Cards */}
      <div className="grid grid-cols-4 gap-3">
        {mockTenants.filter(t => t.status === "active").map((tenant) => {
          const tenantCases = reviewable.filter(b => b.tenantId === tenant.id);
          return (
            <div key={tenant.id} className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 hover:border-zinc-300 dark:hover:border-white/[0.1] transition-colors">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold text-white" style={{ background: tenant.color }}>
                  {tenant.initials}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-zinc-900 dark:text-white">{tenant.name}</p>
                  <p className="text-[10px] text-zinc-500">{tenant.country}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center">
                  <p className="text-lg font-semibold text-zinc-900 dark:text-white">{tenantCases.length}</p>
                  <p className="text-[9px] text-zinc-500">In Queue</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-amber-400">{tenantCases.filter(c => c.riskScore > 50).length}</p>
                  <p className="text-[9px] text-zinc-500">High Risk</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-red-400">{tenantCases.filter(c => c.status === "rfi_pending").length}</p>
                  <p className="text-[9px] text-zinc-500">RFI</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Grouped Review Queue */}
      <div className="space-y-6">
        {Array.from(groupedByTenant.entries()).map(([tenantId, businesses]) => {
          const tenant = mockTenants.find(t => t.id === tenantId);
          if (!tenant) return null;

          return (
            <div key={tenantId}>
              {/* Tenant Group Header */}
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-6 h-6 rounded flex items-center justify-center text-[9px] font-bold text-white" style={{ background: tenant.color }}>
                  {tenant.initials}
                </div>
                <span className="text-[13px] font-medium text-zinc-700 dark:text-zinc-300">{tenant.name}</span>
                <span className="text-[11px] text-zinc-400 dark:text-zinc-600">&middot; {businesses.length} cases</span>
                <div className="flex-1 h-px bg-zinc-200/80 dark:bg-white/[0.04]" />
              </div>

              {/* Cases */}
              <div className="space-y-2">
                {businesses.sort((a, b) => b.riskScore - a.riskScore).map((biz) => (
                  <div
                    key={biz.id}
                    className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 hover:border-zinc-300 dark:hover:border-white/[0.1] hover:bg-zinc-50 dark:hover:bg-white/[0.03] transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      {/* Risk Score */}
                      <div className="w-12 text-center shrink-0">
                        <p className={`text-xl font-bold ${riskColors[biz.riskLevel]}`}>{biz.riskScore}</p>
                        <p className="text-[9px] text-zinc-600 uppercase">{biz.riskLevel}</p>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-[14px] font-medium text-zinc-900 dark:text-white truncate">{biz.legalName}</p>
                          <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${statusColors[biz.status]}`}>
                            {biz.status.replace(/_/g, " ")}
                          </span>
                        </div>
                        <p className="text-[12px] text-zinc-500 mt-0.5">
                          {biz.country} &middot; {biz.entityType} &middot; {biz.industry}
                        </p>
                      </div>

                      {/* AI Confidence */}
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <div className="flex items-center gap-1 justify-end">
                            <Brain className="w-3 h-3 text-indigo-400" />
                            <span className="text-[11px] text-zinc-400">AI Confidence</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-20 h-1.5 rounded-full bg-zinc-200 dark:bg-white/[0.06] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-indigo-500"
                                style={{ width: `${Math.min(100, 60 + biz.riskScore * 0.4)}%` }}
                              />
                            </div>
                            <span className="text-[11px] text-zinc-400 font-medium">
                              {Math.min(99, 60 + Math.floor(biz.riskScore * 0.4))}%
                            </span>
                          </div>
                        </div>

                        {/* Flags */}
                        <div className="flex items-center gap-1.5">
                          {biz.riskScore > 60 && (
                            <span className="flex items-center gap-1 text-[10px] text-red-400 bg-red-500/10 px-2 py-1 rounded-md border border-red-500/20">
                              <AlertTriangle className="w-3 h-3" /> High Risk
                            </span>
                          )}
                          {biz.status === "rfi_pending" && (
                            <span className="flex items-center gap-1 text-[10px] text-amber-400 bg-amber-500/10 px-2 py-1 rounded-md border border-amber-500/20">
                              <Clock className="w-3 h-3" /> RFI Open
                            </span>
                          )}
                        </div>

                        {/* Review Button */}
                        <Link
                          href={`/admin/review/${biz.id}`}
                          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[12px] font-medium hover:bg-emerald-500/20 transition-colors opacity-80 group-hover:opacity-100"
                        >
                          <Eye className="w-3.5 h-3.5" /> Review
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {groupedByTenant.size === 0 && (
          <div className="text-center py-16">
            <CheckCircle2 className="w-10 h-10 text-emerald-400/50 mx-auto mb-3" />
            <p className="text-[14px] text-zinc-400">Queue is clear</p>
            <p className="text-[12px] text-zinc-600 mt-1">No cases match the current filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
