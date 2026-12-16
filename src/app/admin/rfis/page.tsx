"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Clock,
  CheckCircle2,
  ExternalLink,
  MessageSquareWarning,
  Search,
  Building2,
} from "lucide-react";
import { mockRFIs, mockTenants } from "@/data/mock-data";

const statusConfig = {
  open: {
    label: "Open",
    dot: "bg-red-400",
    badge: "bg-red-500/10 text-red-400 border border-red-500/20",
    icon: AlertTriangle,
  },
  in_progress: {
    label: "In Progress",
    dot: "bg-amber-400",
    badge: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    icon: Clock,
  },
  resolved: {
    label: "Resolved",
    dot: "bg-emerald-400",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    icon: CheckCircle2,
  },
};

function getTenantName(tenantId: string) {
  const tenant = mockTenants.find((t) => t.id === tenantId);
  return tenant?.name ?? "Unknown";
}

function getTenantInitials(tenantId: string) {
  const tenant = mockTenants.find((t) => t.id === tenantId);
  return tenant?.initials ?? "??";
}

function getTenantColor(tenantId: string) {
  const tenant = mockTenants.find((t) => t.id === tenantId);
  return tenant?.color ?? "#6366f1";
}

export default function RFIsPage() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
  }, []);

  const openCount = mockRFIs.filter((r) => r.status === "open").length;
  const inProgressCount = mockRFIs.filter((r) => r.status === "in_progress").length;
  const resolvedCount = mockRFIs.filter((r) => r.status === "resolved").length;

  return (
    <div className="max-w-[1100px] mx-auto space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <MessageSquareWarning className="w-5 h-5 text-zinc-400" />
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
            RFI Management
          </h1>
        </div>
        <p className="text-[12px] text-zinc-500">
          Track and respond to partner requests for information across all neobank clients
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Open",
            count: openCount,
            color: "text-red-400",
            border: "border-red-500/20",
            bg: "bg-red-500/[0.06]",
            icon: AlertTriangle,
            iconColor: "text-red-400/60",
          },
          {
            label: "In Progress",
            count: inProgressCount,
            color: "text-amber-400",
            border: "border-amber-500/20",
            bg: "bg-amber-500/[0.06]",
            icon: Clock,
            iconColor: "text-amber-400/60",
          },
          {
            label: "Resolved",
            count: resolvedCount,
            color: "text-emerald-400",
            border: "border-emerald-500/20",
            bg: "bg-emerald-500/[0.06]",
            icon: CheckCircle2,
            iconColor: "text-emerald-400/60",
          },
        ].map((card) => (
          <div
            key={card.label}
            className={`rounded-xl border ${card.border} ${card.bg} p-5 transition-all hover:brightness-95 dark:hover:border-white/[0.1]`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                {card.label}
              </span>
              <card.icon className={`w-4 h-4 ${card.iconColor}`} />
            </div>
            <p className={`text-3xl font-semibold tracking-tight ${card.color}`}>
              {card.count}
            </p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between">
          <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">All Requests</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search RFIs..."
                className="rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 text-[12px] pl-8 pr-3 py-1.5 w-56 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-300 dark:focus:border-white/[0.15] transition-colors"
              />
            </div>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-200/80 dark:border-white/[0.06]">
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Neobank
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Partner
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Business
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Category
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Status
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Due Date
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Assigned
              </th>
              <th className="text-right px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {mockRFIs.map((rfi) => {
              const config = statusConfig[rfi.status];
              const isOverdue =
                now && rfi.status !== "resolved"
                  ? new Date(rfi.dueDate) < now
                  : false;
              const tenantColor = getTenantColor(rfi.tenantId);

              return (
                <tr
                  key={rfi.id}
                  className="border-b border-zinc-100 dark:border-white/[0.04] hover:bg-zinc-50 dark:hover:bg-white/[0.02] transition-colors"
                >
                  {/* Neobank */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-6 h-6 rounded-md flex items-center justify-center text-[9px] font-bold shrink-0"
                        style={{
                          backgroundColor: tenantColor + "18",
                          color: tenantColor,
                        }}
                      >
                        {getTenantInitials(rfi.tenantId)}
                      </div>
                      <span className="text-[13px] text-zinc-700 dark:text-zinc-300">
                        {getTenantName(rfi.tenantId)}
                      </span>
                    </div>
                  </td>
                  {/* Partner */}
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-900 dark:text-white font-medium">
                      {rfi.partner}
                    </span>
                  </td>
                  {/* Business */}
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-400">
                      {rfi.businessName}
                    </span>
                  </td>
                  {/* Category */}
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.06] px-2.5 py-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                      {rfi.category}
                    </span>
                  </td>
                  {/* Status */}
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${config.badge}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${config.dot}`}
                      />
                      {config.label}
                    </span>
                  </td>
                  {/* Due Date */}
                  <td className="px-5 py-3.5">
                    <span
                      className={`text-[13px] ${
                        isOverdue
                          ? "text-red-400 font-medium"
                          : "text-zinc-500"
                      }`}
                    >
                      {new Date(rfi.dueDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                      {isOverdue && (
                        <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-red-500/10 border border-red-500/20 px-2 py-0.5 text-[9px] text-red-400 font-medium">
                          Overdue
                        </span>
                      )}
                    </span>
                  </td>
                  {/* Assigned */}
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-400">
                      {rfi.assignedTo || (
                        <span className="text-zinc-600">Unassigned</span>
                      )}
                    </span>
                  </td>
                  {/* Action */}
                  <td className="px-5 py-3.5 text-right">
                    <button className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 px-3 py-1.5 text-[12px] font-medium transition-colors">
                      <ExternalLink className="w-3 h-3" />
                      Open
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
