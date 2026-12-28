# Product Requirements Document: FreelanceConnect

## 1. Project Identity & Scope
* **Project Name:** FreelanceConnect
* **One-Line Value Proposition:** A high-trust job board and milestone escrow platform with a Pipe-and-Filter search pipeline and an interactive UML architecture workbench for SDA verification.
* **Target Audience & Primary Persona:** 
  * **Clients (Employers):** Enterprise and SMB project managers needing milestone-based contract escrow and vetted talent.
  * **Freelancers (Service Providers):** Software developers, designers, and consultants submitting targeted proposals.
  * **SDA Viva Evaluators / Academic Assessors:** Faculty evaluating software design patterns, architectural layering, and state machine correctness.
* **MVP Scope (In-Scope):**
  1. **User Management Module:** Dual role-based profiles (Client vs. Freelancer), skill taxonomy tags, portfolio links, hourly rates, and verification badge triggers.
  2. **Job & Bidding Module:** Fixed-price and milestone job creation, proposal submission with cover pitch, bid amount, and estimated timeline, plus client shortlisting and contract awarding.
  3. **Messaging & Notification Module:** Project-scoped threaded messaging between contract parties and event-driven notifications (bid submitted, shortlisted, milestone funded/submitted/released).
  4. **Payment & Escrow Module:** Milestone escrow state machine (`DRAFT` -> `HELD_IN_ESCROW` -> `SUBMITTED` -> `RELEASED` / `DISPUTED`), immutable transaction ledger with platform fee calculation (10%), and dispute flagging.
  5. **Interactive Architecture Documentation View (`/architecture` route):** Live interactive Mermaid.js diagram viewer rendering 8 required SDA Viva diagrams (Use Case, Class, Package, Sequence, Activity, State Chart, Component, Deployment).
* **Strict Non-Goals (Out-of-Scope for v1):**
  * Live video/audio call streaming (replaced with direct project messaging).
  * Real cryptocurrency/blockchain wallet integration (standard fiat escrow simulation ledger only).
  * Multi-organization sub-teams or enterprise Single Sign-On (SSO).

---

## 2. Tech Stack & Engineering Guardrails
* **Framework:** Next.js 14+ (App Router) with strict TypeScript.
* **Architecture Patterns:** Layered Architecture (Presentation -> Service/Logic -> Data Access/Repository) combined with a Pipe-and-Filter search pipeline.
* **UI & Visualization:** Tailwind CSS + shadcn/ui primitives + Lucide Icons + Mermaid.js diagram engine.
* **State & Data Store:** Client-side reactive repository with local storage persistence and mock seed generators for demo state integrity.
* **Deployment Target:** Vercel (Zero TypeScript/ESLint warnings).
* **Code Hygiene Rules:**
  * Component files capped at <250 lines; modularize complex view models.
  * Zero `any` types; all API payloads, state transitions, and models strictly typed.
  * UTF-8 encoding with LF (`\n`) line endings and `.env.local` configuration support.

---

## 3. User Roles & Core User Flows

### Flow 1: Job Discovery via Pipe-and-Filter Search Pipeline (`/jobs`)
1. **Entry:** User navigates to `/jobs` and observes search input alongside facet filters.
2. **Action:** User selects Category ("Engineering"), sets Budget Range ($1,000–$5,000), toggles Skill Tags ("React", "TypeScript"), picks Experience Level ("Senior"), and types keyword "Escrow".
3. **System Response:** The Pipe-and-Filter pipeline processes the input sequentially through 5 filter stages within <150ms:
   `CategoryFilter` -> `BudgetRangeFilter` -> `SkillTagFilter` -> `ExperienceFilter` -> `KeywordRankingFilter`.
4. **Edge Cases & Validation:**
   * *No matches:* Render zero-state card with "Clear Filters" CTA.
   * *Invalid budget range:* Display inline validation without resetting selected skill tags.

