// ============================================================
// Onvera - Shared Mock Data for UI Prototypes
// ============================================================

// ---- Types ----
export type ApplicationStatus =
  | "draft"
  | "in_progress"
  | "submitted"
  | "under_review"
  | "rfi_pending"
  | "approved"
  | "rejected";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type PartnerStatus =
  | "not_submitted"
  | "pending"
  | "approved"
  | "rejected"
  | "rfi";

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  initials: string;
  plan: "starter" | "growth" | "enterprise";
  country: string;
  status: "active" | "onboarding" | "suspended";
  color: string;
  applicationsCount: number;
  pendingReview: number;
  createdAt: string;
}

export interface Business {
  id: string;
  tenantId: string;
  legalName: string;
  tradeName: string;
  country: string;
  entityType: string;
  industry: string;
  registrationNumber: string;
  taxId: string;
  website: string;
  registeredAddress: string;
  operatingAddress: string;
  incorporationDate: string;
  status: ApplicationStatus;
  riskLevel: RiskLevel;
  riskScore: number;
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
  features: string[];
  movesMoneyForOthers: boolean;
  licensed: boolean;
}

export interface Person {
  id: string;
  fullName: string;
  email: string;
  role: "ubo" | "director" | "controller" | "signatory";
  ownershipPercent: number;
  idVerified: boolean;
  livenessVerified: boolean;
  pepScreened: boolean;
  sanctionsScreened: boolean;
  country: string;
  idDocType?: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  status: "pending" | "checking" | "accepted" | "needs_attention" | "expired";
  uploadedAt: string;
  expiresAt?: string;
  aiFindings?: string;
  fileSize: string;
}

export interface Partner {
  id: string;
  name: string;
  status: PartnerStatus;
  connectedAt?: string;
  lastSync?: string;
  submittedCount: number;
  approvedCount: number;
  rfiCount: number;
  avgApprovalDays: number;
}

export interface RFI {
  id: string;
  partner: string;
  businessName: string;
  applicationId: string;
  tenantId: string;
  reason: string;
  category: string;
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
  dueDate: string;
  assignedTo?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: "document" | "information" | "verification" | "rfi_response";
  status: "pending" | "in_progress" | "completed" | "overdue";
  dueDate: string;
  assignedTo: string;
  applicationId: string;
  businessName: string;
}

// ---- Mock Tenants (Neobank Clients) ----
export const mockTenants: Tenant[] = [
  {
    id: "ten-001",
    name: "Acme Neobank",
    slug: "acme",
    initials: "AN",
    plan: "growth",
    country: "United States",
    status: "active",
    color: "#6366f1",
    applicationsCount: 23,
    pendingReview: 3,
    createdAt: "2026-06-15",
  },
  {
    id: "ten-002",
    name: "PayStream Financial",
    slug: "paystream",
    initials: "PS",
    plan: "enterprise",
    country: "United Kingdom",
    status: "active",
    color: "#8b5cf6",
    applicationsCount: 45,
    pendingReview: 5,
    createdAt: "2026-04-01",
  },
  {
    id: "ten-003",
    name: "NovaPay Asia",
    slug: "novapay",
    initials: "NA",
    plan: "growth",
    country: "Singapore",
    status: "active",
    color: "#06b6d4",
    applicationsCount: 12,
    pendingReview: 2,
    createdAt: "2026-09-20",
  },
  {
    id: "ten-004",
    name: "DesertFin",
    slug: "desertfin",
    initials: "DF",
    plan: "starter",
    country: "United Arab Emirates",
    status: "active",
    color: "#f59e0b",
    applicationsCount: 8,
    pendingReview: 1,
    createdAt: "2026-11-01",
  },
  {
    id: "ten-005",
    name: "EuroLedger",
    slug: "euroledger",
    initials: "EL",
    plan: "enterprise",
    country: "Germany",
    status: "onboarding",
    color: "#10b981",
    applicationsCount: 0,
    pendingReview: 0,
    createdAt: "2026-12-10",
  },
];

