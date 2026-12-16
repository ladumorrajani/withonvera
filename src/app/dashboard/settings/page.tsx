"use client";

import { useState } from "react";
import { Save, AlertTriangle, X, History, ShieldCheck, Globe, Building2, Users, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";

export default function SettingsPage() {
  const [ownershipThreshold, setOwnershipThreshold] = useState(25);
  const blockedCountries = ["Iran", "North Korea", "Syria", "Russia", "Myanmar"];
  const blockedIndustries = ["Gambling", "Adult Entertainment", "Weapons"];

  return (
    <div className="max-w-[1100px] mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">Risk Settings</h1>
          <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">Configure your compliance requirements and risk appetite</p>
        </div>
        <Button className="rounded-lg text-[13px] bg-indigo-600 text-white hover:bg-indigo-700 h-9 px-4">
          <Save className="w-3.5 h-3.5 mr-2" />
          Save Changes
        </Button>
      </div>

      {/* Blocked Countries */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
              <Globe className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Allowed & Blocked Countries</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Sanctioned countries are blocked by default</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">Blocked Countries</p>
          <div className="flex flex-wrap gap-2">
            {blockedCountries.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full bg-red-50 text-red-600 text-[12px] font-medium px-3 py-1.5"
              >
                {c}
                <X className="w-3 h-3 cursor-pointer hover:text-red-800 transition-colors" />
              </span>
            ))}
            <button className="inline-flex items-center rounded-full border border-dashed border-zinc-300 dark:border-zinc-600 text-[12px] text-zinc-500 dark:text-zinc-400 px-3 py-1.5 hover:border-zinc-400 hover:text-zinc-600 dark:hover:border-zinc-400 dark:hover:text-zinc-300 transition-colors">
              + Add country
            </button>
          </div>
        </div>
      </div>

      {/* Blocked Industries */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
              <Building2 className="w-4 h-4 text-orange-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Allowed & Blocked Industries</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Manage industry restrictions for onboarding</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="flex flex-wrap gap-2">
            {blockedIndustries.map((i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 rounded-full bg-red-50 text-red-600 text-[12px] font-medium px-3 py-1.5"
              >
                {i}
                <X className="w-3 h-3 cursor-pointer hover:text-red-800 transition-colors" />
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-700 text-[12px] font-medium px-3 py-1.5">
              <AlertTriangle className="w-3 h-3" />
              Crypto Exchange (requires license)
            </span>
            <button className="inline-flex items-center rounded-full border border-dashed border-zinc-300 dark:border-zinc-600 text-[12px] text-zinc-500 dark:text-zinc-400 px-3 py-1.5 hover:border-zinc-400 hover:text-zinc-600 dark:hover:border-zinc-400 dark:hover:text-zinc-300 transition-colors">
              + Add industry
            </button>
          </div>
        </div>
      </div>

      {/* Ownership Threshold */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
              <Users className="w-4 h-4 text-violet-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Ownership Threshold</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Minimum ownership percentage requiring UBO verification</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <input
                type="range"
                min={10}
                max={50}
                step={5}
                value={ownershipThreshold}
                onChange={(e) => setOwnershipThreshold(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-full appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between mt-2">
                <span className="text-[11px] text-zinc-400 dark:text-zinc-500">10%</span>
                <span className="text-[11px] text-zinc-400 dark:text-zinc-500">50%</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-3xl font-semibold text-indigo-600 tabular-nums">{ownershipThreshold}%</span>
            </div>
          </div>
          <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-3 bg-zinc-50 dark:bg-white/[0.03] rounded-lg px-3 py-2">
            Anyone owning {ownershipThreshold}% or more must complete ID verification
          </p>
        </div>
      </div>

      {/* Enhanced Review Triggers */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-rose-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Enhanced Review Triggers</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Applications matching these criteria require manual review</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="space-y-1">
            {[
              { label: "High-risk country", checked: true },
              { label: "PEP owner identified", checked: true },
              { label: "Layered ownership structure", checked: true },
              { label: "Moves money for others", checked: true },
              { label: "Company less than 1 year old", checked: false },
              { label: "Virtual office / registered agent address", checked: true },
            ].map((trigger) => (
              <label
                key={trigger.label}
                className="flex items-center gap-3 cursor-pointer rounded-lg px-3 py-2.5 hover:bg-zinc-50 dark:hover:bg-white/[0.03] transition-colors"
              >
                <Checkbox defaultChecked={trigger.checked} />
                <span className="text-[13px] text-zinc-700 dark:text-zinc-300">{trigger.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Auto-Approve */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Zap className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Auto-Approve Rules</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Automate decisions for low-risk applications</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/60 dark:border-white/[0.06]">
            <div>
              <p className="text-[13px] font-medium text-zinc-900 dark:text-white">Enable auto-approval for low-risk applications</p>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Low risk, all checks passed, no flags: approve without human review</p>
            </div>
            <Switch />
          </div>
        </div>
      </div>

      {/* Change History */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-white/[0.06] flex items-center justify-center">
              <History className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Change History</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Recent updates to risk configuration</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="space-y-1">
            {[
              { who: "John Doe", what: "Changed ownership threshold from 10% to 25%", when: "Dec 14, 2026 3:00 PM" },
              { who: "John Doe", what: "Added Russia to blocked countries", when: "Dec 10, 2026 11:30 AM" },
              { who: "Jane Smith", what: "Enabled high-risk country trigger", when: "Nov 28, 2026 9:15 AM" },
            ].map((entry, i) => (
              <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-zinc-50 dark:hover:bg-white/[0.03] transition-colors">
                <div className="w-7 h-7 rounded-full bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center shrink-0">
                  <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400">
                    {entry.who.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <span className="flex-1 text-[13px] text-zinc-600 dark:text-zinc-300">{entry.what}</span>
                <span className="text-[11px] text-zinc-400 dark:text-zinc-500 shrink-0">{entry.when}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