### Flow 2: Proposal Submission & Contract Award
1. **Entry:** Freelancer clicks job card, views details, and opens the Proposal Submission Drawer.
2. **Action:** Freelancer inputs bid amount ($2,500), delivery timeline (14 days), and cover pitch, then submits.
3. **System Response:** Proposal transitions to `SUBMITTED` status, event notification triggers for Client, and bid matrix updates optimistically (<300ms).
4. **Contract Award:** Client reviews shortlisted bids, clicks "Award Contract", initializing contract state as `ACTIVE`.

### Flow 3: Milestone Escrow Funding & Release Lifecycle (`/escrow`)
1. **Client Funds Milestone:** Client clicks "Fund Escrow". State transitions from `DRAFT` to `HELD_IN_ESCROW`. Transaction logged in ledger (`FUND` event).
2. **Freelancer Submits Deliverable:** Freelancer uploads deliverable notes and marks milestone as `SUBMITTED`.
3. **Client Approves & Releases:** Client clicks "Approve & Release Funds". State transitions from `SUBMITTED` to `RELEASED`. System calculates 10% platform fee, credits net amount to Freelancer balance, and appends `RELEASE` record to immutable ledger.
4. **Dispute Exception:** If deliverable is rejected, Client clicks "Flag Dispute", setting milestone state to `DISPUTED` and updating dispute ledger flag.

### Flow 4: Interactive SDA Architecture Demonstration (`/architecture`)
1. **Entry:** Viva evaluator opens `/architecture`.
2. **Action:** Evaluator toggles between tabs: Use Case, Class, Package, Sequence, Activity, State Chart, Component, and Deployment.
3. **System Response:** View renders live interactive Mermaid.js diagrams with zoom/pan capabilities, displaying the exact architectural alignment of the code.

---

## 4. Exact Project Folder Structure (Layered + Pipe-and-Filter)

```text
src/
├── app/
│   ├── layout.tsx                     # Root layout, theme provider, navigation
│   ├── page.tsx                       # Landing page & hero workbench
│   ├── jobs/
│   │   ├── page.tsx                   # Job Discovery with Pipe-and-Filter search
│   │   └── [id]/page.tsx              # Job detail & proposal submission drawer
│   ├── dashboard/
│   │   ├── client/page.tsx            # Client contract & bid management
│   │   └── freelancer/page.tsx        # Freelancer earnings & active bids
│   ├── escrow/
│   │   └── page.tsx                   # Milestone escrow tracker & ledger
│   └── architecture/
│       └── page.tsx                   # Interactive UML Mermaid diagram suite
├── components/
│   ├── ui/                            # shadcn/ui primitives (Button, Card, Badge, Modal)
│   ├── layout/                        # Navbar, Sidebar, Footer
│   ├── jobs/                          # Job cards, filter sidebar, bid matrix
│   ├── escrow/                        # Escrow stepper, milestone list, ledger table
│   ├── messaging/                     # Threaded chat, notification popover
│   └── architecture/                  # Mermaid diagram container & tab drawer
├── layers/
│   ├── presentation/                  # View Controllers & View Models
│   │   ├── useJobSearchViewModel.ts
│   │   ├── useEscrowViewModel.ts
│   │   └── useArchitectureViewModel.ts
│   ├── service/                       # Business Logic & Orchestration
│   │   ├── EscrowService.ts           # Milestone state machine logic & fee calculation
│   │   ├── JobService.ts              # Job posting & proposal validation
│   │   ├── NotificationService.ts     # Event-driven notification bus
│   │   └── pipeline/                  # Pipe-and-Filter Search Pipeline Engine
│   │       ├── Pipeline.ts            # Core execution pipeline wrapper
│   │       ├── CategoryFilter.ts      # Stage 1: Category exact match
│   │       ├── BudgetFilter.ts        # Stage 2: Budget range check
│   │       ├── SkillTagFilter.ts      # Stage 3: Skill intersection matching
│   │       ├── ExperienceFilter.ts    # Stage 4: Experience level filter
│   │       └── KeywordRankFilter.ts   # Stage 5: TF-IDF weighted title/desc search
│   └── repository/                    # Data Access & Mock Persistence
│       ├── JobRepository.ts           # Job CRUD & filter data queries
│       ├── EscrowLedgerRepository.ts  # Immutable ledger transactions
│       └── UserRepository.ts          # User profiles & role validation
├── types/
│   └── index.ts                       # Unified TypeScript Data Models & Enums
└── lib/
    ├── utils.ts                       # Class merging & currency formatters
    └── mermaid-config.ts              # Mermaid.js theme & initialization config
```