// ---- Mock Applications / Businesses ----
export const mockBusinesses: Business[] = [
  {
    id: "app-001",
    tenantId: "ten-002",
    legalName: "TechPay Solutions Ltd",
    tradeName: "TechPay",
    country: "United Kingdom",
    entityType: "Private Limited Company",
    industry: "Payment Services",
    registrationNumber: "12345678",
    taxId: "GB123456789",
    website: "https://techpay.co.uk",
    registeredAddress: "71 Queen Victoria Street, London, EC4V 4AY",
    operatingAddress: "71 Queen Victoria Street, London, EC4V 4AY",
    incorporationDate: "2021-03-15",
    status: "approved",
    riskLevel: "low",
    riskScore: 22,
    createdAt: "2026-11-01T10:00:00Z",
    updatedAt: "2026-11-05T14:30:00Z",
    submittedAt: "2026-11-02T16:00:00Z",
    features: ["receive", "send", "GBP", "EUR"],
    movesMoneyForOthers: false,
    licensed: false,
  },
  {
    id: "app-002",
    tenantId: "ten-004",
    legalName: "CryptoVault FZE",
    tradeName: "CryptoVault",
    country: "United Arab Emirates",
    entityType: "Free Zone Entity",
    industry: "Crypto Exchange",
    registrationNumber: "FZ-2024-98765",
    taxId: "AE100098765",
    website: "https://cryptovault.ae",
    registeredAddress: "DMCC Free Zone, Jumeirah Lakes Towers, Dubai",
    operatingAddress: "DMCC Free Zone, Jumeirah Lakes Towers, Dubai",
    incorporationDate: "2024-06-10",
    status: "rfi_pending",
    riskLevel: "high",
    riskScore: 74,
    createdAt: "2026-11-10T08:00:00Z",
    updatedAt: "2026-12-01T09:15:00Z",
    submittedAt: "2026-11-12T11:00:00Z",
    features: ["receive", "send", "cards", "USD", "AED"],
    movesMoneyForOthers: true,
    licensed: true,
  },
  {
    id: "app-003",
    tenantId: "ten-001",
    legalName: "NovaPay Inc",
    tradeName: "NovaPay",
    country: "United States",
    entityType: "C Corporation",
    industry: "Fintech - Payments",
    registrationNumber: "DE-7654321",
    taxId: "82-1234567",
    website: "https://novapay.com",
    registeredAddress: "1209 Orange St, Wilmington, DE 19801",
    operatingAddress: "580 California St, San Francisco, CA 94104",
    incorporationDate: "2023-01-20",
    status: "under_review",
    riskLevel: "medium",
    riskScore: 45,
    createdAt: "2026-11-20T14:00:00Z",
    updatedAt: "2026-12-10T16:45:00Z",
    submittedAt: "2026-11-22T09:30:00Z",
    features: ["receive", "send", "USD"],
    movesMoneyForOthers: true,
    licensed: false,
  },
  {
    id: "app-004",
    tenantId: "ten-003",
    legalName: "FinBridge Pte Ltd",
    tradeName: "FinBridge",
    country: "Singapore",
    entityType: "Private Limited",
    industry: "Remittance",
    registrationNumber: "202412345A",
    taxId: "SG202412345A",
    website: "https://finbridge.sg",
    registeredAddress: "8 Marina Boulevard, #05-02, Singapore 018981",
    operatingAddress: "8 Marina Boulevard, #05-02, Singapore 018981",
    incorporationDate: "2024-02-28",
    status: "in_progress",
    riskLevel: "medium",
    riskScore: 38,
    createdAt: "2026-12-05T06:00:00Z",
    updatedAt: "2026-12-14T10:00:00Z",
    features: ["receive", "send", "SGD", "USD", "INR"],
    movesMoneyForOthers: true,
    licensed: true,
  },
  {
    id: "app-005",
    tenantId: "ten-001",
    legalName: "QuickTransfer Private Limited",
    tradeName: "QuickTransfer",
    country: "India",
    entityType: "Private Limited Company",
    industry: "Cross-border Payments",
    registrationNumber: "U72200MH2024PTC123456",
    taxId: "AABCQ1234F",
    website: "https://quicktransfer.in",
    registeredAddress: "Bandra Kurla Complex, Mumbai 400051",
    operatingAddress: "Bandra Kurla Complex, Mumbai 400051",
    incorporationDate: "2024-04-15",
    status: "submitted",
    riskLevel: "low",
    riskScore: 18,
    createdAt: "2026-12-10T12:00:00Z",
    updatedAt: "2026-12-13T15:30:00Z",
    submittedAt: "2026-12-13T15:30:00Z",
    features: ["receive", "send", "INR", "USD"],
    movesMoneyForOthers: false,
    licensed: true,
  },
  {
    id: "app-006",
    tenantId: "ten-002",
    legalName: "EuroWallet GmbH",
    tradeName: "EuroWallet",
    country: "Germany",
    entityType: "GmbH",
    industry: "Digital Wallet",
    registrationNumber: "HRB 123456",
    taxId: "DE123456789",
    website: "https://eurowallet.de",
    registeredAddress: "Friedrichstrasse 123, 10117 Berlin",
    operatingAddress: "Friedrichstrasse 123, 10117 Berlin",
    incorporationDate: "2023-09-01",
    status: "rejected",
    riskLevel: "critical",
    riskScore: 89,
    createdAt: "2026-10-15T09:00:00Z",
    updatedAt: "2026-11-20T11:00:00Z",
    submittedAt: "2026-10-18T14:00:00Z",
    features: ["receive", "send", "cards", "EUR"],
    movesMoneyForOthers: true,
    licensed: false,
  },
  {
    id: "app-007",
    tenantId: "ten-003",
    legalName: "PayFlow LLC",
    tradeName: "PayFlow",
    country: "United States",
    entityType: "LLC",
    industry: "B2B Payments",
    registrationNumber: "WY-2024-5678",
    taxId: "83-9876543",
    website: "https://payflow.io",
    registeredAddress: "1712 Pioneer Ave, Suite 500, Cheyenne, WY 82001",
    operatingAddress: "100 Pine St, San Francisco, CA 94111",
    incorporationDate: "2024-01-10",
    status: "draft",
    riskLevel: "low",
    riskScore: 15,
    createdAt: "2026-12-14T08:00:00Z",
    updatedAt: "2026-12-14T08:00:00Z",
    features: ["receive", "send", "USD"],
    movesMoneyForOthers: false,
    licensed: false,
  },
];

