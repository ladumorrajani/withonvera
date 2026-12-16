"use client";

import {
  Plus,
  Edit,
  BookOpen,
  AlertTriangle,
  Search,
  Filter,
  Clock,
  FileText,
} from "lucide-react";

const rules = [
  {
    slot: "Certificate of Incorporation",
    entities: "All",
    countries: "All",
    partners: "Bridge, Mesta, Align",
    satisfies: "Company registration proof",
    validity: "No expiry",
    fromRFI: false,
    updated: "Dec 1, 2026",
  },
  {
    slot: "Articles of Association",
    entities: "Ltd, GmbH, Pte Ltd",
    countries: "UK, DE, SG",
    partners: "Bridge, Mesta",
    satisfies: "Governance document",
    validity: "No expiry",
    fromRFI: false,
    updated: "Dec 1, 2026",
  },
  {
    slot: "Nature of Business",
    entities: "All",
    countries: "All",
    partners: "Bridge",
    satisfies: "Detailed description of services",
    validity: "1 year",
    fromRFI: true,
    updated: "Dec 10, 2026",
  },
  {
    slot: "Proof of Operating Address",
    entities: "All where registered != operating",
    countries: "US, UK",
    partners: "Bridge, Mesta",
    satisfies: "Utility bill, bank statement, lease",
    validity: "3 months",
    fromRFI: true,
    updated: "Dec 5, 2026",
  },
  {
    slot: "Share Register / Certificate",
    entities: "All with UBOs",
    countries: "All",
    partners: "Bridge, Mesta, Align",
    satisfies: "Signed, with percentages",
    validity: "No expiry",
    fromRFI: false,
    updated: "Nov 20, 2026",
  },
  {
    slot: "VASP License",
    entities: "Crypto exchanges",
    countries: "UAE",
    partners: "Bridge",
    satisfies: "Valid virtual asset license",
    validity: "Until expiry",
    fromRFI: false,
    updated: "Nov 15, 2026",
  },
  {
    slot: "DBA / Trade Name Certificate",
    entities: "Where legal != trade name",
    countries: "US",
    partners: "Bridge",
    satisfies: "Registered DBA filing",
    validity: "No expiry",
    fromRFI: true,
    updated: "Dec 12, 2026",
  },
  {
    slot: "Financial Statements",
    entities: "High risk",
    countries: "All",
    partners: "Mesta, Align",
    satisfies: "Last 2 years audited accounts",
    validity: "1 year",
    fromRFI: false,
    updated: "Nov 10, 2026",
  },
];

export default function RulesPage() {
  return (
    <div className="max-w-[1100px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-5 h-5 text-zinc-400" />
            <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
              Rule Book
            </h1>
          </div>
          <p className="text-[12px] text-zinc-500">
            Document requirements engine configuration
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 px-3.5 py-2 text-[12px] font-medium transition-colors">
          <Plus className="w-3.5 h-3.5" />
          Add Rule
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Rules", value: rules.length, color: "text-white" },
          {
            label: "From RFI",
            value: rules.filter((r) => r.fromRFI).length,
            color: "text-amber-400",
          },
          {
            label: "No Expiry",
            value: rules.filter((r) => r.validity === "No expiry").length,
            color: "text-zinc-400",
          },
          {
            label: "Time-limited",
            value: rules.filter(
              (r) => r.validity !== "No expiry" && r.validity !== "Until expiry"
            ).length,
            color: "text-blue-400",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-4 hover:border-zinc-300 dark:hover:border-white/[0.1] transition-all"
          >
            <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
              {stat.label}
            </span>
            <p className={`text-2xl font-semibold tracking-tight mt-1 ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Rules Table */}
      <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-white/[0.04] flex items-center justify-center">
              <FileText className="w-3.5 h-3.5 text-zinc-400" />
            </div>
            <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">
              All Rules
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search rules..."
                className="rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 text-[12px] pl-8 pr-3 py-1.5 w-52 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-300 dark:focus:border-white/[0.15] transition-colors"
              />
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-white/[0.03] text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300 px-2.5 py-1.5 text-[12px] transition-colors">
              <Filter className="w-3 h-3" />
              Filter
            </button>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-200/80 dark:border-white/[0.06]">
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Document Slot
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Entity Types
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Countries
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Partners
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Validity
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Source
              </th>
              <th className="text-left px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                Updated
              </th>
              <th className="text-right px-5 py-3 text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                {/* actions */}
              </th>
            </tr>
          </thead>
          <tbody>
            {rules.map((rule, i) => (
              <tr
                key={i}
                className="border-b border-zinc-100 dark:border-white/[0.04] hover:bg-zinc-50 dark:hover:bg-white/[0.02] transition-colors group"
              >
                <td className="px-5 py-3.5">
                  <span className="text-[13px] text-zinc-900 dark:text-white font-medium">
                    {rule.slot}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-[13px] text-zinc-400">
                    {rule.entities}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-[13px] text-zinc-400">
                    {rule.countries}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex flex-wrap gap-1">
                    {rule.partners.split(", ").map((p) => (
                      <span
                        key={p}
                        className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.06] px-2 py-0.5 text-[10px] text-zinc-500 dark:text-zinc-400"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1 text-[12px] text-zinc-500">
                    <Clock className="w-3 h-3" />
                    {rule.validity}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  {rule.fromRFI ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-[10px] text-amber-400 font-medium">
                      <AlertTriangle className="w-3 h-3" />
                      From RFI
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.06] px-2.5 py-0.5 text-[10px] text-zinc-500">
                      Manual
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-[12px] text-zinc-600">
                    {rule.updated}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-zinc-500 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.04] opacity-0 group-hover:opacity-100 transition-all">
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
