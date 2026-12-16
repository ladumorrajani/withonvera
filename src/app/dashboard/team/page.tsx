"use client";

import { Plus, Shield, CheckCircle2, XCircle, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const teamMembers = [
  { name: "John Doe", email: "john@acmeneobank.com", role: "Owner", twoFa: true, lastActive: "2 hours ago" },
  { name: "Jane Smith", email: "jane@acmeneobank.com", role: "Admin", twoFa: true, lastActive: "5 hours ago" },
  { name: "Mike Johnson", email: "mike@acmeneobank.com", role: "Reviewer", twoFa: true, lastActive: "1 day ago" },
  { name: "Sarah Lee", email: "sarah@acmeneobank.com", role: "Viewer", twoFa: false, lastActive: "3 days ago" },
];

const roleStyles: Record<string, string> = {
  Owner: "bg-violet-50 text-violet-600",
  Admin: "bg-blue-50 text-blue-600",
  Reviewer: "bg-emerald-50 text-emerald-600",
  Viewer: "bg-zinc-100 text-zinc-600",
};

const permissions = [
  { perm: "View applications", owner: true, admin: true, reviewer: true, viewer: true },
  { perm: "Review & approve", owner: true, admin: true, reviewer: true, viewer: false },
  { perm: "Submit to partners", owner: true, admin: true, reviewer: false, viewer: false },
  { perm: "Manage risk settings", owner: true, admin: true, reviewer: false, viewer: false },
  { perm: "Manage API keys", owner: true, admin: true, reviewer: false, viewer: false },
  { perm: "Manage team", owner: true, admin: false, reviewer: false, viewer: false },
  { perm: "Billing", owner: true, admin: false, reviewer: false, viewer: false },
];

export default function TeamPage() {
  return (
    <div className="max-w-[1100px] mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">Team</h1>
          <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">Manage team members and their roles</p>
        </div>
        <Button className="rounded-lg text-[13px] bg-indigo-600 text-white hover:bg-indigo-700 h-9 px-4">
          <Plus className="w-3.5 h-3.5 mr-2" />
          Invite Member
        </Button>
      </div>

      {/* Team Members Table */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
              <Users className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Members</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">{teamMembers.length} team members</p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-white/[0.06]">
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Member</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Role</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">2FA</th>
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Last Active</th>
                <th className="text-right text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
              {teamMembers.map((member) => (
                <tr key={member.email} className="hover:bg-zinc-50/80 dark:hover:bg-white/[0.03] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-zinc-900 dark:text-white">{member.name}</p>
                        <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge className={`rounded-full text-[10px] font-medium px-2.5 py-0.5 ${roleStyles[member.role]}`}>
                      {member.role}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5">
                    {member.twoFa ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-zinc-300 dark:text-zinc-600" />
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[12px] text-zinc-400 dark:text-zinc-500">{member.lastActive}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-lg text-[12px] border-zinc-200 text-zinc-600 h-7 px-3"
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Permissions Matrix */}
      <div className="bg-white dark:bg-white/[0.03] rounded-xl border border-zinc-200/80 dark:border-white/[0.06] hover:shadow-sm transition-shadow">
        <div className="p-5 border-b border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <Shield className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <h2 className="text-[13px] font-medium text-zinc-900 dark:text-white">Role Permissions</h2>
              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Understand what each role can do in Onvera</p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-white/[0.06]">
                <th className="text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Permission</th>
                <th className="text-center text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Owner</th>
                <th className="text-center text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Admin</th>
                <th className="text-center text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Reviewer</th>
                <th className="text-center text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-5 py-3">Viewer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
              {permissions.map((row) => (
                <tr key={row.perm} className="hover:bg-zinc-50/80 dark:hover:bg-white/[0.03] transition-colors">
                  <td className="px-5 py-3">
                    <span className="text-[13px] text-zinc-700 dark:text-zinc-300">{row.perm}</span>
                  </td>
                  {[row.owner, row.admin, row.reviewer, row.viewer].map((v, i) => (
                    <td key={i} className="px-5 py-3 text-center">
                      {v ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" />
                      ) : (
                        <span className="text-zinc-200 dark:text-zinc-700">&mdash;</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