// ---- Mock People (UBOs/Directors) ----
export const mockPeople: Record<string, Person[]> = {
  "app-001": [
    { id: "p-001", fullName: "James Harrison", email: "james@techpay.co.uk", role: "ubo", ownershipPercent: 60, idVerified: true, livenessVerified: true, pepScreened: true, sanctionsScreened: true, country: "United Kingdom", idDocType: "Passport" },
    { id: "p-002", fullName: "Sarah Mitchell", email: "sarah@techpay.co.uk", role: "ubo", ownershipPercent: 40, idVerified: true, livenessVerified: true, pepScreened: true, sanctionsScreened: true, country: "United Kingdom", idDocType: "Driving Licence" },
  ],
  "app-002": [
    { id: "p-003", fullName: "Ahmed Al-Rashid", email: "ahmed@cryptovault.ae", role: "ubo", ownershipPercent: 51, idVerified: true, livenessVerified: true, pepScreened: true, sanctionsScreened: true, country: "United Arab Emirates", idDocType: "Emirates ID" },
    { id: "p-004", fullName: "Viktor Petrov", email: "viktor@cryptovault.ae", role: "ubo", ownershipPercent: 30, idVerified: true, livenessVerified: false, pepScreened: true, sanctionsScreened: true, country: "Russia", idDocType: "Passport" },
    { id: "p-005", fullName: "Lin Wei", email: "lin@cryptovault.ae", role: "director", ownershipPercent: 19, idVerified: false, livenessVerified: false, pepScreened: false, sanctionsScreened: false, country: "Singapore" },
  ],
  "app-003": [
    { id: "p-006", fullName: "Michael Chen", email: "michael@novapay.com", role: "ubo", ownershipPercent: 45, idVerified: true, livenessVerified: true, pepScreened: true, sanctionsScreened: true, country: "United States", idDocType: "Passport" },
    { id: "p-007", fullName: "Emily Rodriguez", email: "emily@novapay.com", role: "ubo", ownershipPercent: 35, idVerified: true, livenessVerified: true, pepScreened: true, sanctionsScreened: true, country: "United States", idDocType: "Driver License" },
    { id: "p-008", fullName: "David Kim", email: "david@novapay.com", role: "controller", ownershipPercent: 20, idVerified: true, livenessVerified: false, pepScreened: true, sanctionsScreened: true, country: "United States", idDocType: "State ID" },
  ],
};

