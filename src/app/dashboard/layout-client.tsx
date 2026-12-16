"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FileStack, Settings, Link2, Code,
  Users, CreditCard, Bell, Search, ChevronLeft,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { OnveraLogoMark } from "@/components/onvera-logo";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Applications", href: "/dashboard/applications", icon: FileStack, badge: 7 },
  { label: "Risk Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Partners", href: "/dashboard/partners", icon: Link2, badge: 4 },
  { label: "Developers", href: "/dashboard/developers", icon: Code },
  { label: "Team", href: "/dashboard/team", icon: Users },
  { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
];

export default function DashboardLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0a0a0f] flex antialiased">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-[220px] bg-white dark:bg-[#111118] border-r border-zinc-200/80 dark:border-white/[0.06] shrink-0">
        <div className="px-5 h-14 flex items-center border-b border-zinc-200/80 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <OnveraLogoMark size={28} />
            <div>
              <p className="text-[13px] font-semibold text-zinc-900 dark:text-white leading-none">Acme Neobank</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">Powered by Onvera</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-2.5 py-[7px] rounded-lg text-[13px] transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600 dark:bg-white/[0.08] dark:text-white font-medium"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-indigo-100 text-indigo-600 dark:bg-white/10 dark:text-white" : "bg-zinc-200 dark:bg-white/[0.06] text-zinc-500"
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

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="h-14 bg-white dark:bg-[#111118] border-b border-zinc-200/80 dark:border-white/[0.06] px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-600" />
            <input
              className="pl-9 w-64 h-8 text-[13px] rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] text-zinc-900 dark:text-zinc-300 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all"
              placeholder="Search applications..."
            />
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle variant="compact" />
            <button className="relative p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors">
              <Bell className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 text-white text-[8px] font-medium rounded-full flex items-center justify-center">3</span>
            </button>
            <div className="h-5 w-px bg-zinc-200 dark:bg-white/[0.08]" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
                <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">JD</span>
              </div>
              <span className="text-[13px] font-medium text-zinc-700 dark:text-zinc-300">John Doe</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
