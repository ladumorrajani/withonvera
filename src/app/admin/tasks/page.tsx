"use client";

import {
  FileText,
  Shield,
  Mail,
  Clock,
  AlertTriangle,
  User,
  ListTodo,
  Plus,
} from "lucide-react";
import { mockTasks } from "@/data/mock-data";

const columns = [
  {
    key: "pending" as const,
    title: "Pending",
    dot: "bg-zinc-400",
    border: "border-zinc-500/30",
    headerBg: "bg-zinc-500/[0.06]",
  },
  {
    key: "in_progress" as const,
    title: "In Progress",
    dot: "bg-blue-400",
    border: "border-blue-500/30",
    headerBg: "bg-blue-500/[0.06]",
  },
  {
    key: "completed" as const,
    title: "Completed",
    dot: "bg-emerald-400",
    border: "border-emerald-500/30",
    headerBg: "bg-emerald-500/[0.06]",
  },
  {
    key: "overdue" as const,
    title: "Overdue",
    dot: "bg-red-400",
    border: "border-red-500/30",
    headerBg: "bg-red-500/[0.06]",
  },
];

const typeIcons: Record<string, typeof FileText> = {
  document: FileText,
  verification: Shield,
  information: Mail,
  rfi_response: AlertTriangle,
};

const typeColors: Record<string, string> = {
  document: "text-blue-400 bg-blue-500/[0.08]",
  verification: "text-violet-400 bg-violet-500/[0.08]",
  information: "text-cyan-400 bg-cyan-500/[0.08]",
  rfi_response: "text-amber-400 bg-amber-500/[0.08]",
};

export default function TasksPage() {
  return (
    <div className="max-w-[1100px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ListTodo className="w-5 h-5 text-zinc-400" />
            <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
              Task Management
            </h1>
          </div>
          <p className="text-[12px] text-zinc-500">
            Customer tasks across all applications
          </p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 px-3 py-1.5 text-[12px] font-medium transition-colors">
            <Mail className="w-3.5 h-3.5" />
            Send Reminders
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-4 gap-4">
        {columns.map((col) => {
          const tasks = mockTasks.filter((t) => t.status === col.key);
          return (
            <div key={col.key} className="min-h-[400px]">
              {/* Column Header */}
              <div
                className={`flex items-center justify-between mb-3 px-3 py-2.5 rounded-lg ${col.headerBg} border-b-2 ${col.border}`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                  <h3 className="text-[12px] font-medium text-zinc-900 dark:text-white">
                    {col.title}
                  </h3>
                </div>
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 rounded-full bg-zinc-200 dark:bg-white/[0.06] border border-zinc-300 dark:border-white/[0.06] text-[10px] text-zinc-500 dark:text-zinc-400 font-medium px-1.5">
                  {tasks.length}
                </span>
              </div>

              {/* Cards */}
              <div className="space-y-2.5">
                {tasks.map((task) => {
                  const TypeIcon = typeIcons[task.type] || FileText;
                  const colorClass =
                    typeColors[task.type] || "text-zinc-400 bg-white/[0.04]";
                  const isOverdue = task.status === "overdue";

                  return (
                    <div
                      key={task.id}
                      className={`rounded-xl border ${
                        isOverdue
                          ? "border-red-500/20 bg-red-500/[0.03]"
                          : "border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.02]"
                      } p-3.5 cursor-pointer hover:border-zinc-300 dark:hover:border-white/[0.12] transition-all group`}
                    >
                      {/* Type Badge */}
                      <div className="flex items-center gap-2 mb-2.5">
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center ${colorClass}`}
                        >
                          <TypeIcon className="w-3 h-3" />
                        </div>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium">
                          {task.type.replace(/_/g, " ")}
                        </span>
                      </div>

                      {/* Title */}
                      <p className="text-[12px] text-zinc-900 dark:text-white font-medium leading-snug mb-2 group-hover:text-zinc-700 dark:group-hover:text-white/90">
                        {task.title}
                      </p>

                      {/* Business */}
                      <p className="text-[11px] text-zinc-500 mb-3">
                        {task.businessName}
                      </p>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-2.5 border-t border-zinc-200/80 dark:border-white/[0.04]">
                        <span className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                          <User className="w-3 h-3" />
                          {task.assignedTo.split(" ")[0]}
                        </span>
                        <span
                          className={`text-[11px] flex items-center gap-1 ${
                            isOverdue ? "text-red-400" : "text-zinc-600"
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          {task.dueDate}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {tasks.length === 0 && (
                  <div className="flex flex-col items-center justify-center p-6 border border-dashed border-zinc-200 dark:border-white/[0.06] rounded-xl text-center">
                    <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-white/[0.03] flex items-center justify-center mb-2">
                      <Plus className="w-4 h-4 text-zinc-600" />
                    </div>
                    <p className="text-[11px] text-zinc-600">No tasks</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