// ---- Mock Documents ----
export const mockDocuments: Record<string, Document[]> = {
  "app-001": [
    { id: "d-001", name: "Certificate of Incorporation", type: "incorporation", status: "accepted", uploadedAt: "2026-11-01T10:30:00Z", fileSize: "1.2 MB" },
    { id: "d-002", name: "Articles of Association", type: "articles", status: "accepted", uploadedAt: "2026-11-01T10:35:00Z", fileSize: "3.4 MB" },
    { id: "d-003", name: "Register of Members", type: "ownership", status: "accepted", uploadedAt: "2026-11-01T10:40:00Z", fileSize: "0.8 MB" },
    { id: "d-004", name: "Proof of Address - Utility Bill", type: "address_proof", status: "accepted", uploadedAt: "2026-11-01T10:45:00Z", expiresAt: "2027-05-01", fileSize: "0.5 MB" },
    { id: "d-005", name: "Bank Statement", type: "financial", status: "accepted", uploadedAt: "2026-11-01T10:50:00Z", fileSize: "2.1 MB" },
  ],
  "app-002": [
    { id: "d-006", name: "Trade License", type: "license", status: "accepted", uploadedAt: "2026-11-10T08:30:00Z", expiresAt: "2027-06-10", fileSize: "1.5 MB" },
    { id: "d-007", name: "Memorandum of Association", type: "articles", status: "accepted", uploadedAt: "2026-11-10T08:35:00Z", fileSize: "2.8 MB" },
    { id: "d-008", name: "Share Certificate", type: "ownership", status: "needs_attention", uploadedAt: "2026-11-10T08:40:00Z", aiFindings: "Ownership percentages do not match declared UBO structure. Missing signature on page 2.", fileSize: "1.1 MB" },
    { id: "d-009", name: "VASP License", type: "license", status: "accepted", uploadedAt: "2026-11-10T08:45:00Z", expiresAt: "2027-12-31", fileSize: "0.9 MB" },
    { id: "d-010", name: "Nature of Business Description", type: "business_description", status: "needs_attention", uploadedAt: "2026-11-10T08:50:00Z", aiFindings: "Document is a generic template. Partner requires specific description of crypto custody services offered.", fileSize: "0.3 MB" },
  ],
  "app-003": [
    { id: "d-011", name: "Certificate of Incorporation (Delaware)", type: "incorporation", status: "accepted", uploadedAt: "2026-11-20T14:30:00Z", fileSize: "0.6 MB" },
    { id: "d-012", name: "EIN Confirmation Letter", type: "tax", status: "accepted", uploadedAt: "2026-11-20T14:35:00Z", fileSize: "0.2 MB" },
    { id: "d-013", name: "Operating Agreement", type: "articles", status: "checking", uploadedAt: "2026-12-10T16:00:00Z", fileSize: "4.5 MB" },
    { id: "d-014", name: "Proof of Operating Address", type: "address_proof", status: "needs_attention", uploadedAt: "2026-11-20T14:45:00Z", aiFindings: "Address appears to be a registered agent (1209 Orange St is a known registered agent address). Operating address proof required.", fileSize: "0.4 MB" },
  ],
};

