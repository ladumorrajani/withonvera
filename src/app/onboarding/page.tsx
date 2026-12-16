"use client";

import { useState } from "react";
import {
  Building2, FileText, Users, ClipboardList, Upload, Check, ChevronRight,
  ChevronLeft, Shield, Search, AlertTriangle, CheckCircle2, Loader2, X,
  Plus, Send, Info, Clock, Globe, Mail, Brain, Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { OnveraLogoMark } from "@/components/onvera-logo";
import { countries, entityTypes, industries, currencies } from "@/data/mock-data";

/* ── Steps ────────────────────────────────────────────── */
const steps = [
  { id: 1, title: "About Your Business", icon: Building2, est: "3 min" },
  { id: 2, title: "Company Details", icon: FileText, est: "4 min" },
  { id: 3, title: "Owners & Controllers", icon: Users, est: "5 min" },
  { id: 4, title: "Additional Info", icon: ClipboardList, est: "3 min" },
  { id: 5, title: "Documents & Submit", icon: Upload, est: "2 min" },
];

/* ── Helpers ──────────────────────────────────────────── */
const Req = () => <span className="text-red-500 ml-0.5">*</span>;
const Hint = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[12px] text-zinc-400 dark:text-zinc-500 mt-1.5 leading-relaxed">{children}</p>
);
const SectionHead = ({ title, first = false }: { title: string; first?: boolean }) => (
  <h4 className={`text-[13px] font-semibold text-zinc-900 dark:text-white ${first ? "" : "mt-7 pt-6 border-t border-zinc-200 dark:border-white/[0.06]"}`}>
    {title}
  </h4>
);

/* ── Types ────────────────────────────────────────────── */
interface Owner {
  id: string; name: string; email: string; country: string;
  role: string; ownership: number; isCorporate: boolean;
  verified: "pending" | "verified" | "failed"; invited: boolean;
}
interface DocItem {
  id: string; name: string; localName: string; reason: string;
  status: "required" | "uploading" | "checking" | "accepted" | "needs_attention";
  file?: string; aiNote?: string;
}

