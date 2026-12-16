# Onvera - Technical Product Requirements Document

**Version:** 1.0  
**Date:** December 15, 2026  
**Author:** Rajani Ladumor  
**Status:** Draft

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement & Market Analysis](#2-problem-statement--market-analysis)
3. [Product Architecture](#3-product-architecture)
4. [Data Model](#4-data-model)
5. [API Design](#5-api-design)
6. [Partner Integration Layer](#6-partner-integration-layer)
7. [AI/ML Components](#7-aiml-components)
8. [Requirements Engine (Rule Book)](#8-requirements-engine-rule-book)
9. [Security & Compliance](#9-security--compliance)
10. [Infrastructure & Deployment](#10-infrastructure--deployment)
11. [MVP Roadmap](#11-mvp-roadmap)
12. [Pricing & Unit Economics](#12-pricing--unit-economics)
13. [Risks & Mitigations](#13-risks--mitigations)

---

## 1. Executive Summary

Onvera is a B2B SaaS platform that provides neobanks, fintechs, and payment companies with a fully managed KYB/KYC onboarding solution. Rather than each financial institution building bespoke compliance onboarding flows, Onvera offers a white-label, multi-tenant platform that handles:

- **End-user onboarding** — smart, guided wizard that collects business information, documents, and UBO details with real-time validation and AI-powered document review
- **Client dashboard** — where neobank compliance teams manage applications, configure risk policies, monitor partners, and track analytics
- **Internal admin console** — where Onvera's own operations team reviews cases, manages RFIs, monitors compliance, and maintains the requirements engine

### Core Value Proposition

| Pain Point | Onvera Solution |
|---|---|
| 60-80% of onboarding applications generate RFIs | AI pre-screening + smart requirements engine reduces RFI rate to <20% |
| Avg 5-10 days to onboard a business | Automated checks + parallel partner submission targets <2 days |
| Each partner has different document requirements | Unified requirements engine normalizes across Bridge, Mesta, Align, Rain |
| Manual document review is slow and error-prone | AI document extraction + cross-reference validation |
| Compliance monitoring is reactive | Automated daily re-screening, document expiry tracking, registry monitoring |

### Target Customers

- **Tier 1:** Neobanks launching new regions (need fast compliance setup)
- **Tier 2:** Payment platforms adding merchant onboarding
- **Tier 3:** Crypto exchanges requiring VASP-compliant KYB

---

## 2. Problem Statement & Market Analysis

### Market Landscape

The KYB/KYC compliance market is projected to reach $22B by 2028 (CAGR ~15%). Key drivers:

- Increasing regulatory pressure (6AMLD, Travel Rule, MiCA)
- Neobank expansion into new jurisdictions
- Rising cost of compliance teams ($150K+ per compliance analyst)
- Growing complexity of UBO identification requirements

### Competitive Analysis

| Competitor | Strengths | Weaknesses | Onvera Differentiator |
|---|---|---|---|
| **Onfido** | Strong ID verification, global coverage | Primarily KYC (individuals), limited KYB | Full KYB flow including corporate docs + UBO chains |
| **Jumio** | Good document verification | No end-to-end onboarding flow | Complete wizard, not just verification |
| **Sumsub** | All-in-one compliance | Generic approach, not fintech-specialized | Purpose-built for neobank partner ecosystems |
| **Sardine** | Strong fraud detection | Focused on transaction monitoring | Onboarding-first with integrated compliance monitoring |
| **Alloy** | Good orchestration layer | Requires significant configuration | Opinionated flow with smart defaults |
| **ComplyAdvantage** | Excellent screening data | No onboarding UI | End-to-end UI + screening integrated |

### Why Now

1. **Regulatory tightening**: MiCA (EU), FinCEN CDD (US), FCA (UK) all increasing KYB requirements
2. **Partner fragmentation**: Each banking partner (Bridge, Mesta, etc.) has different onboarding requirements — neobanks need an abstraction layer
3. **AI maturity**: Document AI and LLMs now capable of reliable document extraction and cross-reference validation
4. **Cost pressure**: Neobanks under pressure to reduce compliance cost per onboarded merchant

---

## 3. Product Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Layer                             │
│  ┌──────────────┐  ┌──────────────────┐  ┌──────────────────┐  │
│  │  Onboarding   │  │  Client Dashboard │  │  Admin Console   │  │
│  │  Wizard (WL)  │  │  (Multi-tenant)   │  │  (Internal)      │  │
│  └──────┬───────┘  └────────┬──────────┘  └────────┬─────────┘  │
│         │                   │                      │             │
└─────────┼───────────────────┼──────────────────────┼─────────────┘
          │                   │                      │
┌─────────┼───────────────────┼──────────────────────┼─────────────┐
│         ▼                   ▼                      ▼             │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │                    API Gateway (Kong)                     │     │
│  │        Rate Limiting / Auth / Tenant Resolution           │     │
│  └───────────────────────┬─────────────────────────────────┘     │
│                          │                                       │
│  ┌──────────┬────────────┼────────────┬──────────────┐          │
│  ▼          ▼            ▼            ▼              ▼          │
│ ┌────┐  ┌────────┐  ┌────────┐  ┌──────────┐  ┌──────────┐    │
│ │Auth│  │Onboard │  │Review  │  │Document  │  │Compliance│    │
│ │Svc │  │Service │  │Service │  │AI Service│  │Monitor   │    │
│ └────┘  └────────┘  └────────┘  └──────────┘  └──────────┘    │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              Event Bus (Kafka / AWS EventBridge)           │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌──────────┬────────────┬────────────┬──────────────┐          │
│  ▼          ▼            ▼            ▼              ▼          │
│ ┌────┐  ┌────────┐  ┌────────┐  ┌──────────┐  ┌──────────┐    │
│ │RFI │  │Partner │  │Screen  │  │Rules     │  │Notif     │    │
│ │Svc │  │Gateway │  │Service │  │Engine    │  │Service   │    │
│ └────┘  └────────┘  └────────┘  └──────────┘  └──────────┘    │
│                                                                  │
│                     Service Layer                                │
└──────────────────────────────────────────────────────────────────┘
          │                   │                      │
┌─────────┼───────────────────┼──────────────────────┼─────────────┐
│         ▼                   ▼                      ▼             │
│  ┌──────────┐  ┌──────────────────┐  ┌────────────────────┐     │
│  │PostgreSQL│  │  S3 (Documents)   │  │  Redis (Cache/     │     │
│  │(Primary) │  │  + CDN (CloudFront)│  │  Sessions/Queues)  │     │
│  └──────────┘  └──────────────────┘  └────────────────────┘     │
│                     Data Layer                                   │
└──────────────────────────────────────────────────────────────────┘
          │                   │                      │
┌─────────┼───────────────────┼──────────────────────┼─────────────┐
│         ▼                   ▼                      ▼             │
│  ┌──────────┐  ┌──────────────────┐  ┌────────────────────┐     │
│  │  Bridge   │  │  Mesta            │  │  Align / Rain      │     │
│  │  API      │  │  API              │  │  APIs              │     │
│  └──────────┘  └──────────────────┘  └────────────────────┘     │
│                   External Partners                              │
└──────────────────────────────────────────────────────────────────┘
```

### Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Frontend** | Next.js 15 (App Router), TypeScript, Tailwind CSS | SSR for SEO, RSC for performance, strong typing |
| **UI Components** | shadcn/ui (base-ui), Lucide icons, Recharts | Customizable, accessible, lightweight |
| **API Gateway** | Kong / AWS API Gateway | Multi-tenant routing, rate limiting, API key management |
| **Backend Services** | Node.js (NestJS) or Go | NestJS for rapid development; Go for high-throughput services |
| **Database** | PostgreSQL 16 + pgvector | JSONB for flexible schemas, pgvector for document similarity |
| **Cache** | Redis 7 | Session management, rate limiting, pub/sub |
| **Message Queue** | Apache Kafka or AWS EventBridge | Event-driven architecture, audit trail |
| **Object Storage** | AWS S3 + CloudFront | Document storage with encryption at rest |
| **AI/ML** | Claude API (Anthropic), Tesseract OCR | Document extraction, cross-reference validation |
| **Search** | OpenSearch / Elasticsearch | Full-text search across applications, documents |
| **Monitoring** | Datadog / Grafana + Prometheus | APM, custom compliance dashboards |
| **CI/CD** | GitHub Actions, Terraform, Docker, ECS/EKS | Infrastructure as code, containerized deployments |

### Multi-Tenancy Model

Onvera uses **logical multi-tenancy** with shared infrastructure:

```
┌─────────────────────────────────────┐
│          Tenant Resolution          │
│                                     │
│  Request → API Key → tenant_id      │
│  Subdomain → tenant_id             │
│  JWT claim → tenant_id             │
│                                     │
│  Every DB query includes            │
│  WHERE tenant_id = :current_tenant  │
│                                     │
│  Row-Level Security (RLS) enforced  │
│  at PostgreSQL level                │
└─────────────────────────────────────┘
```

- Each neobank client = 1 tenant
- Data isolation via PostgreSQL Row-Level Security (RLS)
- Tenant-specific configuration: branding, risk thresholds, partner selection, document requirements
- Dedicated S3 prefixes per tenant for document storage
- Per-tenant encryption keys managed in AWS KMS

---

## 4. Data Model

### Core Entities

```sql
-- Tenants (Neobank Clients)
CREATE TABLE tenants (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  slug            TEXT UNIQUE NOT NULL,
  plan            TEXT NOT NULL DEFAULT 'growth',
  branding        JSONB DEFAULT '{}',  -- logo_url, colors, fonts
  settings        JSONB DEFAULT '{}',  -- risk thresholds, auto-approve, etc.
  api_key_test    TEXT UNIQUE,
  api_key_live    TEXT UNIQUE,
  webhook_url     TEXT,
  webhook_secret  TEXT,
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now()
);

-- Applications (Business Onboarding Cases)
CREATE TABLE applications (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id           UUID NOT NULL REFERENCES tenants(id),
  external_id         TEXT,  -- client's reference
  legal_name          TEXT NOT NULL,
  trade_name          TEXT,
  country             TEXT NOT NULL,  -- ISO 3166-1 alpha-2
  entity_type         TEXT NOT NULL,
  industry            TEXT,
  registration_number TEXT,
  tax_id              TEXT,
  website             TEXT,
  registered_address  JSONB,
  operating_address   JSONB,
  incorporation_date  DATE,
  status              TEXT NOT NULL DEFAULT 'draft',
  risk_level          TEXT,
  risk_score          INTEGER,  -- 0-100
  risk_factors        JSONB DEFAULT '[]',
  features            TEXT[] DEFAULT '{}',
  moves_money         BOOLEAN DEFAULT false,
  licensed            BOOLEAN DEFAULT false,
  purpose             TEXT,
  source_of_funds     TEXT[],
  expected_volume     TEXT,
  expected_txn_size   TEXT,
  counterparties      JSONB DEFAULT '[]',
  submitted_at        TIMESTAMPTZ,
  approved_at         TIMESTAMPTZ,
  rejected_at         TIMESTAMPTZ,
  created_at          TIMESTAMPTZ DEFAULT now(),
  updated_at          TIMESTAMPTZ DEFAULT now(),
  
  CONSTRAINT valid_status CHECK (status IN (
    'draft', 'in_progress', 'submitted', 'under_review',
    'rfi_pending', 'approved', 'rejected'
  ))
);

-- Enable Row-Level Security
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON applications
  USING (tenant_id = current_setting('app.current_tenant')::UUID);

-- People (UBOs, Directors, Signatories)
CREATE TABLE people (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id  UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  full_name       TEXT NOT NULL,
  role            TEXT NOT NULL,  -- ubo, director, signatory
  nationality     TEXT,
  date_of_birth   DATE,
  id_document     TEXT,  -- passport, national_id, etc.
  ownership_pct   NUMERIC(5,2),
  is_pep          BOOLEAN DEFAULT false,
  pep_details     TEXT,
  sanctions_clear BOOLEAN,
  adverse_media   BOOLEAN DEFAULT false,
  screening_date  TIMESTAMPTZ,
  screening_data  JSONB DEFAULT '{}',
  verified        BOOLEAN DEFAULT false,
  invited_at      TIMESTAMPTZ,
  verified_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- Documents
CREATE TABLE documents (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id  UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  slot            TEXT NOT NULL,  -- 'certificate_of_incorporation', etc.
  file_name       TEXT NOT NULL,
  file_type       TEXT NOT NULL,  -- pdf, png, jpg
  file_size       INTEGER,
  s3_key          TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'pending',
  ai_confidence   NUMERIC(3,2),  -- 0.00-1.00
  ai_findings     JSONB DEFAULT '[]',
  extracted_data  JSONB DEFAULT '{}',
  expires_at      DATE,
  reviewed_by     UUID REFERENCES users(id),
  reviewed_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT now(),
  
  CONSTRAINT valid_doc_status CHECK (status IN (
    'pending', 'processing', 'verified', 'needs_attention', 'rejected'
  ))
);

-- Partners
CREATE TABLE partners (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT UNIQUE NOT NULL,  -- 'bridge', 'mesta', 'align', 'rain'
  display_name TEXT NOT NULL,
  api_base_url TEXT NOT NULL,
  capabilities JSONB DEFAULT '{}',
  supported_countries TEXT[] DEFAULT '{}',
  supported_entities  TEXT[] DEFAULT '{}',
  status      TEXT NOT NULL DEFAULT 'active',
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- Partner Submissions (per application)
CREATE TABLE partner_submissions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id  UUID NOT NULL REFERENCES applications(id),
  partner_id      UUID NOT NULL REFERENCES partners(id),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  status          TEXT NOT NULL DEFAULT 'not_submitted',
  external_ref    TEXT,  -- partner's reference ID
  submitted_at    TIMESTAMPTZ,
  responded_at    TIMESTAMPTZ,
  response_data   JSONB DEFAULT '{}',
  created_at      TIMESTAMPTZ DEFAULT now(),
  
  UNIQUE(application_id, partner_id)
);

-- RFIs (Requests for Information)
CREATE TABLE rfis (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id  UUID NOT NULL REFERENCES applications(id),
  partner_id      UUID REFERENCES partners(id),  -- NULL if internal
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  category        TEXT NOT NULL,
  description     TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'open',
  priority        TEXT DEFAULT 'medium',
  due_date        DATE,
  assigned_to     UUID REFERENCES users(id),
  resolved_at     TIMESTAMPTZ,
  resolution      TEXT,
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- Tasks
CREATE TABLE tasks (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id  UUID NOT NULL REFERENCES applications(id),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  title           TEXT NOT NULL,
  type            TEXT NOT NULL,  -- document, verification, information, rfi_response
  status          TEXT NOT NULL DEFAULT 'pending',
  assigned_to     TEXT,
  due_date        DATE,
  completed_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- Audit Log (append-only)
CREATE TABLE audit_log (
  id          BIGSERIAL PRIMARY KEY,
  tenant_id   UUID NOT NULL,
  entity_type TEXT NOT NULL,     -- application, document, person, rfi, etc.
  entity_id   UUID NOT NULL,
  action      TEXT NOT NULL,     -- created, updated, status_changed, reviewed, etc.
  actor_id    UUID,
  actor_type  TEXT DEFAULT 'user',  -- user, system, ai, partner
  changes     JSONB DEFAULT '{}',
  metadata    JSONB DEFAULT '{}',
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- Requirements Rules (Rule Book)
CREATE TABLE requirement_rules (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slot            TEXT NOT NULL,  -- document slot name
  entity_types    TEXT[] DEFAULT '{}',
  countries       TEXT[] DEFAULT '{}',
  partners        TEXT[] DEFAULT '{}',
  satisfies       TEXT,  -- what this document proves
  validity_period INTERVAL,  -- NULL = no expiry
  is_conditional  BOOLEAN DEFAULT false,
  condition_expr  JSONB,  -- e.g., {"field": "moves_money", "op": "eq", "value": true}
  from_rfi        BOOLEAN DEFAULT false,
  priority        INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now()
);

-- Screening Results
CREATE TABLE screening_results (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  person_id       UUID REFERENCES people(id),
  application_id  UUID REFERENCES applications(id),
  screen_type     TEXT NOT NULL,  -- sanctions, pep, adverse_media
  provider        TEXT NOT NULL,  -- complyadvantage, dowjones, etc.
  result          TEXT NOT NULL,  -- clear, hit, possible_hit
  match_score     NUMERIC(3,2),
  match_data      JSONB DEFAULT '{}',
  screened_at     TIMESTAMPTZ DEFAULT now(),
  resolved        BOOLEAN DEFAULT false,
  resolved_by     UUID REFERENCES users(id),
  resolved_at     TIMESTAMPTZ
);
```

### Entity Relationship Summary

```
tenant (1) ──< (N) applications
application (1) ──< (N) people
application (1) ──< (N) documents
application (1) ──< (N) partner_submissions
application (1) ──< (N) rfis
application (1) ──< (N) tasks
person (1) ──< (N) screening_results
requirement_rules ── (evaluated per application context)
audit_log ── (append-only, references any entity)
```

---

## 5. API Design

### API Principles

- RESTful with consistent resource naming
- JSON:API-inspired envelope: `{ data, meta, errors }`
- Versioned: `/api/v1/...`
- Tenant-scoped via API key or JWT
- Pagination: cursor-based for lists
- Idempotency keys for mutations
- Webhook delivery for async events

### Core Endpoints

#### Authentication & Tenant

```
POST   /api/v1/auth/login          → JWT token
POST   /api/v1/auth/refresh        → Refresh JWT
GET    /api/v1/tenant              → Current tenant info
PATCH  /api/v1/tenant              → Update tenant settings
POST   /api/v1/tenant/api-keys/rotate → Rotate API keys
```

#### Applications (Client-facing)

```
POST   /api/v1/applications                    → Create new application
GET    /api/v1/applications                    → List applications (filtered)
GET    /api/v1/applications/:id                → Get application detail
PATCH  /api/v1/applications/:id                → Update application fields
POST   /api/v1/applications/:id/submit         → Submit for review
POST   /api/v1/applications/:id/approve        → Approve (reviewer)
POST   /api/v1/applications/:id/reject         → Reject (reviewer)
POST   /api/v1/applications/:id/request-info   → Create RFI
```

#### People

```
POST   /api/v1/applications/:id/people         → Add person
GET    /api/v1/applications/:id/people         → List people
PATCH  /api/v1/applications/:id/people/:pid    → Update person
DELETE /api/v1/applications/:id/people/:pid    → Remove person
POST   /api/v1/applications/:id/people/:pid/invite  → Send verification invite
POST   /api/v1/applications/:id/people/:pid/screen  → Trigger screening
```

#### Documents

```
POST   /api/v1/applications/:id/documents      → Upload document
GET    /api/v1/applications/:id/documents      → List documents
GET    /api/v1/applications/:id/documents/:did → Get document detail
DELETE /api/v1/applications/:id/documents/:did → Remove document
POST   /api/v1/applications/:id/documents/:did/review → AI review trigger
```

#### Partners

```
GET    /api/v1/partners                        → List connected partners
POST   /api/v1/partners/:pid/test              → Test connection
POST   /api/v1/applications/:id/partners/:pid/submit  → Submit to partner
GET    /api/v1/applications/:id/partners/:pid/status   → Check partner status
```

#### RFIs

```
GET    /api/v1/rfis                            → List all RFIs
GET    /api/v1/rfis/:id                        → Get RFI detail
PATCH  /api/v1/rfis/:id                        → Update RFI status
POST   /api/v1/rfis/:id/respond                → Submit RFI response
```

#### Webhooks

```
GET    /api/v1/webhooks                        → List webhook endpoints
POST   /api/v1/webhooks                        → Register webhook
DELETE /api/v1/webhooks/:id                    → Remove webhook
POST   /api/v1/webhooks/:id/test               → Send test event
```

### Webhook Events

```json
{
  "id": "evt_abc123",
  "type": "application.status_changed",
  "tenant_id": "ten_xyz",
  "data": {
    "application_id": "app-001",
    "old_status": "submitted",
    "new_status": "approved"
  },
  "created_at": "2026-12-15T10:00:00Z"
}
```

Event types:
- `application.created`, `application.submitted`, `application.status_changed`
- `document.uploaded`, `document.verified`, `document.needs_attention`
- `rfi.created`, `rfi.resolved`
- `person.screening_complete`, `person.verified`
- `partner.submission_complete`, `partner.rfi_received`
- `compliance.screening_hit`, `compliance.document_expiring`

---

## 6. Partner Integration Layer

### Architecture

The Partner Gateway is an abstraction layer that normalizes different partner APIs into a unified interface:

```
┌──────────────────────────────────────────────┐
│              Partner Gateway Service          │
│                                              │
│  ┌─────────────┐    ┌─────────────────────┐  │
│  │  Unified     │    │  Response           │  │
│  │  Request     │───>│  Normalizer         │  │
│  │  Builder     │    │                     │  │
│  └──────┬──────┘    └──────────┬──────────┘  │
│         │                      │              │
│  ┌──────┴──────────────────────┴──────────┐  │
│  │          Partner Adapters               │  │
│  │  ┌───────┐ ┌───────┐ ┌──────┐ ┌─────┐ │  │
│  │  │Bridge │ │Mesta  │ │Align │ │Rain │ │  │
│  │  └───────┘ └───────┘ └──────┘ └─────┘ │  │
│  └────────────────────────────────────────┘  │
└──────────────────────────────────────────────┘
```

### Partner Profiles

| Partner | Regions | Specialization | API Style | Avg Response Time |
|---|---|---|---|---|
| **Bridge** | US, EU, LATAM | Stablecoin rails, fiat on/off ramp | REST + webhooks | 2-4 hours |
| **Mesta** | EU, UK | European banking, PSD2 | REST + polling | 1-3 days |
| **Align** | Global | Multi-currency accounts | GraphQL | 4-8 hours |
| **Rain** | UAE, MENA | Crypto-friendly banking | REST + webhooks | 1-2 days |

### Partner Adapter Interface

Each partner adapter implements:

```typescript
interface PartnerAdapter {
  // Check what documents are required for this application
  getRequirements(application: Application): Promise<RequirementSet>;
  
  // Submit application package to partner
  submit(application: Application, documents: Document[], people: Person[]): Promise<SubmissionResult>;
  
  // Check application status
  getStatus(externalRef: string): Promise<PartnerStatus>;
  
  // Handle incoming webhook from partner
  handleWebhook(payload: unknown, signature: string): Promise<WebhookResult>;
  
  // Map RFI from partner format to our format
  normalizeRFI(partnerRFI: unknown): RFI;
}
```

### Document Mapping

Partners require documents in different formats and naming conventions. The gateway handles:

```
Our Slot                    → Bridge            → Mesta              → Align
─────────────────────────────────────────────────────────────────────────────
certificate_of_incorporation → incorp_cert       → company_reg_doc    → registration_proof
articles_of_association      → articles          → governance_doc     → corp_governance
proof_of_address            → address_proof      → poa               → operating_address_doc
share_register              → ownership_struct   → ubo_register      → share_cert
```

---

## 7. AI/ML Components

### Document AI Pipeline

```
Upload → OCR/Extract → Classify → Validate → Cross-Reference → Score
```

#### Stage 1: Extraction
- **OCR**: Tesseract for scanned documents, native PDF text extraction for digital docs
- **Document AI**: Claude API for structured data extraction from complex documents
- Extracts: company name, registration number, address, dates, signatories, ownership percentages

#### Stage 2: Classification
- Automatic document type detection (is this actually a Certificate of Incorporation?)
- Language detection for multi-jurisdiction support
- Quality assessment (blur, truncation, readability)

#### Stage 3: Validation
- **Internal consistency**: Does the company name on the document match the application?
- **Cross-document**: Does the registration number on the cert match the articles?
- **Registry lookup**: Does the extracted data match government registry data?
- **Temporal**: Is the document within its validity period?

#### Stage 4: Cross-Reference

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  User Input   │    │  Registry     │    │  Document     │
│  (Form Data)  │    │  (API Lookup) │    │  (AI Extract) │
└──────┬───────┘    └──────┬───────┘    └──────┬───────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │
                    ┌──────▼──────┐
                    │  Comparison  │
                    │  Engine      │
                    │             │
                    │  Match?     │  → Confidence score
                    │  Mismatch?  │  → Flag for review
                    │  Missing?   │  → Request document
                    └─────────────┘
```

### Risk Scoring Model

The risk score (0-100) is computed from weighted factors:

| Factor | Weight | Description |
|---|---|---|
| Country risk | 20% | Based on FATF gray/black list, CPI score |
| Industry risk | 15% | High-risk: crypto, gambling, cannabis, weapons |
| Entity complexity | 10% | Multi-layered ownership, offshore entities |
| UBO risk | 15% | PEP status, sanctions proximity, adverse media |
| Document quality | 15% | AI confidence scores, missing documents |
| Transaction profile | 15% | Volume, counterparty risk, cross-border activity |
| Registry match | 10% | Discrepancies between stated and verified data |

```
Risk Level Assignment:
  0-25  → Low     (auto-approve eligible)
  26-50 → Medium  (standard review)
  51-75 → High    (enhanced review required)
  76-100 → Critical (senior reviewer + escalation)
```

### AI Case Summary

For each application entering review, Claude API generates:

```json
{
  "summary": "UK-based fintech with clean registry match, 2 UBOs identified...",
  "confidence": 0.92,
  "key_findings": [
    { "type": "positive", "text": "All documents verified against Companies House" },
    { "type": "warning", "text": "Operating address differs from registered address" },
    { "type": "risk", "text": "Industry (crypto exchange) is high-risk category" }
  ],
  "recommendation": "approve_with_conditions",
  "suggested_conditions": ["Enhanced monitoring", "Quarterly review"]
}
```

---

## 8. Requirements Engine (Rule Book)

### Overview

The Rule Book is the core intelligence that determines what documents and information are needed for each application. It replaces hardcoded logic with a configurable rule system.

### Rule Evaluation Flow

```
Application Context:
  - Country (US, UK, UAE, SG, IN, DE, ...)
  - Entity Type (LLC, Ltd, GmbH, Pte Ltd, FZE, ...)
  - Industry (fintech, crypto, e-commerce, ...)
  - Features requested (payments, custody, lending, ...)
  - Partner(s) selected (Bridge, Mesta, ...)
  - Risk signals (money transmitter, licensed, ...)
         │
         ▼
┌──────────────────────────────────┐
│       Rule Engine Evaluation      │
│                                  │
│  FOR each rule in rule_book:     │
│    IF country MATCHES            │
│    AND entity_type MATCHES       │
│    AND partner MATCHES           │
│    AND conditions MET            │
│    THEN → require document_slot  │
│                                  │
│  MERGE results                   │
│  DEDUPLICATE slots               │
│  SORT by priority                │
└──────────────────────────────────┘
         │
         ▼
Dynamic Document Checklist:
  ☐ Certificate of Incorporation (required)
  ☐ Articles of Association (required for Ltd, GmbH)
  ☐ Proof of Operating Address (if different from registered)
  ☐ VASP License (if crypto + UAE)
  ☐ Financial Statements (if high-risk)
  ...
```

### Rule Schema

```typescript
interface RequirementRule {
  id: string;
  slot: string;              // "certificate_of_incorporation"
  displayName: string;       // "Certificate of Incorporation"
  entityTypes: string[];     // ["All"] or ["Ltd", "GmbH"]
  countries: string[];       // ["All"] or ["US", "UK"]
  partners: string[];        // Which partners need this
  satisfies: string;         // What this proves
  validityPeriod: string | null;  // "3 months", "1 year", null
  conditions: Condition[];   // Additional conditions
  fromRFI: boolean;          // Was this rule born from an RFI?
  priority: number;          // Evaluation order
}

interface Condition {
  field: string;      // "moves_money", "industry", "risk_level"
  operator: "eq" | "neq" | "in" | "gt" | "lt" | "contains";
  value: any;
}
```

### RFI-to-Rule Learning

When a partner sends an RFI requesting a document type not in the current rule book:

1. RFI is logged with partner, country, entity type, and document requested
2. Admin reviews and can "promote" the RFI to a permanent rule
3. Promoted rules are tagged `fromRFI: true` for audit trail
4. Over time, the rule book self-improves, reducing future RFI rates

---

## 9. Security & Compliance

### Authentication & Authorization

| Layer | Mechanism |
|---|---|
| **End-user (onboarding)** | Magic link / OTP via email or SMS, session-based |
| **Client dashboard** | Email + password + mandatory 2FA (TOTP), JWT with 15-min expiry |
| **Admin console** | SSO (SAML/OIDC) + hardware key (WebAuthn), IP allowlisting |
| **API** | API key (test/live) + HMAC signature for webhooks |

### Role-Based Access Control (RBAC)

```
Roles:
  Owner    → Full access, billing, team management, API keys
  Admin    → All operations except billing and API key regeneration
  Reviewer → View applications, approve/reject, manage RFIs
  Viewer   → Read-only access to dashboard and applications
```

### Data Security

| Requirement | Implementation |
|---|---|
| **Encryption at rest** | AES-256 via AWS KMS, per-tenant keys |
| **Encryption in transit** | TLS 1.3 everywhere |
| **Document storage** | S3 with SSE-KMS, no public access, pre-signed URLs (15-min TTL) |
| **PII handling** | Encrypted columns for DOB, ID numbers, addresses |
| **Data residency** | EU data stays in eu-west-1, US in us-east-1 (configurable per tenant) |
| **Retention** | Configurable per jurisdiction: 5-7 years for KYB records |
| **Right to erasure** | Soft delete + scheduled hard delete after retention period |

### Compliance Standards

- **SOC 2 Type II** — target within 12 months of launch
- **GDPR** — data processing agreements, consent management, DPO appointed
- **PCI DSS** — if handling payment data (delegated to partners where possible)
- **ISO 27001** — information security management system

### Audit Trail

Every action is logged to the append-only `audit_log` table:

```json
{
  "entity_type": "application",
  "entity_id": "app-001",
  "action": "status_changed",
  "actor_id": "user-123",
  "actor_type": "user",
  "changes": {
    "status": { "from": "under_review", "to": "approved" }
  },
  "metadata": {
    "ip": "203.0.113.42",
    "user_agent": "Mozilla/5.0...",
    "reason": "All checks passed, registry verified"
  }
}
```

---

## 10. Infrastructure & Deployment

### Cloud Architecture (AWS)

```
Region: us-east-1 (primary), eu-west-1 (EU tenants)

┌─────────────────────────────────────────────────┐
│  VPC                                            │
│  ┌────────────────────────────────────────────┐ │
│  │  Public Subnet                              │ │
│  │  ┌──────────┐  ┌──────────┐               │ │
│  │  │  ALB      │  │CloudFront│               │ │
│  │  └────┬─────┘  └──────────┘               │ │
│  └───────┼────────────────────────────────────┘ │
│          │                                      │
│  ┌───────┼────────────────────────────────────┐ │
│  │  Private Subnet                             │ │
│  │  ┌────▼─────┐  ┌──────────┐  ┌──────────┐ │ │
│  │  │  ECS     │  │  ECS     │  │  ECS     │ │ │
│  │  │  (API)   │  │  (Worker)│  │  (AI)    │ │ │
│  │  └──────────┘  └──────────┘  └──────────┘ │ │
│  └────────────────────────────────────────────┘ │
│                                                  │
│  ┌────────────────────────────────────────────┐ │
│  │  Data Subnet                                │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐ │ │
│  │  │  RDS     │  │  ElastiC.│  │  MSK     │ │ │
│  │  │  (PG 16) │  │  (Redis) │  │  (Kafka) │ │ │
│  │  └──────────┘  └──────────┘  └──────────┘ │ │
│  └────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### Environment Strategy

| Environment | Purpose | Infra |
|---|---|---|
| **local** | Developer machines | Docker Compose |
| **dev** | Daily integration | Shared AWS, auto-deploy on merge |
| **staging** | Pre-production | Mirror of prod, partner sandboxes |
| **production** | Live | Multi-AZ, auto-scaling |

### CI/CD Pipeline

```
Push → Lint → Type Check → Unit Tests → Build → Integration Tests 
  → Security Scan (Snyk) → Deploy to Staging → E2E Tests (Playwright)
  → Manual Approval → Deploy to Production → Smoke Tests → Monitor
```

### Scaling Targets

| Metric | MVP Target | Scale Target |
|---|---|---|
| Applications/month | 500 | 50,000 |
| Concurrent users | 100 | 5,000 |
| Document uploads/day | 200 | 20,000 |
| API requests/second | 50 | 2,000 |
| Partner submissions/day | 100 | 10,000 |
| AI document reviews/day | 200 | 20,000 |

---

## 11. MVP Roadmap

### Phase 0: Foundation (Weeks 1-3)

- [ ] Project scaffolding (monorepo with Turborepo)
- [ ] Database schema + migrations (Prisma or Drizzle ORM)
- [ ] Authentication service (NextAuth.js or custom JWT)
- [ ] Multi-tenant middleware + RLS policies
- [ ] Base API routes with validation (Zod)
- [ ] CI/CD pipeline setup
- [ ] Design system documentation

### Phase 1: Core Onboarding (Weeks 4-7)

- [ ] Application CRUD API
- [ ] Onboarding wizard backend integration
- [ ] Document upload + S3 storage
- [ ] People/UBO management
- [ ] Basic document validation (file type, size)
- [ ] Requirements engine v1 (static rules)
- [ ] Email notifications (welcome, submission confirmation)

### Phase 2: Review & AI (Weeks 8-11)

- [ ] Review queue API + real-time updates (WebSocket)
- [ ] AI document extraction pipeline (Claude API)
- [ ] Cross-reference validation engine
- [ ] Risk scoring model v1
- [ ] AI case summary generation
- [ ] Admin review workflow (approve/reject/RFI)
- [ ] Audit trail implementation

### Phase 3: Partner Integration (Weeks 12-15)

- [ ] Partner Gateway framework
- [ ] Bridge adapter (first partner)
- [ ] Document mapping + transformation
- [ ] Webhook handling (inbound from partners)
- [ ] RFI management flow
- [ ] Partner status tracking
- [ ] Mesta adapter (second partner)

### Phase 4: Compliance & Analytics (Weeks 16-18)

- [ ] Daily re-screening cron jobs
- [ ] Document expiry monitoring
- [ ] Registry change detection
- [ ] Analytics dashboard data pipeline
- [ ] Client dashboard charts + exports
- [ ] Webhook delivery for clients
- [ ] API key management + developer portal

### Phase 5: Scale & Harden (Weeks 19-22)

- [ ] Load testing + optimization
- [ ] SOC 2 audit preparation
- [ ] Rate limiting + abuse prevention
- [ ] Multi-region deployment (EU)
- [ ] Align + Rain adapters
- [ ] White-label customization engine
- [ ] Client onboarding automation
- [ ] Public documentation site

### Post-MVP

- Mobile-responsive onboarding optimization
- SDK for client-side embedding (React, Vue, vanilla JS)
- Real-time collaboration on reviews (Figma-style cursors)
- AI-powered rule suggestions ("Based on 50 RFIs, suggest adding rule...")
- Marketplace for third-party screening providers
- Self-service partner onboarding portal

---

## 12. Pricing & Unit Economics

### Pricing Tiers

| Plan | Monthly Fee | Included Apps | Per-App Overage | Features |
|---|---|---|---|---|
| **Starter** | $500 | 50 | $8/app | Basic onboarding, 1 partner, email support |
| **Growth** | $1,500 | 200 | $6/app | AI review, 2 partners, priority support, API access |
| **Enterprise** | Custom | Unlimited | Custom | All partners, SSO, dedicated CSM, SLA, custom rules |

### Additional Charges

| Service | Cost | Notes |
|---|---|---|
| AI document review | $0.50/document | Claude API pass-through + margin |
| Screening (sanctions/PEP) | $1.00/person | ComplyAdvantage or similar |
| Re-screening (daily) | $0.10/person/month | Automated batch |
| Registry lookup | $0.25/lookup | Companies House, SEC, etc. |
| Additional partners | $200/month/partner | Beyond plan allocation |

### Unit Economics (Growth Plan)

```
Revenue per customer:         $1,500/mo base + ~$600 usage = $2,100/mo
Cost of AI processing:        ~$200/mo (Claude API, OCR)
Cost of screening:            ~$150/mo (sanctions, PEP, adverse media)
Cost of infrastructure:       ~$100/mo (AWS, amortized)
Cost of support:              ~$150/mo (amortized team cost)
─────────────────────────────────────────────
Gross margin per customer:    $1,500/mo (~71%)
```

### Target Metrics

| Metric | Month 6 | Month 12 | Month 24 |
|---|---|---|---|
| Customers | 10 | 40 | 150 |
| MRR | $15K | $80K | $400K |
| Applications processed/mo | 500 | 5,000 | 50,000 |
| Avg revenue per customer | $1,500 | $2,000 | $2,667 |

---

## 13. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **Partner API changes** | High | Medium | Adapter pattern isolates changes; version pinning; contract tests |
| **AI hallucinations in document review** | Medium | High | Human-in-the-loop for all AI decisions; confidence thresholds; always show AI reasoning |
| **Regulatory changes** | High | High | Rule Book is externalized and admin-configurable; compliance advisory board |
| **Data breach** | Low | Critical | Encryption at rest/transit; RLS; pen testing; SOC 2; bug bounty program |
| **Partner onboarding bottleneck** | High | Medium | Start with 1 partner (Bridge), validate, then expand; partner sandbox environments |
| **Multi-tenant data leakage** | Low | Critical | RLS policies; automated tenant isolation tests; query audit logging |
| **AI cost escalation** | Medium | Medium | Caching; batch processing; model switching (Haiku for classification, Opus for extraction) |
| **Screening false positives** | High | Low | Fuzzy matching thresholds; human review queue; whitelisting |
| **Slow partner response times** | High | Medium | Async architecture; status polling; SLA monitoring; escalation workflows |
| **Customer churn** | Medium | High | Sticky product (compliance data); long contracts; continuous feature delivery |

### Technical Debt Strategy

- Weekly "tech debt hour" — team allocates 10% of sprint capacity
- Automated dependency updates (Dependabot/Renovate)
- Quarterly architecture review
- Performance budget alerts (Lighthouse CI, bundle size checks)

---

## Appendix A: Glossary

| Term | Definition |
|---|---|
| **KYB** | Know Your Business — compliance process for verifying business entities |
| **KYC** | Know Your Customer — compliance process for verifying individuals |
| **UBO** | Ultimate Beneficial Owner — person with >25% ownership or significant control |
| **RFI** | Request for Information — partner request for additional documentation |
| **PEP** | Politically Exposed Person — individual in a prominent public function |
| **VASP** | Virtual Asset Service Provider — entity providing crypto services |
| **AML** | Anti-Money Laundering — regulations preventing money laundering |
| **CDD** | Customer Due Diligence — standard level of compliance checks |
| **EDD** | Enhanced Due Diligence — additional checks for high-risk cases |
| **MiCA** | Markets in Crypto-Assets — EU regulation for crypto markets |
| **6AMLD** | 6th Anti-Money Laundering Directive — EU AML regulation |

---

## Appendix B: Registry APIs by Country

| Country | Registry | API Available | Data Points |
|---|---|---|---|
| **US** | SEC EDGAR, State SOS | Yes (varies by state) | Company name, officers, filing status |
| **UK** | Companies House | Yes (free) | Full company data, officers, PSC, filing history |
| **UAE** | DED, ADGM, DIFC | Limited | Trade license, activity |
| **Singapore** | ACRA BizFile | Yes (paid) | Company profile, officers, shareholders |
| **India** | MCA21 | Yes (paid) | CIN, directors, charges |
| **Germany** | Handelsregister | Yes (paid) | Company data, Geschäftsführer |
| **EU (general)** | BRIS | Yes | Cross-border company search |

---

*This document is a living specification. It will be updated as the product evolves through MVP development and customer feedback.*