// ---- Mock Partners ----
export const mockPartners: Partner[] = [
  { id: "partner-001", name: "Bridge", status: "approved", connectedAt: "2026-10-01T00:00:00Z", lastSync: "2026-12-14T23:00:00Z", submittedCount: 45, approvedCount: 38, rfiCount: 12, avgApprovalDays: 2.3 },
  { id: "partner-002", name: "Mesta", status: "approved", connectedAt: "2026-10-15T00:00:00Z", lastSync: "2026-12-14T22:30:00Z", submittedCount: 28, approvedCount: 22, rfiCount: 8, avgApprovalDays: 3.1 },
  { id: "partner-003", name: "Align", status: "pending", connectedAt: "2026-12-01T00:00:00Z", lastSync: "2026-12-14T20:00:00Z", submittedCount: 5, approvedCount: 3, rfiCount: 2, avgApprovalDays: 4.5 },
  { id: "partner-004", name: "Rain", status: "not_submitted", submittedCount: 0, approvedCount: 0, rfiCount: 0, avgApprovalDays: 0 },
];

// ---- Mock RFIs ----
export const mockRFIs: RFI[] = [
  { id: "rfi-001", partner: "Bridge", businessName: "CryptoVault FZE", applicationId: "app-002", tenantId: "ten-004", reason: "Nature of business proof insufficient - requires detailed description of crypto custody operations", category: "Nature of Business", status: "open", createdAt: "2026-12-01T09:00:00Z", dueDate: "2026-12-18T23:59:00Z" },
  { id: "rfi-002", partner: "Bridge", businessName: "CryptoVault FZE", applicationId: "app-002", tenantId: "ten-004", reason: "Share certificate signatures do not match UBO declarations", category: "Ownership Documents", status: "in_progress", createdAt: "2026-12-01T09:00:00Z", dueDate: "2026-12-18T23:59:00Z", assignedTo: "Rajani" },
  { id: "rfi-003", partner: "Mesta", businessName: "NovaPay Inc", applicationId: "app-003", tenantId: "ten-001", reason: "Operating address proof required - registered agent address detected at 1209 Orange St", category: "Address Verification", status: "open", createdAt: "2026-12-11T14:00:00Z", dueDate: "2026-12-20T23:59:00Z" },
];

// ---- Mock Tasks ----
export const mockTasks: Task[] = [
  { id: "task-001", title: "Upload updated Nature of Business document", description: "Bridge requires a detailed description of your crypto custody operations, not a generic template.", type: "document", status: "pending", dueDate: "2026-12-18", assignedTo: "Ahmed Al-Rashid", applicationId: "app-002", businessName: "CryptoVault FZE" },
  { id: "task-002", title: "Provide corrected Share Certificate", description: "The share certificate must include signatures from all shareholders and match the declared UBO structure.", type: "document", status: "in_progress", dueDate: "2026-12-18", assignedTo: "Ahmed Al-Rashid", applicationId: "app-002", businessName: "CryptoVault FZE" },
  { id: "task-003", title: "Complete ID verification", description: "Lin Wei needs to complete identity verification via the secure link sent to lin@cryptovault.ae.", type: "verification", status: "pending", dueDate: "2026-12-16", assignedTo: "Lin Wei", applicationId: "app-002", businessName: "CryptoVault FZE" },
  { id: "task-004", title: "Upload proof of operating address", description: "Your registered address (1209 Orange St) is a known registered agent. Please provide proof of your actual operating address at 580 California St.", type: "document", status: "pending", dueDate: "2026-12-20", assignedTo: "Michael Chen", applicationId: "app-003", businessName: "NovaPay Inc" },
  { id: "task-005", title: "Complete liveness check", description: "Viktor Petrov needs to complete the liveness verification step.", type: "verification", status: "overdue", dueDate: "2026-12-10", assignedTo: "Viktor Petrov", applicationId: "app-002", businessName: "CryptoVault FZE" },
];