/* ================================================================ */
export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Step 1
  const [regCountry, setRegCountry] = useState("");
  const [opCountries, setOpCountries] = useState<string[]>([]);
  const [companyType, setCompanyType] = useState("");
  const [industry, setIndustry] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>([]);
  const [movesMoneyForOthers, setMovesMoneyForOthers] = useState(false);
  const [isLicensed, setIsLicensed] = useState(false);
  const [licenseType, setLicenseType] = useState("");

  // Step 2
  const [regNumber, setRegNumber] = useState("");
  const [taxId, setTaxId] = useState("");
  const [legalName, setLegalName] = useState("");
  const [tradeName, setTradeName] = useState("");
  const [website, setWebsite] = useState("");
  const [regAddress, setRegAddress] = useState({ line1: "", line2: "", city: "", state: "", postal: "", country: "" });
  const [sameAddress, setSameAddress] = useState(true);
  const [opAddress, setOpAddress] = useState({ line1: "", line2: "", city: "", state: "", postal: "", country: "" });
  const [registryLookedUp, setRegistryLookedUp] = useState(false);
  const [lookingUp, setLookingUp] = useState(false);

  // Step 3
  const [owners, setOwners] = useState<Owner[]>([]);

  // Step 4
  const [purpose, setPurpose] = useState("");
  const [purposeDetails, setPurposeDetails] = useState("");
  const [sourcesOfFunds, setSourcesOfFunds] = useState<string[]>([]);
  const [monthlyVolume, setMonthlyVolume] = useState("");
  const [monthlyTransactions, setMonthlyTransactions] = useState("");
  const [counterparties, setCounterparties] = useState<string[]>([]);
  const [newCounterparty, setNewCounterparty] = useState("");
  const [sendingCountries, setSendingCountries] = useState<string[]>([]);
  const [receivingCountries, setReceivingCountries] = useState<string[]>([]);
  const [employees, setEmployees] = useState("");

  // Step 5
  const [docs, setDocs] = useState<DocItem[]>([
    { id: "d1", name: "Certificate of Incorporation", localName: "Certificate of Incorporation", reason: "Proves your company is legally registered", status: "required" },
    { id: "d2", name: "Articles of Association", localName: "Articles of Association / Operating Agreement", reason: "Shows company governance and shareholder rights", status: "required" },
    { id: "d3", name: "Proof of Address", localName: "Utility Bill or Bank Statement", reason: "Confirms your registered business address", status: "required" },
    { id: "d4", name: "Register of Members", localName: "Share Register / Ownership Certificate", reason: "Verifies ownership structure matches declarations", status: "required" },
    { id: "d5", name: "Nature of Business", localName: "Business Description Document", reason: "Partner requires detailed description of your services", status: "required" },
  ]);
  const [attestation, setAttestation] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // AI Upload
  const [aiUploads, setAiUploads] = useState<{ name: string; status: "uploading" | "analyzing" | "done" | "error"; type?: string }[]>([]);
  const [aiExtracting, setAiExtracting] = useState(false);
  const [aiExtracted, setAiExtracted] = useState(false);

  const totalOwnership = owners.reduce((sum, o) => sum + o.ownership, 0);
  const highRiskCountries = ["Russia", "Iran", "North Korea", "Myanmar", "Syria"];

  const simulateSave = () => { setSaving(true); setTimeout(() => setSaving(false), 800); };

  const progressPercent = Math.round(((currentStep - 1) / steps.length) * 100 + (currentStep === 5 && attestation && termsAccepted ? 20 : 0));
  const estMinLeft = steps.filter(s => s.id >= currentStep).reduce((sum, s) => sum + parseInt(s.est), 0);

  /* ── AI Upload Handler ──────────────────────────────── */
  const handleAiDocumentUpload = () => {
    const files = [
      { name: "Certificate_of_Incorporation.pdf", type: "d1" },
      { name: "Articles_of_Association.pdf", type: "d2" },
      { name: "Bank_Statement_Nov2026.pdf", type: "d3" },
      { name: "Share_Register.pdf", type: "d4" },
    ];
    setAiUploads(files.map(f => ({ ...f, status: "uploading" })));
    setAiExtracting(true);
    setTimeout(() => setAiUploads(prev => prev.map(f => ({ ...f, status: "analyzing" }))), 1200);
    setTimeout(() => {
      setAiUploads(prev => prev.map(f => ({ ...f, status: "done" })));
      setAiExtracting(false);
      setAiExtracted(true);
      setRegCountry("United Kingdom");
      setCompanyType("Private Limited Company (Ltd)");
      setIndustry("Payment Services");
      setLegalName("TechPay Solutions Ltd");
      setRegNumber("12345678");
      setTaxId("GB123456789");
      setWebsite("https://techpay.co.uk");
      setRegAddress({ line1: "71 Queen Victoria Street", line2: "Floor 3", city: "London", state: "", postal: "EC4V 4AY", country: "United Kingdom" });
      setRegistryLookedUp(true);
      setSelectedFeatures(["Receive payments", "Send payments"]);
      setSelectedCurrencies(["GBP", "EUR", "USD"]);
      setOwners([
        { id: "owner-ai-1", name: "Sarah Johnson", email: "sarah@techpay.co.uk", country: "United Kingdom", role: "ubo", ownership: 60, isCorporate: false, verified: "pending", invited: false },
        { id: "owner-ai-2", name: "David Chen", email: "david@techpay.co.uk", country: "United Kingdom", role: "director", ownership: 40, isCorporate: false, verified: "pending", invited: false },
      ]);
      setDocs(prev => prev.map(d => {
        const m = files.find(f => f.type === d.id);
        return m ? { ...d, status: "accepted" as const, file: m.name } : d;
      }));
      simulateSave();
    }, 4000);
  };

  const handleRegistryLookup = () => {
    setLookingUp(true);
    setTimeout(() => {
      setLegalName("TechPay Solutions Ltd"); setRegNumber("12345678");
      setRegAddress({ line1: "71 Queen Victoria Street", line2: "", city: "London", state: "", postal: "EC4V 4AY", country: "United Kingdom" });
      setRegistryLookedUp(true); setLookingUp(false);
    }, 2000);
  };

  const handleDocUpload = (docId: string) => {
    setDocs(prev => prev.map(d => d.id === docId ? { ...d, status: "uploading" as const, file: "document.pdf" } : d));
    setTimeout(() => setDocs(prev => prev.map(d => d.id === docId ? { ...d, status: "checking" as const } : d)), 1000);
    setTimeout(() => {
      const isIssue = docId === "d5";
      setDocs(prev => prev.map(d => d.id === docId ? { ...d, status: isIssue ? "needs_attention" as const : "accepted" as const, aiNote: isIssue ? "Document appears to be a generic template. Partner requires specific description of your services." : undefined } : d));
    }, 3000);
  };

  const addOwner = () => setOwners(prev => [...prev, { id: `owner-${Date.now()}`, name: "", email: "", country: "", role: "ubo", ownership: 0, isCorporate: false, verified: "pending", invited: false }]);
  const updateOwner = (id: string, field: string, value: string | number | boolean) => { setOwners(prev => prev.map(o => o.id === id ? { ...o, [field]: value } : o)); simulateSave(); };
  const removeOwner = (id: string) => setOwners(prev => prev.filter(o => o.id !== id));
  const inviteOwner = (id: string) => setOwners(prev => prev.map(o => o.id === id ? { ...o, invited: true } : o));

  const addressHasWarning = (addr: { line1: string }) => {
    const w: string[] = [];
    if (/po\s*box/i.test(addr.line1)) w.push("PO Box addresses may not be accepted by partners.");
    if (/1209\s*orange/i.test(addr.line1)) w.push("This appears to be a registered agent address. Partners may require your actual operating address.");
    if (/virtual\s*office/i.test(addr.line1)) w.push("Virtual office addresses are flagged by most partners.");
    return w;
  };

  /* ── Submitted ──────────────────────────────────────── */
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f7f8fa] dark:bg-[#08080c] flex items-center justify-center p-6 antialiased">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight mb-2">Application Submitted</h1>
          <p className="text-[14px] text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">Your business verification has been submitted for review. We&apos;ll notify you of any updates.</p>
          <div className="bg-white dark:bg-white/[0.02] rounded-xl border border-zinc-200 dark:border-white/[0.06] p-6 text-left mb-5">
            <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-white mb-5">What happens next</h3>
            <div className="space-y-5">
              {[
                { icon: Search, title: "AI Review", desc: "Documents and data reviewed automatically", time: "Within minutes" },
                { icon: Shield, title: "Compliance Check", desc: "PEP, sanctions, and adverse media screening", time: "Within 1 hour" },
                { icon: Send, title: "Partner Submission", desc: "Application forwarded to banking partner", time: "Same day" },
                { icon: CheckCircle2, title: "Decision", desc: "Approval typically within 2 business days", time: "1-2 days" },
              ].map((item, i) => (
                <div key={i} className="flex gap-3.5">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${i === 0 ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" : "bg-zinc-100 dark:bg-white/[0.04] text-zinc-400"}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    {i < 3 && <div className="w-px h-5 bg-zinc-200 dark:bg-white/[0.06] mt-1" />}
                  </div>
                  <div className="pb-1">
                    <p className="text-[13px] font-medium text-zinc-900 dark:text-white">{item.title}</p>
                    <p className="text-[12px] text-zinc-500 dark:text-zinc-400">{item.desc}</p>
                    <p className="text-[11px] text-indigo-500 dark:text-indigo-400 font-medium mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Main Layout ────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-[#08080c] antialiased transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-[#111118] border-b border-zinc-200 dark:border-white/[0.06] sticky top-0 z-50">
        <div className="max-w-[1360px] mx-auto px-6 h-[60px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <OnveraLogoMark size={28} />
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-bold text-zinc-900 dark:text-white tracking-tight">Acme Neobank</span>
              <span className="text-[11px] text-zinc-400 dark:text-zinc-500">Powered by Onvera</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[12px]">
              {saving ? (
                <span className="flex items-center gap-1.5 text-amber-500"><Loader2 className="w-3 h-3 animate-spin" /> Saving...</span>
              ) : (
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400"><Check className="w-3 h-3" /> All changes saved</span>
              )}
            </span>
          </div>
        </div>
      </header>

      {/* 3-Column Layout */}
      <div className="max-w-[1360px] mx-auto flex gap-0 min-h-[calc(100vh-60px)]">

        {/* Left Sidebar — Steps */}
        <aside className="hidden lg:block w-[250px] shrink-0 border-r border-zinc-200 dark:border-white/[0.06] bg-white dark:bg-[#111118] p-6">
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-semibold mb-5">Application Steps</p>
          <nav className="space-y-1">
            {steps.map((step) => {
              const StepIcon = step.icon;
              const isActive = step.id === currentStep;
              const isComplete = step.id < currentStep;
              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
                    isActive ? "bg-indigo-50 dark:bg-indigo-500/10" : "hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  <div className={`w-[22px] h-[22px] rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 ${
                    isActive ? "bg-indigo-600 text-white"
                      : isComplete ? "bg-emerald-500 text-white"
                      : "bg-zinc-200 dark:bg-white/[0.08] text-zinc-400 dark:text-zinc-500"
                  }`}>
                    {isComplete ? <Check className="w-3 h-3" /> : step.id}
                  </div>
                  <span className={`text-[13px] ${isActive ? "font-semibold text-indigo-700 dark:text-indigo-400" : isComplete ? "font-medium text-zinc-700 dark:text-zinc-300" : "text-zinc-400 dark:text-zinc-500"}`}>
                    {step.title}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-8 lg:py-8 lg:px-10">
          {/* Card Wrapper */}
          <div className="max-w-[640px] mx-auto">
            <div className="bg-white dark:bg-[#15151f] border border-zinc-200 dark:border-white/[0.06] rounded-xl p-6 lg:p-8">

              {/* ═══════════ STEP 1 ═══════════ */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-[20px] font-semibold text-zinc-900 dark:text-white tracking-tight">About Your Business</h2>
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">Tell us about your company so we can tailor the verification process.</p>
                  </div>

                  {/* AI Upload Zone */}
                  {!aiExtracted ? (
                    <div className="rounded-lg border border-dashed border-indigo-300 dark:border-indigo-500/30 bg-indigo-50/40 dark:bg-indigo-500/[0.03] p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center shrink-0">
                          <Brain className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[13px] font-semibold text-zinc-900 dark:text-white">Speed up with AI</p>
                          <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-0.5">Upload your business documents and we&apos;ll auto-fill the entire application for you.</p>
                          {aiUploads.length === 0 ? (
                            <Button size="sm" onClick={handleAiDocumentUpload} className="mt-3 bg-indigo-600 hover:bg-indigo-700 text-white">
                              <Upload className="w-3.5 h-3.5 mr-1.5" /> Upload Documents
                            </Button>
                          ) : (
                            <div className="mt-3 space-y-2">
                              {aiUploads.map((file, i) => (
                                <div key={i} className="flex items-center gap-2.5 p-2 rounded-md bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08]">
                                  <FileText className="w-4 h-4 text-zinc-400 shrink-0" />
                                  <span className="text-[12px] text-zinc-700 dark:text-zinc-300 truncate flex-1">{file.name}</span>
                                  {file.status === "uploading" && <Loader2 className="w-3.5 h-3.5 text-zinc-400 animate-spin shrink-0" />}
                                  {file.status === "analyzing" && <Brain className="w-3.5 h-3.5 text-indigo-500 animate-pulse shrink-0" />}
                                  {file.status === "done" && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                                </div>
                              ))}
                              {aiExtracting && (
                                <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1.5 pt-1">
                                  <Loader2 className="w-3 h-3 animate-spin" /> Extracting information...
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-lg bg-emerald-50 dark:bg-emerald-500/[0.04] border border-emerald-200 dark:border-emerald-500/20 p-4 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[13px] font-semibold text-emerald-800 dark:text-emerald-300">AI auto-filled your application</p>
                        <p className="text-[12px] text-emerald-700 dark:text-emerald-400 mt-0.5">Please review each field below and correct if needed. 4 of 5 documents matched.</p>
                      </div>
                    </div>
                  )}

                  <SectionHead title="Jurisdiction & Entity" first />

                  <div>
                    <Label>Country of Registration <Req /></Label>
                    <Hint>Where is your company legally incorporated?</Hint>
                    <Select value={regCountry} onValueChange={(v: string | null) => { if (v) { setRegCountry(v); setCompanyType(""); simulateSave(); } }}>
                      <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Select country" /></SelectTrigger>
                      <SelectContent>{countries.map(c => <SelectItem key={c} value={c}><span className="flex items-center gap-2"><Globe className="w-3.5 h-3.5 text-zinc-400" />{c}</span></SelectItem>)}</SelectContent>
                    </Select>
                    {regCountry && highRiskCountries.includes(regCountry) && (
                      <div className="mt-2 text-[12px] text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/5 border border-red-200 dark:border-red-500/20 rounded-md px-3 py-2">
                        High-risk jurisdiction — enhanced due diligence will apply.
                      </div>
                    )}
                  </div>

                  <div>
                    <Label>Countries of Operation</Label>
                    <Hint>Where does your business actively operate? You can select multiple.</Hint>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {opCountries.map(c => (
                        <span key={c} className="inline-flex items-center gap-1 text-[12px] font-medium bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08]">
                          {c} <X className="w-3 h-3 cursor-pointer text-zinc-400 hover:text-zinc-600" onClick={() => setOpCountries(prev => prev.filter(x => x !== c))} />
                        </span>
                      ))}
                    </div>
                    <Select onValueChange={(v: string | null) => { if (v && !opCountries.includes(v)) setOpCountries(prev => [...prev, v]); simulateSave(); }}>
                      <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Add country" /></SelectTrigger>
                      <SelectContent>{countries.filter(c => !opCountries.includes(c)).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>

                  {regCountry && (
                    <div>
                      <Label>Company Type <Req /></Label>
                      <Hint>Select the legal structure of your entity.</Hint>
                      <Select value={companyType} onValueChange={(v: string | null) => { if (v) { setCompanyType(v); simulateSave(); } }}>
                        <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Select company type" /></SelectTrigger>
                        <SelectContent>{(entityTypes[regCountry] || entityTypes["United States"]).map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                  )}

                  <div>
                    <Label>Industry <Req /></Label>
                    <Hint>Your primary business activity. This determines document requirements.</Hint>
                    <Select value={industry} onValueChange={(v: string | null) => { if (v) { setIndustry(v); simulateSave(); } }}>
                      <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Select industry" /></SelectTrigger>
                      <SelectContent>{industries.map(ind => <SelectItem key={ind} value={ind}>{ind}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>

                  <SectionHead title="Product & Currencies" />

                  <div>
                    <Label>Features Needed</Label>
                    <Hint>Select all the banking features your business requires.</Hint>
                    <div className="grid grid-cols-2 gap-2.5 mt-3">
                      {["Receive payments", "Send payments", "Issue cards", "Currency exchange"].map(f => (
                        <label key={f} className={`flex items-center gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedFeatures.includes(f)
                            ? "border-indigo-300 dark:border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-500/5"
                            : "border-zinc-200 dark:border-white/[0.08] hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                        }`}>
                          <Checkbox
                            checked={selectedFeatures.includes(f)}
                            onCheckedChange={checked => { setSelectedFeatures(prev => checked ? [...prev, f] : prev.filter(x => x !== f)); simulateSave(); }}
                          />
                          <span className="text-[13px] text-zinc-700 dark:text-zinc-300">{f}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Currencies</Label>
                    <Hint>Which currencies will you need to hold or transact in?</Hint>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {currencies.map(c => (
                        <button
                          key={c}
                          onClick={() => { setSelectedCurrencies(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]); simulateSave(); }}
                          className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${
                            selectedCurrencies.includes(c) ? "bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400" : "bg-white dark:bg-white/[0.03] border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-white/[0.05]"
                          }`}
                        >{c}</button>
                      ))}
                    </div>
                  </div>

                  <SectionHead title="Regulatory" />

                  <div className="rounded-lg border border-zinc-200 dark:border-white/[0.08] p-4 flex items-center justify-between">
                    <div>
                      <p className="text-[13px] font-medium text-zinc-900 dark:text-white">Does your business move money for others?</p>
                      <p className="text-[12px] text-zinc-400 dark:text-zinc-500 mt-0.5">e.g., payment processing, remittance, money transfer</p>
                    </div>
                    <Switch checked={movesMoneyForOthers} onCheckedChange={v => { setMovesMoneyForOthers(v); simulateSave(); }} />
                  </div>
                  {movesMoneyForOthers && (
                    <div className="text-[12px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-md px-3 py-2.5 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> Enhanced due diligence will apply. Additional documentation may be required.
                    </div>
                  )}

                  <div className="rounded-lg border border-zinc-200 dark:border-white/[0.08] p-4 flex items-center justify-between">
                    <div>
                      <p className="text-[13px] font-medium text-zinc-900 dark:text-white">Is your business licensed?</p>
                      <p className="text-[12px] text-zinc-400 dark:text-zinc-500 mt-0.5">e.g., money transmitter, e-money, PSP license</p>
                    </div>
                    <Switch checked={isLicensed} onCheckedChange={v => { setIsLicensed(v); simulateSave(); }} />
                  </div>
                  {isLicensed && (
                    <div>
                      <Label>License Type</Label>
                      <Input className="mt-2" placeholder="e.g., MSB, EMI, PSP" value={licenseType} onChange={e => { setLicenseType(e.target.value); simulateSave(); }} />
                    </div>
                  )}
                </div>
              )}

              {/* ═══════════ STEP 2 ═══════════ */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-[20px] font-semibold text-zinc-900 dark:text-white tracking-tight">Company Details</h2>
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">We&apos;ll use this to verify your company against official registries.</p>
                  </div>

                  {!registryLookedUp && (
                    <div className="rounded-lg bg-blue-50 dark:bg-blue-500/[0.04] border border-blue-200 dark:border-blue-500/20 p-4 flex items-center justify-between">
                      <div>
                        <p className="text-[13px] font-medium text-blue-900 dark:text-blue-300">Auto-fill from company registry</p>
                        <p className="text-[12px] text-blue-600 dark:text-blue-400">Save time — we&apos;ll pull your details automatically.</p>
                      </div>
                      <Button size="sm" variant="outline" onClick={handleRegistryLookup} disabled={lookingUp}>
                        {lookingUp ? <><Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> Looking up...</> : <><Search className="w-3.5 h-3.5 mr-1.5" /> Lookup</>}
                      </Button>
                    </div>
                  )}
                  {registryLookedUp && (
                    <div className="text-[12px] text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/5 border border-emerald-200 dark:border-emerald-500/20 rounded-md px-3 py-2.5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" /> Company details auto-filled. Please verify and correct if needed.
                    </div>
                  )}

                  <SectionHead title="Registration" first />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Registration Number <Req /></Label>
                      <Input className="mt-2" placeholder={regCountry === "United Kingdom" ? "e.g., 12345678" : "Company number"} value={regNumber} onChange={e => { setRegNumber(e.target.value); simulateSave(); }} />
                      {regCountry === "United Kingdom" && <Hint>8-digit Companies House number</Hint>}
                    </div>
                    <div>
                      <Label>Tax ID</Label>
                      <Input className="mt-2" placeholder={regCountry === "United Kingdom" ? "e.g., GB123456789" : "Tax identification number"} value={taxId} onChange={e => { setTaxId(e.target.value); simulateSave(); }} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Legal Name <Req /> {registryLookedUp && <span className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded ml-1">Registry</span>}</Label>
                      <Input className="mt-2" value={legalName} onChange={e => { setLegalName(e.target.value); simulateSave(); }} />
                    </div>
                    <div>
                      <Label>Trade Name</Label>
                      <Input className="mt-2" placeholder="DBA or trading as" value={tradeName} onChange={e => { setTradeName(e.target.value); simulateSave(); }} />
                      <Hint>Only if different from legal name</Hint>
                    </div>
                  </div>

                  <div>
                    <Label>Website</Label>
                    <Input className="mt-2" placeholder="https://" value={website} onChange={e => { setWebsite(e.target.value); simulateSave(); }} />
                    {website && legalName && !website.toLowerCase().includes(legalName.toLowerCase().split(" ")[0].toLowerCase()) && (
                      <div className="mt-2 text-[12px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-md px-3 py-2 flex items-start gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> Domain doesn&apos;t match legal name. A DBA certificate may be required.
                      </div>
                    )}
                  </div>

                  <SectionHead title="Registered Address" />

                  <div className="space-y-3">
                    <Input placeholder="Street address" value={regAddress.line1} onChange={e => { setRegAddress(p => ({ ...p, line1: e.target.value })); simulateSave(); }} />
                    <Input placeholder="Apt, suite, floor (optional)" value={regAddress.line2} onChange={e => { setRegAddress(p => ({ ...p, line2: e.target.value })); simulateSave(); }} />
                    <div className="grid grid-cols-3 gap-3">
                      <Input placeholder="City" value={regAddress.city} onChange={e => { setRegAddress(p => ({ ...p, city: e.target.value })); simulateSave(); }} />
                      <Input placeholder="State / Region" value={regAddress.state} onChange={e => { setRegAddress(p => ({ ...p, state: e.target.value })); simulateSave(); }} />
                      <Input placeholder="Postal code" value={regAddress.postal} onChange={e => { setRegAddress(p => ({ ...p, postal: e.target.value })); simulateSave(); }} />
                    </div>
                  </div>
                  {addressHasWarning(regAddress).map((w, i) => (
                    <div key={i} className="text-[12px] text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/5 border border-red-200 dark:border-red-500/20 rounded-md px-3 py-2 flex items-start gap-2">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {w}
                    </div>
                  ))}

                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <Checkbox checked={sameAddress} onCheckedChange={v => { setSameAddress(!!v); simulateSave(); }} />
                    <span className="text-[13px] text-zinc-700 dark:text-zinc-300">Operating address same as registered address</span>
                  </label>

                  {!sameAddress && (
                    <>
                      <SectionHead title="Operating Address" />
                      <div className="space-y-3">
                        <Input placeholder="Street address" value={opAddress.line1} onChange={e => { setOpAddress(p => ({ ...p, line1: e.target.value })); simulateSave(); }} />
                        <Input placeholder="Apt, suite, floor (optional)" value={opAddress.line2} onChange={e => { setOpAddress(p => ({ ...p, line2: e.target.value })); simulateSave(); }} />
                        <div className="grid grid-cols-3 gap-3">
                          <Input placeholder="City" value={opAddress.city} onChange={e => { setOpAddress(p => ({ ...p, city: e.target.value })); simulateSave(); }} />
                          <Input placeholder="State / Region" value={opAddress.state} onChange={e => { setOpAddress(p => ({ ...p, state: e.target.value })); simulateSave(); }} />
                          <Input placeholder="Postal code" value={opAddress.postal} onChange={e => { setOpAddress(p => ({ ...p, postal: e.target.value })); simulateSave(); }} />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* ═══════════ STEP 3 ═══════════ */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-[20px] font-semibold text-zinc-900 dark:text-white tracking-tight">Owners & Controllers</h2>
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">List all individuals who own 25%+ or exercise control over the company.</p>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06]">
                    <div>
                      <p className="text-[13px] font-medium text-zinc-900 dark:text-white">Total Ownership Declared</p>
                      <p className="text-[12px] text-zinc-400 dark:text-zinc-500">Should total 100%</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={Math.min(totalOwnership, 100)} className="w-28 h-2" />
                      <span className={`text-[14px] font-bold ${totalOwnership === 100 ? "text-emerald-600" : totalOwnership > 100 ? "text-red-600" : "text-zinc-500"}`}>{totalOwnership}%</span>
                    </div>
                  </div>

                  {totalOwnership > 100 && (
                    <div className="text-[12px] text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/5 border border-red-200 dark:border-red-500/20 rounded-md px-3 py-2.5 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" /> Total exceeds 100%. Adjust percentages.
                    </div>
                  )}

                  {owners.map((owner, idx) => (
                    <div key={owner.id} className="rounded-lg border border-zinc-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-semibold text-zinc-900 dark:text-white">{owner.name || `Person ${idx + 1}`}</span>
                          {owner.verified === "verified" && <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-500/20">Verified</span>}
                        </div>
                        <button onClick={() => removeOwner(owner.id)} className="text-zinc-400 hover:text-red-500 transition-colors"><X className="w-4 h-4" /></button>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-[12px]">Full Name <Req /></Label>
                          <Input className="mt-1.5" value={owner.name} onChange={e => updateOwner(owner.id, "name", e.target.value)} />
                        </div>
                        <div>
                          <Label className="text-[12px]">Email <Req /></Label>
                          <Input className="mt-1.5" type="email" value={owner.email} onChange={e => updateOwner(owner.id, "email", e.target.value)} />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <Label className="text-[12px]">Country</Label>
                          <Select value={owner.country} onValueChange={(v: string | null) => { if (v) updateOwner(owner.id, "country", v); }}>
                            <SelectTrigger className="mt-1.5 w-full"><SelectValue placeholder="Select" /></SelectTrigger>
                            <SelectContent>{countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-[12px]">Role</Label>
                          <Select value={owner.role} onValueChange={(v: string | null) => { if (v) updateOwner(owner.id, "role", v); }}>
                            <SelectTrigger className="mt-1.5 w-full"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ubo">UBO (Owner)</SelectItem>
                              <SelectItem value="director">Director</SelectItem>
                              <SelectItem value="controller">Controller</SelectItem>
                              <SelectItem value="signatory">Signatory</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-[12px]">Ownership %</Label>
                          <Input className="mt-1.5" type="number" min={0} max={100} value={owner.ownership} onChange={e => updateOwner(owner.id, "ownership", Number(e.target.value))} />
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <Checkbox checked={owner.isCorporate} onCheckedChange={v => updateOwner(owner.id, "isCorporate", !!v)} />
                          <span className="text-[12px] text-zinc-500 dark:text-zinc-400">Corporate entity</span>
                        </label>
                        {owner.email && !owner.invited ? (
                          <Button size="sm" variant="outline" onClick={() => inviteOwner(owner.id)}><Mail className="w-3.5 h-3.5 mr-1.5" /> Invite to Verify</Button>
                        ) : owner.invited ? (
                          <span className="text-[12px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1"><Check className="w-3 h-3" /> Invite sent</span>
                        ) : null}
                      </div>
                    </div>
                  ))}

                  <button onClick={addOwner} className="w-full rounded-lg border border-dashed border-zinc-300 dark:border-white/[0.1] p-4 text-[13px] font-medium text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-white/[0.03] hover:border-zinc-400 dark:hover:border-white/[0.15] transition-colors flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" /> Add Owner / Controller
                  </button>
                </div>
              )}

              {/* ═══════════ STEP 4 ═══════════ */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-[20px] font-semibold text-zinc-900 dark:text-white tracking-tight">Additional Information</h2>
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">Help us understand your expected activity and risk profile.</p>
                  </div>

                  <SectionHead title="Account Purpose" first />

                  <div>
                    <Label>Purpose of Account <Req /></Label>
                    <Select value={purpose} onValueChange={(v: string | null) => { if (v) { setPurpose(v); simulateSave(); } }}>
                      <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Select purpose" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="payments">Payment processing</SelectItem>
                        <SelectItem value="treasury">Treasury management</SelectItem>
                        <SelectItem value="payroll">Payroll disbursement</SelectItem>
                        <SelectItem value="trading">Trading / Exchange</SelectItem>
                        <SelectItem value="remittance">Remittance / Money transfer</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Detailed Description</Label>
                    <Hint>Briefly describe how you plan to use the account.</Hint>
                    <Textarea className="mt-2" placeholder="e.g., We process payments for our e-commerce platform..." value={purposeDetails} onChange={e => { setPurposeDetails(e.target.value); simulateSave(); }} rows={3} />
                  </div>

                  <SectionHead title="Source of Funds" />

                  <div>
                    <Label>Where do your funds come from? <Req /></Label>
                    <div className="grid grid-cols-2 gap-2.5 mt-3">
                      {["Business revenue", "Investment / VC funding", "Loans", "Personal funds", "Crypto proceeds", "Other"].map(s => (
                        <label key={s} className={`flex items-center gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                          sourcesOfFunds.includes(s)
                            ? "border-indigo-300 dark:border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-500/5"
                            : "border-zinc-200 dark:border-white/[0.08] hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                        }`}>
                          <Checkbox checked={sourcesOfFunds.includes(s)} onCheckedChange={checked => { setSourcesOfFunds(prev => checked ? [...prev, s] : prev.filter(x => x !== s)); simulateSave(); }} />
                          <span className="text-[13px] text-zinc-700 dark:text-zinc-300">{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <SectionHead title="Expected Volume" />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Monthly Volume (USD) <Req /></Label>
                      <Select value={monthlyVolume} onValueChange={(v: string | null) => { if (v) { setMonthlyVolume(v); simulateSave(); } }}>
                        <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Select range" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-10000">$0 - $10,000</SelectItem>
                          <SelectItem value="10000-50000">$10,000 - $50,000</SelectItem>
                          <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                          <SelectItem value="100000-500000">$100,000 - $500,000</SelectItem>
                          <SelectItem value="500000-1000000">$500,000 - $1M</SelectItem>
                          <SelectItem value="1000000+">$1M+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Monthly Transactions</Label>
                      <Input className="mt-2" placeholder="e.g., 100-500" value={monthlyTransactions} onChange={e => { setMonthlyTransactions(e.target.value); simulateSave(); }} />
                    </div>
                  </div>

                  <SectionHead title="Counterparties & Corridors" />

                  <div>
                    <Label>Main Counterparties</Label>
                    <Hint>Who will you be sending money to or receiving from?</Hint>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {counterparties.map(c => (
                        <span key={c} className="inline-flex items-center gap-1 text-[12px] font-medium bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08]">
                          {c} <X className="w-3 h-3 cursor-pointer text-zinc-400 hover:text-zinc-600" onClick={() => setCounterparties(prev => prev.filter(x => x !== c))} />
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Input placeholder="Add counterparty name" value={newCounterparty} onChange={e => setNewCounterparty(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && newCounterparty) { setCounterparties(prev => [...prev, newCounterparty]); setNewCounterparty(""); simulateSave(); }}} />
                      <Button variant="outline" size="sm" onClick={() => { if (newCounterparty) { setCounterparties(prev => [...prev, newCounterparty]); setNewCounterparty(""); simulateSave(); }}}><Plus className="w-4 h-4" /></Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Sending To</Label>
                      <Select onValueChange={(v: string | null) => { if (v && !sendingCountries.includes(v)) setSendingCountries(prev => [...prev, v]); simulateSave(); }}>
                        <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Add country" /></SelectTrigger>
                        <SelectContent>{countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                      </Select>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {sendingCountries.map(c => (
                          <Badge key={c} variant={highRiskCountries.includes(c) ? "destructive" : "secondary"} className="text-[10px] gap-1">
                            {c}{highRiskCountries.includes(c) && " ⚠"} <X className="w-2.5 h-2.5 cursor-pointer" onClick={() => setSendingCountries(prev => prev.filter(x => x !== c))} />
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Receiving From</Label>
                      <Select onValueChange={(v: string | null) => { if (v && !receivingCountries.includes(v)) setReceivingCountries(prev => [...prev, v]); simulateSave(); }}>
                        <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Add country" /></SelectTrigger>
                        <SelectContent>{countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                      </Select>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {receivingCountries.map(c => (
                          <Badge key={c} variant={highRiskCountries.includes(c) ? "destructive" : "secondary"} className="text-[10px] gap-1">
                            {c}{highRiskCountries.includes(c) && " ⚠"} <X className="w-2.5 h-2.5 cursor-pointer" onClick={() => setReceivingCountries(prev => prev.filter(x => x !== c))} />
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Number of Employees</Label>
                    <Select value={employees} onValueChange={(v: string | null) => { if (v) { setEmployees(v); simulateSave(); } }}>
                      <SelectTrigger className="mt-2 w-full"><SelectValue placeholder="Select range" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1-10</SelectItem>
                        <SelectItem value="11-50">11-50</SelectItem>
                        <SelectItem value="51-200">51-200</SelectItem>
                        <SelectItem value="201-500">201-500</SelectItem>
                        <SelectItem value="500+">500+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* ═══════════ STEP 5 ═══════════ */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-[20px] font-semibold text-zinc-900 dark:text-white tracking-tight">Documents & Submit</h2>
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1">Upload required documents. AI verifies them instantly.</p>
                  </div>

                  <div className="space-y-3">
                    {docs.map(doc => {
                      const statusStyle = doc.status === "accepted" ? "border-emerald-200 dark:border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-500/[0.02]"
                        : doc.status === "needs_attention" ? "border-amber-200 dark:border-amber-500/20 bg-amber-50/30 dark:bg-amber-500/[0.02]"
                        : "border-zinc-200 dark:border-white/[0.06]";
                      const statusBadge = doc.status === "accepted" ? { text: "Accepted", cls: "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20" }
                        : doc.status === "checking" ? { text: "Reviewing", cls: "bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20" }
                        : doc.status === "uploading" ? { text: "Uploading", cls: "bg-zinc-100 dark:bg-white/[0.06] text-zinc-500 border-zinc-200 dark:border-white/[0.08]" }
                        : doc.status === "needs_attention" ? { text: "Attention", cls: "bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20" }
                        : null;

                      return (
                        <div key={doc.id} className={`rounded-lg border p-4 ${statusStyle}`}>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-[13px] font-medium text-zinc-900 dark:text-white">{doc.name}</p>
                                {statusBadge && (
                                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap ${statusBadge.cls}`}>
                                    {statusBadge.text}
                                  </span>
                                )}
                              </div>
                              <p className="text-[12px] text-zinc-400 dark:text-zinc-500 mt-0.5">{doc.localName}</p>
                              <p className="text-[12px] text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1"><Info className="w-3 h-3 shrink-0" /> {doc.reason}</p>
                            </div>
                            <div className="shrink-0">
                              {doc.status === "required" && (
                                <Button size="sm" variant="outline" onClick={() => handleDocUpload(doc.id)}><Upload className="w-3.5 h-3.5 mr-1.5" /> Upload</Button>
                              )}
                              {doc.status === "needs_attention" && (
                                <Button size="sm" variant="outline" className="border-amber-300 text-amber-700 dark:text-amber-400" onClick={() => handleDocUpload(doc.id)}>Re-upload</Button>
                              )}
                              {(doc.status === "uploading" || doc.status === "checking") && <Loader2 className="w-4 h-4 text-zinc-400 animate-spin" />}
                              {doc.status === "accepted" && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                            </div>
                          </div>
                          {doc.aiNote && (
                            <div className="mt-3 text-[12px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-md px-3 py-2 flex items-start gap-2">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {doc.aiNote}
                            </div>
                          )}
                          {doc.status === "accepted" && (
                            <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-500/5 rounded-md grid grid-cols-2 gap-1.5">
                              <p className="text-[11px] text-emerald-700 dark:text-emerald-400"><strong>Company:</strong> TechPay Solutions Ltd</p>
                              <p className="text-[11px] text-emerald-700 dark:text-emerald-400"><strong>Date:</strong> 15 Mar 2021</p>
                              <p className="text-[11px] text-emerald-700 dark:text-emerald-400"><strong>Status:</strong> Active</p>
                              <p className="text-[11px] text-emerald-700 dark:text-emerald-400"><strong>Jurisdiction:</strong> England & Wales</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <SectionHead title="Additional Documents" />
                  <div className="rounded-lg border-2 border-dashed border-zinc-300 dark:border-white/[0.1] hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-colors cursor-pointer p-6 text-center">
                    <Upload className="w-6 h-6 text-zinc-400 dark:text-zinc-500 mx-auto mb-2" />
                    <p className="text-[13px] font-medium text-zinc-600 dark:text-zinc-300">Drop files here or click to browse</p>
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-1">PDF, PNG, JPG up to 10MB each</p>
                  </div>

                  <SectionHead title="Declaration" />

                  <div className="space-y-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox checked={attestation} onCheckedChange={v => { setAttestation(!!v); simulateSave(); }} className="mt-0.5" />
                      <span className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">I certify that all information provided is true, accurate, and complete. I understand that providing false information may result in rejection.</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox checked={termsAccepted} onCheckedChange={v => { setTermsAccepted(!!v); simulateSave(); }} className="mt-0.5" />
                      <span className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        I agree to the <span className="text-indigo-600 dark:text-indigo-400 underline">Terms of Service</span> and <span className="text-indigo-600 dark:text-indigo-400 underline">Privacy Policy</span>.
                      </span>
                    </label>
                  </div>

                  <Button
                    size="lg"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white disabled:bg-zinc-200 dark:disabled:bg-white/[0.06] disabled:text-zinc-400"
                    disabled={!attestation || !termsAccepted}
                    onClick={() => setSubmitted(true)}
                  >
                    <Send className="w-4 h-4 mr-2" /> Submit Application
                  </Button>

                  {(!attestation || !termsAccepted) && (
                    <p className="text-[12px] text-zinc-400 dark:text-zinc-500 text-center">Accept the declaration and terms above to submit</p>
                  )}
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-6 border-t border-zinc-200 dark:border-white/[0.06]">
                <Button variant="outline" disabled={currentStep === 1} onClick={() => setCurrentStep(s => s - 1)}>
                  <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                </Button>
                {currentStep < 5 ? (
                  <Button onClick={() => { setCurrentStep(s => s + 1); simulateSave(); }}>
                    Continue <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : (
                  <span className="flex items-center gap-1.5 text-[12px] text-zinc-400 dark:text-zinc-500"><Clock className="w-3.5 h-3.5" /> Save and return anytime</span>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar — Progress & Documents */}
        <aside className="hidden xl:block w-[280px] shrink-0 border-l border-zinc-200 dark:border-white/[0.06] bg-white dark:bg-[#111118] p-6">
          {/* Progress */}
          <div className="mb-8">
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-semibold mb-4">Progress</p>
            <div className="h-2 rounded-full bg-zinc-200 dark:bg-white/[0.06] overflow-hidden mb-2">
              <div className="h-full rounded-full bg-indigo-500 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
            </div>
            <p className="text-[12px] text-zinc-500 dark:text-zinc-400">
              <span className="font-semibold text-zinc-900 dark:text-white">{progressPercent}%</span> complete &middot; ~{estMinLeft} min left
            </p>
          </div>

          {/* Document Checklist */}
          <div>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-semibold mb-4">Required Documents</p>
            <div className="space-y-2.5">
              {docs.map(doc => (
                <div key={doc.id} className="flex items-start gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    doc.status === "accepted" ? "bg-emerald-500 text-white"
                      : doc.status === "needs_attention" ? "bg-amber-400 text-white"
                      : doc.status === "checking" || doc.status === "uploading" ? "bg-blue-400 text-white"
                      : "bg-zinc-200 dark:bg-white/[0.08]"
                  }`}>
                    {doc.status === "accepted" && <Check className="w-2.5 h-2.5" />}
                    {doc.status === "needs_attention" && <AlertTriangle className="w-2.5 h-2.5" />}
                    {(doc.status === "checking" || doc.status === "uploading") && <Loader2 className="w-2.5 h-2.5 animate-spin" />}
                  </div>
                  <div>
                    <p className={`text-[12px] leading-tight ${doc.status === "accepted" ? "text-zinc-700 dark:text-zinc-300" : "text-zinc-500 dark:text-zinc-400"}`}>{doc.name}</p>
                    {doc.status === "accepted" && <p className="text-[10px] text-emerald-600 dark:text-emerald-400">Verified</p>}
                    {doc.status === "needs_attention" && <p className="text-[10px] text-amber-600 dark:text-amber-400">Needs attention</p>}
                    {doc.status === "required" && <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Missing</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Help */}
          <div className="mt-8 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] p-4">
            <p className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300 mb-1">Need help?</p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">Contact support at <span className="text-indigo-600 dark:text-indigo-400">help@acmeneobank.com</span></p>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#111118] border-t border-zinc-200 dark:border-white/[0.06] z-50 px-4 py-3">
        <div className="flex justify-between">
          {steps.map(step => {
            const isActive = step.id === currentStep;
            const isComplete = step.id < currentStep;
            return (
              <button key={step.id} onClick={() => setCurrentStep(step.id)} className="flex flex-col items-center gap-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold ${isActive ? "bg-indigo-600 text-white" : isComplete ? "bg-emerald-500 text-white" : "bg-zinc-200 dark:bg-white/[0.08] text-zinc-400"}`}>
                  {isComplete ? <Check className="w-3 h-3" /> : step.id}
                </div>
                <span className={`text-[9px] ${isActive ? "text-indigo-600 dark:text-indigo-400 font-semibold" : "text-zinc-400"}`}>Step {step.id}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
