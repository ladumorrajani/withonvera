"use client";

import { useState } from "react";
import { Copy, Eye, EyeOff, RefreshCw, Plus, Check, Terminal, Webhook, KeyRound, ScrollText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DevelopersPage() {
  const [showLiveKey, setShowLiveKey] = useState(false);
  const [copied, setCopied] = useState("");

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

  const testKey = "cn_test_sk_51acBc3fD8e9fGhI2jKlMnOp";
  const liveKey = "cn_live_sk_7xYzAbCd4EfGh5IjKl6MnOpQ";

  return (
    <div className="max-w-[1100px] mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">Developers</h1>
        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">API keys, webhooks, and integration tools</p>
      </div>

      {/* API Keys */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
              <KeyRound className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">API Keys</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Use test keys for development and live keys for production</p>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-5">
          {/* Test Key */}
          <div>
            <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">Test Key</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-9 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] px-3 flex items-center">
                <code className="text-[13px] font-mono text-zinc-700 dark:text-zinc-300 truncate">{testKey}</code>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-9 w-9 p-0 rounded-lg border-zinc-200"
                onClick={() => copyToClipboard(testKey, "test")}
              >
                {copied === "test" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-zinc-500" />}
              </Button>
              <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg border-zinc-200">
                <RefreshCw className="w-3.5 h-3.5 text-zinc-500" />
              </Button>
            </div>
          </div>

          {/* Live Key */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <p className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">Live Key</p>
              <Badge className="rounded-full bg-red-50 text-red-600 text-[9px] font-medium px-2 py-0">Production</Badge>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-9 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] px-3 flex items-center">
                <code className="text-[13px] font-mono text-zinc-700 dark:text-zinc-300 truncate">
                  {showLiveKey ? liveKey : "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"}
                </code>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-9 w-9 p-0 rounded-lg border-zinc-200"
                onClick={() => setShowLiveKey(!showLiveKey)}
              >
                {showLiveKey ? <EyeOff className="w-3.5 h-3.5 text-zinc-500" /> : <Eye className="w-3.5 h-3.5 text-zinc-500" />}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-9 w-9 p-0 rounded-lg border-zinc-200"
                onClick={() => copyToClipboard(liveKey, "live")}
              >
                {copied === "live" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-zinc-500" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Webhooks */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
                <Webhook className="w-4 h-4 text-violet-600" />
              </div>
              <div>
                <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Webhook Endpoints</h2>
                <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Receive real-time notifications for events</p>
              </div>
            </div>
            <Button className="rounded-lg text-[13px] bg-indigo-600 text-white hover:bg-indigo-700 h-9 px-4">
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Add Endpoint
            </Button>
          </div>
        </div>
        <div className="p-5">
          <div className="rounded-lg border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.02] p-4">
            {/* Endpoint URL */}
            <div className="flex items-center justify-between mb-3">
              <code className="text-[13px] font-mono text-zinc-700 dark:text-zinc-300">https://api.acmeneobank.com/webhooks/onvera</code>
              <Badge className="rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-medium px-2.5 py-0.5">Active</Badge>
            </div>

            {/* Event Tags */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {["application.submitted", "check.completed", "partner.approved", "partner.rfi", "task.created", "document.expiring"].map((e) => (
                <span key={e} className="inline-flex items-center rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] text-[10px] text-zinc-600 dark:text-zinc-400 font-mono px-2 py-0.5">
                  {e}
                </span>
              ))}
            </div>

            {/* Signing Secret */}
            <div className="pt-3 border-t border-zinc-200/60 dark:border-white/[0.06]">
              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">Signing Secret</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-8 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3 flex items-center">
                  <code className="text-[12px] font-mono text-zinc-500 dark:text-zinc-400">whsec_••••••••••••••••</code>
                </div>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-zinc-200">
                  <Copy className="w-3 h-3 text-zinc-500" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent API Requests */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-50 flex items-center justify-center">
              <ScrollText className="w-4 h-4 text-cyan-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Recent API Requests</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Latest activity from your API integration</p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-white/[0.06]">
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Method</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Path</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-right text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
              {[
                { method: "POST", path: "/v1/applications", status: 201, time: "2 min ago" },
                { method: "GET", path: "/v1/applications/app-005", status: 200, time: "5 min ago" },
                { method: "POST", path: "/v1/applications/app-005/documents", status: 201, time: "5 min ago" },
                { method: "GET", path: "/v1/applications/app-005/requirements", status: 200, time: "8 min ago" },
                { method: "POST", path: "/v1/applications/app-004/submit", status: 200, time: "1 hour ago" },
              ].map((log, i) => (
                <tr key={i} className="hover:bg-zinc-50/80 dark:hover:bg-white/[0.03] transition-colors">
                  <td className="px-5 py-3">
                    <Badge
                      className={`rounded text-[10px] font-mono font-medium px-2 py-0.5 ${
                        log.method === "POST" ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      {log.method}
                    </Badge>
                  </td>
                  <td className="px-5 py-3">
                    <code className="text-[12px] font-mono text-zinc-600 dark:text-zinc-300">{log.path}</code>
                  </td>
                  <td className="px-5 py-3">
                    <Badge className={`rounded-full text-[10px] font-medium px-2 py-0.5 ${log.status < 300 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
                      {log.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span className="text-[12px] text-zinc-400 dark:text-zinc-500">{log.time}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Start */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-zinc-100" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Quick Start</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Create your first application via the API</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <pre className="bg-zinc-950 text-zinc-300 p-5 rounded-lg text-[12px] leading-relaxed overflow-x-auto">
            <code>{`curl -X POST https://api.onvera.dev/v1/applications \\
  -H "Authorization: Bearer ${testKey}" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: $(uuidgen)" \\
  -d '{
    "country": "GB",
    "entity_type": "private_limited",
    "redirect_url": "https://acmeneobank.com/onboarding/complete"
  }'`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
