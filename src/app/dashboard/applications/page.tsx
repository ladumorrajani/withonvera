"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Eye, Send, Flag, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockBusinesses } from "@/data/mock-data";

const statusStyles: Record<string, string> = {
  draft: "bg-zinc-50 text-zinc-600",
  in_progress: "bg-blue-50 text-blue-600",
  submitted: "bg-indigo-50 text-indigo-600",
  under_review: "bg-violet-50 text-violet-600",
  rfi_pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-600",
  rejected: "bg-red-50 text-red-600",
};

const riskStyles: Record<string, string> = {
  low: "bg-emerald-50 text-emerald-600",
  medium: "bg-amber-50 text-amber-600",
  high: "bg-orange-50 text-orange-600",
  critical: "bg-red-50 text-red-600",
};

const statusLabel: Record<string, string> = {
  draft: "Draft",
  in_progress: "In Progress",
  submitted: "Submitted",
  under_review: "Under Review",
  rfi_pending: "RFI Pending",
  approved: "Approved",
  rejected: "Rejected",
};

export default function ApplicationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  const filtered = mockBusinesses.filter((b) => {
    if (
      searchQuery &&
      !b.legalName.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !b.tradeName.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    if (statusFilter !== "all" && b.status !== statusFilter) return false;
    if (riskFilter !== "all" && b.riskLevel !== riskFilter) return false;
    return true;
  });

  return (
    <div className="max-w-[1100px] mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">Applications</h1>
        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">Manage all business onboarding applications</p>
      </div>

      {/* Filters + Table Card */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06]">
        {/* Filter Bar */}
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <Input
                className="pl-9 h-9 rounded-lg border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] dark:text-zinc-300 dark:placeholder:text-zinc-600 text-[13px] focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                placeholder="Search by business name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={(v: string | null) => { if (v) setStatusFilter(v); }}>
                <SelectTrigger className="w-[160px] h-9 rounded-lg border-zinc-200 text-[13px]">
                  <SlidersHorizontal className="w-3.5 h-3.5 mr-1.5 text-zinc-400" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="rfi_pending">RFI Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select value={riskFilter} onValueChange={(v: string | null) => { if (v) setRiskFilter(v); }}>
                <SelectTrigger className="w-[150px] h-9 rounded-lg border-zinc-200 text-[13px]">
                  <SelectValue placeholder="Risk Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Risk Levels</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-white/[0.06]">
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Business</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Country</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Entity</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Risk</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Score</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Updated</th>
                <th className="text-right text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
              {filtered.map((biz) => (
                <tr key={biz.id} className="hover:bg-zinc-50/80 dark:hover:bg-white/[0.03] transition-colors">
                  <td className="px-5 py-3.5">
                    <div>
                      <p className="text-[13px] font-medium text-zinc-900 dark:text-white">{biz.tradeName}</p>
                      <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">{biz.legalName}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-600 dark:text-zinc-300">{biz.country}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-500 dark:text-zinc-400">{biz.entityType}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge className={`rounded-full text-[10px] font-medium px-2.5 py-0.5 ${statusStyles[biz.status]}`}>
                      {statusLabel[biz.status] || biz.status.replace(/_/g, " ")}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge className={`rounded-full text-[10px] font-medium px-2.5 py-0.5 capitalize ${riskStyles[biz.riskLevel]}`}>
                      {biz.riskLevel}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] font-medium text-zinc-900 dark:text-white tabular-nums">{biz.riskScore}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[12px] text-zinc-400 dark:text-zinc-500">{new Date(biz.updatedAt).toLocaleDateString()}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-0.5">
                      <Link
                        href={`/dashboard/applications/${biz.id}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-zinc-400" />
                      </Link>
                      <button className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors">
                        <Send className="w-3.5 h-3.5 text-zinc-400" />
                      </button>
                      <button className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors">
                        <Flag className="w-3.5 h-3.5 text-zinc-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-zinc-100 dark:border-white/[0.06]">
          <p className="text-[12px] text-zinc-400 dark:text-zinc-500">
            Showing <span className="font-medium text-zinc-600 dark:text-zinc-300">{filtered.length}</span> of{" "}
            <span className="font-medium text-zinc-600 dark:text-zinc-300">{mockBusinesses.length}</span> applications
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled className="h-8 w-8 p-0 rounded-lg border-zinc-200">
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
            <span className="text-[12px] text-zinc-500 px-2">Page 1 of 1</span>
            <Button variant="outline" size="sm" disabled className="h-8 w-8 p-0 rounded-lg border-zinc-200">
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
