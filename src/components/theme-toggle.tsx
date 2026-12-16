"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle({ variant = "default" }: { variant?: "default" | "compact" | "dark" }) {
  const { theme, setTheme } = useTheme();

  const options = [
    { value: "light" as const, icon: Sun, label: "Light" },
    { value: "dark" as const, icon: Moon, label: "Dark" },
    { value: "system" as const, icon: Monitor, label: "System" },
  ];

  if (variant === "compact") {
    return (
      <button
        onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light")}
        className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors"
        title={`Theme: ${theme}`}
      >
        {theme === "dark" ? (
          <Moon className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
        ) : theme === "light" ? (
          <Sun className="w-4 h-4 text-zinc-500" />
        ) : (
          <Monitor className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
        )}
      </button>
    );
  }

  const bg = variant === "dark"
    ? "bg-white/[0.06] border-white/[0.08]"
    : "bg-zinc-100 border-zinc-200/80 dark:bg-white/[0.06] dark:border-white/[0.08]";

  const activeBg = variant === "dark"
    ? "bg-white/[0.1] text-white shadow-sm"
    : "bg-white text-zinc-900 shadow-sm dark:bg-white/[0.1] dark:text-white";

  const inactiveTxt = variant === "dark"
    ? "text-zinc-500 hover:text-zinc-300"
    : "text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300";

  return (
    <div className={`inline-flex items-center gap-0.5 p-0.5 rounded-lg border ${bg}`}>
      {options.map((opt) => {
        const Icon = opt.icon;
        const isActive = theme === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => setTheme(opt.value)}
            className={`p-1.5 rounded-md transition-all ${isActive ? activeBg : inactiveTxt}`}
            title={opt.label}
          >
            <Icon className="w-3.5 h-3.5" />
          </button>
        );
      })}
    </div>
  );
}