// ---- Dashboard Stats ----
export const dashboardStats = {
  totalApplications: 7,
  approvedNoRFI: 3,
  approvalRate: 82,
  avgTimeToApprove: 2.1,
  openRFIs: 3,
  expiringDocuments: 2,
  pendingReview: 2,
  inProgress: 1,
  byStage: { draft: 1, in_progress: 1, submitted: 1, under_review: 1, rfi_pending: 1, approved: 1, rejected: 1 },
  monthlyTrend: [
    { month: "Jul", applications: 5, approved: 3, rfi: 2 },
    { month: "Aug", applications: 8, approved: 6, rfi: 3 },
    { month: "Sep", applications: 12, approved: 9, rfi: 4 },
    { month: "Oct", applications: 15, approved: 12, rfi: 5 },
    { month: "Nov", applications: 22, approved: 18, rfi: 6 },
    { month: "Dec", applications: 28, approved: 24, rfi: 3 },
  ],
  rfiReasons: [
    { reason: "Nature of Business", count: 12, percent: 36 },
    { reason: "Address Issues", count: 9, percent: 28 },
    { reason: "Ownership Documents", count: 6, percent: 19 },
    { reason: "Missing Signatures", count: 3, percent: 9 },
    { reason: "Other", count: 3, percent: 8 },
  ],
};

// ---- Onboarding Flow Steps ----
export const onboardingSteps = [
  { id: 1, title: "Business Basics", description: "Country, entity type & industry" },
  { id: 2, title: "Company Details", description: "Registration & address" },
  { id: 3, title: "Owners & Control", description: "Beneficial owners" },
  { id: 4, title: "Activity & Risk", description: "Business operations" },
  { id: 5, title: "Documents", description: "Upload & submit" },
];

// ---- Countries ----
export const countries = [
  "United States", "United Kingdom", "United Arab Emirates", "Singapore", "India",
  "Germany", "France", "Netherlands", "Canada", "Australia",
  "Hong Kong", "Japan", "Brazil", "Mexico", "South Africa",
];

// ---- Entity Types by Country ----
export const entityTypes: Record<string, string[]> = {
  "United States": ["C Corporation", "S Corporation", "LLC", "LP", "LLP", "Sole Proprietorship"],
  "United Kingdom": ["Private Limited Company (Ltd)", "Public Limited Company (PLC)", "LLP", "Sole Trader"],
  "United Arab Emirates": ["Free Zone Entity (FZE)", "Free Zone Company (FZC)", "LLC", "Branch Office"],
  "Singapore": ["Private Limited (Pte Ltd)", "Public Company", "LLP", "Sole Proprietorship"],
  "India": ["Private Limited Company", "Public Limited Company", "LLP", "One Person Company", "Partnership"],
  "Germany": ["GmbH", "AG", "UG", "OHG", "KG"],
};

// ---- Industries ----
export const industries = [
  "Payment Services", "Remittance", "Digital Wallet", "Crypto Exchange",
  "Cross-border Payments", "B2B Payments", "Lending", "Banking",
  "Insurance", "Investment", "Neobank", "E-commerce",
  "SaaS", "Marketplace", "Other Fintech",
];

// ---- Features / Currencies ----
export const features = ["Receive payments", "Send payments", "Issue cards", "Currency exchange"];
export const currencies = ["USD", "EUR", "GBP", "AED", "SGD", "INR", "JPY", "CAD", "AUD", "BRL"];
