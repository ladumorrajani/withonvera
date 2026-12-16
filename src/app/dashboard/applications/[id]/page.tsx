"use client";

import { use } from "react";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, XCircle, AlertTriangle, Send, Shield, FileText,
  Users, Search, Clock, Building2, Globe, ExternalLink, Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockBusinesses, mockPeople, mockDocuments, mockPartners, mockRFIs } from "@/data/mock-data";

const statusColors: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700", in_progress: "bg-blue-100 text-blue-700",
  submitted: "bg-indigo-100 text-indigo-700", under_review: "bg-purple-100 text-purple-700",
  rfi_pending: "bg-amber-100 text-amber-700", approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

const tabs = ["Overview", "Documents", "People", "Screening", "Partners", "Timeline"];

export default function CaseViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [activeTab, setActiveTab] = useState("Overview");

  const biz = mockBusinesses.find((b) => b.id === id) || mockBusinesses[0];
  const people = mockPeople[biz.id] || [];
  const docs = mockDocuments[biz.id] || [];
  const rfis = mockRFIs.filter((r) => r.applicationId === biz.id);

  const riskColor = biz.riskScore < 30 ? "text-green-600" : biz.riskScore < 60 ? "text-yellow-600" : biz.riskScore < 80 ? "text-orange-600" : "text-red-600";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <Link href="/dashboard/applications" className="flex items-center gap-1 text-sm text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-zinc-200 mb-2">
            <ArrowLeft className="w-4 h-4" /> Back to Applications
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{biz.tradeName}</h1>
            <Badge className={`${statusColors[biz.status]}`}>{biz.status.replace(/_/g, " ")}</Badge>
          </div>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">{biz.legalName} &middot; {biz.country} &middot; {biz.entityType}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><AlertTriangle className="w-4 h-4 mr-1.5" /> Request More</Button>
          <Button variant="outline" size="sm" className="text-red-600 border-red-200"><XCircle className="w-4 h-4 mr-1.5" /> Reject</Button>
          <Button size="sm"><Send className="w-4 h-4 mr-1.5" /> Submit to Partner</Button>
          <Button size="sm" className="bg-green-600 hover:bg-green-700"><CheckCircle2 className="w-4 h-4 mr-1.5" /> Approve</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b dark:border-white/[0.08]">
        <nav className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-zinc-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === "Overview" && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader><CardTitle className="text-sm">Business Information</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Legal Name", value: biz.legalName, source: "Registry" },
                    { label: "Trade Name", value: biz.tradeName, source: "User" },
                    { label: "Registration #", value: biz.registrationNumber, source: "Registry" },
                    { label: "Tax ID", value: biz.taxId, source: "User" },
                    { label: "Industry", value: biz.industry, source: "User" },
                    { label: "Incorporated", value: biz.incorporationDate, source: "Registry" },
                    { label: "Website", value: biz.website, source: "User" },
                    { label: "Features", value: biz.features.join(", "), source: "User" },
                  ].map((field) => (
                    <div key={field.label}>
                      <p className="text-xs text-gray-400 dark:text-zinc-500 flex items-center gap-1">
                        {field.label}
                        <Badge variant="outline" className="text-[8px] h-4 px-1">{field.source}</Badge>
                      </p>
                      <p className="text-sm font-medium mt-0.5 dark:text-zinc-200">{field.value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-sm">Addresses</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-gray-400 dark:text-zinc-500">Registered Address <Badge variant="outline" className="text-[8px] h-4 px-1 ml-1">Registry</Badge></p>
                  <p className="text-sm mt-0.5 dark:text-zinc-200">{biz.registeredAddress}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-zinc-500">Operating Address <Badge variant="outline" className="text-[8px] h-4 px-1 ml-1">User</Badge></p>
                  <p className="text-sm mt-0.5 dark:text-zinc-200">{biz.operatingAddress}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Risk Score Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-5 text-center">
                <p className="text-xs text-gray-400 dark:text-zinc-500 mb-2">Risk Score</p>
                <p className={`text-5xl font-bold ${riskColor}`}>{biz.riskScore}</p>
                <Progress value={biz.riskScore} className="h-2 mt-3" />
                <p className="text-xs text-gray-400 dark:text-zinc-500 mt-2">0 = Low Risk &middot; 100 = High Risk</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 space-y-2">
                <p className="text-xs font-medium text-gray-500 dark:text-zinc-400 uppercase">Risk Factors</p>
                {biz.movesMoneyForOthers && <Badge className="bg-amber-100 text-amber-700 text-[10px]">Moves money for others</Badge>}
                {biz.riskLevel === "high" && <Badge className="bg-red-100 text-red-700 text-[10px]">High-risk jurisdiction</Badge>}
                {!biz.licensed && <Badge className="bg-orange-100 text-orange-700 text-[10px]">Unlicensed</Badge>}
                {biz.riskLevel === "low" && <Badge className="bg-green-100 text-green-700 text-[10px]">Low risk profile</Badge>}
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 space-y-2">
                <p className="text-xs font-medium text-gray-500 dark:text-zinc-400 uppercase">Quick Stats</p>
                <div className="flex justify-between text-sm"><span className="text-gray-500 dark:text-zinc-400">Documents</span><span className="font-medium dark:text-zinc-200">{docs.length}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500 dark:text-zinc-400">People</span><span className="font-medium dark:text-zinc-200">{people.length}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500 dark:text-zinc-400">Open RFIs</span><span className="font-medium dark:text-zinc-200">{rfis.length}</span></div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === "Documents" && (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Uploaded</TableHead>
                  <TableHead>AI Findings</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {docs.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium text-sm">{doc.name}</TableCell>
                    <TableCell className="text-sm text-gray-500 dark:text-zinc-400">{doc.type}</TableCell>
                    <TableCell>
                      <Badge className={`text-[10px] ${doc.status === "accepted" ? "bg-green-100 text-green-700" : doc.status === "needs_attention" ? "bg-amber-100 text-amber-700" : doc.status === "checking" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"}`}>
                        {doc.status === "checking" && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
                        {doc.status.replace(/_/g, " ")}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-gray-400 dark:text-zinc-500">{new Date(doc.uploadedAt).toLocaleDateString()}</TableCell>
                    <TableCell className="text-xs text-gray-500 dark:text-zinc-400 max-w-xs truncate">{doc.aiFindings || "No issues"}</TableCell>
                    <TableCell><Button variant="ghost" size="sm"><ExternalLink className="w-3.5 h-3.5" /></Button></TableCell>
                  </TableRow>
                ))}
                {docs.length === 0 && <TableRow><TableCell colSpan={6} className="text-center text-gray-400 py-8">No documents uploaded</TableCell></TableRow>}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* People Tab */}
      {activeTab === "People" && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {people.map((person) => (
            <Card key={person.id}>
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                    <span className="text-sm font-semibold text-indigo-600">{person.fullName.split(" ").map((n) => n[0]).join("")}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm dark:text-zinc-200">{person.fullName}</p>
                    <p className="text-xs text-gray-400 dark:text-zinc-500">{person.email}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-500 dark:text-zinc-400">Role</span><Badge variant="outline" className="text-[10px]">{person.role.toUpperCase()}</Badge></div>
                  <div className="flex justify-between"><span className="text-gray-500 dark:text-zinc-400">Ownership</span><span className="font-medium dark:text-zinc-200">{person.ownershipPercent}%</span></div>
                  <div className="flex justify-between"><span className="text-gray-500 dark:text-zinc-400">Country</span><span className="dark:text-zinc-300">{person.country}</span></div>
                  <Separator />
                  <div className="flex justify-between"><span className="text-gray-500 dark:text-zinc-400">ID Verified</span>{person.idVerified ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <XCircle className="w-4 h-4 text-red-400" />}</div>
                  <div className="flex justify-between"><span className="text-gray-500 dark:text-zinc-400">Liveness</span>{person.livenessVerified ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <XCircle className="w-4 h-4 text-red-400" />}</div>
                  <div className="flex justify-between"><span className="text-gray-500 dark:text-zinc-400">PEP Screen</span>{person.pepScreened ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Clock className="w-4 h-4 text-gray-400 dark:text-zinc-500" />}</div>
                  <div className="flex justify-between"><span className="text-gray-500 dark:text-zinc-400">Sanctions</span>{person.sanctionsScreened ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Clock className="w-4 h-4 text-gray-400 dark:text-zinc-500" />}</div>
                </div>
              </CardContent>
            </Card>
          ))}
          {people.length === 0 && <Card className="col-span-full"><CardContent className="py-12 text-center text-gray-400">No people added to this application</CardContent></Card>}
        </div>
      )}

      {/* Screening Tab */}
      {activeTab === "Screening" && (
        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">Sanctions & PEP Screening</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {people.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 rounded-lg border dark:border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <Shield className="w-4 h-4 text-gray-400 dark:text-zinc-500" />
                      <div>
                        <p className="text-sm font-medium dark:text-zinc-200">{p.fullName}</p>
                        <p className="text-xs text-gray-400 dark:text-zinc-500">{p.country}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={p.sanctionsScreened ? "bg-green-100 text-green-700 text-[10px]" : "bg-gray-100 text-gray-500 text-[10px]"}>
                        Sanctions: {p.sanctionsScreened ? "Clear" : "Pending"}
                      </Badge>
                      <Badge className={p.pepScreened ? "bg-green-100 text-green-700 text-[10px]" : "bg-gray-100 text-gray-500 text-[10px]"}>
                        PEP: {p.pepScreened ? "Clear" : "Pending"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-sm">Adverse Media</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400 dark:text-zinc-500 text-center py-4">No adverse media hits found</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Partners Tab */}
      {activeTab === "Partners" && (
        <div className="space-y-4">
          {mockPartners.slice(0, 2).map((partner) => (
            <Card key={partner.id}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold dark:text-white">{partner.name}</h3>
                    <p className="text-xs text-gray-400 dark:text-zinc-500">Connected {partner.connectedAt ? new Date(partner.connectedAt).toLocaleDateString() : "N/A"}</p>
                  </div>
                  <Badge className={partner.status === "approved" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}>
                    {partner.status.replace(/_/g, " ")}
                  </Badge>
                </div>
                {rfis.filter((r) => r.partner === partner.name).length > 0 && (
                  <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-500/10 rounded-lg border border-amber-200 dark:border-amber-500/20">
                    <p className="text-xs font-medium text-amber-800 dark:text-amber-400 mb-2">Open RFIs</p>
                    {rfis.filter((r) => r.partner === partner.name).map((rfi) => (
                      <div key={rfi.id} className="text-xs text-amber-700 dark:text-amber-400 flex items-center gap-1 mb-1">
                        <AlertTriangle className="w-3 h-3" /> {rfi.reason}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Timeline Tab */}
      {activeTab === "Timeline" && (
        <Card>
          <CardContent className="p-6">
            <div className="space-y-6">
              {[
                { date: biz.createdAt, event: "Application created", icon: FileText, color: "bg-gray-100 text-gray-600" },
                { date: biz.updatedAt, event: "Documents uploaded", icon: FileText, color: "bg-blue-100 text-blue-600" },
                ...(biz.submittedAt ? [{ date: biz.submittedAt, event: "Application submitted", icon: Send, color: "bg-indigo-100 text-indigo-600" }] : []),
                ...(biz.status === "approved" ? [{ date: biz.updatedAt, event: "Application approved by partner", icon: CheckCircle2, color: "bg-green-100 text-green-600" }] : []),
                ...(biz.status === "rejected" ? [{ date: biz.updatedAt, event: "Application rejected", icon: XCircle, color: "bg-red-100 text-red-600" }] : []),
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      {i < 3 && <div className="w-px h-8 bg-gray-200 dark:bg-white/[0.08] mt-1" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium dark:text-zinc-200">{item.event}</p>
                      <p className="text-xs text-gray-400 dark:text-zinc-500">{new Date(item.date).toLocaleString()}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
