"use client";

import { CheckCircle2, XCircle, Clock, RefreshCw, Plus, Key, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockPartners } from "@/data/mock-data";

const statusConfig: Record<string, { icon: typeof CheckCircle2; color: string; badgeBg: string; badgeText: string }> = {
  approved: { icon: CheckCircle2, color: "text-emerald-600", badgeBg: "bg-emerald-50", badgeText: "text-emerald-600" },
  pending: { icon: Clock, color: "text-amber-600", badgeBg: "bg-amber-50", badgeText: "text-amber-700" },
  not_submitted: { icon: XCircle, color: "text-zinc-400", badgeBg: "bg-zinc-100", badgeText: "text-zinc-500" },
  rejected: { icon: XCircle, color: "text-red-600", badgeBg: "bg-red-50", badgeText: "text-red-600" },
};

export default function PartnersPage() {
  return (
    <div className="max-w-[1100px] mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">Partner Connections</h1>
        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">Manage your banking and rail partner integrations</p>
      </div>

      {/* Partner Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {mockPartners.map((partner) => {
          const config = statusConfig[partner.status] || statusConfig.not_submitted;
          const StatusIcon = config.icon;
          return (
            <div
              key={partner.id}
              className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow"
            >
              {/* Card Header */}
              <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-white/[0.06] flex items-center justify-center">
                      <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300">{partner.name.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <h3 className="text-[14px] font-semibold text-zinc-900 dark:text-white">{partner.name}</h3>
                  </div>
                  <Badge className={`rounded-full text-[10px] font-medium px-2.5 py-0.5 gap-1 ${config.badgeBg} ${config.badgeText}`}>
                    <StatusIcon className="w-3 h-3" />
                    {partner.status.replace(/_/g, " ")}
                  </Badge>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4">
                {/* API Key & Sync */}
                {partner.connectedAt && (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[12px] text-zinc-500 dark:text-zinc-400">
                      <Key className="w-3 h-3 text-zinc-400 dark:text-zinc-500" />
                      <span className="font-mono">API Key: ••••••••••••{partner.id.slice(-4)}</span>
                    </div>
                    {partner.lastSync && (
                      <p className="text-[11px] text-zinc-400 dark:text-zinc-500 pl-5">
                        Last sync: {new Date(partner.lastSync).toLocaleString()}
                      </p>
                    )}
                  </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="text-center p-2.5 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-100 dark:border-white/[0.06]">
                    <p className="text-[16px] font-semibold text-zinc-900 dark:text-white tabular-nums">{partner.submittedCount}</p>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">Submitted</p>
                  </div>
                  <div className="text-center p-2.5 rounded-lg bg-emerald-50/60 dark:bg-emerald-500/10 border border-emerald-100/60 dark:border-emerald-500/20">
                    <p className="text-[16px] font-semibold text-emerald-600 tabular-nums">{partner.approvedCount}</p>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">Approved</p>
                  </div>
                  <div className="text-center p-2.5 rounded-lg bg-amber-50/60 dark:bg-amber-500/10 border border-amber-100/60 dark:border-amber-500/20">
                    <p className="text-[16px] font-semibold text-amber-600 tabular-nums">{partner.rfiCount}</p>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">RFIs</p>
                  </div>
                  <div className="text-center p-2.5 rounded-lg bg-blue-50/60 dark:bg-blue-500/10 border border-blue-100/60 dark:border-blue-500/20">
                    <p className="text-[16px] font-semibold text-blue-600 tabular-nums">{partner.avgApprovalDays || "\u2014"}</p>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">Avg Days</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-1">
                  {partner.connectedAt ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 rounded-lg text-[13px] border-zinc-200 text-zinc-700 h-9"
                      >
                        <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                        Test Connection
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-lg border-zinc-200 text-zinc-700 h-9 w-9 p-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Button>
                    </>
                  ) : (
                    <Button className="flex-1 rounded-lg text-[13px] bg-indigo-600 text-white hover:bg-indigo-700 h-9">
                      <Plus className="w-3.5 h-3.5 mr-1.5" />
                      Connect
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Add New Partner Card */}
        <div className="bg-white dark:bg-white/[0.02] rounded-xl border-2 border-dashed border-zinc-200 dark:border-white/[0.08] hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all cursor-pointer flex items-center justify-center min-h-[240px] group">
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-white/[0.06] group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/10 flex items-center justify-center mx-auto mb-3 transition-colors">
              <Plus className="w-5 h-5 text-zinc-400 group-hover:text-indigo-500 transition-colors" />
            </div>
            <p className="text-[13px] font-medium text-zinc-600 dark:text-zinc-300">Add New Partner</p>
            <p className="text-[12px] text-zinc-400 dark:text-zinc-500 mt-0.5">Connect another banking or rail partner</p>
          </div>
        </div>
      </div>
    </div>
  );
}
