"use client";

import {
  ShieldAlert,
  FileWarning,
  RefreshCw,
  Bell,
  CheckCircle2,
  AlertTriangle,
  Shield,
  Clock,
  Activity,
} from "lucide-react";

const expiringDocs = [
  {
    biz: "TechPay Solutions",
    doc: "Proof of Address - Utility Bill",
    expires: "2027-05-01",
    days: 136,
  },
  {
    biz: "CryptoVault FZE",
    doc: "Trade License",
    expires: "2027-06-10",
    days: 176,
  },
  {
    biz: "CryptoVault FZE",
    doc: "VASP License",
    expires: "2027-12-31",
    days: 380,
  },
];

const screeningResults = [
  { type: "Sanctions", checked: 42, hits: 0 },
  { type: "PEP", checked: 42, hits: 0 },
  { type: "Adverse Media", checked: 7, hits: 1 },
];

function getUrgencyBadge(days: number) {
  if (days < 90)
    return {
      text: `${days} days`,
      classes:
        "bg-red-500/10 text-red-400 border border-red-500/20",
    };
  if (days < 180)
    return {
      text: `${days} days`,
      classes:
        "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    };
  return {
    text: `${days} days`,
    classes:
      "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  };
}

export default function CompliancePage() {
  return (
    <div className="max-w-[1100px] mx-auto space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-5 h-5 text-zinc-400" />
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
            Compliance Monitoring
          </h1>
        </div>
        <p className="text-[12px] text-zinc-500">
          Ongoing compliance checks, document expiry tracking, and re-screening results
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Expiring Documents",
            value: expiringDocs.length,
            icon: FileWarning,
            color: "text-amber-400",
            iconBg: "bg-amber-500/[0.08]",
          },
          {
            label: "Screening Alerts",
            value: screeningResults.reduce((sum, s) => sum + s.hits, 0),
            icon: AlertTriangle,
            color: "text-red-400",
            iconBg: "bg-red-500/[0.08]",
          },
          {
            label: "Registry Changes",
            value: 0,
            icon: Activity,
            color: "text-emerald-400",
            iconBg: "bg-emerald-500/[0.08]",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-5 hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                {card.label}
              </span>
              <div className={`w-7 h-7 rounded-lg ${card.iconBg} flex items-center justify-center`}>
                <card.icon className={`w-3.5 h-3.5 ${card.color}`} />
              </div>
            </div>
            <p className={`text-3xl font-semibold tracking-tight ${card.color}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Expiring Documents Table */}
      <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06] flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-amber-500/[0.08] flex items-center justify-center">
            <FileWarning className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
              Expiring Documents
            </h2>
            <p className="text-[11px] text-zinc-500">
              Documents approaching expiration across all clients
            </p>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-200/80 dark:border-white/[0.06]">
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Business
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Document
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Expires
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Urgency
              </th>
              <th className="text-right px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {expiringDocs.map((item, i) => {
              const urgency = getUrgencyBadge(item.days);
              return (
                <tr
                  key={i}
                  className="border-b border-zinc-100 dark:border-white/[0.04] hover:bg-zinc-50 dark:hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-900 dark:text-white font-medium">
                      {item.biz}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-400">
                      {item.doc}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-500">
                      {item.expires}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium ${urgency.classes}`}
                    >
                      <Clock className="w-3 h-3 mr-1" />
                      {urgency.text}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 px-3 py-1.5 text-[12px] font-medium transition-colors">
                      <Bell className="w-3 h-3" />
                      Remind
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Daily Re-screening */}
      <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/[0.08] flex items-center justify-center">
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
                Daily Re-screening Results
              </h2>
              <p className="text-[11px] text-zinc-500">
                Automated checks run against global watchlists
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Last run: Today 06:00 AM
          </span>
        </div>

        <div className="p-5 space-y-2.5">
          {screeningResults.map((screen) => (
            <div
              key={screen.type}
              className="flex items-center justify-between p-4 rounded-lg border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.015] hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-200/80 dark:bg-white/[0.04] flex items-center justify-center">
                  <ShieldAlert className="w-4 h-4 text-zinc-400" />
                </div>
                <div>
                  <span className="text-[13px] text-zinc-900 dark:text-white font-medium">
                    {screen.type}
                  </span>
                  <p className="text-[11px] text-zinc-500">
                    {screen.checked} entities screened
                  </p>
                </div>
              </div>
              <div>
                {screen.hits > 0 ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-[11px] text-amber-400 font-medium">
                    <AlertTriangle className="w-3 h-3" />
                    {screen.hits} new hit{screen.hits > 1 ? "s" : ""}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-[11px] text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    All clear
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registry Changes */}
      <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06] flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/[0.08] flex items-center justify-center">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
              Registry Status Changes
            </h2>
            <p className="text-[11px] text-zinc-500">
              Monitoring corporate registry updates for all active businesses
            </p>
          </div>
        </div>

        <div className="p-8">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-500/[0.08] flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-[13px] text-zinc-700 dark:text-zinc-300 font-medium">
              No registry changes detected
            </p>
            <p className="text-[11px] text-zinc-600 mt-1">
              Last checked: Today 06:00 AM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
