"use client";

import { CreditCard, Download, CheckCircle2, ArrowUpRight, Sparkles, BarChart3, FileText, HardDrive } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function BillingPage() {
  return (
    <div className="max-w-[1100px] mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">Billing</h1>
        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">Manage your plan, usage, and invoices</p>
      </div>

      {/* Current Plan */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-indigo-200/80 dark:border-indigo-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-50 dark:from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none" />
        <div className="p-6 relative">
          <div className="flex items-start justify-between">
            <div>
              <Badge className="rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-medium px-2.5 py-0.5 mb-3">
                <Sparkles className="w-3 h-3 mr-1" />
                Current Plan
              </Badge>
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">Growth</h2>
              <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">$1,500/month for 50 businesses, then $30 each</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-semibold text-indigo-600 tabular-nums">
                $1,500<span className="text-[13px] font-normal text-zinc-400 dark:text-zinc-500">/mo</span>
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3 rounded-lg text-[13px] border-zinc-200 text-zinc-700 h-9 px-4"
              >
                <ArrowUpRight className="w-3.5 h-3.5 mr-1.5" />
                Upgrade to Scale
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Meters */}
      <div className="grid md:grid-cols-3 gap-5">
        <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center">
              <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
            </div>
            <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Applications</p>
          </div>
          <p className="text-2xl font-semibold text-zinc-900 dark:text-white tabular-nums">
            28<span className="text-[13px] font-normal text-zinc-400 dark:text-zinc-500"> / 50</span>
          </p>
          <Progress value={56} className="h-1.5 mt-3" />
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-2">This billing cycle</p>
        </div>
        <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Checks Run</p>
          </div>
          <p className="text-2xl font-semibold text-zinc-900 dark:text-white tabular-nums">142</p>
          <p className="text-[12px] text-zinc-400 dark:text-zinc-500 mt-1">~$5.07 per application</p>
        </div>
        <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center">
              <HardDrive className="w-3.5 h-3.5 text-violet-600" />
            </div>
            <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Document Storage</p>
          </div>
          <p className="text-2xl font-semibold text-zinc-900 dark:text-white tabular-nums">
            2.4<span className="text-[13px] font-normal text-zinc-400 dark:text-zinc-500"> GB</span>
          </p>
          <Progress value={24} className="h-1.5 mt-3" />
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-2">of 10 GB included</p>
        </div>
      </div>

      {/* Invoices */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-white/[0.06] flex items-center justify-center">
              <FileText className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Invoices</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Download past invoices and receipts</p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-white/[0.06]">
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Invoice</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Date</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Amount</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-right text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
              {[
                { id: "INV-003", date: "Dec 1, 2026", amount: "$1,500.00", status: "paid" },
                { id: "INV-002", date: "Nov 1, 2026", amount: "$1,500.00", status: "paid" },
                { id: "INV-001", date: "Oct 1, 2026", amount: "$750.00", status: "paid" },
              ].map((inv) => (
                <tr key={inv.id} className="hover:bg-zinc-50/80 dark:hover:bg-white/[0.03] transition-colors">
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] font-medium text-zinc-900 dark:text-white">{inv.id}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] text-zinc-500 dark:text-zinc-400">{inv.date}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[13px] font-medium text-zinc-900 dark:text-white tabular-nums">{inv.amount}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge className="rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-medium px-2.5 py-0.5 gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Paid
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors">
                      <Download className="w-3.5 h-3.5 text-zinc-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Payment Method</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Your default payment method for subscriptions</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/60 dark:border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-gradient-to-r from-blue-700 to-blue-500 rounded-md flex items-center justify-center shadow-sm">
                <span className="text-white text-[8px] font-bold tracking-wider">VISA</span>
              </div>
              <div>
                <p className="text-[13px] font-medium text-zinc-900 dark:text-white">Visa ending in 4242</p>
                <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">Expires 12/2028</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg text-[13px] border-zinc-200 text-zinc-700 h-9 px-4"
            >
              Update
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