---

## 5. Data Schema & State Contracts (TypeScript Models)

```typescript
// Core User Roles & Profile Models
export type UserRole = 'CLIENT' | 'FREELANCER';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  skills: string[];
  hourlyRate?: number;
  portfolioUrl?: string;
  isVerified: boolean;
  rating: number;
}

// Job & Search Models
export type ExperienceLevel = 'ENTRY' | 'INTERMEDIATE' | 'EXPERT';
export type BudgetType = 'FIXED' | 'MILESTONE';
export type JobStatus = 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface Job {
  id: string;
  clientId: string;
  title: string;
  description: string;
  category: string;
  budgetType: BudgetType;
  budgetMin: number;
  budgetMax: number;
  experienceLevel: ExperienceLevel;
  requiredSkills: string[];
  status: JobStatus;
  createdAt: string;
}

// Proposal & Contract Models
export type ProposalStatus = 'SUBMITTED' | 'SHORTLISTED' | 'ACCEPTED' | 'REJECTED';

export interface Proposal {
  id: string;
  jobId: string;
  freelancerId: string;
  bidAmount: number;
  estimatedDays: number;
  coverPitch: string;
  status: ProposalStatus;
  submittedAt: string;
}

// Escrow & Milestone State Machine Models
export type MilestoneStatus = 
  | 'DRAFT'
  | 'HELD_IN_ESCROW'
  | 'SUBMITTED'
  | 'RELEASED'
  | 'DISPUTED';

export interface Milestone {
  id: string;
  contractId: string;
  title: string;
  amount: number;
  dueDate: string;
  status: MilestoneStatus;
  deliverableNotes?: string;
}

export type TransactionType = 'FUND' | 'RELEASE' | 'REFUND';

export interface EscrowTransaction {
  id: string;
  milestoneId: string;
  contractId: string;
  payerId: string;
  payeeId: string;
  grossAmount: number;
  platformFee: number; // 10% calculation
  netAmount: number;
  type: TransactionType;
  isDisputed: boolean;
  timestamp: string;
}
```

---

## 6. Phased Implementation Milestones
* **Phase 1 — Project Scaffolding & Architecture Core:** Set up Next.js App Router structure, configure Tailwind CSS design tokens, build the Layered Architecture interfaces, and write Pipe-and-Filter logic.
* **Phase 2 — UI/UX Component Implementation:** Build job search feed, proposal submission drawer, bid management matrix, and escrow milestone stepper component using `shadcn/ui` primitives.
* **Phase 3 — Business Logic & Escrow Ledger Engine:** Wire up `EscrowService` state machine transitions, event notifications, platform fee computations, and local repository storage.
* **Phase 4 — Mermaid Diagram Suite & Sub-Agent Verification:** Build `/architecture` tab view with live Mermaid.js renderings and execute browser sub-agent validation across all user journeys.

---

## 7. Antigravity Browser Sub-Agent Verification Criteria
1. **Zero Console & Runtime Errors:** Clean build log with 0 uncaught exceptions or hydration mismatches.
2. **Pipe-and-Filter Functional Verification:** Filter jobs by "Engineering" + "$1000-$5000" + "TypeScript" -> Verify feed dynamically reduces matching cards accurately.
3. **Escrow Lifecycle Verification:** Fund milestone ($1,000) -> Submit deliverable -> Approve & Release -> Verify status displays `RELEASED`, Freelancer balance increases by $900, and $100 fee is logged.
4. **Mermaid UML Verification:** Navigate to `/architecture` -> Click all 8 diagram tabs -> Confirm zero SVG parsing failures.
