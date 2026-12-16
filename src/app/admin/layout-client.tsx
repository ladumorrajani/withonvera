"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, MessageSquareWarning, ShieldAlert, ListTodo,
  BookOpen, BarChart3, Bell, Search, ChevronLeft,
  ChevronDown, Building2, Check,
} from "lucide-react";
import { mockTenants } from "@/data/mock-data";
import { ThemeToggle } from "@/components/theme-toggle";
import { OnveraLogoMark } from "@/components/onvera-logo";

const navItems = [
  { label: "Review Queue", href: "/admin", icon: LayoutDashboard, badge: 4 },
  { label: "RFI Management", href: "/admin/rfis", icon: MessageSquareWarning, badge: 3 },
  { label: "Compliance", href: "/admin/compliance", icon: ShieldAlert },
  { label: "Tasks", href: "/admin/tasks", icon: ListTodo, badge: 5 },
  { label: "Rule Book", href: "/admin/rules", icon: BookOpen },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
];

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [tenantFilter, setTenantFilter] = useState<string>("all");
  const [tenantOpen, setTenantOpen] = useState(false);

  const selectedTenant = tenantFilter === "all" ? null : mockTenants.find(t => t.id === tenantFilter);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0a0a0f] flex antialiased">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-[220px] bg-white dark:bg-[#111118] border-r border-zinc-200/80 dark:border-white/[0.06] shrink-0">
        {/* Brand */}
        <div className="px-4 h-14 flex items-center border-b border-zinc-200/80 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <OnveraLogoMark size={28} />
            <div>
              <p className="text-[13px] font-semibold text-zinc-900 dark:text-white leading-none">Onvera</p>
              <p className="text-[9px] text-zinc-500 mt-0.5 uppercase tracking-wider">Admin</p>
            </div>
          </div>
        </div>

        {/* Neobank Selector */}
        <div className="px-3 py-3 border-b border-zinc-200/80 dark:border-white/[0.06]">
          <div className="relative">
            <button
              onClick={() => setTenantOpen(!tenantOpen)}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.12] transition-colors text-left"
            >
              <Building2 className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="flex-1 text-[12px] text-zinc-700 dark:text-zinc-300 truncate">
                {selectedTenant ? selectedTenant.name : "All Neobanks"}
              </span>
              <ChevronDown className={`w-3 h-3 text-zinc-500 transition-transform ${tenantOpen ? "rotate-180" : ""}`} />
            </button>

            {tenantOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 py-1 rounded-lg bg-white dark:bg-[#1a1a24] border border-zinc-200 dark:border-white/[0.08] shadow-xl z-50">
                <button
                  onClick={() => { setTenantFilter("all"); setTenantOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.05] transition-colors"
                >
                  <div className="w-5 h-5 rounded bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center">
                    <Building2 className="w-3 h-3 text-zinc-500 dark:text-zinc-400" />
                  </div>
                  <span className="flex-1">All Neobanks</span>
                  {tenantFilter === "all" && <Check className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />}
                </button>
                <div className="h-px bg-zinc-200 dark:bg-white/[0.06] my-1" />
                {mockTenants.filter(t => t.status === "active").map((tenant) => (
                  <button
                    key={tenant.id}
                    onClick={() => { setTenantFilter(tenant.id); setTenantOpen(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.05] transition-colors"
                  >
                    <div className="w-5 h-5 rounded flex items-center justify-center text-[9px] font-bold text-white" style={{ background: tenant.color }}>
                      {tenant.initials}
                    </div>
                    <div className="flex-1 text-left">
                      <span className="block">{tenant.name}</span>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-500">{tenant.pendingReview} pending</span>
                    </div>
                    {tenantFilter === tenant.id && <Check className="w-3 h-3 text-emerald-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-2.5 py-[7px] rounded-lg text-[13px] transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600 dark:bg-emerald-500/10 dark:text-emerald-400 font-medium"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-indigo-100 text-indigo-600 dark:bg-emerald-500/20 dark:text-emerald-400" : "bg-zinc-200 dark:bg-white/[0.06] text-zinc-500"
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-3 border-t border-zinc-200/80 dark:border-white/[0.06]">
          <Link href="/" className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12px] text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.04] transition-all">
            <ChevronLeft className="w-3.5 h-3.5" /> Back to home
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-12 bg-white/80 dark:bg-[#111118]/80 backdrop-blur-xl border-b border-zinc-200/80 dark:border-white/[0.06] px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              className="pl-9 w-64 h-7 text-[12px] rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-300 dark:focus:border-white/[0.15] transition-colors"
              placeholder="Search cases, RFIs..."
            />
          </div>
          <div className="flex items-center gap-4">
            {selectedTenant && (
              <span className="text-[11px] text-zinc-500 px-2 py-1 rounded bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.06]">
                Viewing: {selectedTenant.name}
              </span>
            )}
            <button className="relative p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.05] transition-colors">
              <Bell className="w-4 h-4 text-zinc-500" />
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 text-white text-[8px] font-medium rounded-full flex items-center justify-center">7</span>
            </button>
            <ThemeToggle variant="compact" />
            <div className="h-4 w-px bg-zinc-200 dark:bg-white/[0.06]" />
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400">RL</span>
              </div>
              <span className="text-[12px] text-zinc-500 dark:text-zinc-400">Rajani</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
