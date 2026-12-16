"use client";

import Link from "next/link";
import {
  Shield, ArrowRight, CheckCircle2, Zap, Globe2, Brain,
  Lock, BarChart3, ChevronRight, ArrowUpRight,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { OnveraLogo } from "@/components/onvera-logo";

const stats = [
  { value: "82%", label: "First-pass approval", sub: "No RFIs needed" },
  { value: "<2d", label: "Average decision", sub: "End-to-end" },
  { value: "45m", label: "Median submit time", sub: "For applicants" },
  { value: "0.3", label: "Avg RFI rounds", sub: "Per application" },
];

const featureList = [
  { icon: Brain, title: "AI Document Review", desc: "Automated extraction, cross-referencing, and validation. Catches mismatches before partners do." },
  { icon: Globe2, title: "Multi-Jurisdiction", desc: "Built-in rules for US, UK, EU, UAE, Singapore, India. Country-specific requirements out of the box." },
  { icon: Shield, title: "Smart Requirements", desc: "Dynamic document checklists adapt to country, entity type, industry, and partner needs." },
  { icon: Zap, title: "Partner Gateway", desc: "Unified abstraction layer. Submit once, map to Bridge, Mesta, Align, Rain and more." },
  { icon: Lock, title: "Compliance Monitoring", desc: "Daily re-screening, document expiry tracking, and registry change detection on autopilot." },
  { icon: BarChart3, title: "Analytics & Insights", desc: "Real-time dashboards, funnel analysis, cost tracking, and reviewer performance metrics." },
];

const logos = ["Bridge", "Mesta", "Align", "Rain"];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#08080c] text-zinc-900 dark:text-white transition-colors">
      {/* ── Nav ─────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-200/60 dark:border-white/[0.06] bg-white/80 dark:bg-[#08080c]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <OnveraLogo size={32} />
            <span className="font-semibold text-[15px] tracking-tight">Onvera</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[13px] text-zinc-500 dark:text-zinc-400">
            <span className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer">Product</span>
            <span className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer">Pricing</span>
            <span className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer">Docs</span>
            <span className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer">Changelog</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/dashboard" className="text-[13px] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors px-3 py-1.5">
              Sign in
            </Link>
            <Link href="/onboarding" className="text-[13px] font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors px-4 py-2 rounded-lg">
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────── */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        {/* Gradient mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] opacity-[0.15] dark:opacity-[0.25]">
            <div className="absolute top-0 left-1/4 w-80 h-80 bg-indigo-500 rounded-full blur-[120px]" />
            <div className="absolute top-24 right-1/4 w-72 h-72 bg-violet-500 rounded-full blur-[120px]" />
            <div className="absolute bottom-10 left-1/3 w-64 h-64 bg-cyan-400 rounded-full blur-[120px]" />
          </div>
          {/* Grid pattern like Stripe */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          {/* Announcement */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] text-[12px] text-zinc-600 dark:text-zinc-400 mb-10 hover:border-zinc-300 dark:hover:border-white/[0.12] transition-colors cursor-pointer group">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Now supporting MiCA compliance for EU crypto firms
            <ArrowRight className="w-3 h-3 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
          </div>

          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold tracking-[-0.03em] leading-[1.08] max-w-4xl mx-auto">
            Compliance infrastructure{" "}
            <br className="hidden sm:block" />
            for{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 bg-clip-text text-transparent">
              modern finance
            </span>
          </h1>

          <p className="mt-6 text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            The end-to-end KYB platform that helps neobanks onboard businesses faster,
            with fewer RFIs, and at a fraction of the compliance cost.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium text-[15px] hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all shadow-lg shadow-zinc-900/10 dark:shadow-black/20"
            >
              Start onboarding <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300 font-medium text-[15px] hover:bg-zinc-50 dark:hover:bg-white/[0.05] transition-all"
            >
              View dashboard
            </Link>
          </div>

          {/* Trust */}
          <div className="mt-20">
            <p className="text-[11px] text-zinc-400 dark:text-zinc-600 uppercase tracking-[0.2em] font-medium mb-5">
              Trusted partner integrations
            </p>
            <div className="flex items-center justify-center gap-12">
              {logos.map((p) => (
                <span key={p} className="text-[15px] font-semibold text-zinc-300 dark:text-zinc-700 tracking-wide">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats (Stripe-style bento) ─────────────────── */}
      <section className="py-20 border-y border-zinc-200/60 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center group">
                <p className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {s.value}
                </p>
                <p className="mt-2 text-[13px] font-medium text-zinc-700 dark:text-zinc-300">{s.label}</p>
                <p className="mt-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Three Products (Altitude-style cards) ──────── */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[11px] text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em] font-semibold mb-3">Platform</p>
            <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight leading-tight">Three surfaces, one platform</h2>
            <p className="mt-4 text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
              Purpose-built interfaces for every stakeholder in the compliance journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: "Onboarding",
                desc: "White-label wizard with smart validation and AI document review.",
                href: "/onboarding",
                badge: "End Users",
                items: ["5-step guided flow", "Registry auto-lookup", "AI document checking", "Real-time validation"],
                gradient: "from-indigo-500 to-violet-500",
                lightBg: "bg-indigo-50",
                darkBg: "dark:bg-indigo-500/[0.08]",
              },
              {
                title: "Dashboard",
                desc: "Manage applications, configure risk policies, and monitor partners.",
                href: "/dashboard",
                badge: "Your Team",
                items: ["Application management", "Risk configuration", "Partner monitoring", "API & webhooks"],
                gradient: "from-cyan-500 to-blue-500",
                lightBg: "bg-cyan-50",
                darkBg: "dark:bg-cyan-500/[0.08]",
              },
              {
                title: "Admin Console",
                desc: "Multi-tenant case review, RFI management, and compliance monitoring.",
                href: "/admin",
                badge: "Onvera Ops",
                items: ["Multi-neobank review", "AI-assisted decisions", "Compliance monitoring", "Requirements engine"],
                gradient: "from-emerald-500 to-teal-500",
                lightBg: "bg-emerald-50",
                darkBg: "dark:bg-emerald-500/[0.08]",
              },
            ].map((product) => (
              <Link
                key={product.title}
                href={product.href}
                className={`group relative rounded-2xl border border-zinc-200 dark:border-white/[0.08] ${product.lightBg} ${product.darkBg} p-7 hover:border-zinc-300 dark:hover:border-white/[0.15] hover:shadow-lg transition-all duration-300`}
              >
                <div className="w-9 h-9 mb-5">
                  <OnveraLogo size={36} />
                </div>
                <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-400 dark:text-zinc-500 font-medium">{product.badge}</span>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{product.title}</h3>
                <p className="mt-2 text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed">{product.desc}</p>
                <ul className="mt-5 space-y-2">
                  {product.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[12px] text-zinc-600 dark:text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center gap-1.5 text-[13px] font-medium text-indigo-600 dark:text-indigo-400 group-hover:gap-2.5 transition-all">
                  Explore <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features (Stripe-style grid) ───────────────── */}
      <section className="py-28 border-t border-zinc-200/60 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[11px] text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em] font-semibold mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight">Everything you need to onboard with confidence</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featureList.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="group p-6 rounded-2xl border border-transparent hover:border-zinc-200 dark:hover:border-white/[0.08] hover:bg-white dark:hover:bg-white/[0.02] transition-all duration-200">
                  <div className="w-11 h-11 rounded-xl bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-center mb-5 group-hover:border-indigo-200 dark:group-hover:border-indigo-500/30 transition-colors">
                    <Icon className="w-5 h-5 text-zinc-500 dark:text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <h3 className="text-[15px] font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-[13px] text-zinc-500 dark:text-zinc-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Regions ─────────────────────────────────────── */}
      <section className="py-28 border-t border-zinc-200/60 dark:border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-[11px] text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em] font-semibold mb-3">Global coverage</p>
          <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight">Built for multi-jurisdiction compliance</h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Pre-configured rules for major jurisdictions. Add new countries in minutes.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {["United States", "United Kingdom", "European Union", "UAE", "Singapore", "India", "Germany", "Hong Kong", "Canada", "Australia"].map((r) => (
              <span key={r} className="px-4 py-2.5 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] text-[13px] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-white/[0.12] transition-colors">
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-28 border-t border-zinc-200/60 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight">
            Ready to transform your onboarding?
          </h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
            Join leading neobanks using Onvera to onboard businesses faster and with fewer compliance headaches.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium text-[15px] hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors shadow-lg shadow-zinc-900/10 dark:shadow-black/20"
            >
              Try the onboarding flow <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300 font-medium text-[15px] hover:bg-zinc-50 dark:hover:bg-white/[0.05] transition-colors"
            >
              View admin console
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer className="border-t border-zinc-200/60 dark:border-white/[0.06] py-12">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <OnveraLogo size={24} />
            <span className="text-[13px] font-medium text-zinc-400 dark:text-zinc-500">Onvera</span>
          </div>
          <p className="text-[12px] text-zinc-400 dark:text-zinc-600">Compliance infrastructure for modern finance</p>
        </div>
      </footer>
    </div>
  );
}
