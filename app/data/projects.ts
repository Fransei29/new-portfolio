// src/data/projects.ts
import type { CaseStudyDeepDive, CaseStudyOutcome, CaseStudyTestimonial } from './caseStudy';

/**
 * Forma de una entrada. Se declara explícitamente para que los campos de case
 * study existan en el tipo aunque todavía no se hayan cargado en cada proyecto;
 * si no, TypeScript infiere el tipo del literal y solo conoce las claves que ya
 * aparecen en algún objeto.
 */
export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  whatIs?: string;
  problemSolved?: string;
  techStack?: string[];
  learnings?: string[];
  screenshots?: string[];
  videoUrl?: string;
  githubLink?: string | null;
  liveDemoLink?: string | null;
  // Case study — ver CASE_STUDIES.md
  role?: string;
  engagement?: string;
  /** Crédito al equipo con el que se hizo. Badge bajo el título. */
  credit?: string;
  duration?: string;
  client?: string;
  industry?: string;
  year?: string;
  /** Dónde opera el proyecto. Ej: 'Argentina'. Chip con pin en el header. */
  location?: string;
  locationFlag?: string;
  /** Varios lugares, cada uno con su bandera. Un chip por entrada. */
  locations?: { flag?: string; label: string }[];
  outcomes?: CaseStudyOutcome[];
  testimonial?: CaseStudyTestimonial;
  // Profundidad técnica. Cada uno es opcional y se renderiza como sección
  // propia del case study, con entrada en el índice de navegación.
  architecture?: CaseStudyDeepDive;
  payments?: CaseStudyDeepDive;
  infra?: CaseStudyDeepDive;
  deliverables?: CaseStudyDeepDive;
}

export const projects: Project[] = [
  {
    slug: 'acer0',
    role: 'Full-stack Engineer',
    engagement: 'Client Project',
    industry: 'Manufacturing\nE-commerce',
    location: 'Buenos Aires, Argentina',
    locationFlag: '🇦🇷',
    title: 'Acer0',
    subtitle: 'Custom E-Commerce Platform',
    whatIs: `a.cer0 is a fully custom e-commerce platform designed and built from scratch for a manufacturing and retail company. It combines a high-performance storefront with a complete back-office system, letting the business manage products, orders, payments, customers, and day-to-day operations from a single platform.

The solution includes a responsive shopping experience, advanced product search and filtering, customer accounts, order tracking, Mercado Pago and bank transfer payments, promotional coupons, sales analytics, and a custom administration panel tailored to the client's workflow.

The store also includes an AI assistant that answers customer questions using the published products, measurements, prices, payment methods, shipping and the rest of the site's content, updated automatically as it changes. From the admin panel, the team extends what it knows by uploading documents, adding questions and answers or pasting text, and follows its conversations, the leads it captures, its conversion rate and the questions it could not answer.`,
    problemSolved: `Off-the-shelf platforms couldn't provide the flexibility the business required. The client needed complete ownership of the platform, seamless integration with Argentine payment methods, custom operational workflows, and a user experience aligned with their brand.

The solution was to architect a fully custom platform, giving the client complete control over payments, infrastructure, branding, and future scalability.`,
    techStack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'SCSS Modules',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma ORM',
      'Mercado Pago SDK',
      'Google OAuth 2.0',
      'JWT',
      'Docker',
      'PM2'
    ],
    architecture: {
      body: `The platform is structured as a full-stack monorepo. A Next.js storefront handles presentation, an Express API owns all write operations, and a Backend-for-Frontend layer mediates between them, keeping payment credentials and administrative endpoints server-side.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Full-stack monorepo built with Next.js 15 (App Router), Express, and PostgreSQL.',
            'Backend-for-Frontend layer separating public storefront APIs from private administrative operations.',
            'End-to-end type safety through TypeScript and Prisma ORM, surfacing schema changes at compile time.',
            'Docker-based development and production environments for consistent behaviour across stages.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Product catalog with categories, advanced filtering, reviews, and wishlists.',
            'Customer accounts covering authentication, order history, profile management, and password recovery via transactional email.',
            'Administrative dashboard for products, orders, coupons, review moderation, and sales analytics.',
            'Responsive mobile-first interface supporting viewports from 480px through ultra-wide desktops.',
          ],
        },
        {
          title: 'Security',
          body: 'Public surfaces are validated and rate-limited, with immediate credential revocation available to administrators.',
          chips: [
            'JWT + token versioning',
            'Google OAuth 2.0',
            'Role-based access control',
            'Helmet',
            'Rate limiting',
            'Zod validation',
            'reCAPTCHA',
          ],
        },
      ],
    },
    payments: {
      body: `Argentine e-commerce requires support for both Mercado Pago and bank transfers. Each method follows its own confirmation path, and both converge on a single order lifecycle to keep fulfillment and reconciliation consistent.`,
      groups: [
        {
          title: 'Payment Architecture',
          body: 'Order state is determined server-side through webhook notifications, independent of the browser session.',
          bullets: [
            'Mercado Pago notifications are re-verified against the payment API before any order mutation.',
            'Webhook processing is idempotent, ensuring duplicate notifications resolve to a single confirmation.',
            'Payment preferences are created server-side, with amounts and line items computed on the backend.',
          ],
        },
        {
          title: 'Checkout Flow',
          bullets: [
            'Mercado Pago Checkout Pro handles card and wallet transactions.',
            'Bank transfer flow supports proof-of-payment upload with administrative confirmation or rejection.',
            'Both methods resolve into the same order lifecycle, keeping fulfillment logic unified.',
            'Coupons are validated at preference creation and re-validated at confirmation to prevent expired or redeemed codes from applying.',
          ],
        },
        {
          title: 'Order Lifecycle',
          body: 'Orders progress through an explicit state machine with server-side transition guards.',
          bullets: [
            'States: pending, paid, fulfilled, cancelled, and refunded.',
            'The administrative panel can trigger only the transitions permitted by the state machine.',
            'Line items capture product name and price at purchase time, preserving historical order accuracy through catalog changes.',
          ],
        },
        {
          title: 'Validation & Testing',
          bullets: [
            'End-to-end testing in the Mercado Pago sandbox using dedicated test buyer and seller accounts.',
            'Coverage across approved, rejected, and pending payment outcomes.',
            'Final verification against live credentials prior to launch.',
          ],
        },
      ],
    },
    infra: {
      body: `The client retains full ownership of the stack and its hosting. Deployment was therefore designed for reproducibility, allowing the platform to be provisioned from a clean VPS through documented, automated steps.`,
      groups: [
        {
          title: 'Deployment',
          bullets: [
            'Full stack containerized with Docker Compose, covering PostgreSQL 17, the Express backend, and the Next.js frontend.',
            'PM2 cluster mode provides zero-downtime reloads and automatic recovery on process failure.',
            'Automated VPS deployment reduces releases to a single command.',
          ],
          chips: ['Docker Compose', 'PM2 cluster mode', 'VPS', 'Zero-downtime releases'],
        },
        {
          title: 'Database',
          body: 'Data integrity is enforced at the database layer through constraints and referential rules.',
          bullets: [
            'PostgreSQL schema modelled in Prisma across products, variants, categories, orders, order items, coupons, reviews, and users.',
            'Foreign keys and constraints enforced by the database engine.',
            'Migrations tracked in version control, making every schema change reviewable and reproducible.',
            'Seed scripts enable staging environments that mirror production structure.',
          ],
        },
        {
          title: 'Operational Security',
          bullets: [
            'API keys and payment credentials remain server-side behind the BFF proxy.',
            'Rate limiting applied to authentication and checkout routes.',
            'Token versioning allows immediate revocation of all issued tokens for a given user.',
          ],
        },
      ],
    },
    deliverables: {
      body: `The engagement delivered a platform under full client ownership, deployed to infrastructure they control and free of recurring licensing.`,
      groups: [
        {
          title: 'Delivered',
          bullets: [
            'Public storefront with catalog, search, filtering, cart, and checkout.',
            'Customer area covering accounts, order tracking, wishlists, and profile management.',
            'Administrative panel for products, orders, coupons, reviews, and sales analytics.',
            'AI assistant with an editable knowledge base, plus admin views for its conversations, captured leads, conversion and unanswered questions.',
            'Production deployment on client-owned infrastructure with a reproducible Docker configuration.',
          ],
        },
        {
          title: 'Handover',
          bullets: [
            'Complete source ownership with no licensing or per-seat platform fees.',
            'Documented deployment procedure enabling future teams to provision the stack independently.',
            'Seed and migration scripts for staging environments matching production structure.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/Acero-web/acero-01.webp',
      '/img/img/Acero-web/acero-02.webp',
      '/img/img/Acero-web/acero-03.webp',
      '/img/img/Acero-web/acero-04.webp',
      '/img/img/Acero-web/acero-05.webp',
      '/img/img/Acero-web/acero-06.webp',
      '/img/img/Acero-web/acero-07.webp',
      '/img/img/Acero-web/acero-08.webp',
      '/img/img/Acero-web/acero-09.webp',
      '/img/img/Acero-web/acero-10.webp',
      '/img/img/Acero-web/acero-11.webp',
      '/img/img/Acero-web/acero-12.webp',
      '/img/img/Acero-web/acero-13.webp',
      '/img/img/Acero-web/acero-14.webp',
      '/img/img/Acero-web/acero-15.webp',
      '/img/img/Acero-web/acero-16.webp',
      '/img/img/Acero-web/acero-17.webp',
      '/img/img/Acero-web/acero-18.webp',
      '/img/img/Acero-web/acero-19.webp',
      '/img/img/Acero-web/acero-20.webp',
      '/img/img/Acero-web/acero-21.webp',
      '/img/img/Acero-web/acero-22.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://www.acer0.com.ar/',
  },
  {
    // Nombre de producto ficticio: el cliente no quiere el nombre real en
    // público. Las capturas también van anonimizadas (logo, organización,
    // contactos y mails reescritos).
    slug: 'arventa',
    role: 'Full-stack Engineer',
    engagement: 'Team Collaboration',
    industry: 'Fintech • Accounts Receivable SaaS',
    locations: [
      { flag: '🇨🇦', label: 'Canada' },
      { flag: '🇺🇸', label: 'United States' },
    ],
    duration: '6 months',
    year: '2026',
    title: 'Arventa',
    subtitle: 'AI Voice-Agent Accounts Receivable Automation Platform',
    whatIs: `Arventa is a multi-tenant platform that automates accounts-receivable follow-up for businesses chasing overdue invoices. It combines AI voice agents that place outbound collection calls with AI-drafted emails, and a visual workflow engine decides who gets contacted, through which channel and when. Finance teams get one place to manage receivables and see every interaction with each debtor.

Inside the app, users import invoices from CSV or Xero, design collection workflows in a node-based editor (calls, emails, waits, conditional branches on call or email outcomes, record updates and escalation to a human) and launch them on single invoices or in batches of up to 500. Each invoice gets a unified timeline with call transcripts and recordings, emails and inbound replies, notes and an edit history, plus an AI-generated summary of where the account stands and what should happen next. Calls the agent cannot resolve become follow-up items in an Action Needed queue: a customer asking for a human, wanting to negotiate, a wrong number or an unreachable debtor. Admins can listen to calls live and configure contact hours, the voice agent and verified sending domains for each organization.

The system is a monorepo with three deployable parts: a React dashboard, a Node.js call server that also runs the workflow engine, and a Supabase project with 74 SQL migrations and 11 edge functions. It was built by a five-person engineering team over about six months.`,
    problemSolved: `Collecting overdue invoices is repetitive, manual work. Collectors call debtors one by one, leave voicemails, send reminder emails, note what was promised and try to remember when to follow up. Context ends up scattered across phone logs, inboxes and spreadsheets, calls placed at the wrong hour or to a wrong number waste effort, and for any given account it is hard to tell what has been tried and what should happen next.

Arventa turns that process into durable, auditable workflows. A Postgres-backed state machine on pg-boss runs each workflow: it parks a run while waiting on a phone call, an email reply or a timer, and resumes it when a telephony or voice-agent callback or an inbound email webhook arrives. Each run executes against a frozen snapshot of the workflow, so editing a workflow never affects runs already in flight. Outcomes are classified into structured categories (voicemail, wrong number, promise to pay, escalation and others) that drive retry policies and branching, and calls and emails are deferred until the debtor's local business hours, with the timezone inferred from the phone's area code.

The product depends on combining three things in one system: conversational AI calling, per-organization configurable workflows, and outcome-aware follow-up that feeds a human action queue. The code reflects that integration-heavy core: Twilio for telephony and answering-machine detection, ElevenLabs for the conversational agents and their tools, Claude models for classification, summaries and email drafting, and Resend for outbound email and inbound replies.`,
    techStack: [
      'TypeScript 5.9',
      'React 19',
      'Vite 6',
      'React Router 7',
      'TanStack Query 5',
      'Tailwind CSS 4',
      'React Flow',
      'Recharts 3',
      'Node.js',
      'Fastify 5',
      'WebSockets',
      'pg-boss 12',
      'Supabase',
      'PostgreSQL 17',
      'Row-Level Security',
      'Deno Edge Functions',
      'Twilio Voice',
      'ElevenLabs Conversational AI',
      'Anthropic Claude',
      'Resend',
      'Xero API',
      'Pino',
      'PM2',
      'Vitest 4',
      'Testing Library',
    ],
    learnings: [
      'Durable workflow orchestration: a graph-based engine where runs are resumable state machines in Postgres. External events (calls, email replies, timers) park a run instead of blocking a worker; claiming uses FOR UPDATE SKIP LOCKED, and a resume scan recovers runs from stale or crashed workers.',
      'Concurrency correctness: claim-token fencing on terminal writes, compare-and-swap step transitions so duplicate webhook callbacks lose, a partial unique index that allows one active step per node, and jsonb context merges done in the database.',
      'Exactly-once side effects: each step attempt carries an idempotency key forwarded to both the call endpoint and the email API, and a database-side pending placeholder with a TTL lets a crashed attempt be reclaimed safely.',
      'Run immutability: a Postgres trigger snapshots the workflow graph when a run is created and rejects unpublished workflows, so editing a workflow never changes runs already executing.',
      'Outcome-aware retry policies: each outcome has its own policy (voicemail retried 3 times every 4 hours, busy 4 times every 15 minutes) that each node can override, and Twilio and SIP error codes are classified as terminal or retriable.',
      'Compliance-minded scheduling: calls and emails are deferred to the debtor’s local business hours on weekdays only. The timezone comes from the invoice, then the phone’s NANP area code, then the organization, and when in doubt the later local time wins. Deferral reuses the retry path, so it does not use up an attempt.',
      'Voice AI integration: outbound calls run through Twilio and are bridged to ElevenLabs conversational agents with per-call dynamic context, webhook tools for escalating to a human, and voicemail detection at both the Twilio and the agent level. Supervisors listen live through Twilio Media Streams relayed over WebSockets and decoded in the browser with Web Audio.',
      'Hybrid AI summaries: metrics are computed in code and only the narrative comes from the LLM. A content fingerprint skips regeneration when nothing changed, and a structured next step (owner, kind, reason) can create or retire human follow-up actions.',
      'Multi-tenancy through Postgres RLS: roles at two levels, global (user, admin, super admin) and per organization (user, admin), backed by SECURITY DEFINER helper functions, with storage paths scoped by organization in the private bucket policies.',
      'Email round-trip without a dedicated inbox: each run gets its own reply-to address plus a sender-domain check. An inbound reply is routed to its run, classified by AI into intents (promise to pay, dispute, already paid) and resumes the workflow, with webhooks verified through Svix signatures and a timing-safe compare.',
    ],
    architecture: {
      body: `Arventa is split into a static React dashboard, a stateful Node.js call server and a managed Supabase backend. The dashboard reads and writes tenant data directly through Supabase, protected by Row-Level Security. Everything that touches the outside world or must survive restarts goes through the call server (telephony, voice-agent webhooks, inbound email and the workflow engine), and its state lives entirely in Postgres via pg-boss and SQL functions, so restarts and deploys need no special handling.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Monorepo with three units: a React/Vite frontend, a Fastify + pg-boss call server, and a Supabase project with migrations and edge functions.',
            'Frontend data-access layer of 26 modules wrapped in TanStack Query hooks, with no direct database calls in components.',
            'Engine queues created with pg-boss’s own retries disabled so the engine owns retry logic, plus cron scans for scheduled triggers every 5 minutes and resumes every 2.',
            'Edge functions hold the LLM and email-provider logic, isolated from the call server.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Visual workflow editor with 7 node types (call, email, wait, branch, update record, escalate, end), with graphs validated before they can be published.',
            'Batch launches over up to 500 invoices, skipping any invoice that already has an active run.',
            'Unified invoice timeline: calls, emails, replies, notes and audit history.',
            'Action Needed queue fed by escalations, failed calls, wrong numbers and unreachable debtors.',
            'Per-invoice phone number history with wrong-number tracking.',
            'Live call listening and transcripts.',
          ],
        },
        {
          title: 'Data Model',
          bullets: [
            '29 tables over 74 migrations, all with RLS enabled.',
            'Workflow runs and run steps with attempt history, claim tokens and resume deadlines.',
            'A polymorphic interactions table (call, email, text) with a many-to-many link to invoices for emails that cover several invoices.',
            'Outcome categories per organization, with a JSON field schema enforced by database triggers.',
          ],
        },
        {
          title: 'Authentication',
          chips: [
            'Supabase Auth',
            'Org-scoped RLS',
            'Global + org roles',
            'SECURITY DEFINER helpers',
            'JWT-verified admin routes',
            'Svix webhooks',
            'Twilio signatures',
          ],
        },
      ],
    },
    infra: {
      body: `The production setup keeps a deliberately small operational footprint: Supabase provides Postgres, auth, storage and the serverless functions, and the call server runs as a single long-lived Node process.`,
      groups: [
        {
          title: 'Hosting & Runtime',
          bullets: [
            'Supabase managed PostgreSQL 17 with separate dev and production projects.',
            'Edge Functions on Deno 2.',
            'Call server compiled with tsc and run under PM2 with autorestart and a 500 MB memory cap.',
          ],
        },
        {
          title: 'Reliability',
          bullets: [
            'The job queue lives in the same Postgres instance, with no extra broker.',
            'A dead-letter queue for failed engine jobs.',
            'A sweeper closes calls whose provider callback never arrived.',
            'In production the server refuses to boot if webhook signing secrets are missing.',
          ],
        },
        {
          title: 'Observability',
          chips: [
            'Pino structured logs',
            'AsyncLocalStorage trace context',
            'Per-run error persistence',
          ],
        },
      ],
    },
    deliverables: {
      body: `Delivered as a working three-part system: the finance team’s dashboard, the call server that runs the workflow engine, and the Supabase backend behind both.`,
      groups: [
        {
          title: 'App Surfaces',
          bullets: [
            'Dashboard, invoices list and detail, workflow editor and templates, campaigns and batches, and run detail.',
            'Action Needed queue, activities, uploads and contact-hours settings.',
            'Organization admin for the voice agent, email domains and members, plus user management.',
            'Pilot kick-off setup and a final report with charts.',
          ],
        },
        {
          title: 'Integrations',
          chips: ['Twilio Voice', 'ElevenLabs Agents', 'Anthropic Claude', 'Resend', 'Xero'],
        },
        {
          title: 'Tooling & Docs',
          bullets: [
            '87 test files with about 875 test cases across the backend and the frontend.',
            'Hand-run end-to-end scripts for the engine and email replies.',
            'An email provider setup guide, a developer handover guide and a product overview.',
            'Migration of the email provider from SendGrid to Resend.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/arventa-web/arventa-13.webp',
      '/img/img/arventa-web/arventa-08.webp',
      '/img/img/arventa-web/arventa-01.webp',
      '/img/img/arventa-web/arventa-02.webp',
      '/img/img/arventa-web/arventa-03.webp',
      '/img/img/arventa-web/arventa-04.webp',
      '/img/img/arventa-web/arventa-05.webp',
      '/img/img/arventa-web/arventa-06.webp',
      '/img/img/arventa-web/arventa-07.webp',
      '/img/img/arventa-web/arventa-09.webp',
      '/img/img/arventa-web/arventa-10.webp',
      '/img/img/arventa-web/arventa-11.webp',
      '/img/img/arventa-web/arventa-12.webp',
    ],
    githubLink: null as any,
    liveDemoLink: null as any,
  },
  {
    slug: 'bgv-mayorista',
    role: 'Full-stack Engineer',
    engagement: 'Client work',
    industry: 'Wholesale distribution • B2B E-commerce',
    duration: '6 weeks',
    year: '2026',
    locations: [
      { flag: '🇦🇷', label: 'Cordoba, Argentina' },
    ],
    title: 'BGV Mayorista',
    subtitle: 'B2B Wholesale E-Commerce with an AI Assistant',
    whatIs: `BGV Mayorista is the online store of a household-goods distributor that sells to retailers by the closed pack. The catalog is public, but prices and purchasing are reserved for businesses with an approved wholesale account, so the site works both as a showcase that attracts new retailers and as the ordering channel for existing ones. It runs on the rules of the trade: a minimum order, pack multiples, optional per-item single-unit sales and per-customer discounts.

Any visitor can browse the catalog by category and search by product code. A retailer that signs up (user and company are created together, with tax ID and tax status) starts seeing prices with its own discount, builds a cart by pack or by single unit, and pays with Mercado Pago or by bank transfer with a 5% discount, then follows its orders from the profile. An AI assistant answers questions about the catalog and the purchase conditions, and saves interested retailers as leads.

The BGV team runs everything from an admin panel: products with photos whose background is removed on upload, drag-and-drop category ordering, orders with fulfilment and shipping status, coupons, bank details and statistics. They also edit the site's copy and images without a deploy, and manage the assistant's conversations, leads, knowledge base and settings. The project is a monorepo with two apps, Next.js and Express, connected through npm workspaces.`,
    problemSolved: `A wholesaler cannot publish open prices like a retail store. The price list is for businesses, each customer can have its own terms, and orders follow rules a standard e-commerce does not cover: a minimum purchase, closed-pack sales and a surcharge for single units. At the same time, the catalog has to stay visible to bring in new retailers.

The system solves it with a single price-visibility rule applied when products are serialized. A viewer middleware that never rejects a request resolves who is looking, so an anonymous visitor or a revoked token sees the catalog without values, while purchasing goes through a separate middleware that requires an approved company. Commercial rules such as the minimum order and approval requirements live in a configuration table and change without a deploy. Pack multiples, single-unit prices and each company's discount are stored in the model and recalculated on the server, and order lines keep the price and sale mode at the moment of purchase.

The data model explains why it was built custom: the company is separate from the user, the sale mode is an attribute of each cart line, discounts are per company, and the AI assistant must never reveal prices. Those rules are hard to build on top of a generic e-commerce platform.`,
    techStack: [
      'TypeScript 5',
      'Next.js 15',
      'React 19',
      'SCSS Modules',
      'Node.js',
      'Express 4',
      'PostgreSQL 16',
      'Prisma 6',
      'Zod',
      'JWT',
      'Google Sign-In',
      'Mercado Pago',
      'OpenAI API',
      'Anthropic Claude',
      'sharp',
      'Nodemailer',
      'Helmet',
      'dotenvx',
      'PM2',
      'Nginx',
      "Let's Encrypt",
      'Vitest',
      'Supertest',
      'Jest',
      'Testing Library',
    ],
    learnings: [
      'Access control by data visibility rather than by route: the catalog is public and prices are not. A viewer middleware that never rejects and a single canViewPrices function applied in the serializer, kept apart from canPurchase, enforce it, and a database flag lets the business change its approval policy without touching code.',
      'B2B data model: the company, with its own lifecycle (pending, approved, rejected, suspended), tax ID and tax status, is separate from the user so several users can share it. Each company has its own discount over the base list, rounded to whole pesos so totals never carry cents.',
      'Wholesale rules in the schema: pack multiples, per-item single-unit sales and the single-unit price are product fields. The sale mode lives on each cart line, so the same item can appear twice at different prices, and order lines record how they were sold so a delivery note never changes after a product is edited.',
      'Payments with three confirmation paths: the Mercado Pago webhook verifies an HMAC-SHA256 signature with a timing-safe compare, including the edge case of an id arriving by query and signed in lowercase. A sync when the buyer returns to the site and a reconciliation job every 5 minutes by external reference turn the webhook into an optimization rather than a requirement.',
      'Session revocation with stateless JWTs: every token carries a token version checked against the database on each request, so changing the password or revoking a Google link invalidates all previous tokens. Google sign-in links accounts by email and sends a one-time token to undo the link if the user did not make it.',
      'Consistency under a PM2 cluster: with two frontend processes, Next.js kept cache invalidations in memory and a change saved from the admin panel appeared and disappeared depending on which process answered. A custom cache handler stores everything on shared disk, with a margin for renders that cross an invalidation, and the chat limits live in Postgres for the same reason.',
      'AI without leaking sensitive data: the catalog the model receives goes through the same serializer as the website, so prices are removed before the prompt is built for anyone without an account, and amounts in the knowledge base are masked too. Tests run prompt-injection attempts as an anonymous user, a pending retailer and an invalid token; the provider is switchable between OpenAI and Anthropic, with per-IP and daily caps.',
      'An embedded CMS without per-field migrations: site copy lives in a key-JSON table whose shape is defined by a shared registry that the backend validates against. A missing row falls back to the default text, so a page is never empty, and adding a section or a field needs no migration.',
      'Image performance: with the next/image disk cache disabled because of the PM2 cluster, Nginx caches optimized images through an idempotent script with backup and rollback. Uploaded photos are processed with sharp, which also removes the background, and the frontend memory limit was raised after large JPG optimization caused constant restarts.',
      'Layered rate limiting: a global ceiling plus separate limits for authentication (5 every 15 minutes), catalog reads and webhooks, tuned to how a real visit browses. Fixing the Next.js proxy so it forwarded the visitor’s IP stopped the whole site from sharing a single counter.',
    ],
    architecture: {
      body: `A monorepo with npm workspaces and two applications. The Next.js 15 frontend acts as a backend-for-frontend: its API routes forward the session and the visitor's IP to the Express backend, which owns the business logic, authentication and integrations. PostgreSQL with Prisma is the single source of truth, and every commercial rule BGV needs to adjust (minimum order, approval, bank details, site copy) lives in configuration tables, so changing it needs no deploy.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Next.js App Router frontend with API routes as a proxy to the backend, forwarding the session and the visitor’s IP.',
            'Express backend with around 100 REST handlers split into public, customer and admin routes.',
            'Persistence organized in per-entity DAOs over Prisma.',
            'The AI assistant is a package split into core and adapters, kept in sync with a dedicated script.',
            'The chat streams its responses through a proxy, with a body parser separate from the rest of the API.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Public catalog by category, with search by product code and prices only for approved accounts.',
            'Wholesale sign-up that creates the user and the company in a single transaction.',
            'Cart by closed pack or single unit, with minimum-order validation.',
            'Checkout with Mercado Pago or bank transfer (5% discount), plus coupons.',
            'Order tracking with two separate states: payment, and fulfilment and shipping.',
            'AI assistant with lead capture and an editable knowledge base.',
            'SEO: robots, sitemap, canonicals and entity schema.',
          ],
        },
        {
          title: 'Data Model',
          bullets: [
            '25 Prisma models and 32 versioned migrations.',
            'Single-row configuration tables for bank details, wholesale rules and currency.',
            'Soft-deleted orders and a unique payment id, which makes repeated notifications idempotent.',
            'Hierarchical categories (parent and children) with persisted ordering.',
            'Chat conversations and leads stored as full JSON, with indexed columns to sort and deduplicate.',
          ],
        },
        {
          title: 'Authentication',
          chips: [
            'JWT',
            'bcrypt',
            'Google Sign-In',
            'Token versioning',
            'Account linking',
            'Password reset',
            'Customer / admin roles',
            'Company status',
          ],
        },
      ],
    },
    payments: {
      body: `One-time payment per order, in Argentine pesos, through Mercado Pago Checkout Pro or bank transfer. The backend recalculates the amount on the server and creates a preference that carries the order id as its external reference, which is what makes it possible to reconcile a payment even when the notification never arrives.`,
      groups: [
        {
          title: 'Mercado Pago',
          bullets: [
            'Preferences created with external reference and notification URL; paying requires an approved wholesale account.',
            'The webhook validates the HMAC-SHA256 signature with a constant-time compare and logs the detail of every rejection.',
            'When the buyer returns to the site, a sync endpoint updates the payment.',
            'A job reconciles pending orders between 5 minutes and 24 hours old every 5 minutes, 20 at a time.',
            'An existing pending order is reused instead of creating a new one.',
          ],
        },
        {
          title: 'Bank Transfer',
          bullets: [
            'The order stays pending with a 5% discount applied.',
            'The customer receives the bank details by email and the BGV team gets a notice.',
            'If the bank details are incomplete or disabled, the option is hidden at checkout.',
          ],
        },
        {
          title: 'Order States',
          chips: ['Pending', 'In process', 'Approved', 'Rejected', 'Cancelled', 'Refunded'],
        },
        {
          title: 'Sandbox & Testing',
          bullets: [
            'A sandbox testing guide and a script that detects whether the credentials are test or production.',
            'End-to-end tests for the purchase flow, bank transfer, webhook and reconciliation.',
          ],
        },
      ],
    },
    infra: {
      body: `Deployed on a dedicated Ubuntu 24.04 VPS with atomic releases and automatic rollback, without managed services: PostgreSQL 16, Nginx and PM2 run on the same server.`,
      groups: [
        {
          title: 'Hosting & Deploy',
          bullets: [
            'Each release is built in a new folder; only then are migrations applied and the current symlink switched.',
            'If any step fails, a trap rolls back to the previous release, and the last 5 releases are kept.',
            'PM2 runs two frontend and two backend instances in cluster mode, with reloads, backoff restarts and a memory limit.',
            'Nginx as reverse proxy with Let’s Encrypt HTTPS for the domain with and without www.',
          ],
        },
        {
          title: 'Secrets & Storage',
          bullets: [
            'Environment files encrypted with dotenvx; the keys live in a shared folder that each release links to.',
            'Uploaded photos and optimized variants live in a shared folder, so they survive every deploy.',
            'A diagnostics script shows the resolved configuration without exposing values.',
          ],
        },
        {
          title: 'Logs & Monitoring',
          chips: ['PM2 logs', 'Log rotation', 'Diagnostics script'],
        },
      ],
    },
    deliverables: {
      body: `A complete wholesale e-commerce platform: public site, customer area, admin panel with an AI assistant, catalog loading scripts and documented deploy infrastructure.`,
      groups: [
        {
          title: 'Public Site & Customers',
          bullets: [
            'Home with an editable hero, categories, FAQ and coverage map.',
            'Catalog and product detail pages.',
            'About, How to buy and Contact pages.',
            'Wholesale sign-up, login (including Google) and password recovery.',
            'Cart, checkout and payment result screens.',
            'Profile with orders and account security.',
          ],
        },
        {
          title: 'Admin Panel',
          bullets: [
            'Dashboard, products, categories with drag-and-drop ordering, orders with detail, coupons, statistics, transfer details and site content.',
            'AI assistant: conversations, leads, unanswered questions, knowledge base and settings.',
          ],
        },
        {
          title: 'Internal Tools',
          bullets: [
            'Catalog extraction from the supplier’s PDF, with photo mapping and optimization.',
            'Seed of the real catalog.',
            'Email previews and an end-to-end check of the shared cache.',
          ],
        },
        {
          title: 'Documentation',
          chips: ['README', 'VPS deploy', 'AI assistant', 'Payments', 'Google OAuth', 'Security', 'SEO'],
        },
      ],
    },
    screenshots: [
      '/img/img/bgv-web/bgv-13.webp',
      '/img/img/bgv-web/bgv-01.webp',
      '/img/img/bgv-web/bgv-02.webp',
      '/img/img/bgv-web/bgv-03.webp',
      '/img/img/bgv-web/bgv-04.webp',
      '/img/img/bgv-web/bgv-05.webp',
      '/img/img/bgv-web/bgv-06.webp',
      '/img/img/bgv-web/bgv-07.webp',
      '/img/img/bgv-web/bgv-08.webp',
      '/img/img/bgv-web/bgv-09.webp',
      '/img/img/bgv-web/bgv-10.webp',
      '/img/img/bgv-web/bgv-11.webp',
      '/img/img/bgv-web/bgv-12.webp',
      '/img/img/bgv-web/bgv-14.webp',
      '/img/img/bgv-web/bgv-15.webp',
      '/img/img/bgv-web/bgv-16.webp',
      '/img/img/bgv-web/bgv-17.webp',
      '/img/img/bgv-web/bgv-18.webp',
      '/img/img/bgv-web/bgv-19.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://www.bgvmayorista.com.ar',
  },
  {
    slug: 'bellum',
    role: 'Full-stack · Custom CMS',
    engagement: 'Client work',
    industry: 'HOA management',
    locations: [
      { flag: '🇺🇸', label: 'United States' },
    ],
    title: 'Bellum',
    subtitle: 'HOA Financial Management Platform',
    whatIs: `Bellum is a professional-grade platform built for HOA and condominium associations seeking to outsource their financial management, reporting, and back-office operations.

The platform serves as both a marketing site and a content-managed service hub, allowing boards and property managers to explore services, request proposals, and access detailed financial resources — all through a polished, animation-rich experience.

At its core sits a powerful admin panel that turns the entire website into a fully editable surface: every service page, blog post, hero image, FAQ, testimonial, pricing block, and proposal flow can be updated in real time from a secure dashboard, with changes committed straight to the repository — no database, no developer dependency, no downtime.

Features include a multi-variant service page system, a git-backed CMS with a full visual admin panel, a multi-step proposal flow, a blog engine, transactional email integration, and a Three.js-powered visual layer.`,
    problemSolved: `HOA boards are often overwhelmed by financial complexity — budgeting, collections, payables, homeowner communication — with limited tools to evaluate and onboard professional help. On top of that, the management firm itself usually has no easy way to keep its marketing site, service catalog, and proposal flow up to date without going back to a developer every time.

Bellum solves both sides: associations get a clear, segmented service catalog with multiple layout variants, allowing them to quickly understand offerings, compare services, and submit tailored proposals — all within a fast, SEO-optimized, and visually engaging experience. The Bellum team, in turn, gets a full administrative panel to manage every piece of content on the site — services, pricing, blog articles, FAQs, hero media, testimonials, and proposal templates — autonomously, with version control built in.`,
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'SCSS',
      'GSAP',
      'Three.js',
      'React Three Fiber',
      'Resend',
      'Node.js',
      'GitHub Contents API',
      'Vitest',
      'ESLint',
      'Vercel'
    ],
    learnings: [
      'Built a full-featured administration panel that lets the Bellum team edit every section of the site (services, pricing, blog, FAQs, hero media, testimonials, proposal flow, navigation) through a polished visual dashboard — no SQL, no CLI, no developer in the loop.',
      'Designed and built a git-backed CMS architecture powering the admin panel: local filesystem in development, GitHub Contents API commits in production (Vercel), enabling content editing without a traditional database and giving every change a full audit trail via git history.',
      'Implemented a multi-variant service page system (Variant A, B, C) driven by JSON configuration, allowing flexible layouts per service without route duplication — variants are switched from the admin panel with a single click.',
      'Built a rich animation layer using GSAP (scroll-triggered parallax, staggered entrance timelines, scrub-based fade effects) across all major sections, designed to feel premium without sacrificing performance.',
      'Integrated Three.js with React Three Fiber for particle-based 3D scene backgrounds with dynamic loading and progressive enhancement.',
      'Implemented hardened contact and proposal API routes with origin allowlists, honeypot fields, minimum submit timing, HTML escaping, and in-memory rate limiting.',
      'Transactional email system via Resend for contact submissions and proposal notifications, with branded templates fully editable from the admin panel.',
      'Full SEO implementation: dynamic sitemap, robots.txt, Open Graph metadata, FAQ JSON-LD, and Organization structured data — automatically regenerated whenever content changes through the admin.',
      'Mobile-first SCSS architecture with modular component design, fluid responsive typography, smooth crossfade hero carousel, and a consistent design system using custom variables and mixins — flawless from 320px phones to ultra-wide desktops.'
    ],
    screenshots: [
      '/img/img/bellum-web/bellum-portada-01.webp',
      '/img/img/bellum-web/bellum-portada-02.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-47-28.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-47-34.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-47-39.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-47-47.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-47-56.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-48-01.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-48-24.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-48-33.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-49-08.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-49-14.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-49-22.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-49-28.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-49-39.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-49-47.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-49-58.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-02.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-07.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-14.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-20.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-24.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-29.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-39.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-44.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-50-53.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-51-02.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-51-31.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-51-39.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-51-44.webp',
      '/img/img/bellum-web/Screenshot from 2026-05-12 19-51-49.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://bellumhoafinance.com/',
  },
  {
    slug: 'comply-dq',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Transportation • Compliance SaaS',
    locations: [
      { flag: '🇨🇦', label: 'Ontario, Canada' },
      { flag: '🇺🇸', label: 'United States' },
    ],
    title: 'Comply DQ',
    subtitle: 'Fleet Compliance & Document Intelligence Platform',
    whatIs: `Comply DQ is an enterprise-grade platform tailored for motor carriers and compliance teams that need to onboard, verify, and continuously manage driver documentation (CDL, medical certs, policies, and more) at scale.

The product combines role-aware workspaces, company-scoped data, and subscription-aware billing so operators can move from spreadsheets and legacy tools to a single source of truth with audit-friendly workflows.

Developed in partnership with a Canadian engineering team, Comply DQ represents one of the largest platforms in this portfolio: an enterprise SaaS built on multi-tenant architecture, with extensive operational tooling and B2B compliance requirements shaping every architectural decision.`,
    problemSolved: `Transportation and compliance programs often juggle fragmented files, inconsistent access control, and manual renewals — which increases risk and slows audits.

Comply DQ addresses this by centralizing driver profiles, document lifecycles, and company administration in a secure, multi-tenant architecture with clear separation between customer organizations and platform-level oversight.

The platform was developed alongside a senior team based in Canada, combining their domain expertise in US and Canadian transportation compliance with hands-on engineering to deliver a production system serving active fleet operations.`,
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Keycloak (OIDC)',
      'JWT',
      'Stripe',
      'AWS S3',
      'Ant Design',
      'MUI',
      'Radix UI',
      'REST APIs'
    ],
    learnings: [
      'Collaborated with a Canadian engineering team on one of the largest platforms in my portfolio — a real enterprise SaaS shipped to motor carriers and compliance teams operating across North America.',
      'Multi-tenant product model with tenant resolution, company types (e.g. D2C / MSP-style hierarchies), and role-based access for admins and operational users.',
      'End-to-end document workflows: document library, uploads, deduplication logic, and cloud-backed storage aligned with a modern API layer.',
      'Payments & monetization: Stripe integration for subscriptions and invoice-related flows, including webhook-driven server paths for reliable billing events.',
      'Auth at enterprise standards: Keycloak (OIDC) + credential flows, JWT access/refresh handling, and session hardening patterns suited to B2B SaaS.',
      'Data platform: PostgreSQL with Prisma for schema-safe access, plus controlled legacy migration tooling (CSV-driven pipelines, validation, and operational scripts) supporting production cutovers.',
      'Responsive, productized UI: Next.js App Router, Redux for complex client state, Ant Design / MUI / Radix-style component stacks, and layouts optimized for desktop dashboards + mobile-friendly operator tasks.',
      'Operational excellence: structured logging, tenant-aware API guards, and deployment-oriented configuration for staging/production parity.',
      'Pixel-perfect responsive design across the entire admin surface — looks impeccable from operator tablets on the road up to ultra-wide compliance dashboards.'
    ],
    architecture: {
      body: `Comply DQ enforces multi-tenancy at the data layer. Every query is scoped to a tenant and every API route validates that scope server-side, maintaining strict separation between customer organizations.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Next.js App Router frontend with Redux Toolkit managing operational client state.',
            'NestJS backend with Prisma over PostgreSQL, typed end to end.',
            'Multi-tenant model with tenant resolution and company-type hierarchies covering direct and managed-service structures.',
            'Role-based access separating platform-level oversight from customer-organization administrators and operators.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Driver onboarding and verification workflows for CDL, medical certificates, and policy documentation.',
            'Document library with upload handling, deduplication, and S3-backed storage.',
            'Expiry tracking and renewal workflows supporting regulatory compliance requirements.',
            'Operator dashboards optimized for desktop compliance review and tablet use in the field.',
          ],
        },
        {
          title: 'Authentication',
          body: 'Identity management follows enterprise standards to meet the requirements of B2B procurement and IT review.',
          chips: [
            'Keycloak (OIDC)',
            'JWT access/refresh',
            'Session hardening',
            'Tenant-aware API guards',
            'RBAC',
          ],
        },
      ],
    },
    payments: {
      body: `Subscription billing operates at the organization level, where plan changes occur mid-cycle and entitlement must remain synchronized with billing state across the platform.`,
      groups: [
        {
          title: 'Billing Architecture',
          body: 'Stripe serves as the authoritative source for subscription state, with platform entitlement derived from it.',
          bullets: [
            'Stripe subscriptions scoped per tenant, aligning billing boundaries with data boundaries.',
            'Webhook-driven lifecycle handling across creation, updates, successful payments, failed payments, and cancellation.',
            'Plan state enforced at the API guard level, applying entitlement changes server-side.',
          ],
        },
        {
          title: 'Operator Experience',
          bullets: [
            'Invoice and subscription status surfaced within the compliance workspace.',
            'Failed-payment states presented explicitly to support timely resolution.',
          ],
        },
        {
          title: 'Validation & Testing',
          bullets: [
            'Automated coverage focused on document lifecycle transitions, expiry calculations, and tenant isolation guards.',
            'Explicit testing of cross-tenant access boundaries.',
            'TypeScript with Prisma-generated types, surfacing schema changes at compile time across API and client.',
          ],
        },
      ],
    },
    infra: {
      body: `The platform replaced spreadsheets and legacy systems carriers had operated for years, making data migration a primary delivery requirement alongside the application itself.`,
      groups: [
        {
          title: 'Data Migration',
          bullets: [
            'CSV-driven pipelines transferring production customer records from legacy systems.',
            'Validation passes preceding load, surfacing malformed records for reconciliation.',
            'Operational scripts supporting repeatable cutovers with dry-run capability against staging.',
          ],
        },
        {
          title: 'Database',
          bullets: [
            'PostgreSQL with Prisma providing schema-safe access across a large operational surface.',
            'Migrations tracked in version control to keep schema evolution reviewable.',
            'Tenant scoping enforced in the data layer, maintaining isolation and audit traceability.',
          ],
        },
        {
          title: 'Operations',
          bullets: [
            'Structured logging across API layers supporting reproducible diagnostics against production data.',
            'Tenant-aware API guards enforced server-side on all routes.',
            'Deployment configuration maintaining parity between staging and production environments.',
          ],
          chips: ['AWS S3', 'Keycloak', 'Structured logging', 'Staging parity'],
        },
      ],
    },
    deliverables: {
      body: `Delivered as part of a senior engineering team serving motor carriers across North America, on a platform operating under active regulatory requirements.`,
      groups: [
        {
          title: 'Delivered',
          bullets: [
            'Driver onboarding and document verification workflows in production use.',
            'Multi-tenant administrative surface for carriers, including platform-level oversight tooling.',
            'Stripe-backed subscription billing integrated with feature entitlement.',
            'Legacy data migrations executed against production customer records.',
          ],
        },
        {
          title: 'Engagement Model',
          bullets: [
            'Collaborative development alongside a Canadian engineering team, combining transportation-compliance domain expertise with implementation.',
            'Code review and staged releases across staging and production environments.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/cdq-web/cdq-01.webp',
      '/img/img/cdq-web/cdq-02.webp',
      '/img/img/cdq-web/cdq-03.webp',
      '/img/img/cdq-web/cdq-04.webp',
      '/img/img/cdq-web/cdq-05.webp',
      '/img/img/cdq-web/cdq-06.webp',
      '/img/img/cdq-web/cdq-07.webp',
      '/img/img/cdq-web/cdq-08.webp',
      '/img/img/cdq-web/cdq-09.webp',
      '/img/img/cdq-web/cdq-10.webp',
      '/img/img/cdq-web/cdq-11.webp',
      '/img/img/cdq-web/cdq-12.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://my.complydq.com/',
  },
  {
    slug: 'globaly',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Immersive Collaboration • Virtual Workspace SaaS',
    locations: [
      { flag: '🇨🇦', label: 'Ontario, Canada' },
      { flag: '🌍', label: 'International (EN / FR / ES)' },
    ],
    title: 'Globaly',
    subtitle: 'Immersive 3D Website & Multilingual Content Site for a Collaboration Platform',
    whatIs: `The home is now an immersive 3D website: the visitor walks through a virtual office rendered in real time with Three.js — lighting baked in Blender, avatars that arrive, greet each other and talk with optional spatial audio, a camera driven by scroll, and on mobile the space is explored with a finger or by tilting the phone. Quality adapts to each device's GPU so it runs smoothly on any laptop.

Globaly is the public site for an immersive collaboration platform — digital spaces where distributed teams work, train and present together without being in the same place. The site is not the product: the product lives on separate domains. This is the commercial, editorial and discovery layer around it, explaining the proposition, segmenting by use case and company size, publishing pricing, sustaining a resource centre and capturing leads.

A visitor navigates 33 pages organized into a client-defined information architecture: the platform and its device compatibility, seven solution pages grouped into three families, three pages by company segment, an enterprise hub with trust centre and data residency, a five-plan pricing table rendered in USD or EUR depending on the visitor's country, four comparison pages against the incumbent categories, and a blog with search, category filtering and pagination fed from a shared headless CMS. Two forms — contact and newsletter — validate with Zod on the server and dispatch through Postmark, with confirmation to the sender and an internal notification. All content is translated into English, French and Spanish, with language negotiated by cookie rather than by URL prefix.

The collaboration is documented inside the code itself: comments systematically cite the client's strategy documents by section as justification for information-architecture and product decisions, and the repository includes a three-document SEO·AEO·GEO system with explicit anti-hallucination rules. Several sections are deliberately commented out rather than deleted, at the client's request: the pages still route and build, and reactivating one is uncommenting a line.`,
    problemSolved: `An immersive collaboration product competes against categories the buyer already knows and against an implicit objection: "I already have video calls." The real problem was not having a site, but having one that could sustain a positioning thesis page by page, in several languages, for several segments, and that would also be discoverable — not only by search engines, but by the answer engines that now mediate part of B2B research. On top of that: prices published in a single currency and hardcoded per language, showing dollars with a decimal point to a European reader and requiring eighteen strings to be edited to change one number.

The system resolves that with concrete decisions. Price is authored once in USD and converted and formatted at render time, so the SoftwareApplication JSON-LD and the visible table read the same constant and cannot drift apart. Currency is decided by a country resolved in middleware from any of four possible geo headers, normalized into an internal header that is deleted before being written so a client cannot spoof its own country. The i18n layer serves all three languages from the same URL with a deep merge over the English catalogue, so a page not yet translated falls back to readable English instead of printing a translation key path. And discovery is treated as engineering: the robots layer explicitly names seven crawlers including the major AI search agents, the sitemap stamps the real content-change date rather than the build date, and the structured-data layer emits Organization, WebSite, Article, BreadcrumbList, FAQPage and SoftwareApplication with offers.

It was built custom rather than on a site builder because half the value sits in things those tools do not provide: geo-sensitive pricing resolved server-side, a 1,689-key i18n catalogue with hierarchical fallback, JSON-LD derived from the same constants as the UI, security headers reasoned one by one, and a deploy pipeline on the studio's own infrastructure.`,
    techStack: [
      'TypeScript 5.9',
      'Next.js 16',
      'React 19',
      'Three.js (WebGL)',
      'Blender (modeling & light baking)',
      'GSAP',
      'Web Audio API (spatial audio)',
      'Tailwind CSS v4',
      'next-intl 4',
      'Strapi',
      'Axios',
      'Zod 4',
      'Postmark',
      'lucide-react',
      'next/font',
      'Google Analytics 4',
      'Docker',
      'Bitbucket Pipelines',
      'Cloudflare',
      'ESLint 9',
    ],
    learnings: [
      'Build-time versus runtime in Docker and Next.js: public environment variables are inlined into the bundle during the build, but the compose env file only reaches an already-running container. The real symptom was staging loading the production chat widget despite a correct env file. The fix was declaring build args in the Dockerfile, passing them through compose, and sourcing the env file in the shell before invoking the build — with the failure documented in comments across all three files.',
      'Internationalization without a URL prefix, with hierarchical fallback: serving three languages from the same URL and negotiating by cookie forced three chained decisions — neutralizing the Accept-Language header in middleware only when no cookie exists, deep-merging each locale over the master English catalogue so untranslated pages never print a key path, and emitting the document language attribute from the resolved locale because the URL no longer indicates it. Real coverage: 1,689 keys in English, 1,012 in French and Spanish.',
      'Geolocated pricing with a single source of truth: one USD price object feeds both the rendered table and the JSON-LD offers simultaneously, eliminating drift between what the user sees and what the crawler reads. The EUR rate is fixed and hand-set on purpose — a live feed would make a published price change between two page loads.',
      'Trust in geo headers treated as an attack surface: the middleware deletes the internal country header before writing it, because a client can send that header by hand and without the delete the spoofed value would reach the pricing table intact. It reads four provider headers in order of trust, validates the two-letter format, and falls back to USD when none is present.',
      'CMS resilience as a product requirement: the client has a 3-second timeout so it fails fast rather than hanging, discards placeholder tokens by pattern before sending them, and retries once without the authorization header on a 401 or 403 — because blog reads are public and an expired token should not empty the resources page. The retry is guarded against loops.',
      'SEO for answer engines, not only search engines: the robots layer explicitly allowlists the major AI search crawlers as a documented per-bot decision, with the note that robots.txt is only one of four checkpoints — the CDN, WAF, anti-bot layer and real HTTP response all have to agree. The sitemap stamps the real content-change date so the crawler is not told the entire site changes every day.',
      'A measured performance budget rather than a guessed one: the LCP element is server-rendered in the HTML, preloaded at high priority, served in WebP at 5.7 KB against 17 KB as PNG. The chat widget moved to lazy loading after real-user monitoring measured 1784 ms of INP on the hero CTA — a plain anchor that was not responding because the main thread was busy hydrating. Package-import optimization removed roughly 28 KB of unused icon JavaScript.',
      'A content security policy with its concessions written down: the site moved from a C grade to a full header set, and inline scripts are accepted with an explicit justification — the pre-paint theme script, the overlay critical CSS, the analytics config and the framework hydration payload — documenting that per-request nonces would force dynamic rendering on every page.',
      'Theme flash eliminated before first paint: an inline head script reads storage and applies the dark class to the document element before React mounts. System preference is deliberately not honoured — the default is always light, and only an explicit user choice moves the theme.',
      'Feature-parking as a delivery pattern: parked sections and competitor entries are commented with the reason and the reactivation criterion in the same comment, so the pages keep routing and building. A per-comparison verification date records when the facts were checked against the competitor’s own documentation, with the rule that it is bumped on re-verification rather than on edit.',
    ],
    architecture: {
      body: `A Next.js 16 App Router application rendered entirely on the server, with no database of its own. The central decision was to keep structural content in the repository — in typed i18n catalogues and TypeScript constants — and reserve the headless CMS strictly for high-cadence editorial content. That lets 33 pages be composed from a handful of section components parameterized by translation namespace, and lets navigation, pricing, the comparison matrix and the JSON-LD all derive from a single source in code, versioned and reviewable in a pull request.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Next.js 16 App Router with React Server Components; client components are limited to concrete interaction — menus, theme toggle, forms and scroll observers.',
            'A locale segment with middleware resolving language by cookie, with no prefix in the URL.',
            'Section pages built as reusable components parameterized by namespace, so a new solution page is a roughly 20-line file plus a translation block.',
            'Dynamic routes with static params for the comparison pages; article detail renders dynamically because it depends on the live CMS.',
            'Roughly 13,200 lines of TypeScript across 53 components and 33 pages.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Five pricing plans with currency resolved by geolocation on the server and formatted per locale.',
            'Blog with search, category filtering, pagination and incremental loading, served through an internal API proxy over the CMS.',
            'Four comparison pages generated from a typed catalogue carrying a fact-verification stamp.',
            'Contact and newsletter forms validated with Zod and dispatched through Postmark with a double send — confirmation to the user plus internal notification.',
            'Flash-free light and dark theming, a choreographed server-rendered intro overlay, a route progress indicator, and reduced-motion support honoured across 19 distinct style blocks.',
          ],
        },
        {
          title: 'Data Model',
          bullets: [
            'No database of its own — the data model is the contract with the CMS, typed in a dedicated module.',
            'A raw CMS article shape carrying author, category, tags, SEO fields, localizations and scheduling, mapped by an explicit function into an app-level post type.',
            'Multi-tenancy on the CMS side: the instance is shared across studio projects and every query filters by project slug. The site is a tenant, not the owner of the CMS.',
            'Environment separation: published articles are read in production and drafts outside it, derived from the environment flag.',
          ],
        },
        {
          title: 'Authentication',
          body: 'The site does not authenticate users: login is an outbound link to the product domain, and the primary call to action opens a demo room with no signup form in front of it. The only credential in the system is the CMS service token, and it is optional by design.',
          chips: [
            'No own auth',
            'External login',
            'Signup-free demo',
            'Optional CMS token',
            'No sessions',
            'No roles',
          ],
        },
      ],
    },
    infra: {
      body: `Deployed to the studio's own VPS over SSH behind Cloudflare rather than to a managed platform — a choice that conditions real code, since the middleware reads four possible geo headers precisely because it cannot assume a single provider's.`,
      groups: [
        {
          title: 'Containers & Build',
          bullets: [
            'Multi-stage Dockerfile on node:21-alpine with development and production targets, selected from the environment in compose.',
            'Healthcheck every 30 seconds with an initial grace period.',
            'Public environment variables declared as build args, because the framework inlines them at build time rather than reading them at runtime.',
            'The production build runs without cache deliberately.',
          ],
        },
        {
          title: 'CI/CD',
          bullets: [
            'Bitbucket Pipelines with four deployment environments pointing at three distinct hosts: production, production alpha, and two staging branches.',
            'Each step pipes a deploy script over SSH to the corresponding deployer account.',
            'No credentials in the repository — the deploy script receives its arguments from deployment variables and writes the environment file on the server at each deploy, removing the previous one.',
            'The analytics measurement ID is configured only in production, so staging deploys with an empty value and the analytics component renders nothing rather than measuring against the real property.',
          ],
        },
        {
          title: 'Host & Delivery',
          bullets: [
            'Non-production deploys automatically point at the development chat widget, derived from the environment flag rather than adding another pipeline argument.',
            'The deploy script prunes volumes, images and builder cache before each build, creates directories and fixes ownership idempotently, and hard-resets the checkout so it is deterministic.',
            'Hero media served immutable with versioned URLs; general assets get a day of freshness plus a week of stale-while-revalidate so a same-name replacement propagates on its own.',
            'Legacy URLs permanently redirected to the approved information architecture.',
          ],
        },
      ],
    },
    deliverables: {
      body: `A complete three-language marketing and content site delivered with its deploy infrastructure, its structured-data layer and its editorial content system connected.`,
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            '33 pages: home; platform and device compatibility; seven solution pages; three company-segment pages; enterprise, trust centre and data residency; integrations; pricing; a comparison hub with four competitor pages; a resources hub with article detail; guides, an ROI hub with two case calculators and a proof-of-value guide; research; about; contact; video; privacy and terms.',
            'Navigation with grouped menus, responsive overflow, mobile menu, language switcher in navbar and footer, section nav with scroll-spy, theme toggle, scroll-to-top and route progress.',
            'A Tailwind v4 design system with light and dark theme tokens, four self-hosted type families, and roughly 1,970 lines of animation and layout CSS with reduced-motion support.',
          ],
        },
        {
          title: 'Integrations',
          bullets: [
            'Headless CMS with an internal API proxy, typed mapping and graceful degradation to an empty state.',
            'Postmark transactional email with an explicit mock mode when the token is missing, logging instead of breaking in local and preview environments.',
            'Conditionally-mounted analytics, and a third-party chat widget in Shadow DOM with an environment-switchable host.',
          ],
        },
        {
          title: 'Documentation & Internal Tooling',
          bullets: [
            'A three-document SEO, answer-engine and generative-engine system covering doctrine, application and process, plus a prompt library, an application report and a schema audit.',
            'Explicit anti-hallucination rules and an evidence-tagging scheme distinguishing observed, inferred, assumed and recommended claims.',
            'Art-direction material including hero plate originals and layout candidates.',
            'The code itself functions as decision documentation: comments cite the client brief sections that justify each information-architecture, copy and call-to-action choice.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/globaly-web/globaly-3d.webp',
      '/img/img/globaly-web/globaly-01.webp',
      '/img/img/globaly-web/globaly-02.webp',
      '/img/img/globaly-web/globaly-03.webp',
      '/img/img/globaly-web/globaly-04.webp',
      '/img/img/globaly-web/globaly-05.webp',
      '/img/img/globaly-web/globaly-06.webp',
      '/img/img/globaly-web/globaly-07.webp',
      '/img/img/globaly-web/globaly-08.webp',
      '/img/img/globaly-web/globaly-09.webp',
      '/img/img/globaly-web/globaly-10.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://getglobaly.com',
  },
  {
    slug: 'red-lizard-studioz',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Marketing Technology • Agency SaaS',
    locations: [
      { flag: '🇨🇦', label: 'Ontario, Canada' },
    ],
    title: 'Red Lizard Studioz',
    subtitle: 'Multi-Tenant AI Content & Conversational Sales Platform',
    whatIs: `Red Lizard Studioz is a multi-tenant platform that a marketing agency operates on behalf of its client businesses. Each client is a tenant: it owns its own blog content, knowledge base, chat agents, brand identity, lead pipeline and — optionally — its own LLM provider and API key. Agency staff work across every tenant from one dashboard; a client logs into the same dashboard and sees only their own business.

Inside the platform, an operator generates SEO articles through a multi-stage writing pipeline (outline → draft → editorial review → revision → branded cover image → optional translation → scheduled publish), maintains a per-tenant knowledge base from uploaded PDFs and Word documents, and configures an embeddable chat widget that answers visitor questions from that knowledge and captures leads. Conversations feed back into the system: questions the assistant could not answer are scored by an importance judge and surfaced as blog ideas, closing the loop between what visitors ask and what gets written.

The control surface is unusually deep for this class of product. Rather than exposing a fixed set of toggles, the platform lets operators edit the system prompts that drive the blog writer, the image agent, the design agents and every chat agent — as layered blocks with a code default, a platform-wide override and a per-tenant override, each block labelled with where its current text came from. Agents are described by a scope/surface/skills taxonomy where "skills" are real server-side tools the model may call, authorized per call rather than promised in prose.`,
    problemSolved: `An agency running content marketing and web presence for many small businesses hits the same wall repeatedly: every client needs a steady stream of on-brand articles, a website that reflects their actual services, and something to catch the visitors those efforts bring in. Doing this by hand does not scale past a handful of clients, and generic AI writing tools produce copy that is fluent but wrong — inventing services the business does not sell, quoting prices nobody approved, and restating the same idea in every section.

The platform solves it by making the business's own knowledge the source of truth and enforcing that in code rather than in prompt wording. Every tenant's documents, services, FAQs and profile are chunked and embedded into a pgvector store where retrieval requires a non-empty tenant id as the last check before the query runs, and where documents default to secure visibility so the public widget can only ever reach rows explicitly marked public. AI-written articles are deliberately excluded from the factual passages the chatbot reasons over, so a hallucination in one post cannot become a fact the assistant repeats forever. Every chat reply is buffered in full and passed through a compliance verifier before the visitor sees a word of it.

The custom build is justified by exactly the parts an off-the-shelf tool cannot give: tenant-level LLM sovereignty — a client can bring their own provider and key across six providers — prompt-level editability with guardrail blocks that warn before being cleared, and a data model where a lead, a conversation, an article, a keyword and a knowledge document all belong to the same tenant entity and can be reasoned about together.`,
    techStack: [
      'TypeScript',
      'Next.js 15',
      'React 19',
      'Tailwind CSS 4',
      'Radix UI',
      'TanStack React Query 5',
      'Tiptap 3',
      'Node.js 20',
      'Strapi 5',
      'PostgreSQL 17',
      'pgvector',
      'OpenAI SDK',
      'AG-UI Protocol (SSE)',
      'Google OAuth',
      'JWT',
      'Postmark',
      'Docker',
      'Bitbucket Pipelines',
      'Linode',
      'Cloudflare',
    ],
    learnings: [
      'Multi-tenancy enforced at four independent layers: every content type carries a project relation; a tenant-guard service resolves a slug to a published project id as the single source of truth; the RAG retrieval function throws on a non-string tenant id before touching the database; and middleware resolves custom client domains to a tenant subtree so a business can run on its own domain without the app knowing about it.',
      'Prompt engineering as a first-class product surface: the blog writer’s prompt is decomposed into named blocks with a code default and two override layers (global, then tenant), resolved by precedence and labelled in the UI with their source. Blocks marked guardrail stay editable, but the UI warns before clearing one and reports a cleared guardrail back as a risk.',
      'Agent capability separated from agent prose: a skills catalogue defines tools in code (save_lead, find_articles, save_knowledge), each declaring which surfaces may offer it. The runtime re-filters by surface at the moment tools are handed to the model, because a stored skill list validated at save time must not be honoured after the surface changed.',
      'Provider-agnostic LLM layer with per-tenant sovereignty: six providers reached through one OpenAI-compatible code path, including Anthropic via its compatibility endpoint rather than a second SDK. A tenant’s provider only takes effect when it also supplies its own key, so a misconfigured provider degrades to the platform default instead of sending the wrong credential.',
      'Cross-model parameter normalization discovered through measurement: a utility maps max_tokens vs max_completion_tokens, strips unsupported temperature, and adds reasoning headroom for models that think before answering — after measuring that one provider spent ~630 reasoning tokens producing a 15-token line, so a 60-token cap returned an empty string and every tenant on that provider silently fell back to generic copy.',
      'Grounding defended in code, not prompt wording: context assembly classifies AI-written articles as linkable but not admissible as evidence about services, prices or guarantees; a compliance verifier reviews the full buffered draft before delivery and fails safe to a neutral reply on any parse error; an offerings whitelist does LLM-judged semantic matching against what the business actually sells.',
      'Content quality treated as a pipeline problem: articles are planned before they are written, with each outlined section required to introduce an idea no earlier section covered. A second cheap model grades the draft against disqualifying criteria (invented services, fabricated case studies, third-party pricing claims) and triggers one revision pass below a threshold score.',
      'Cost engineering as an architectural constraint: routing, verification and ice-breakers run on a cheap helper model that deliberately does not inherit the expensive chat model’s configuration; the router sees a clipped six-turn window rather than a whole transcript; and the design pipeline caches each stage against a content hash so unchanged research is not re-purchased.',
      'Two independent rate-limit ceilings on an endpoint that cannot be authenticated: the widget runs in the visitor’s browser with the tenant slug in the page source, so the chat endpoint is replayable by design. Per-visitor and per-tenant windows bound the two different failure modes — one abuser on one widget, versus a distributed run against the account.',
      'Failure isolation as a recurring discipline: image generation never fails an article; an optional design pipeline stage that throws is recorded as skipped and the pipeline continues; a per-locale translation failure no longer rolls back the successfully generated English post; and a prompt-config read that fails falls back to code defaults.',
    ],
    architecture: {
      body: `The platform is built as two deployed applications over a shared tenant model: a Strapi 5 backend that owns the data, the AI pipelines and 116 custom endpoints, and a Next.js 15 dashboard that is both the operator console and the public storefront renderer. The decisive choice was to treat Strapi as an application framework rather than a CMS — content types define the tenant-scoped data model, while the behaviour lives in roughly 25,000 lines of custom services covering generation, retrieval, agents, compliance and design.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Strapi 5 backend owning 39 content types and 116 custom REST endpoints, with two in-repo plugins.',
            'Next.js 15 App Router frontend serving the operator dashboard, public tenant storefronts, and 72 server-side API routes that proxy Strapi with per-route authorization.',
            'Authenticated same-origin proxy pattern plus a dedicated SSE proxy for streaming generation.',
            'AG-UI protocol over server-sent events for the agent runtime, so streaming, tool calls and lifecycle events follow a published contract.',
            'An embeddable widget mounted in Shadow DOM, served from the backend and installable on any external site with a one-line script tag.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Multi-stage article pipeline: outline, draft, editorial review, conditional revision, branded cover image and scheduled publish.',
            'Per-tenant RAG over uploaded documents, services, FAQs, business profile and ingested website URLs.',
            'Chat agents with per-call tool authorization, lead capture, and a safety net that rescues contact details the model failed to save.',
            'Knowledge-gap detection that turns unanswerable visitor questions into scored blog ideas.',
            'Multi-agent website design pipeline with per-stage caching, graceful degradation and live progress reporting.',
            'Conversational interviews that populate the business profile, including an invite-link flow for respondents without accounts.',
          ],
        },
        {
          title: 'Data Model',
          bullets: [
            'A project entity as the tenant root, related to articles, knowledge documents, keywords, leads, conversations, services, testimonials, FAQs, website pages and design records.',
            'Reusable components for per-tenant configuration: LLM config, compliance rules, widget config, theme, identity, contact, image agent and sales intelligence.',
            'Knowledge documents carrying a public/secure visibility enum that defaults to secure.',
            'Conversations modelled with intent, sentiment, outcome, unanswered questions and device attribution; leads with a full lifecycle including status, sub-status and generated summaries.',
            'Prompt overrides as first-class rows with scope and an optional project relation, where a null project means the global default.',
          ],
        },
        {
          title: 'Authentication',
          body: 'Identity spans agency staff working across every tenant and clients scoped to one business.',
          chips: [
            'Strapi JWT',
            'Google OAuth',
            'Role buckets',
            'Tenant assignment',
            'Internal shared secret',
            'Fail-closed policy',
            'Owner-only routes',
          ],
        },
      ],
    },
    infra: {
      body: `Both applications ship as Docker images built exclusively on CI runners and pulled by the servers — a policy adopted after an in-place build exhausted memory on a shared production host. Deployment is a Bitbucket pipeline that runs the test suite on every pull request and every branch push, builds against a registry-side BuildKit cache, and SSHes a deploy script to the target machine.`,
      groups: [
        {
          title: 'Hosting & Deploy',
          bullets: [
            'Linode host behind Cloudflare, with TLS terminating at the proxy and the app configured for proxy trust.',
            'Separate dev and production images from distinct Dockerfiles, pinned to different Node majors for documented dependency reasons.',
            'Next.js standalone output running as a non-root user, with post-deploy image pruning that keeps the newest three tags.',
          ],
        },
        {
          title: 'CI/CD',
          bullets: [
            'Tests run on every pull request and every branch push; a red suite blocks the build and the deploy.',
            'Backend suite is offline by design — no key, no database, no network — with model-calling tests opt-in behind a --live flag.',
            'Registry-cached BuildKit builds, commit-SHA and branch tags, and retry logic on registry push races.',
            'Branch-specific build arguments so each environment bakes its own backend URL, after a build-time constant once pointed a dev deploy at production.',
          ],
        },
        {
          title: 'Data & Storage',
          bullets: [
            'Two PostgreSQL 17 instances: the application database and a pgvector instance for embeddings, the latter not exposed to the host in production.',
            'SQL migrations for the vector schema, including the visibility column and a visibility-filtered similarity function.',
            'Connection pooling configured per environment; container logs rotated after an unbounded log reached hundreds of megabytes.',
          ],
        },
        {
          title: 'Operations',
          bullets: [
            'Three scheduled jobs: hourly article generation, five-minute scheduled publishing with a give-up guard, and a configurable daily digest with timezone support.',
            'Healthcheck on the frontend container, with memory limits and reservations on every service.',
            'Secrets supplied through CI variables and validated as non-empty before use, after an empty argument once shifted an entire positional list.',
          ],
        },
      ],
    },
    deliverables: {
      body: `Delivered as a working two-application system with an operator console, public tenant storefronts, an embeddable widget and the AI pipelines behind them.`,
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            'A 24-section operator dashboard spanning content, business, super-admin and beta areas.',
            'Design Studio: a full-window AI website design editor with brief, plan, canvas, sections, versions, competitors and references panels.',
            'Public tenant storefronts with per-tenant routing, custom domain support and incremental revalidation.',
            'Authentication flows: sign-in, sign-up, Google OAuth, forgot and reset password.',
            'A public interview flow answerable from an invite link with no account, excluded from search indexing.',
          ],
        },
        {
          title: 'Integrations',
          bullets: [
            'Six LLM providers behind one interface, with a connection test action in the dashboard.',
            'Postmark transactional email covering lead notifications, daily digests, password resets and interview invitations.',
            'News retrieval for content ideas, plus integration records for analytics, search console and scheduling with derived connection status.',
            'An embeddable chat widget installable on external, non-tenant websites.',
          ],
        },
        {
          title: 'Engineering Deliverables',
          bullets: [
            '111 test suites across both repositories, including a live-API suite for behaviour that offline stubs cannot verify.',
            'CI pipelines gating both applications, with deployment runbooks documented in-repo.',
            'A documented known-issues log recording root cause and verification for each resolved defect.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/redlizard-web/redlizard-01.webp',
      '/img/img/redlizard-web/redlizard-02.webp',
      '/img/img/redlizard-web/redlizard-03.webp',
      '/img/img/redlizard-web/redlizard-04.webp',
      '/img/img/redlizard-web/redlizard-05.webp',
      '/img/img/redlizard-web/redlizard-06.webp',
      '/img/img/redlizard-web/redlizard-07.webp',
      '/img/img/redlizard-web/redlizard-08.webp',
      '/img/img/redlizard-web/redlizard-09.webp',
      '/img/img/redlizard-web/redlizard-10.webp',
      '/img/img/redlizard-web/redlizard-11.webp',
      '/img/img/redlizard-web/redlizard-12.webp',
      '/img/img/redlizard-web/redlizard-13.webp',
      '/img/img/redlizard-web/redlizard-14.webp',
    ],
    githubLink: null as any,
    liveDemoLink: null as any,
  },
  {
    slug: 'comply-dq-site',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Transportation • Compliance SaaS',
    locations: [
      { flag: '🇺🇸', label: 'Kansas, United States' },
      { flag: '🇨🇦', label: 'Ontario, Canada' },
    ],
    title: 'ComplyDQ — Marketing Site',
    subtitle: 'DOT Compliance Marketing Site with Interactive Assessment Tools',
    whatIs: `ComplyDQ's public site is the marketing and lead-generation surface for a DOT Driver Qualification file management platform serving trucking companies, fleet safety managers and DOT compliance consultants. It is deliberately a presentation layer: the authenticated product lives on a separate subdomain and a separate codebase, and every conversion path on this site is an outbound link to it.

Visitors can read the feature set and a searchable 26-question FAQ library, browse a CMS-backed blog, and run three self-contained interactive tools: a DOT Audit Readiness Assessment that scores audit exposure across weighted questions and surfaces specific compliance gaps by tier; an ROI Calculator that models annual administrative cost, FTE-equivalent burden, payback period and net ROI; and a DQ File Checklist derived from 49 CFR Part 391 requirements with per-driver-type grouping. A live pricing calculator mirrors the platform's actual tiered model. All three tools compute entirely in the browser — nothing is submitted, stored or emailed.

The engineering weight of the project sits in delivery rather than application logic. The site runs self-hosted on Next.js 16 behind nginx and Cloudflare, deployed by a blue-green shell script with slot detection, asset-level validation, automatic rollback and Cloudflare cache pre-warming. A substantial share of the repository's documentation is a forensic record of production incidents, each written up with reproduction commands and the reasoning behind the fix.`,
    problemSolved: `The site migrated from a legacy WordPress install whose search index had been compromised by an SEO spam injection: hundreds of indexed posts of unrelated content in six languages, with only nine pages carrying real content worth preserving. The domain's search presence was actively working against the business.

The rebuild replaces that with a server-rendered Next.js site and treats index hygiene as a deploy-time concern. Rather than blanket-redirecting the old URLs, the migration distinguishes intent: the nine legitimate pages get 301s, while the spam URLs return 410 Gone — a deliberate choice, because a 301 would transfer the spam's accumulated reputation onto the new domain, and a 410 de-indexes faster than a 404 that Google retries. Because the spam posts lived at the domain root rather than under a prefix, prefix matching would have caught legitimate routes, so the exact slug list is generated from the pre-cutover sitemap into an nginx map. Indexability itself is derived from the build's own domain rather than the build mode, and the deploy script asserts it in both directions — production must be indexable, development must not — because a noindex in production produces no visible symptom and only surfaces weeks later as disappearance from search.

Building custom rather than using a site builder follows from two constraints visible in the code. The interactive tools encode domain logic — FMCSA penalty figures cited to their primary source, 49 CFR Part 391 document requirements, a risk-scoring model — and the pricing calculator must stay numerically identical to the platform's real billing, which it achieves by importing the same pricing constants the ROI tool uses. Second, the site is one tenant of a shared multi-client content platform: blog articles and the chat widget are both scoped by a tenant slug, which a hosted marketing product could not have integrated with.`,
    techStack: [
      'TypeScript 5',
      'Next.js 16',
      'React 19',
      'CSS Modules',
      'Strapi 5',
      'isomorphic-dompurify',
      'lucide-react',
      'Docker',
      'nginx',
      'Cloudflare',
      "Let's Encrypt",
      'Bitbucket Pipelines',
      'ESLint 9',
    ],
    learnings: [
      'Zero-downtime deploys on single-host infrastructure: blue-green slot rotation where the active slot is derived from the nginx upstream file — the actual source of truth, not assumed script state — validated on its own port before any traffic moves, with the old slot kept alive until after verification, making rollback the act of doing nothing.',
      'Deploy-time validation beyond the health check: an HTTP 200 on the document proved insufficient for the observed failure mode, so the script extracts a real CSS path from the served HTML and fetches it, confirming the build’s asset graph is complete before the swap — plus post-swap verification through nginx with retries, since an nginx reload is asynchronous and an immediate probe can still be answered by an old worker.',
      'Cache-correctness at the CDN boundary: Next serves static chunks as immutable with a one-year max-age despite those filenames not being content-addressed, so with CSS Modules a returning visitor’s cached CSS stops matching the new HTML and the page renders unstyled. Diagnosed by hash-comparing the same filename across two deployment IDs, then fixed in nginx — header order matters — scoped so genuinely hashed media keeps immutable.',
      'Systematic root-causing of an intermittent edge failure: a Cloudflare 520 rate on static assets reduced from roughly 42% to 0.4% across five independent causes — the deploy window, nginx’s default circuit breaker amplifying one timeout on a single-backend upstream, keepalive connections closed server-side, an HTTP/2 declaration inconsistent with sibling vhosts, and the Cloudflare SSL mode. Each step measured, with the residual documented and mitigated by post-deploy cache warming.',
      'Build-identity-driven client invalidation: the deployment ID is set from the commit SHA so Next appends a version query to assets and forces a full reload when a client’s HTML diverges from the server’s, instead of leaving it requesting chunks that no longer exist.',
      'Untrusted-HTML pipeline for AI-generated content: blog bodies are model-generated from client material, so they are sanitized server-side through DOMPurify with an explicit denylist as defense-in-depth, a hook that absolutizes CMS-relative image paths and drops images whose source cannot resolve, forced rel="noopener noreferrer" on external links, and hook deregistration afterward because DOMPurify hooks are module-global.',
      'Tenant isolation against a shared CMS: every query is filtered by a project slug — applied to the by-slug detail query as well as the list, specifically so another client’s article cannot be read by guessing a URL — with a normalization layer that absorbs the CMS’s inconsistent field casing so a rename is a one-function fix.',
      'Resilient ISR against an external dependency: the CMS client never throws — it returns null on any failure so a CMS outage degrades the blog to an empty state instead of breaking the build or the page, with static params catching and returning an empty list and posts published after the build rendering on demand.',
      'Data migration artifact handled in the ordering layer: the CMS overwrites the publish timestamp on import, so every article migrated from the old site collapsed to the migration date. The real date travels in a custom field, and because the API sorts nulls high, the effective-date fallback is resolved first and the list re-sorted in application code.',
      'Hydration-safe theming and derived time: the active theme lives in the DOM, written by a pre-paint inline script to prevent the dark-mode flash, and is read via useSyncExternalStore rather than mirrored into state in an effect — with hydration warnings scoped to the single node that legitimately diverges.',
      'Structured data constrained to what the page actually asserts: a shared graph with cross-referenced identifiers rather than repeated entities, external profile links deliberately omitted for want of confirmed sources, and postal address limited to region because no street address is published anywhere on the site.',
    ],
    architecture: {
      body: `A content-driven marketing site built almost entirely from React Server Components, where the central decision is that nearly every page is statically rendered with no runtime data dependency, and the only dynamic surface — the blog — is isolated behind a fail-soft ISR client. Interactivity is pushed to narrow, explicitly-bounded client leaves, so page shells, metadata and structured data stay server-rendered while calculators and toggles hydrate independently.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Next.js 16 App Router across 15 routes, all but the blog fully static at build time.',
            '14 client components scoped to interactive leaves; everything else is a Server Component.',
            'Blog index, post detail and sitemap share a 60-second ISR revalidation window.',
            'Content and domain data live in typed modules rather than inline in JSX.',
            'Standalone output so the runtime image ships only the dependencies it actually resolves.',
            'Single-source constants: pricing, penalty figures and navigation are defined once and imported by every consumer.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'DOT Audit Readiness Assessment with weighted scoring, exclusive multi-select handling, tiered results and gap surfacing at a defined threshold.',
            'ROI Calculator computing annual admin hours and cost, FTE equivalent, net ROI and payback in months — deliberately excluding fines to keep the output conservative.',
            'DQ File Checklist covering 49 CFR Part 391 items grouped by driver type with retention notes.',
            'Live pricing calculator sharing the platform’s real billing constants.',
            'Searchable 26-question FAQ library, all answers server-rendered.',
            'CMS-backed blog with featured posts, categories, authors and per-post noindex control.',
          ],
        },
        {
          title: 'Data Model',
          bullets: [
            'No database and no persistence in this repository; no auth, no API routes, no server actions.',
            'One external read-only source: Strapi 5 REST, queried without a token.',
            'Raw CMS shapes normalized to a view model so the UI never touches the API shape.',
            'Every query tenant-filtered by project slug — on detail as well as list, to prevent cross-tenant reads by URL guessing.',
            'Assessment, ROI and checklist state is ephemeral React state; nothing is submitted or stored.',
          ],
        },
        {
          title: 'SEO & Structured Data',
          chips: [
            'JSON-LD @graph',
            'Organization',
            'SoftwareApplication',
            'BlogPosting',
            'FAQPage',
            'BreadcrumbList',
            'Canonical',
            'OpenGraph',
            'Dynamic robots.txt',
            'ISR sitemap',
            '410 de-indexing',
          ],
        },
      ],
    },
    infra: {
      body: `Self-hosted on a shared VPS running roughly twenty sites, which drives most of the configuration: every resource that could collide between environments or neighbours — ports, compose project names, container names, nginx upstream blocks, server-block filenames — is namespaced explicitly, with the failure mode each collision produces documented at the point of the decision.`,
      groups: [
        {
          title: 'Deploy Pipeline',
          bullets: [
            'Bitbucket Pipelines: pull requests and main run install, build, type-check and lint.',
            'Production deploys are tag-triggered and gated on manual approval, so pushing a tag alone cannot ship.',
            'The verify step re-runs on the tag rather than trusting the branch’s earlier run, since a tag can point at any commit.',
            'Rollback is re-running the previous tag’s pipeline; each tag pins an exact commit.',
          ],
        },
        {
          title: 'Containers & Runtime',
          bullets: [
            'Multi-stage Docker build on node:22-alpine, running as a non-root user.',
            'Public environment variables passed as build args, since Next inlines them at build rather than reading them at runtime.',
            'Compose healthcheck via native fetch, with a start period excluded from retry counting.',
            'Slot and port injected by environment so both versions coexist during the swap.',
          ],
        },
        {
          title: 'nginx & Edge',
          bullets: [
            'Per-environment upstream fragments rewritten each deploy, with the circuit breaker disabled on a single-backend upstream and keepalive connections pooled.',
            'Apex to www redirect; HSTS, a per-origin CSP allowlist, frame and sniffing protections, and a Permissions-Policy denying 18 features.',
            'Security headers re-declared inside nested location blocks, because one header declaration in a block drops the parent’s.',
            'Legacy surface handled at the edge: 410 for the spam slug map and legacy WordPress paths, 301 for the nine legitimate pages.',
            'Post-deploy warming of up to 40 hashed assets, since cache keys are full-URL.',
          ],
        },
        {
          title: 'Configuration & Guardrails',
          bullets: [
            'Environment identity comes from the public site URL, not the build mode — both environments build in production mode.',
            'Deploy asserts indexability in both directions and warns loudly rather than aborting, since the fix lives in nginx rather than the build.',
            'Deploy re-verifies that chunk cache headers are not immutable, because that block lives in server config outside the repository.',
          ],
        },
      ],
    },
    deliverables: {
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            '15 routes: Home, Features, a Resources hub with three tool pages, Blog index and detail, Partners, About, Contact, FAQs, Privacy Policy, Terms of Service and a 404.',
            'Three interactive domain tools — assessment, ROI calculator and checklist — plus a live pricing calculator.',
            'Design system of roughly 45 components with token-based CSS Modules, light and dark theming, responsive layout, skip-link and reduced-motion support.',
          ],
        },
        {
          title: 'Integrations & SEO',
          bullets: [
            'Tenant-scoped Strapi client with server-side sanitization and graceful degradation.',
            'Full SEO and structured-data layer: per-page JSON-LD, dynamic robots, ISR sitemap, canonicals and social cards.',
          ],
        },
        {
          title: 'Infrastructure & Documentation',
          bullets: [
            'Migration assets: a sitemap-to-nginx generator for the de-indexing map, the redirect mapping table, and a written rationale for the approach.',
            'Infrastructure as code: Dockerfile, Compose, two nginx server blocks, two upstream fragments, the blue-green deploy script and the CI pipeline.',
            'A roughly 420-line operational README covering both environments, bring-up and teardown runbooks, one-time server prep, and incident post-mortems with reproduction commands.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/cdq-site-web/cdqsite-01.webp',
      '/img/img/cdq-site-web/cdqsite-02.webp',
      '/img/img/cdq-site-web/cdqsite-03.webp',
      '/img/img/cdq-site-web/cdqsite-04.webp',
      '/img/img/cdq-site-web/cdqsite-05.webp',
      '/img/img/cdq-site-web/cdqsite-06.webp',
      '/img/img/cdq-site-web/cdqsite-07.webp',
      '/img/img/cdq-site-web/cdqsite-08.webp',
      '/img/img/cdq-site-web/cdqsite-09.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://www.complydq.com',
  },
  {
    slug: 'bellum-property-management',
    role: 'Frontend Engineer · Design System & SEO',
    engagement: 'Client work',
    industry: 'Real estate • HOA & condominium management',
    duration: '10 weeks',
    year: '2026',
    locations: [
      { flag: '🇺🇸', label: 'Virginia, United States' },
    ],
    title: 'Bellum Property Management',
    subtitle: 'Corporate Website for an HOA Management Company',
    whatIs: `Bellum Property Management is the corporate website of a company that manages homeowners associations (HOAs) and condominiums across Richmond and Northern Virginia. It speaks to a specific audience, the members of association boards, and has one clear commercial goal: getting a board to request a management proposal.

Visitors can explore the services (financial management, full-service management, developer transition and consulting), review insurance coverage with the company's insurance partners, and read the 24/7 emergency protocol and a resource library for boards. At the center of the site is a new-client questionnaire with per-field validation that collects the community's details, number of units, service type and the requester's role on the board. From the navigation bar, users reach the client's external systems: the resident portal, the resale documents service and the company's financial management site.

The project started from an unusual situation: there was no source code, only the compiled production bundle. The work was to recover it, migrate it, audit it, redesign it completely and make it indexable, without taking the live site down.`,
    problemSolved: `The client had inherited a Create React App site that existed only as a build: a minified bundle and its source maps, served as-is from the root of the repository. The styles carried hidden defects (CSS variables that did not exist, CSS Modules rules leaking out and overriding the typography of the whole site, a fixed-position navbar that broke apart) and SEO was almost absent: all six routes shared the same title, the description was the framework default, there was no robots.txt, the sitemap returned the app's HTML, and any invented URL answered 200.

The solution was to rebuild the source from the source maps and move it onto Vite 5, which first required turning webpack-only inline require() calls into ESM imports so the app would render at all. An audit with targeted fixes followed, then a complete redesign on a custom design system with color tokens, fluid typography with clamp(), spacing and shadows. For SEO, the site gained per-route metadata through a dependency-free component, a real sitemap and robots.txt served as static files ahead of the single-page rewrite, ProfessionalService structured data and a noindex 404 page that ends soft 404s.

Before the redesign, a design exploration produced eight distinct directions plus two refined variants. The chosen one, "Cornerstone", is an editorial, surveyor's-studio aesthetic (Newsreader serif, IBM Plex Mono, a forest green and bronze palette) applied across every page.`,
    techStack: [
      'JavaScript (ESM)',
      'React 18',
      'React Router 6',
      'Vite 5',
      'CSS Modules',
      'Design tokens',
      'Formspree',
      'Google Fonts',
      'GeoJSON → SVG',
      'Schema.org JSON-LD',
      'Render',
      'Cloudflare',
    ],
    learnings: [
      'Recovering source code from production: the source was rebuilt from the source maps of the Create React App bundle and migrated to Vite. The most delicate case was converting inline require() calls inside template strings, a syntax only webpack resolved, into ESM imports, because under Vite they took down the entire render.',
      'Auditing inherited CSS: undefined CSS variables, unscoped tag selectors inside CSS Modules that overrode global styles, !important rules that inverted the responsive behaviour, and a hot-linked third-party image with licensing risk were found and fixed.',
      'A design system from scratch: tokens for the palette, a fluid type scale with clamp(), spacing and tracking, and base components (Button, Card, Section, Field, Badge) that replaced ad-hoc styles inside each component.',
      'Technical SEO in a single-page app without SSR: a PageMeta component updates title, description, canonical, Open Graph, Twitter and robots on every navigation, and unknown routes get noindex, follow and a canonical to the home page to avoid soft 404s.',
      'Working with the hosting layer: the /* → /index.html rewrite that React Router needs was swallowing the sitemap. Moving robots.txt and sitemap.xml to public/ serves them as real files ahead of the rewrite, with the correct content type.',
      'Consistent local signals: the JSON-LD areaServed declares only Virginia, because that is all the content supports; declaring coverage the site does not back up can work against it in local search.',
      'Accessible animation: a useReveal hook built on IntersectionObserver with three states (static, armed, shown) that respects prefers-reduced-motion. The animated counter keeps the final value in the DOM for screen readers, clients without JavaScript and screenshots.',
      'Accessible forms without libraries: a Field component wires label, hint and error to the control through aria-describedby and aria-invalid, focus moves to the first invalid field when validation fails, and submission stays a native POST to Formspree with duplicate-submit protection.',
      'Safari on iOS: single-column grids with 1fr took their min-content width in WebKit and overflowed at 390px. Switching them to minmax(0, 1fr) fixed it, and long lists reveal card by card instead of in a cascade.',
      'Illustration generated in code: the Virginia map is an SVG built from real longitude and latitude coordinates with a custom projection, showing both service areas and carrying an accessible title.',
    ],
    architecture: {
      body: `A React single-page app served as a static site. The content (navigation, contact details, hero, services, metrics, partners) lives in data modules separate from the presentation components, so copy and links can be edited without touching the UI, and pages are composed from sections on top of a shared UI layer.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'React Router with 6 public routes plus a catch-all 404, inside a shared layout.',
            'A ui/ layer with base components, form primitives and animation utilities.',
            'Content centralized in site, services and partners data modules.',
            'ScrollToTop and PageMeta as render-less components that react to route changes.',
            'A skip link to the main content for keyboard navigation.',
          ],
        },
        {
          title: 'Site Features',
          bullets: [
            'Home with hero, differentiators, animated metrics, services, sustainability section, coverage map, partners and call to action.',
            'New-client questionnaire with per-field validation.',
            'Services, insurance, 24/7 emergencies, resources and contact pages.',
            'Clearly marked external links to the resident portal, resale documents and the financial management site.',
          ],
        },
        {
          title: 'SEO',
          chips: ['Per-route meta', 'Canonical', 'Open Graph', 'JSON-LD', 'XML sitemap', 'robots.txt', 'Noindex 404'],
        },
        {
          title: 'Accessibility',
          chips: ['ARIA forms', 'Reduced motion', 'Skip link', 'SVG with title', 'Managed focus'],
        },
      ],
    },
    infra: {
      body: `Published as a static site on Render with automatic deploys on every push to main. The domain runs through Cloudflare, and www redirects to the main domain with a 301.`,
      groups: [
        {
          title: 'Deploy',
          bullets: [
            'Build with npm install and npm run build, publishing dist/. A configuration that kept serving the old bundle from the repository root was corrected, which is why production had not reflected changes.',
            'A /* → /index.html rewrite rule for client-side routing.',
            'SEO files served as real static files, ahead of the rewrite.',
            'Images converted to WebP to reduce page weight.',
          ],
        },
      ],
    },
    deliverables: {
      body: `A recovered, redesigned and indexable website, delivered without interrupting the live site.`,
      groups: [
        {
          title: 'Delivered',
          bullets: [
            'Source code recovered and migrated from Create React App to Vite.',
            'CSS and layout audit with the fixes applied.',
            'Design exploration with 10 directions.',
            'The "Cornerstone" design system: tokens, typography and base components.',
            'Complete redesign of the 7 views (home, services, insurance, emergencies, resources, contact and 404), plus the navbar, mobile menu and footer.',
            'Accessible proposal questionnaire integrated with Formspree.',
            'Technical SEO package: per-route metadata, sitemap, robots, JSON-LD and a real 404.',
            'Coverage map SVG generated from geographic data.',
            'Corrected deploy configuration on Render.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/bellumpm-web/bellumpm-01.webp',
      '/img/img/bellumpm-web/bellumpm-02.webp',
      '/img/img/bellumpm-web/bellumpm-03.webp',
      '/img/img/bellumpm-web/bellumpm-04.webp',
      '/img/img/bellumpm-web/bellumpm-05.webp',
      '/img/img/bellumpm-web/bellumpm-06.webp',
      '/img/img/bellumpm-web/bellumpm-07.webp',
      '/img/img/bellumpm-web/bellumpm-08.webp',
      '/img/img/bellumpm-web/bellumpm-09.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://bellumpm.com',
  },
  {
    slug: 'royal-parking-services',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Parking Management • Property Services',
    locations: [
      { flag: '🇨🇦', label: 'British Columbia, Canada' },
    ],
    title: 'Royal Parking Services',
    subtitle: 'Parking Enforcement Website & Client Permit Portal',
    whatIs: `Royal Parking Services is the public website and client portal for a British Columbia parking enforcement company that manages private lots for strata councils, retail plazas, commercial offices and medical clinics. The system serves two distinct audiences from one Next.js application: drivers who received a violation notice and need to pay it, and property managers who hold a service contract and need to administer their parking permits.

Drivers use a public four-step checkout to look up a notice by licence plate or notice number, review the violation alongside the photographed lot rules that were posted on site, select one or several outstanding notices, and pay by card. Contracted clients sign in to a separate dashboard where they issue parking permits with per-day time programs and multiple registered vehicles, search their permit register by plate, cancel permits, store payment cards through Stripe tokenization, and review their invoice history with links to Stripe-hosted receipts. The marketing surface around both flows covers services, resources, an article system, a contact form with a map, and a blog wired to a headless CMS.

The codebase is roughly 12,800 lines of TypeScript across 129 source files, built over about 182 commits by five contributors. The public payment flow and the client dashboard share one API client, one auth layer and one design system, which is what keeps a consumer-facing checkout and a B2B admin panel coherent inside a single deployment.`,
    problemSolved: `Private parking enforcement generates two problems at once. Drivers who receive a notice have no self-service way to see the evidence or pay, so every ticket turns into a phone call, a cheque, or a dispute — and disputes are expensive when the enforcement company cannot immediately show the driver the signage that was posted at the lot. Meanwhile property managers under contract have no visibility into their own permit register, so every permit issuance, renewal or cancellation runs through the enforcement company's staff by email.

The system resolves both through one application. The payment flow treats the driver as untrusted by design: the client sends only notice identifiers and a plate, never an amount, and the backend computes the charge and issues a Stripe PaymentIntent. The selection step resolves the amount through a documented fallback chain so a reduced notice in appeals shows the reduction rather than the stale stored figure, and it surfaces the lot rules with signage photos deduplicated by lot — the dispute-prevention evidence, shown before payment rather than after. The confirm endpoint is idempotent, which lets the same call serve both the in-place card path and the 3-D Secure redirect return page without double-recording.

Buying this off the shelf was not viable because the notice lifecycle is the company's own domain model, not a generic product. Notices carry twelve distinct statuses, and payability is a property of that lifecycle rather than a simple paid/unpaid flag — the frontend mirrors the backend's unpayable set as an explicit blacklist, encoding what cannot be paid instead of what can, so the two stay in agreement. Permits carry per-weekday time programs, validity periods and vehicle arrays tied to a company's contract terms. No generic payment page or SaaS admin panel models either of those.`,
    techStack: [
      'TypeScript 5',
      'Next.js 15',
      'React 19',
      'Tailwind CSS 3.4',
      'daisyUI 4',
      'Redux Toolkit 2.5',
      'react-hook-form 7',
      'Yup',
      'Axios',
      'Stripe',
      'Strapi',
      'Leaflet',
      'Headless UI',
      'JWT',
      'PM2',
      'nginx',
      'Bitbucket Pipelines',
    ],
    learnings: [
      'Server-authoritative payments over a public endpoint: the checkout sends only notice identifiers and a plate number; the amount is computed backend-side and returned as a Stripe client secret. The client never proposes a price, which removes the entire class of tampering attacks that a naive pay-this-amount endpoint invites.',
      'Dual-path 3-D Secure with an idempotent confirm: confirmation runs with redirect-if-required, so non-3DS cards resolve in place while 3DS cards bounce through a dedicated return route. Both paths converge on the same confirm endpoint, made safe by backend idempotency; the return page re-derives canonical status from Stripe rather than trusting the redirect status query parameter.',
      'Public routes inside an authenticated HTTP client: a single axios instance serves both surfaces, with a public-path allowlist gating both the bearer-token request interceptor and the 401-redirect response interceptor. Without that carve-out, an expired client-portal token in storage would have kicked anonymous drivers out of the checkout mid-payment.',
      'Domain status modelling driven by a real defect: the payable-notice filter is an explicit blacklist mirroring the backend’s own guard, carrying a comment documenting that a previous whitelist hid notices the backend would have accepted. Encoding what cannot be paid instead of what can made the frontend fail open in the correct direction.',
      'Dispute prevention as a product surface: the selection step groups each notice’s lot rules with signage photos by lot and deduplicates them, so a driver with four notices in one lot sees the posted rules once, before paying. The evidence that would otherwise surface during an appeal is moved to the top of the funnel.',
      'Amount resolution with a documented precedence chain preferring the backend’s rule-applied figure over the stored one, so time-limited reductions display what the driver will actually be charged rather than the face value of the ticket.',
      'Third-party widget suppression across client-side navigation: the CMS chat widget injects a persistent host node that survives App Router transitions, so simply not rendering the script tag on the payment route was insufficient. The component emits a scoped display rule keyed to the tenant attribute — recognising that a third-party script’s DOM outlives React’s tree.',
      'CMS integration with graceful degradation: articles are fetched with ISR and filtered by project slug for multi-project tenancy on a shared CMS; every failure path returns an empty result, and both the listing and static params fall back to committed local content, so a CMS outage degrades to static posts instead of a broken blog.',
      'Stripe integrated twice, deliberately differently: the public checkout uses the modern PaymentIntents and Payment Element flow with a card-only intent, keeping wallet prompts out of a one-off driver payment, while the portal’s saved cards use the tokenization API. Two integration styles in one application, each matched to its flow — anonymous one-shot payment versus stored credential on a B2B account.',
    ],
    architecture: {
      body: `The application is a single Next.js App Router deployment serving three audiences from one codebase, separated by route groups rather than by separate apps: a public marketing site and anonymous payment checkout, the credential flows on their own full-screen layout, and the authenticated client portal with its own sidebar shell. All three share one HTTP client, one Redux store and one Tailwind design system, with public-path carve-outs where the anonymous checkout must not inherit authenticated behaviour.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Next.js 15 App Router with three route groups: public, credentials and private dashboard.',
            'Server Components by default for marketing and article pages, with client components isolated to interactive surfaces.',
            'A single shared axios instance with request and response interceptors, plus a public-path allowlist so the anonymous checkout skips both token injection and 401 redirects.',
            'A four-step client-side checkout state machine held in one typed state object, with a separate 3-D Secure return route reconstructing state from URL parameters.',
            'Hybrid content: CMS with ISR for the blog, committed TypeScript modules for resources and service copy.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Public notice lookup by licence plate or notice number through a single unified search term.',
            'Multi-notice selection with live total and per-status payability filtering.',
            'Lot rule display with signage photography, deduplicated per lot.',
            'Permit issuance with per-weekday time programs and a dynamic vehicle array.',
            'Debounced server-side permit-number availability checking.',
            'Saved payment cards with default-card selection and hosted invoice receipts.',
            'Contact form with phone-number normalisation and a dynamically imported map.',
          ],
        },
        {
          title: 'Data Model',
          bullets: [
            'Notice — a twelve-value status lifecycle, four distinct amount fields, reduction expiry, repeat-offender flag, plus relations to officer, violation, lot, images and lot rules.',
            'Permit — type, validity period, holder, value, date range, parking lot relation, program schedule array and vehicle array.',
            'Company as the tenant root, carrying contract limits, pricing fields, billing period and admin profile.',
            'Invoice and PaymentMethod, Stripe-backed, with receipt URLs and card metadata.',
            'A consistent paginated envelope across list endpoints.',
          ],
        },
        {
          title: 'Authentication',
          chips: [
            'JWT Bearer',
            'Axios interceptors',
            '401 auto-logout',
            'Route guard',
            'Surface disambiguation',
            'Open-redirect sanitisation',
            'Forgot / reset password',
            'Public-path exemptions',
          ],
        },
      ],
    },
    payments: {
      body: `Two Stripe integrations coexist, each matched to its flow. The anonymous driver checkout uses PaymentIntents with the Payment Element; the authenticated portal stores cards through the tokenization API. Amount authority is entirely server-side in both.`,
      groups: [
        {
          title: 'Public Checkout',
          bullets: [
            'One-off payment against one or more outstanding violation notices — no subscriptions, no marketplace, no split payments.',
            'The create-intent endpoint receives notice identifiers and a plate number and no amount; the returned client secret mounts the Payment Element.',
            'The intent is pinned to card server-side, which suppresses wallet prompts and save-card offers — an intentional choice for an anonymous one-off payment.',
            'Currency is CAD, formatted for the en-CA locale, with the Stripe Elements locale pinned to prevent browser-language leakage into an English-only site.',
          ],
        },
        {
          title: 'Strong Customer Authentication',
          bullets: [
            'Confirmation runs with redirect-if-required: non-redirect payments resolve in place, redirect payments land on a dedicated return route.',
            'The return route retrieves the PaymentIntent to obtain canonical status rather than trusting the redirect status parameter.',
            'The confirm endpoint is idempotent by backend contract, so the synchronous and 3-D Secure return paths can both call it safely.',
            'Confirm re-validates notice identifiers and plate server-side, so parameters forwarded through the return URL are explicitly not a trust boundary.',
          ],
        },
        {
          title: 'Order States & Saved Cards',
          bullets: [
            'Order state is driven by the notice status lifecycle — new, partial payment and paid in full, plus reminder and appeal states.',
            'Three statuses are non-payable online and are filtered before selection.',
            'Outcome surface: confirmation number plus optional hosted receipt URL on both the in-place success step and the return page.',
            'Portal saved cards use tokenization against a card element, posting only the token — card numbers never reach the application backend.',
            'A custom Stripe appearance theme matched to the brand palette across both flows.',
          ],
        },
      ],
    },
    infra: {
      body: `Self-hosted on a Linux VPS behind PM2, deployed by Bitbucket Pipelines over SSH, with separate backend URLs, CMS credentials and Stripe keys per environment.`,
      groups: [
        {
          title: 'Hosting & Deploy',
          bullets: [
            'Node 20 process managed by PM2 serving the Next.js production server on a dedicated port.',
            'Bitbucket Pipelines, branch-triggered: main deploys production, develop deploys staging, each piping a deploy script over SSH to a deployer account.',
            'The deploy script regenerates the environment file from scratch per deploy, installs, builds with a raised heap limit, then restarts or starts under PM2.',
          ],
        },
        {
          title: 'Secrets & Configuration',
          bullets: [
            'All values come from Bitbucket deployment variables, with each validated as non-empty before being written.',
            'The script was refactored to pass variables by name through the SSH environment rather than positionally, after SSH argument flattening caused one empty value to shift every subsequent argument and silently corrupt the environment.',
            'The deploy-time environment flag distinguishes production from staging behaviour at runtime.',
          ],
        },
        {
          title: 'Delivery',
          bullets: [
            'Next.js image optimization with AVIF and WebP, and a remote-pattern allowlist restricted to the CMS upload host.',
            'A shared multi-project CMS instance, with this site scoping its queries by project slug.',
            'PM2 process logs plus a per-application deployment log directory.',
          ],
        },
      ],
    },
    deliverables: {
      groups: [
        {
          title: 'Public Site & Checkout',
          bullets: [
            'Marketing site: Home with animated stat counters and feature carousels, Services with anchor-linked sections, a dedicated mobile-pay page, About, Resources, Blog, article detail, Contact, Privacy Policy and Terms of Use.',
            'Public payment checkout: a four-step wizard plus a dedicated 3-D Secure return route, with evidence display, multi-notice selection and the Stripe Payment Element.',
          ],
        },
        {
          title: 'Client Portal',
          bullets: [
            'Sign-in, forgot-password and reset-password flows.',
            'Permit issuance form with programs and multi-vehicle registration.',
            'Permit register with plate search, detail, edit and cancel dialogs, plus vehicle-count statistics.',
            'Saved card management, invoice history with hosted receipts, and company settings.',
          ],
        },
        {
          title: 'Content & Design System',
          bullets: [
            'Five long-form resource articles and four blog posts authored as structured TypeScript data with a typed block model, rendered through one shared article component that also renders CMS-sourced HTML.',
            'A custom Tailwind token layer over daisyUI with reusable banner, FAQ, pagination and select primitives, a route-transition loader and a scroll-to-top control.',
            'Integrations delivered: Stripe across two flows, the CMS, a chat widget with per-route suppression, and an interactive map.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/royalparking-web/royalparking-01.webp',
      '/img/img/royalparking-web/royalparking-02.webp',
      '/img/img/royalparking-web/royalparking-03.webp',
      '/img/img/royalparking-web/royalparking-04.webp',
      '/img/img/royalparking-web/royalparking-05.webp',
      '/img/img/royalparking-web/royalparking-06.webp',
      '/img/img/royalparking-web/royalparking-07.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://devwebsite.royalparking.ca/',
  },
  {
    slug: 'sophie-callander',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Professional Services • Mediation',
    locations: [
      { flag: '🇨🇦', label: 'British Columbia, Canada' },
    ],
    title: 'Sophie Callander Consulting',
    subtitle: 'Multilingual Practice Website for a Mediator and Conflict Coach',
    whatIs: `Sophie Callander Consulting is the practice website of a lawyer, mediator, conflict management coach and Workplace Fairness Analyst based in British Columbia, Canada. It serves organizations and individuals dealing with workplace conflict who are evaluating a practitioner before making contact, a decision driven by trust and credibility. The site's job is to establish that credibility, explain four services — mediation, conflict management coaching, workplace fairness assessments and workplace restoration — and route qualified visitors into a booked introductory call.

The current version is a full visual redesign of the site. The home opens with a wide hero card where the portrait dissolves into the container, followed by a credentials strip, a trust statement, a landscape band, a numbered service list, a "Meet Me" section with career figures, an approach section in cards and a closing call to action. The header collapses into a floating pill on scroll, the FAQ runs in two columns with one answer open at a time, and every booking button leads to an external scheduler. An AI assistant answers visitor questions from a launcher in the corner of every page.

Every surface is published in seven languages — English, French, Spanish, Punjabi, Hindi, Simplified Chinese and Persian — with Persian rendering the entire layout right-to-left. Articles are written in English and published from a content platform without a deploy.`,
    problemSolved: `An independent practitioner competing on trust has the website as the main proof of credibility. The practice serves a multilingual population — workplace conflict in British Columbia frequently involves people whose first language is Punjabi, Hindi, Mandarin, Persian, Spanish or French — so the site has to reach those participants in their own language and still read as one consistent, calm brand.

The redesign raised the visual standard of the site while keeping the engineering underneath intact: seven locales typed against the English dictionary so a missing key fails the build, per-route metadata resolving canonical, hreflang and structured data, and a server-first rendering model where only a handful of components run on the client. Every copy change requested by the practice was applied across the seven languages in the same commit.

Content that changes often moved to a multi-tenant content and chat platform: articles and the AI assistant are both identified by a tenant key, so the practice publishes posts and tunes the assistant from a dashboard while the marketing copy stays under version control. Because posts exist only in English, each one declares its English URL as canonical and stays out of the language alternates, so search engines never index a page in a language it was not written in.`,
    techStack: [
      'TypeScript 5',
      'Next.js 16',
      'React 19',
      'SCSS Modules',
      'next/font',
      'next/image',
      'Custom i18n (7 locales, RTL)',
      'JSON-LD',
      'Headless content API',
      'AI chat widget',
      'lucide-react',
      'Google Analytics 4',
      'Docker',
      'nginx',
      "Let's Encrypt",
      'Bitbucket Pipelines',
      'Linode',
      'Cloudflare',
    ],
    learnings: [
      'A redesign applied across seven languages at once: new home sections, header, FAQ and footer shipped with their copy in English, French, Spanish, Punjabi, Hindi, Chinese and Persian, and the typed dictionaries made the build fail until every locale had every new key.',
      'A hero blend built from the photo itself: the sharp portrait turns transparent towards the text while a tiny, heavily blurred copy of the same image tints the container behind it, so the colors continue without a painted overlay or a grey halo — and the background copy weighs a couple of kilobytes.',
      'A header with two states driven by one scroll listener: a wide transparent bar at the top of the page that collapses into a frosted floating pill on scroll, starting as a pill on the pages that open over a full-bleed photo.',
      'Native elements before JavaScript: the FAQ is built on details elements sharing one name, so the browser keeps a single answer open, announces state to screen readers and works with scripts disabled.',
      'Metadata resolved per route: canonical, seven hreflang alternates plus x-default and the social URL come from a helper each page calls with its own path. English-only articles declare the English URL as canonical and leave the alternates out.',
      'Content split by how often it changes: durable copy lives in typed dictionaries compiled into the build, while articles and the AI assistant come from a multi-tenant platform filtered by a tenant key, behind a mapping layer so the UI never depends on the API shape.',
      'A font stack fixed at the token level: a CSS variable without a fallback was invalidating the whole declaration and rendering the site in the browser default serif; adding the fallback restored the intended typography in every locale.',
      'A content security policy that keeps static prerendering: inline scripts are accepted as a documented trade-off, and the origin allowlist — extended for the chat widget and analytics only when configured — blocks any injected third-party script.',
      'A dev branch that deploys only to the staging host, so every round of client feedback is reviewed on a noindex copy of the site before reaching production.',
    ],
    architecture: {
      body: `A server-rendered, statically prerendered Next.js 16 App Router application built around a single localized route tree serving seven locales. Almost nothing runs on the client: dictionaries, content assembly, structured data and metadata all resolve on the server, and only five components ship as client code — the header, the language switcher, the reveal animation, the portrait strip and the service index. Durable copy lives in typed TypeScript dictionaries; articles and the AI assistant come from a multi-tenant platform identified by a tenant key.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'A single localized route tree with static params emitting one static variant per locale.',
            'Default locale served without a prefix through an internal rewrite, so English and localized routes share one implementation.',
            'Server shell and client island pattern: the header resolves locale, navigation and labels on the server and passes resolved props to its interactive child.',
            'Home composed from presentational sections — hero, credentials strip, statement, band, service list, Meet Me, approach and call to action — with SCSS Modules per component and no UI framework.',
            'Retired routes kept reachable: the former Reflections page redirects permanently to the blog in every locale.',
          ],
        },
        {
          title: 'Internationalization',
          bullets: [
            'Seven locales with language tag, social locale, formatting locale and writing direction in one metadata record.',
            'Persian switches the document to right-to-left, carried through CSS logical properties.',
            'English dictionary as the type source of truth; the six other locales are typed against it and checked in CI before the build.',
            'Per-script fonts for Devanagari, Gurmukhi and Arabic script, with Source Serif 4 and Source Sans 3 for Latin locales.',
            'The language switcher renders real anchors with language and direction attributes, working without JavaScript.',
          ],
        },
        {
          title: 'Content & Assistant',
          bullets: [
            'Articles read from a headless API with a Strapi-compatible shape, filtered by the practice tenant key.',
            'A mapping layer converts every response into site-owned types; reading time and related posts are derived on the server.',
            'Key takeaways are detected in the article body, shown in their own box and removed from the text so they never repeat.',
            'An AI assistant widget mounted in Shadow DOM with the same tenant, loading its branding from the platform dashboard.',
            'Content failures degrade to an empty list, so an outage affects the blog and leaves the rest of the site intact.',
          ],
        },
        {
          title: 'SEO & Answer-Engine Layer',
          chips: [
            'hreflang × 7 + x-default',
            'Per-route canonical',
            'JSON-LD @graph',
            'ProfessionalService',
            'areaServed',
            'FAQPage',
            'BreadcrumbList',
            'Article',
            'Generated sitemap',
            'Generated robots',
            'llms.txt route',
          ],
        },
      ],
    },
    infra: {
      body: `Deployed as a self-hosted Docker container behind nginx on a Linode VPS, with development and production as two independent clones of the same repository on the same machine. Both are parameterized through environment variables, and a dedicated dev branch lets new design rounds go live on the staging host before they reach production.`,
      groups: [
        {
          title: 'Containers & Build',
          bullets: [
            'Three-stage Dockerfile on node:22-alpine, running as a non-root user.',
            'Standalone output so the runtime image ships only the dependencies actually used.',
            'Compose healthcheck polling the app with a start period.',
            'The public site URL is passed as a build argument because it signs canonicals, hreflang and the sitemap at compile time.',
          ],
        },
        {
          title: 'CI/CD',
          bullets: [
            'Bitbucket Pipelines with install, type-check, lint and build as the verification gate, also on pull requests.',
            'The dev branch deploys only to the staging host for client review.',
            'A push to main deploys to staging and then to production through a remote script that resets to origin, rebuilds, restarts and prunes old images.',
            'The deploy script resolves the repository host from SSH remotes and config aliases, so server clones keep working when the Git host changes.',
          ],
        },
        {
          title: 'Environments & Edge',
          bullets: [
            'Staging sends a noindex robots header from nginx so it never competes with production in search.',
            'nginx terminates TLS and forces HTTPS and the apex domain with permanent redirects.',
            'A Cloudflare real-IP snippet restores visitor IPs from published ranges, ready for enabling the proxy.',
            'Analytics mounts only when a measurement ID is configured; without one, the site loads nothing from the provider and sets no cookie.',
          ],
        },
      ],
    },
    deliverables: {
      body: `A complete redesign of the seven-language practice site, delivered with its staging workflow, deployment pipeline and server configuration.`,
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            'Home, Services, About, FAQ, Contact, Blog index and Blog detail — seven route types across seven locales.',
            'Hero with blended portrait and credentials card, credentials strip, trust statement, numbered service list, Meet Me with career figures, approach cards linking to each service and a closing call to action.',
            'Header that collapses into a floating pill, mobile menu in a card, language switcher and booking button.',
            'About page with a journey timeline, credentials and new photography; two-column FAQ; contact page with email, phone and booking link.',
            'Blog with reading time, key-takeaways box and related posts.',
          ],
        },
        {
          title: 'Integrations',
          bullets: [
            'Multi-tenant content platform for articles, published without a deploy.',
            'AI assistant widget answering visitor questions on every page.',
            'External booking scheduler on every introductory-call button.',
            'Google Analytics 4, mounted only when configured.',
          ],
        },
        {
          title: 'Infrastructure & Documentation',
          bullets: [
            'Dockerfile, Compose file, remote deploy script and CI pipeline with separate dev and main flows.',
            'nginx server blocks for staging and production plus the Cloudflare real-IP snippet.',
            'A written SEO and answer-engine audit and a runbook for enabling the Cloudflare proxy.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/sophie-web-v2/sophie-01.webp',
      '/img/img/sophie-web-v2/sophie-02.webp',
      '/img/img/sophie-web-v2/sophie-03.webp',
      '/img/img/sophie-web-v2/sophie-04.webp',
      '/img/img/sophie-web-v2/sophie-05.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://dev.sophiecallander.com',
  },
  {
    slug: 'grupo-el-triunfo',
    role: 'Full-stack · Corporate site',
    engagement: 'Client work',
    industry: 'Agribusiness',
    locations: [
      { flag: '🇦🇷', label: 'Cordoba, Argentina' },
    ],
    title: 'Grupo El Triunfo',
    subtitle: 'Corporate Agribusiness Platform',
    whatIs: `Grupo El Triunfo is the corporate website of an agribusiness group founded in 1988 in Oncativo, Córdoba, Argentina.

The site presents six business units — Grain Storage, Logistics, Agronomy, Bonsmara Cattle, Shell Fuel, and the Shop (bar and café) — with their services, history, and brand identity, built on the group's new logo and Poppins typography.

Features include a full-viewport video hero with direct links to each unit, service pages with a hero, a "What we offer" intro and a bento layout of photos and text, a sub-navbar to move between units, a vertical company timeline, a weather forecast for Oncativo in the header, a link to the client account portal, a contact page with form and embedded map, scroll-triggered reveal animations, and a fully responsive mobile-first design.`,
    problemSolved: `Grupo El Triunfo needed a digital presence that reflects the scale and professionalism of a multi-unit agribusiness group, while keeping the warmth and proximity of a family-founded company.

The website solves this by unifying six distinct business units under the group's new brand, with a dedicated page for each service and a design language rooted in rural Argentina's aesthetic — professional yet approachable.`,
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'SCSS Modules',
      'GSAP',
      'ScrollTrigger',
      'Radix UI',
      'Lucide React',
      'Next.js App Router',
      'Open-Meteo API'
    ],
    learnings: [
      'Designed and implemented a scalable component architecture organized by domain (home, empresa, servicios, layout, UI primitives), with co-located SCSS modules per component.',
      'Built dynamic service detail pages using Next.js App Router with [slug] routing, featuring a left-aligned hero with subtitle and call to action, a "What we offer" intro, a bento body that alternates photos and text, and a sub-navbar synced with the main header.',
      'Rolled out the new brand: El Triunfo logos in color, white and bicolor versions as a reusable BrandLogo component, Poppins for titles and navigation, and a navbar that sits transparent over photos and turns solid on scroll.',
      'Developed a comprehensive design token system (colors, typography, spacing, shadows, breakpoints) in SCSS, with every business unit unified under the brand green.',
      'Full-viewport video hero with GSAP entrance animations, loading spinner fallback, and a strip of direct links to the six business units.',
      'Created a reusable UI component library built on Radix UI primitives (Accordion, Dialog, Alert, Checkbox, Progress, etc.) with custom SCSS styling.',
      'Company page with a vertical history timeline from 1988 to today, plus mission, vision and strengths.',
      'Header weather widget with current conditions and a 7-day forecast for Oncativo, powered by the Open-Meteo API.',
      'Pixel-perfect responsive mobile-first layout with custom breakpoints, fluid typography, and optimized image delivery via Next.js <Image> — looks impeccable on every device, from small phones to 4K monitors.',
      'Contact page with phone and email in the header, a single info panel, a contact form, and Google Maps embed integration.'
    ],
    screenshots: [
      '/img/img/eltriunfo-web/eltriunfo-01.webp',
      '/img/img/eltriunfo-web/eltriunfo-02.webp',
      '/img/img/eltriunfo-web/eltriunfo-03.webp',
      '/img/img/eltriunfo-web/eltriunfo-04.webp',
      '/img/img/eltriunfo-web/eltriunfo-05.webp',
      '/img/img/eltriunfo-web/eltriunfo-06.webp',
      '/img/img/eltriunfo-web/eltriunfo-07.webp',
      '/img/img/eltriunfo-web/eltriunfo-08.webp',
      '/img/img/eltriunfo-web/eltriunfo-09.webp',
      '/img/img/eltriunfo-web/eltriunfo-10.webp',
      '/img/img/eltriunfo-web/eltriunfo-11.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://el-triunfo.vercel.app/',
  },
  {
    slug: 'home-trades-online',
    role: 'Full-stack · SaaS',
    engagement: 'Client work',
    industry: 'Construction & trades',
    locations: [
      { flag: '🇺🇸', label: 'California, United States' },
    ],
    title: 'Home Trades Online',
    subtitle: 'Contractor Proposal Platform (SaaS)',
    whatIs: `Home Trades Online is a mobile-first SaaS platform that empowers contractors and tradespeople to generate AI-powered professional proposals in under 30 seconds. The platform bridges the gap between contractors working on job sites and the administrative work of creating, sending, and managing client proposals.

Features include AI-generated proposals with line items and pricing, public proposal sharing via unique links, digital signature capture, multi-tenant business management with role-based access control, magic link authentication for subcontractors, internationalization (English/Spanish), and a referral/invite system.`,
    problemSolved: `Contractors spend hours creating proposals manually, often losing jobs because they can't respond fast enough. Existing tools are desktop-oriented and complex, ignoring the reality that tradespeople work on dusty job sites, often one-handed, with spotty cellular connections.

Home Trades Online solves this by enabling contractors to describe a job in plain language and receive a complete, professional proposal with scope of work, itemized pricing, and terms — ready to send to the client in seconds.`,
    techStack: [
      'Django 5.2',
      'Django REST Framework',
      'PostgreSQL 15',
      'HTMX',
      'Alpine.js',
      'Tailwind CSS',
      'Docker',
      'Gunicorn',
      'Nginx',
      'Playwright',
      'GitHub Actions',
      'Google Cloud Platform'
    ],
    learnings: [
      'Designed and implemented a multi-tenant architecture with 6-layer defense-in-depth RBAC (BusinessScopedManager, middleware, decorators, service-level checks) ensuring strict data isolation between businesses.',
      'Built an AI proposal generation engine that converts natural language job descriptions into structured proposals with line items, pricing, scope of work, and terms.',
      'Developed a public proposal sharing system with unique token-based URLs, branded email delivery, client viewing tracking, and digital signature capture (signature_pad).',
      'Implemented a hybrid authentication system: session-based login for business owners, magic link (JWT) authentication for subcontractors, and shadow user profiles for invited collaborators.',
      'Full internationalization infrastructure with URL-prefix routing, country-aware currency formatting, and complete Argentine Spanish translation — enabling near-zero-effort expansion to 9+ countries.',
      'Pixel-perfect mobile-first UX engineered for outdoor and job-site conditions: 48px+ touch targets, high-contrast design, true one-handed operation, glove-friendly inputs, and streaming proposal generation with progressive skeleton loading — flawless from small phones to large tablets.',
      'Production deployment pipeline with Docker Compose, Gunicorn, Nginx reverse proxy, Let\'s Encrypt SSL, and GitHub Actions CI (unit tests + Playwright E2E).'
    ],
    screenshots: [
      '/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-28-21.webp',
      '/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-28-32.webp',
      '/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-28-37.webp',
      '/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-28-47.webp',
      '/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-28-58.webp',
      '/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-29-41.webp',
      '/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-30-07.webp',
    ],
    githubLink: null as any,
    liveDemoLink: null as any,
  },
  {
    slug: 'salesforpro',
    role: 'Frontend · Product landing',
    engagement: 'Client work',
    industry: 'Construction & trades',
    locations: [
      { flag: '🇺🇸', label: 'California, United States' },
    ],
    title: 'Home Trades Online Landing',
    subtitle: 'Marketing Landing Page & Website',
    whatIs: `SalesForPro is the public-facing marketing website for Home Trades Online, designed to convert visiting contractors into users through an interactive product demo experience.

The site features a cinematic page intro animation, a multi-step interactive hero that lets visitors try the AI proposal generator before signing up, scroll-triggered content sections, and a fully bilingual experience (English/Spanish). Built as a server-rendered marketing site with rich client-side animations, dark mode support, and a mobile-first responsive design.`,
    problemSolved: `SaaS landing pages for contractor tools are typically static and generic, failing to communicate the product's value quickly. Contractors are skeptical and need to see the tool in action before committing.

SalesForPro solves this by embedding a live product demo directly into the hero section — visitors can select their trade, enter their location, and generate a real AI proposal without signing up, turning the landing page itself into a conversion tool.`,
    techStack: [
      'Django Templates',
      'Tailwind CSS',
      'GSAP',
      'ScrollTrigger',
      'Alpine.js',
      'CSS Animations',
      'SVG (inline, animated)',
      'Django i18n'
    ],
    learnings: [
      'Designed and built a cinematic page intro with layered circle-reveal animations using CSS @property for smooth radius transitions, creating a branded first impression.',
      'Developed a multi-step interactive hero card with animated gradient border (conic-gradient rotation), shimmer effects on step transitions, dot-pattern backgrounds, and progress bar with pulse glow.',
      'Implemented GSAP-powered scroll animations: word-by-word subtitle reveals, staggered left/right card entries with ScrollTrigger, and SVG path-draw connectors with traveling dot animations between "How It Works" steps.',
      'Built full dark mode support with a consistent color palette across all sections (hero, how-it-works, testimonials, CTA, footer), including adapted SVG connector colors and card shadows.',
      'Built a flawlessly responsive, mobile-first design that scales beautifully from 320px phones up to ultra-wide desktops: vertical connectors on small screens, horizontal wave SVG dividers between sections, sticky navbar with scroll-aware shadow, and 48px+ touch targets across every interactive element.',
      'Integrated Django i18n with {% trans %} tags across all marketing content for seamless English/Spanish switching via URL prefix routing (/ar/).',
      'Implemented accessibility best practices: prefers-reduced-motion media query disabling all animations, ARIA labels, semantic HTML, visible focus rings, and aria-live regions for loading states.',
      'CTA shimmer effect with CSS-only animated gradient sweep, wave dividers using inline SVG paths, and skeleton loading states with shimmer animation for the proposal generation preview.'
    ],
    screenshots: [
      '/img/img/HomeWeb-web/Screenshot from 2026-05-12 19-26-22.webp',
      '/img/img/HomeWeb-web/Screenshot from 2026-05-12 19-27-20.webp',
      '/img/img/HomeWeb-web/Screenshot from 2026-05-12 19-27-34.webp',
      '/img/img/HomeWeb-web/Screenshot from 2026-05-12 19-27-41.webp',
    ],
    githubLink: null as any,
    liveDemoLink: null as any,
  },
  {
    slug: 'starton',
    role: 'Full-stack',
    engagement: 'Own product',
    industry: 'Tech recruiting',
    locations: [
      { flag: '🇨🇱', label: 'Santiago, Chile' },
    ],
    title: 'StartOn ',
    subtitle: 'Talent-Startup Connection Platform',
    whatIs: `
      StartOn is an innovative platform that connects developers, designers, and technology professionals with companies and startups seeking exceptional talent.
      The platform democratizes access to quality job opportunities, facilitating professional growth and the development of innovative companies.
      Features include differentiated role-based dashboards, internal messaging system, founder networking, blogs, advanced filters, and responsive panels.
    `,
    problemSolved: `
      The technology sector lacks reliable platforms that efficiently connect emerging talent with startups and companies.
      StartOn solves this problem by enabling students, founders, and companies to meet in a segmented, secure, and fast manner, fostering collaboration and professional growth.
    `,
    techStack: [
      'Next.js 15.4.2',
      'React 19.1.0',
      'TypeScript',
      'SCSS Modules',
      'Lucide React',
      'Node.js',
      'Express',
      'PostgreSQL (Supabase)',
      'Google OAuth 2.0',
      'JWT'
    ],
    learnings: [
      'Implemented a multi-role system (students, founders, recruiters, startup workers) with differentiated authorization.',
      'Google OAuth 2.0 and advanced JWT handling with automatic refresh.',
      'Backend development in Supabase Edge Functions for efficiency and scalability.',
      'Modular UI/UX component design with SCSS and reusable architecture in Next.js.',
      'Persistent private messaging system and advanced filters by city, technology, and company type.',
      'UX/UI optimization: mobile-first, smooth animations, scalable typography, and consistent color palette.',
      'Implementation of blogs, service pages, and founder networking system.'
    ],
    screenshots: [
      '/img/img/StartOn/StartA.webp',
      '/img/img/StartOn/startb.webp',
      '/img/img/StartOn/startd.webp',
      '/img/img/StartOn/startj.webp',
      '/img/img/StartOn/starto.webp',
      '/img/img/StartOn/Starttttt.webp',
    ],
    videoUrl: '/videos/Start On.mp4',
    githubLink: 'https://github.com/Fransei29/StartOn',
    liveDemoLink: 'https://www.starton.it.com/',
  },
  {
    slug: 'mi-agenda',
    role: 'Full-stack · Payments & integrations',
    engagement: 'Client work',
    industry: 'Appointment-based services',
    locations: [
      { flag: '🇦🇷', label: 'Cordoba, Argentina' },
    ],
    title: 'Mi Agenda',
    subtitle: 'Online Booking & Appointments Platform',
    whatIs: `Turnero (Mi Agenda) is a platform that lets service providers manage their schedule and lets clients book appointments online. It includes a public booking flow by service, Google Calendar integration to avoid conflicts, payments with MercadoPago (one-time and subscriptions), notifications (email, push, and optionally SMS/WhatsApp), and an installable PWA ("Mi agenda") with reminders and offline access.

The solution centralizes recurring and one-off availability, payments, reminders, and admin panel in a single product, improving the experience for both the provider and the client.`,
    problemSolved: `Many professionals and businesses still rely on messages, calls, or spreadsheets to manage appointments, leading to errors, no-shows, and lack of traceability. Turnero addresses this by offering self-service web booking, clear availability, calendar integration, online payments, and automatic notifications, reducing operational load and lost bookings.`,
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'SCSS',
      'Tailwind CSS',
      'MUI',
      'React Hook Form',
      'Framer Motion',
      'Recharts',
      'Socket.io-client',
      'NestJS',
      'Node.js',
      'Prisma',
      'MySQL',
      'Redis',
      'JWT',
      'Swagger',
      'MercadoPago',
      'Google Calendar API',
      'Nodemailer',
      'Twilio (SMS/WhatsApp)',
      'Docker'
    ],
    learnings: [
      'Public booking flow by service slug: day and time selection, client details, confirmation with optional MercadoPago payment.',
      'Admin panel for providers: services, recurring and specific availability, booking management, clients, statistics, profile, templates, subscription and payments.',
      'Client portal: registration, profile and list of bookings with states (pending, confirmed, cancelled, completed, no-show).',
      'REST API with NestJS: JWT auth (access + refresh, httpOnly cookies), users, bookings, availability, services, dashboard, clients, statistics, payments, webhooks and Swagger documentation.',
      'MercadoPago payment integration: preferences, webhooks, deposits and full payments, and subscription support.',
      'Google Calendar sync to mark busy blocks and prevent booking overlap.',
      'Real-time updates via WebSockets (Socket.io with Redis adapter) for bookings and notifications.',
      'PWA "Mi agenda": installable, offline page, push notifications and app shortcuts.'
    ],
    screenshots: [
      '/img/img/Miagenda/A.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-39-03.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-39-09.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-39-14.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-39-21.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-39-27.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-39-44.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-39-49.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-40-00.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-40-10.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-40-16.webp',
      '/img/img/Miagenda/Screenshot from 2026-03-04 14-40-23.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://miagenda.site/',
  },
  {
    slug: 'augusto-fit-program',
    role: 'Full-stack · Corporate site',
    engagement: 'Client work',
    industry: 'Fitness & training',
    locations: [
      { flag: '🇦🇷', label: 'Cordoba, Argentina' },
    ],
    title: 'Augusto Fit Program',
    subtitle: 'Personal Trainer Corporate Website',
    whatIs: `Corporate website for a personal trainer offering custom training plans, transformation stories, and direct contact. The platform showcases services, testimonials with an infinite carousel on mobile, habits and statistics section, training plans, and a contact form integrated with EmailJS. Dark design with GSAP animations, next/font typography and mobile-first responsive experience.

The architecture is ready to be scaled into a shop (e.g. plans purchase, members area) if the client decides to grow the product.`,
    problemSolved: `A personal trainer needed a professional web presence that conveyed trust, showed real results (testimonials and transformation photos), and made it easy for potential clients to get in touch or learn about plans, without relying only on social media.

Augusto Fit Program addresses this with a clear landing, value sections (habits, statistics), testimonials in a continuous carousel that on mobile keeps content visible in two rows with opposite directions, and CTAs to plans and contact (including a floating WhatsApp button).`,
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'SCSS Modules',
      'GSAP',
      'next/font (Google Fonts)',
      'EmailJS',
      'Vercel'
    ],
    learnings: [
      'Full design and development with Next.js (App Router), TypeScript and SCSS Modules.',
      'Hero with video/background image, GSAP-animated title and CTAs to plans and about.',
      'Testimonials and transformation photos section with infinite carousel; on mobile, two rows with opposite-direction animations to avoid blank screens.',
      'Habits, Statistics and Plans sections with responsive layout and consistent styling.',
      'Font integration with next/font/google (Plus Jakarta Sans, Merriweather) for optimized production loading.',
      'Contact form with EmailJS and floating WhatsApp button.',
      'Viewport and meta configured for consistency between development and production on mobile.',
      'Deployment on Vercel with a single project connected to the repository.',
      'Architecture ready to scale into a shop (plans purchase, members area) if the client grows the product.'
    ],
    screenshots: [
      '/img/img/Augusto/A.webp',
      '/img/img/Augusto/Screenshot from 2026-03-04 14-34-50.webp',
      '/img/img/Augusto/Screenshot from 2026-03-04 14-34-58.webp',
      '/img/img/Augusto/Screenshot from 2026-03-04 14-35-05.webp',
      '/img/img/Augusto/Screenshot from 2026-03-04 14-35-11.webp',
      '/img/img/Augusto/Screenshot from 2026-03-04 14-35-19.webp',
      '/img/img/Augusto/Screenshot from 2026-03-04 14-35-48.webp',
      '/img/img/Augusto/Screenshot from 2026-03-04 14-35-57.webp',
      '/img/img/Augusto/Screenshot from 2026-03-04 14-36-03.webp',
    ],
    videoUrl: '/img/img/Augusto/Augusto.mp4',
    githubLink: null as any,
    liveDemoLink: 'https://www.augustoluque.com/',
  },
  {
    slug: 'tecnomar',
    role: 'Full-stack · Corporate site',
    engagement: 'Client work',
    industry: 'Industrial services',
    locations: [
      { flag: '🇦🇷', label: 'Buenos Aires, Argentina' },
    ],
    title: 'TecnoMar',
    subtitle: 'Immersive 3D Website for an Industrial Pumps Company',
    whatIs: `An immersive 3D website: the hero is a realistic sanitary pump, modeled in Blender with PBR materials, that disassembles piece by piece as the visitor scrolls, with labels for each part and optional synthesized sound. The product is no longer described — it is shown, in the browser and in real time.

Corporate website for TecnoMar, a company specializing in diagnosis, repair, and reconditioning of sanitary and industrial pumps. The site showcases services, work methodology and technical process, and brings clients and companies closer through clear CTAs (online quote form and contact). It includes sections for approach, clients with logo marquee, and contact map, with responsive design aligned to brand identity.`,
    problemSolved: `The industrial sector needs sites that convey technical solidity and allow direct quotation or contact requests. TecnoMar needed a clear digital presence: explain services and process, showcase experience (+20 years, +50 active clients, +2000 products), and offer a quote form and contact channels without friction.`,
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Three.js (WebGL)',
      'Blender (procedural modeling with Python)',
      'glTF + Draco compression',
      'GSAP (ScrollTrigger)',
      'Web Audio API',
      'SCSS (modules)',
      'CSS variables (theme, spacing, typography)',
      'Next/Image (optimization and priority for hero and clients)',
    ],
    learnings: [
      '3D scroll-driven hero: a pump modeled in Blender (exported to glTF with Draco) disassembles piece by piece, with studio environment, shadows and per-part labels.',
      'Landing with full-screen hero, overlay, and brand-accent typography ("corazón técnico", TECNOMAR).',
      'Sections: Services, Our Approach (cards with background image and overlay), Methodology / Technical Process (steps with images), Why Choose Us (animated metrics), Quote, Contact (copyable cards + map), and Clients (double-row marquee on mobile).',
      'Global design variables (section padding, shadows, radius, brand colors) and reusable components (primaryLight / primaryBlue buttons, clip-path divider between sections).',
      'Online quote form on dedicated route and links to Contact; differentiated CTAs (quote vs contact) in Approach and Process.',
      'Mobile-first design: animated hamburger (lines → X), aligned contact cards, client logos with desktop/mobile sizes and priority load for first row.',
      'Loading overlay with fixed logo and spinner; map integration in contact section.',
    ],
    screenshots: [
      '/img/img/Tecnomar/tecnomar-3d.webp',
      '/img/img/Tecnomar/A.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-52-30.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-52-47.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-52-51.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-53-00.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-53-12.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-53-20.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-53-27.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-53-34.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-53-41.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-53-50.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-54-02.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-54-09.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-54-43.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-54-54.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-55-01.webp',
      '/img/img/Tecnomar/Screenshot from 2026-03-13 17-55-08.webp',
    ],
    videoUrl: '/img/img/Tecnomar/TecnoMar.mp4',
    githubLink: null as any,
    liveDemoLink: null as any,
  },
  {
    slug: 'ateevo-wholesale',
    role: 'Full-stack · B2B e-commerce',
    engagement: 'Client work',
    industry: 'Wholesale fashion',
    locations: [
      { flag: '🇨🇦', label: 'Canada' },
    ],
    title: 'Ateevo Wholesale',
    subtitle: 'B2B E-Commerce Platform for Fashion',
    whatIs: `Ateevo Wholesale is a B2B e-commerce platform for fashion brands managing wholesale operations. Developed for a client in Canada.

The platform enables wholesale customers to browse seasonal catalogs, place orders, and track shipments, while providing administrators with tools for product management, inventory, order processing, and customer relationships.

Multi-tenant SaaS architecture supporting multiple independent brands with complete data isolation and customizable white-label branding.

Key Features:

• Multi-Tenant Architecture with isolated PostgreSQL databases and customizable branding
• Digital Contract Signing with canvas-captured signatures and automatic PDF generation
• Real-Time Notifications with alert center and persistent notifications
• Advanced Reporting: Availability and Margin Reports with multi-currency support (USD, CAD, MXN)
• Seasonal Management with availability dates, pre-orders, and estimated shipping dates
• Multi-Currency Pricing (USD, CAD, MXN) with MSRP and automatic conversion
• Complete Order Management workflow from New to Invoice Paid with PDF export
• Advanced Inventory System with multiple metrics (On Hand, Available to Sell, Available to Ship)
• Product Catalog with multiple images, automatic variants, and SKU/MFC codes
• Customer Management with multiple addresses, billing info, and order history
• Dashboard & Analytics with configurable metrics and trend charts
• Super Admin Panel for managing multiple tenants and database creation
• Enterprise Security with JWT authentication, bcrypt-hashed passwords, and role-based permissions`,
    problemSolved: `The wholesale fashion sector lacks modern platforms that efficiently connect brands with their wholesale customers.

Ateevo Wholesale solves this problem by allowing brands to manage their catalog, inventory, and orders centrally, while customers can browse, order, and track their purchases intuitively, all with digitally signed contracts and advanced margin and availability reports.

The multi-tenant architecture allows scaling the business by supporting multiple brands on a single platform with complete security and customization.

This platform delivers a complete B2B e-commerce solution for the fashion industry. Brands can manage their wholesale business end-to-end, from catalog to invoicing, while customers enjoy a modern, intuitive, and fully personalized shopping experience. The digital contract system, advanced reports, and multi-tenant architecture make Ateevo Wholesale an enterprise-ready solution that scales with business growth.`,
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'SCSS Modules',
      'Tailwind CSS',
      'shadcn/ui',
      'React Router',
      'Node.js',
      'Express',
      'TypeORM',
      'PostgreSQL',
      'JWT',
      'bcrypt',
      'Google Cloud Storage',
      'jsPDF',
      '@react-pdf/renderer',
      'Resend',
      'React Email',
      'Lucide React'
    ],
    learnings: [
      'Multi-tenant architecture with isolated PostgreSQL databases per tenant and customizable white-label branding (custom logo, primary/secondary colors, contact info, dynamic storefront color adaptation without page reload).',
      'Digital contract signing system with canvas-captured hand signatures, timestamps, IP addresses, automatic PDF generation, contract states (pending, signed_by_customer, signed_by_admin, fully_signed, cancelled), and support for multiple contracts per order (complete and partial invoices).',
      'Real-time notification system with alert center bell icon, automatic notifications for contract signature requirements, unique floating notification when admin requests signature, persistent notifications until read, and direct navigation to order from notification.',
      'Advanced Availability Report showing available products for sale, identifying which customers ordered each product, allowing "stealing" items from existing orders for new orders, with filters for products with orders vs available products.',
      'Advanced Margin Report calculating profit margins per product based on costs and sale prices, multi-currency support (USD, CAD), identifying products without cost data with direct action buttons, automatic calculations of revenue, cost, margin and margin percentage, counting only "Shipped" or "Invoice Paid" orders as completed sales.',
      'Seasonal product management with products organized by seasons (Spring 2025, Fall/Winter, etc.), availability dates and estimated shipping dates, products marked as "Pre-order" for future seasons, current season highlighting, splash images per season, and customers seeing estimated shipping dates based on product seasons.',
      'Complete multi-currency pricing system with prices in USD, CAD, and MXN, customers seeing prices in their base currency by country, MSRP (Manufacturer Suggested Retail Price) per currency, costs per currency for accurate margin calculations, and automatic conversion and display.',
      'Comprehensive order management with full state workflow (New, Draft, Submitted, Confirmed, Booked, Shipped, Invoice Sent, Invoice Pending, Invoice Overdue, Invoice Paid, Cancel), customers creating orders from storefront, admins creating orders manually, full order editing by admins (add/remove/adjust items), optional customer PO numbers, internal notes for admins only, PDF export of orders, and complete state change history.',
      'Advanced inventory system with multiple metrics: On Hand (physical stock available), Available to Sell (stock minus pending orders), Available to Ship (stock available for immediate shipping), Pending Orders (quantity committed in orders), Supplier Orders Pending (incoming stock from suppliers), with advanced filters, search, quick quantity editing, and variant view (colors/sizes) with individual stock.',
      'Product catalog management with multiple images per product (up to 5) with featured image, automatic variants (colors × sizes = complete matrix), prices and costs per variant, customizable categories, assignment to multiple seasons, SKU and MFC (Manufacturer Code), descriptions and materials, and advanced search and filtering.',
      'Customer management panel with account creation and editing, multiple shipping addresses per customer, billing information, account activation/deactivation, complete order history per customer, and password reset functionality.',
      'Administrative dashboard with configurable total sales (by period), total number of orders, number of active customers, sales trend charts, recent orders list, best-selling products, and real-time updates.',
      'Super admin panel for platform administration with management of multiple tenants, creation of new tenants with automatic databases, tenant impersonation for support, tenant activation/deactivation, and view of all tenants and their status.',
      'Fully responsive design optimized for desktop, tablet, and mobile with adaptive navigation, touch-optimized forms and tables, and consistent experience across all devices.',
      'Enterprise security with JWT authentication, bcrypt-hashed passwords, role-based permission validation (Customer, Admin, Super Admin), tenant headers for correct routing, and complete data isolation ensuring privacy and data compliance.'
    ],
    screenshots: [
      '/atevo/A.webp',
      '/atevo/120shots_so.webp',
      '/atevo/257shots_so.webp',
      '/atevo/289shots_so.webp',
      '/atevo/316shots_so.webp',
      '/atevo/446shots_so.webp',
      '/atevo/453shots_so.webp',
      '/atevo/600shots_so.webp',
      '/atevo/622shots_so.webp',
      '/atevo/697shots_so.webp',
      '/atevo/742shots_so.webp',
      '/atevo/910shots_so.webp',
    ],
    videoUrl: '/atevo/Ecommerce.mp4',
    githubLink: null as any,
    liveDemoLink: null as any,
  },
  {
    slug: 'lexmax',
    role: 'Full-stack · AI automation',
    engagement: 'Client work',
    industry: 'Legal',
    locations: [
      { flag: '🇪🇸', label: 'Andalusia, Spain' },
    ],
    title: 'LexMax',
    subtitle: 'Judicial Case Management Platform',
    whatIs: `
      LEXMAX is a web platform for managing judicial case files that automates tasks and improves productivity for law firms.
      It includes comprehensive case file management, legal notices and operations tracking, AI-powered event monitoring that detects relevant events and suggests actions, document management, automated notifications via Gmail and Telegram, advanced filters and search capabilities, a dashboard with statistics and charts, and a secure authentication system.
      The platform centralizes all judicial information and facilitates efficient case tracking.
    `,
    problemSolved: `
      Law firms face difficulties organizing and tracking case files, legal notices, and operations.
      LEXMAX solves this by centralizing information, automating notifications, using AI to detect relevant events and suggest actions, and offering advanced filters and search capabilities to quickly find information, improving efficiency and reducing errors.
    `,
    techStack: [
      'React',
      'Vite',
      'SCSS',
      'React Router',
      'Axios',
      'Node.js',
      'Express',
      'JWT',
      'AI Integration',
      'Google OAuth (Gmail)',
      'Telegram API'
    ],
    learnings: [
      'Built a full-stack application with React and Vite for optimal performance.',
      'Implemented secure authentication using JWT tokens.',
      'Integrated AI capabilities for intelligent event detection and action suggestions.',
      'Developed automated notification systems with Gmail OAuth and Telegram API.',
      'Created advanced filtering and search functionality for efficient data retrieval.',
      'Built a comprehensive dashboard with statistics and data visualization.',
      'Designed a scalable architecture with Node.js and Express backend.',
      'Implemented responsive design with SCSS for optimal user experience.'
    ],
    screenshots: [
      '/img/img/Lex/LexA.webp',
      '/img/img/Lex/LexB.webp',
      '/img/img/Lex/LexC.webp',
      '/img/img/Lex/LexD.webp',
      '/img/img/Lex/LexE.webp',
      '/img/img/Lex/LexF.webp',
      '/img/img/Lex/LexG.webp',
    ],
    githubLink: null as any,
    liveDemoLink: null as any,
  },
  {
    slug: 'property-recommender',
    role: 'Full-stack',
    engagement: 'Own product',
    industry: 'Real estate',
    title: 'Property Recommender',
    subtitle: 'Property Recommendation System',
    whatIs: `
      A web application that recommends real estate properties based on user preferences and similarity algorithms.
      It allows users to filter, sort, and discover properties that match their needs through a clean and responsive interface.
      Built with Next.js 15 and TypeScript, featuring modular SCSS for scalable styling and optimized for fast loading and user experience.
      Includes an admin panel where users can view and manage their favorite properties.
    `,
    problemSolved: `
      Many real estate platforms overwhelm users with too many listings without effective filtering or personalized suggestions.
      This app solves that by providing targeted recommendations, improving user satisfaction and decision-making efficiency.
      The admin panel allows users to easily track and manage their favorite properties in one centralized location.
    `,
    techStack: [
      'Next.js 15',
      'React',
      'TypeScript',
      'SCSS (Modular)',
      'Vercel'
    ],
    learnings: [
      'Implemented recommendation logic using JSON data and client-side algorithms.',
      'Built a scalable and maintainable frontend architecture with Next.js and TypeScript.',
      'Applied modular SCSS for clean, reusable styling.',
      'Optimized app performance and user experience through efficient data handling and UI design.',
      'Created an admin panel for user property management and favorites tracking.'
    ],
    screenshots: [
      '/img/img/Habita/habitaA.webp',
      '/img/img/Habita/habitaj.webp',
      '/img/img/Habita/habitax.webp',
      '/img/img/Habita/habita.webp',
    ],
    videoUrl: '/videos/HABITA.mp4',
    githubLink: 'https://github.com/Fransei29/property-recommenderv2',
    liveDemoLink: 'https://property-recommenderv2.vercel.app/'
  },
  {
    slug: 'event-scheduler',
    role: 'Full-stack',
    engagement: 'Own product',
    industry: 'Events & venues',
    locations: [
      { flag: '🇨🇦', label: 'Canada' },
    ],
    title: 'Event Scheduler',
    subtitle: 'Event Booking & Venue Management Platform',
    whatIs: `
      Event Scheduler is a full-stack platform that connects event organizers with venues (event spaces).
      The platform includes two interfaces: an administration portal for venues to configure their spaces through a 13-step onboarding process with validation and auto-save, and a public website where users can discover, configure, and book spaces for their events.
      Features include space and amenities management, real-time price calculation, interactive map integration with Leaflet, image galleries with Google Cloud Storage, customizable catering packages, preferred vendor management, policy and restrictions system, contract management and visualization (PDF, Word, SVG) with terms acceptance, payment processing with Stripe and credit/debit cards, auto-save with data loss protection, real-time validation on all forms, accessibility system (ADA/ACA compliance), schedule and availability management, event coordination, complete preview before finalizing, and fully responsive design.
    `,
    problemSolved: `
      The event space booking market lacks comprehensive platforms that facilitate both venue management and booking experience for clients.
      Event Scheduler solves this problem by offering a dual system that allows venue owners to completely configure their spaces through a guided step-by-step process with validation and auto-save, while event organizers can discover and book spaces intuitively, with detailed information about capacity, amenities, prices, availability, policies, and contracts, all in a single platform with secure payment processing.
    `,
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'SCSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'TypeORM',
      'Framer Motion',
      'Leaflet',
      'Google Cloud Storage',
      'Stripe',
      'Jest',
      'React Testing Library',
      'Playwright',
      'Vercel'
    ],
    learnings: [
      'Built a full-stack platform with Next.js, React, and TypeScript for type safety and optimal performance.',
      'Developed a complex 13-step onboarding process with real-time validation and auto-save functionality.',
      'Integrated Stripe for secure payment processing with credit and debit cards.',
      'Implemented interactive maps with Leaflet for venue location visualization.',
      'Created a comprehensive contract management system supporting PDF, Word, and SVG formats.',
      'Developed real-time price calculation based on space, amenities, and catering packages.',
      'Implemented Google Cloud Storage for efficient image and document management.',
      'Built accessibility features ensuring ADA/ACA compliance throughout the platform.',
      'Created comprehensive testing suite with Jest, React Testing Library, and Playwright.',
      'Designed a dual-interface system (admin portal and public website) with shared components.',
      'Implemented auto-save functionality to prevent data loss during form completion.',
      'Developed a complete event coordination system with availability management.'
    ],
    screenshots: [
      '/img/img/Event/eventA.webp',
      '/img/img/Event/eventb.webp',
      '/img/img/Event/eventbb.webp',
      '/img/img/Event/eventc.webp',
      '/img/img/Event/eventd.webp',
      '/img/img/Event/evente.webp',
      '/img/img/Event/eventf.webp',
      '/img/img/Event/eventff.webp',
      '/img/img/Event/eventl.webp',
      '/img/img/Event/eventw.webp',
      '/img/img/Event/eventx.webp',
      '/img/img/Event/evenp.webp',
    ],
    videoUrl: '/img/img/Event/EventScheduler.mp4',
    githubLink: null as any,
    liveDemoLink: null as any,
  },
  {
    slug: 'the-club-northfield',
    role: 'Full-stack · Strapi CMS',
    engagement: 'Client work',
    industry: 'Sports & fitness',
    locations: [
      { flag: '🇨🇦', label: 'Canada' },
    ],
    title: 'The Club at Northfield',
    subtitle: 'Corporate Website for Sports & Fitness Club - Ontario, Canada',
    whatIs: `
      Corporate website for The Club at Northfield, a racquet sports and fitness club in Kitchener-Waterloo, Ontario, Canada.
      Includes CMS integration with Strapi for content management, dynamic event system, services and athletics sections, membership plans, interactive FAQ, and fully responsive design.
      The site is optimized for static export and offers a smooth user experience with banner carousels, intuitive navigation, and modular components that ensure easy content updates without technical intervention.
    `,
    problemSolved: `
      Create a web presence that showcases the club's facilities, services, and events, making information easily accessible to members and visitors.
      The site integrates a CMS so the team can update content without technical intervention, keeping information current about events, services, membership plans, and the team.
    `,
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'SCSS',
      'Tailwind CSS',
      'Strapi CMS',
      'Vercel'
    ],
    learnings: [
      'Built a corporate website with Next.js for optimal performance and SEO.',
      'Integrated Strapi CMS for headless content management.',
      'Created a dynamic event system with automatic updates.',
      'Developed responsive design with Tailwind CSS and SCSS.',
      'Implemented banner carousels and interactive components.',
      'Optimized for static export and fast loading times.',
      'Designed modular components for easy maintenance.',
      'Created an intuitive navigation system for better user experience.'
    ],
    screenshots: [
      '/img/img/Club/GymA.webp',
      '/img/img/Club/GymB.webp',
      '/img/img/Club/GymC.webp',
      '/img/img/Club/GymD.webp',
      '/img/img/Club/GymE.webp',
      '/img/img/Club/GymF.webp',
      '/img/img/Club/GymG.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://www.theclubatnorthfield.com/',
  },
  {
    slug: 'lexmax-landing',
    role: 'Frontend · Product landing',
    engagement: 'Client work',
    industry: 'Legal',
    locations: [
      { flag: '🇪🇸', label: 'Andalusia, Spain' },
    ],
    title: 'LexMax Landing',
    subtitle: 'Legal Automation Landing Page',
    whatIs: `
      LEXMAX is a professional landing page for a legal automation platform that connects law firms with intelligent technological solutions.
      The page presents legal automation services, including case file management, intelligent bots, massive document generation, and AI-powered analysis.
      Features include a hero section with impact statistics, presentation of 6 main services, company section with purpose and vision, interactive contact form with copy functionality, responsive navigation with hamburger menu, modern design with visual effects, and reusable modular components.
    `,
    problemSolved: `
      The traditional legal sector lacks effective digital presence to communicate innovative technological solutions.
      LEXMAX solves this problem by providing a landing page that clearly and professionally presents legal automation capabilities, facilitating the conversion of visitors into potential clients through an attractive design, structured information, and strategic call-to-actions that highlight the platform's benefits.
    `,
    techStack: [
      'Next.js',
      'React',
      'SCSS',
      'Tailwind CSS',
      'React Icons'
    ],
    learnings: [
      'Built a modern landing page with Next.js for optimal SEO and performance.',
      'Implemented responsive design with Tailwind CSS and SCSS for flexible styling.',
      'Created an interactive contact form with copy-to-clipboard functionality.',
      'Designed a hero section with animated statistics and visual impact.',
      'Developed reusable modular components for maintainable code structure.',
      'Implemented responsive navigation with hamburger menu for mobile devices.',
      'Created visual effects and animations to enhance user engagement.',
      'Optimized page performance and loading times with Next.js optimizations.'
    ],
    screenshots: [
      '/img/img/WebLex/WebA.webp',
      '/img/img/WebLex/WebB.webp',
      '/img/img/WebLex/WebC.webp',
      '/img/img/WebLex/WebE.webp',
      '/img/img/WebLex/WebF.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://lexmaxsoluciones.com/',
  },
  {
    slug: 'ecommerce',
    role: 'Full-stack',
    engagement: 'Practice project',
    title: 'Quiero Sport',
    subtitle: 'Modern E-Commerce Platform',
    whatIs: `
      A full e-commerce platform for sports gear with product browsing, cart management, and secure checkout.
      Features include user authentication (NextAuth.js), order storage (PostgreSQL & Prisma), backend API routes (Next.js 13), Dockerized local setup, and deployment on Vercel.
    `,
    problemSolved: `
      Users struggled with slow, insecure, and inconsistent sports gear e-commerce sites.
      This app delivers a fast, modern UX with secure authentication, reliable data handling (Prisma), and streamlined development (Docker).
    `,
    techStack: [
      'React',
      'Next.js',
      'TypeScript',
      'Prisma ORM',
      'PostgreSQL',
      'Sass (SCSS)',
      'NextAuth.js',
      'Docker',
      'Vercel'
    ],
    learnings: [
      'Built a full-stack Next.js app using server and client components.',
      'Designed a relational database schema for e-commerce.',
      'Implemented authentication with NextAuth.js.',
      'Managed state and side effects with React hooks.',
      'Used Prisma ORM for database operations.',
      'Set up Docker for local development and deployed on Vercel.'
    ],
    screenshots: [
      '/img/img/ecommerce/ecoA.webp',
      '/img/img/ecommerce/eco1.webp',
      '/img/img/ecommerce/eco2.webp',
      '/img/img/ecommerce/eco3.webp',
      '/img/img/ecommerce/eco5.webp',
      '/img/img/ecommerce/eco6.webp',
    ],
    githubLink: 'https://github.com/Fransei29/sport-ecommerce/blob/main/README.md',
    liveDemoLink: 'https://sport-ecommerce-58pi.vercel.app/',
  },
  {
    slug: 'healthcare-crm',
    role: 'Full-stack',
    engagement: 'Practice project',
    industry: 'Healthcare',
    title: 'Medicare ',
    subtitle: 'Healthcare Treatment Management',
    whatIs: `
      A full-stack web application to manage patients, medications, and treatment assignments in a digital healthcare workflow.
      Includes dashboard views, reusable forms, input validation, dark mode, and a fully tested NestJS backend.
      Built with type safety, API integration, and modern UI/UX standards.
    `,
    problemSolved: `
      Managing healthcare treatments manually is error-prone and inefficient.
      This app simplifies the process by offering structured CRUD operations, assignment tracking, and automatic remaining days calculation for active treatments.
      Ensures reliability with full-stack validation and high test coverage.
    `,
    techStack: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS v4',
      'NestJS',
      'TypeORM',
      'Turso (SQLite)',
      'Jest',
      'Render',
      'Vercel'
    ],
    learnings: [
      'Developed a full-stack TypeScript app with decoupled frontend (Next.js) and backend (NestJS).',
      'Designed relational DB schema with entities and foreign key relationships.',
      'Built RESTful APIs with full validation and error handling using class-validator and NestJS pipes.',
      'Used Turso SQLite with authentication tokens for cloud-hosted persistence.',
      'Implemented client-side and server-side form validation with reusable components.',
      'Tested core services and edge cases with unit and integration tests.',
      'Designed a responsive, accessible UI with Tailwind and dark mode toggle.',
      'Managed environment configuration for deployment across Render and Vercel.'
    ],
    screenshots: [
      '/img/img/Medicare/mediA.webp',
      '/img/img/Medicare/medic.webp',
      '/img/img/Medicare/medid.webp',
      '/img/img/Medicare/mediii.webp',
      '/img/img/Medicare/medijjj.webp',
      '/img/img/Medicare/mediu.webp',
    ],
    githubLink: 'https://github.com/fransei29/interview-challenge',
    liveDemoLink: 'https://interview-challenge-ecru.vercel.app'
  },
  {
    slug: 'taskmanager',
    role: 'Full-stack',
    engagement: 'Practice project',
    title: 'Task Manager',
    subtitle: 'Full Stack Task Management App',
    whatIs: `
      A comprehensive task management application built with Next.js and PostgreSQL.
      Features include user authentication, CRUD operations for tasks, and a clean, intuitive interface.
      The app uses NextAuth.js for secure authentication and Sequelize ORM for database operations.
    `,
    problemSolved: `
      Users needed a simple yet powerful way to manage their tasks with secure authentication.
      This app provides a reliable solution with user-specific task management, secure data storage,
      and a responsive design that works across all devices.
    `,
    techStack: [
      'Next.js',
      'React',
      'Axios',
      'CSS Modules',
      'PostgreSQL',
      'Sequelize',
      'NextAuth.js',
      'Docker'
    ],
    learnings: [
      'Implemented user authentication with NextAuth.js.',
      'Created a relational database schema for users and tasks.',
      'Built RESTful API endpoints for CRUD operations.',
      'Set up Docker for local development environment.',
      'Implemented responsive design with CSS Modules.',
      'Managed state and API calls with Axios.'
    ],
    screenshots: [
      '/img/img/Task/taskA.webp',
      '/img/img/Task/taska.webp',
      '/img/img/Task/task.webp',
      '/img/img/Task/taskc.webp',
      '/img/img/Task/taskkk.webp',
    ],
    githubLink: 'https://github.com/Fransei29/task-manager-b',
    liveDemoLink: 'https://task-manager-b-git-main-francos-projects-94304a5e.vercel.app/',
  },
  {
    slug: 'flipper',
    role: 'Full-stack',
    engagement: 'Practice project',
    title: 'Flipper',
    subtitle: 'Twitter Clone Platform',
    whatIs: `
      A full-featured Twitter clone built with Node.js and Pug templates, styled with Tailwind CSS.
      Features include user authentication, real-time posts, likes, and comments.
      The application uses a modern tech stack with Docker for containerization and Vercel for deployment.
    `,
    problemSolved: `
      Users needed a social platform to share thoughts and interact with others.
      This app provides a familiar Twitter-like experience with essential features
      like posting, liking, and commenting, all wrapped in a clean, responsive interface.
    `,
    techStack: [
      'Node.js',
      'Express',
      'Pug Templates',
      'JavaScript',
      'Tailwind CSS',
      'Docker',
      'Vercel'
    ],
    learnings: [
      'Built a full-stack application using Node.js and Express.',
      'Implemented server-side rendering with Pug templates.',
      'Created a responsive and interactive user interface.',
      'Set up Docker for containerization and deployment.',
      'Implemented real-time features for social interaction.',
      'Deployed the application on Vercel.'
    ],
    screenshots: [
      '/img/img/Flipper/flipperA.webp',
      '/img/img/Flipper/flipperf.webp',
      '/img/img/Flipper/flippero.webp',
    ],
    githubLink: 'https://github.com/Fransei29/clonetwitter.git',
    liveDemoLink: 'https://clonetwitter-zy47-git-main-francos-projects-94304a5e.vercel.app/',
  },
  {
    slug: 'yellow',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Property Services • Cleaning & Maintenance',
    locations: [
      { flag: '🇸🇬', label: 'Singapore' },
      { flag: '🌏', label: 'EN / Malay / Tamil / Chinese' },
    ],
    title: 'Yellow Cleaning Company',
    subtitle: 'Multilingual Website with a 3D Scroll Story for a Property Handover Company',
    whatIs: `Yellow Cleaning Company prepares homes in Singapore for handover: end-of-tenancy cleaning, handyman repairs, painting, pre-condition reports, curtain cleaning and aircon servicing, coordinated by one team. The website presents those six services with equal weight and takes the visitor from "my property needs work before I hand back the keys" to a structured quote request in a few steps, from the phone and in their own language.

Under the hero, a scroll-driven 3D section tells the whole service in one room. A cutaway HDB flat, built in code with three.js, goes from lived-in to handover-ready as the page scrolls: a yellow sweep cleans the floor, a roller repaints the back wall, the aircon filter comes out clean, the curtains whiten, report pins tick every item and the key fob lands on the table. A card beside the scene names the service on screen, so the story and the copy stay in step. The hero itself carries a six-step journey reel and direct access to WhatsApp.

Each service has its own page with sections, FAQs and an estimate entry point. A four-step enquiry flow (services, property details, estimate, contact) asks each question only once across the selected services. The whole site, around twenty-four route types, is published in English, Malay, Tamil and Simplified Chinese, with English at the root and the other languages under their own prefix.`,
    problemSolved: `A property handover involves several trades at once, on a fixed date, and the person handing over the keys usually has to coordinate them one by one. The site needed to make a single proposition clear in seconds — one team for everything the handover requires — and turn that into a request with enough detail to quote, without asking for contact details before the visitor sees what they are getting. Singapore's audience reads in four official languages, and much of it arrives on a phone and prefers WhatsApp.

The build answers each point with a concrete decision. The 3D section shows the six services happening in one flat, so the "one team" idea is visible before it is read. The enquiry flow merges the fields shared by several services into a single set of questions and keeps the draft in the session without storing personal data. Translations are keyed by the English source text, so a sentence used in several places is translated once and any missing entry falls back to English. WhatsApp links carry only the selected service names.

The work also followed a detailed handoff with launch gates: reviews render only once verified, prices are never shown until an approved rate card exists, and the enquiry form ships behind a flag that keeps submission closed until the privacy policy is approved and delivery has been tested end to end. Behind the form sits a durable, encrypted lead outbox with retries and alerts, ready for the moment it opens.`,
    techStack: [
      'TypeScript 5',
      'Next.js 15',
      'React 19',
      'three.js',
      'Tailwind CSS 3',
      'Zod',
      'Postmark',
      'Custom i18n (4 locales)',
      'JSON-LD',
      'WhatsApp Business webhook',
      'Google Analytics 4',
      'Docker',
      'nginx',
      "Let's Encrypt",
      'Bitbucket Pipelines',
    ],
    learnings: [
      'A 3D scene built entirely from primitives and canvas textures, with no model or image files: one shared timeline divides the pinned scroll into six chapters, each spending most of its span on its action and the rest moving the camera on, and the DOM card reads the same eased progress the scene renders so copy and picture never drift apart.',
      'Loading 3D without hurting the first paint: three.js loads on the client only once the page has loaded and the main thread is idle, the timeline module is kept free of three.js so the section markup does not pull the 3D chunk in, and devices that report a software rasteriser keep a static fallback with the finale card instead of an empty pinned stage.',
      'Seeded randomness for a repeatable picture: the dirt in the opening chapter is placed with a seeded generator, so every visitor and every screenshot sees the same flat, and the lighting values signed off on the prototype are kept as constants in the scene.',
      'Translations keyed by the English source text: one sentence used in several places is translated once, placeholders are filled after translation so translators can move them, identifier keys are never translated, and an extraction script checks every dictionary for missing, stale and mismatched entries with a single command.',
      'A per-script font strategy: Manrope for Latin, a dedicated Tamil family, and system CJK fonts for Chinese, because a CJK webfont would ship roughly 370 KB of font declarations to every page.',
      'A durable lead outbox: each enquiry is validated, written atomically to disk with its payload encrypted with AES-256-GCM, and only then acknowledged. The file name is a hash of the idempotency key with exclusive creation, so the same key always maps to the same lead, even across concurrent requests and restarts.',
      'Per-channel delivery with exponential backoff: email and webhook deliveries are tracked separately, so a retry repeats only the channel that failed; permanent failures go to a dead letter with an alert that carries no personal data.',
      'Verifying WhatsApp webhooks against the raw body: the signature header is checked with a timing-safe HMAC comparison, messages are deduplicated by business number and message id, delivery and read receipts are never stored as messages, and media is referenced by id without being downloaded.',
      'Launch gates encoded as flags: reviews, prices, guarantee terms and the enquiry form each stay closed or noindexed until the business approves them, so the site could go live early without publishing a single unverified claim.',
      'One canonical host and intent-based redirects: www redirects to the apex, English lives without a prefix, and each legacy URL maps to the page that matches its intent instead of falling back to the home. The repository history records the mobile Lighthouse score moving from 43 to 95 in that pass.',
    ],
    architecture: {
      body: `A Next.js 15 App Router application rendered on the server, with a single localized route tree serving four languages and a small backend in the same codebase for lead intake and webhooks. Copy lives in typed TypeScript content modules that mirror the approved handoff, so pages compose from shared section components and every visitor-facing string flows through one translation layer. The 3D scene and the journey reel are the only heavy client pieces, and both load after the page is interactive.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Middleware serves English at the root through an internal rewrite, redirects /en paths to the bare URL and lets /ms, /ta and /zh pass through.',
            'Content modules per page and per service, with the six services in one ordered list that feeds the navigation, the sitemap, the selector and the structured data.',
            'Around twenty-four route types: home, six service pages, property handover, why Yellow, about, our work, reviews, partners, pricing, service areas, offers, guides, FAQ, contact, the enquiry flow and the legal pages.',
            'Roughly 10,000 lines of TypeScript across 77 components and pages.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Scroll-driven 3D section: a cutaway flat that opens out from a rounded panel as the visitor enters, pins while six chapters play and closes back on the way out.',
            'Hero journey reel in six animated steps with story-style progress bars, paused off screen, in background tabs and for reduced motion.',
            'Four-step enquiry flow that merges shared fields across selected services, keeps a session draft without personal data and moves focus to each new step for keyboard and screen-reader users.',
            'WhatsApp access across the site and an embedded chat assistant that opens in place from the contact page and the enquiry flow.',
          ],
        },
        {
          title: 'Internationalization',
          bullets: [
            'English, Malay, Tamil and Simplified Chinese, with per-locale language tag, Open Graph locale and the locale value stored with each lead.',
            '544 visitor-facing strings per language, extracted automatically from the content bundle and from literal calls in components.',
            'Canonical and hreflang alternates per route, with English as x-default, and a sitemap that lists every indexable route in every language.',
          ],
        },
        {
          title: 'SEO & Structured Data',
          chips: [
            'LocalBusiness schema',
            'OfferCatalog of services',
            'WebSite schema',
            'BreadcrumbList',
            'hreflang × 4',
            'Generated sitemap',
            'Named AI crawlers',
            'Noindex launch gates',
          ],
        },
      ],
    },
    infra: {
      body: `Deployed as a Docker container behind nginx on the studio's own VPS, with development and production as two independent stacks on the same host. The image is always built off the server, because a Next.js build needs several gigabytes of memory, and the server only loads and starts it.`,
      groups: [
        {
          title: 'Containers & Build',
          bullets: [
            'Three-stage Dockerfile on Node 20 with standalone output, running as a non-root user.',
            'Public values such as the site URL, WhatsApp number and analytics ID are passed as build arguments, so development and production are separate images.',
            'The lead outbox is bind-mounted from the host and never deleted on deploy; server secrets live in a mode-600 file created on the first deploy with a fresh encryption key.',
            'A health endpoint reports outbox counts without personal data and starts the delivery worker after a restart.',
          ],
        },
        {
          title: 'CI/CD',
          bullets: [
            'Bitbucket Pipelines runs type checking and lint, then builds, pushes and deploys: develop to the development stack, main to production.',
            'A local ship script does the same path without a registry, refusing to deploy with uncommitted changes and keeping the live integrations on by default for production.',
            'The remote deploy script only recreates this stack’s container, leaving every other site on the host untouched.',
          ],
        },
        {
          title: 'Edge & Security',
          bullets: [
            'An nginx provisioning script adds the virtual host and a Let’s Encrypt certificate, and rolls itself back if the configuration test fails.',
            'The development host adds a noindex header on top of a robots file that disallows all crawling outside production.',
            'Content security policy and security headers set in the framework config, opening the chat and analytics origins only when those integrations are configured.',
          ],
        },
      ],
    },
    deliverables: {
      body: `A four-language website in production with its 3D scroll section, its lead backend and its deployment pipeline, built to the client’s handoff with every launch gate encoded in the code.`,
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            'Home with journey reel, 3D scroll story, services, how it works, our work gallery, partner band, FAQ and closing call to action.',
            'Six service pages with sub-navigation, sections, FAQs and an estimate entry point.',
            'Property handover, why Yellow, about, our work, partners, pricing, service areas, contact, FAQ and legal pages.',
            'Four-step enquiry flow with confirmation page and request reference.',
          ],
        },
        {
          title: 'Integrations',
          bullets: [
            'Enquiry and partner endpoints with Zod validation, honeypot, per-IP rate limit and durable outbox delivery to Postmark and a CRM webhook.',
            'WhatsApp Business inbound webhook with signature verification and deduplication.',
            'Embedded chat assistant and Google Analytics 4 with funnel events.',
          ],
        },
        {
          title: 'Infrastructure & Documentation',
          bullets: [
            'Dockerfile, Compose file, ship script, remote deploy script, nginx provisioning script and CI pipeline.',
            'README covering environments, where each piece of content lives, the handoff rules the code enforces and the lead backend.',
            'Translation extraction and check script for the four dictionaries.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/yellow-web/yellow-01.webp',
      '/img/img/yellow-web/yellow-02.webp',
      '/img/img/yellow-web/yellow-03.webp',
      '/img/img/yellow-web/yellow-04.webp',
      '/img/img/yellow-web/yellow-05.webp',
      '/img/img/yellow-web/yellow-06.webp',
      '/img/img/yellow-web/yellow-07.webp',
      '/img/img/yellow-web/yellow-08.webp',
      '/img/img/yellow-web/yellow-09.webp',
      '/img/img/yellow-web/yellow-10.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://yellowcleaningcompany.sg',
  },
  {
    slug: 'burnaby-windies',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Sports & Community • Cricket Club',
    locations: [
      { flag: '🇨🇦', label: 'Burnaby, British Columbia, Canada' },
    ],
    title: 'Burnaby Windies Cricket Club',
    subtitle: 'Recruitment-First Club Website with a Live Member Photo Feed',
    whatIs: `Burnaby Windies is a multicultural cricket club in Burnaby, British Columbia, founded in 2008 with Caribbean roots and four teams: three sides in the BC Mainland Cricket League and an over-40s side that plays midweek at Stanley Park. The website's first job is recruitment — bringing in experienced cricketers, players new to club cricket and players returning to the game — and its second is to show what club life actually feels like, on and off the field.

The site is designed as one day at the club. Home opens at first light, each inner page opens at a different hour, and the footer closes at night; a small time-of-day marker on every section heading carries the idea through the page. Visitors can read the club's story, values, mission and vision; browse the four teams; see club life and traditions; follow news and upcoming events; meet the sponsors and the ways to support the club; and open a recruitment conversation from any "Join the Burnaby Windies" button.

The living part of the site is Moments: photos members share from match days and club nights appear on the home page, in a cycling frame in the hero and on a dedicated feed filterable by event, so the photos from a given night have their own page. Each photo carries a short caption, and visitors can read those captions in 25 languages, defaulting to their browser's language.`,
    problemSolved: `A volunteer-run club recruits on atmosphere: people join for the cricket and stay for the company, and that is hard to show with static copy. The club also had no staff to keep a website current. The site had to stay alive on its own, run recruitment without forms or an inbox to triage, and never show invented names, photos, scores or contact details while real content was still being collected.

The system resolves this by making members the source of fresh content. Photos shared from phones — including through a temporary link handed out at an event — flow from the partner platform's photo feed into the hero, the home timeline and the Moments pages within five minutes, with no rebuild. Events drop off the site on their own once they are over, and news comes from the same platform's blog. Every recruitment and enquiry call to action opens a conversational assistant behind the site's own buttons, pre-filled with the visitor's intent, so a prospective player starts a conversation instead of filling in a form.

A custom build follows from requirements visible in the code: a content layer that can switch between seed content, a headless CMS and live platform feeds without touching a page; per-page share cards that turn member photos into link previews every messaging app can render; and an illustrated, weather-aware design system ported section by section from the approved concept.`,
    techStack: [
      'TypeScript 5',
      'Next.js 15',
      'React 19',
      'Tailwind CSS 4',
      'CSS Modules',
      'Zod',
      'ISR',
      'next/image',
      'sharp',
      'sanitize-html',
      'Strapi (adapter)',
      'Shopify Storefront API',
      'Open-Meteo',
      'MET Norway',
      'Docker',
      'Bitbucket Pipelines',
      'Linode',
    ],
    learnings: [
      'A content layer behind a single interface: pages depend only on a content source contract, and the implementation is chosen at runtime — seed JSON by default, the headless CMS when its credentials exist, and live platform feeds on top for photos, events and news. Every remote source returns null on failure so callers fall back to the next one, and an outage costs a section, never the page.',
      'Live content on statically rendered pages: platform feeds are read at build time so prerendered pages already show real photos, then revalidated every five minutes with cache tags. The container was deliberately left writable after the read-only filesystem froze incremental regeneration at build time.',
      'Share cards for every page: the framework replaces a layout\'s social metadata instead of merging it, so a page that set only its title lost its image. Every page now declares its full card, and remote member photos go through an image route that crops them to 1200×630 JPEG, because the feed serves WebP and not every messaging app previews WebP. The route only accepts the site\'s own files and the club\'s known image hosts, so it cannot be used as an open proxy.',
      'Per-visitor caption language without translating the site: the Moments captions follow the browser\'s language list, mapping regional tags such as es-AR to es and zh-TW to Traditional Chinese, and a picker remembers the visitor\'s choice per device. Translations are fetched through a cached route and fall back to the original English while a translation is pending.',
      'Anonymous attention measurement: a viewer counts how long each photo is at least 60% visible in a visible tab and sends batches with sendBeacon so the data survives closing the tab. One random id per tab, no cookies and no IP stored; the endpoint validates every batch with Zod and caps body size and per-photo time.',
      'A server-side weather proxy with a provider chain: current Vancouver conditions are read from three keyless providers in order, each with a four-second timeout, mapped to four moods and cached for ten minutes, so visitors never call a weather service directly and a provider outage falls back to the next.',
      'Image format chosen against a measured failure: AVIF encoding of 2000-pixel member photos took over a minute on the server and phones never received the image, so the optimizer serves WebP only, with a 30-day cache.',
      'Chat as the only contact channel: every join and enquiry button routes through one provider that opens the partner platform\'s assistant with a recruitment message, preloads it ahead of the first click, and shows an honest unavailable state after a ten-second timeout instead of a fake "message sent".',
      'Honest empty states as a rule: the code never invents names, photos, scores or dates. Empty collections hide their section or say "coming soon", unpublished team and player pages render for club preview but stay noindex, and the matches section stays behind a feature flag until fixtures exist.',
    ],
    architecture: {
      body: `A Next.js 15 App Router application rendered on the server, with the approved design ported section by section into an ordered CSS design system and Tailwind available on top of the brand tokens. The central decision is a content layer that pages consume through one interface, so the same page works on seed content, a headless CMS or live platform feeds. Fresh content comes from members and the club's platform rather than from deploys: photos, events and news revalidate every five minutes, and everything else is typed, version-controlled copy taken from the approved handoff.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Public routes for home, club, teams, team and player detail, matches, club life, moments and moments by event, news and article, event, sponsors, join, contact and shop.',
            'Server components by default, with interactive islands for the chat, ticker, hero photo frame, moments feed, weather and cart.',
            'Request-deduplicated content accessors, so a page and its metadata share one fetch.',
            'A validated environment layer with Zod, treating empty values as unset so a blank variable cannot break the build.',
            'Feature switches for parked parts — the shop, the matches section and the hero weather effects — that remove routes, navigation and sitemap entries together.',
          ],
        },
        {
          title: 'Live Content',
          bullets: [
            'Member photos from the partner platform\'s feed, newest first, with dimensions, blur placeholders, focal points and alt text.',
            'Event pages built from the photos themselves: each event gets its own URL, ordered by date, with a photo count.',
            'Events leave the site automatically once they end, both on the server and in the browser for cached pages.',
            'News stories from the platform\'s blog, sanitized before rendering, with the CMS or seed as fallback.',
            'A slow, readable ticker whose speed is computed from its real width, so it moves at the same pace on every screen.',
          ],
        },
        {
          title: 'Design System',
          bullets: [
            'One day at the club: each page opens at a different hour, from first light on Home to night in the footer.',
            'Illustrated SVG landscapes in layers — sky, sun, mountains, water and palm — rendered on the server.',
            'A canvas effects layer for weather moods that pauses off screen and in hidden tabs and never starts under reduced motion.',
            'Ten design files imported in a fixed order, plus a dedicated mobile stylesheet.',
          ],
        },
        {
          title: 'Integrations',
          chips: [
            'Partner chat assistant',
            'Photo feed',
            'Events feed',
            'Blog feed',
            'Strapi adapter',
            'Shopify Storefront',
            'Open-Meteo',
            'MET Norway',
            'wttr.in',
            'OG image route',
          ],
        },
      ],
    },
    infra: {
      body: `Deployed as a Docker container on a Linode host shared with the partner studio's other Next.js sites, with production and development running side by side as independent targets. Public values are inlined at build time, so the deploy passes them as build arguments, and the platform feeds are read during the build so the first prerender already shows live content.`,
      groups: [
        {
          title: 'Containers & Build',
          bullets: [
            'Multi-stage Dockerfile on node:22-alpine with a slim runtime that runs as a non-root user.',
            'Compose hardening: all capabilities dropped, no-new-privileges, a process limit, a 512 MB memory cap and a healthcheck every 30 seconds.',
            'A named volume keeps photo viewing data across deploys.',
          ],
        },
        {
          title: 'CI/CD',
          bullets: [
            'Bitbucket Pipelines: the main branch deploys production and the dev branch deploys a staging site.',
            'A remote deploy script writes the environment, then rebuilds and restarts the right container.',
            'Each target has its own folder, image, container and port, so they never touch each other.',
            'Every value is quoted over SSH so an empty variable keeps its position instead of shifting the rest.',
          ],
        },
        {
          title: 'Security & Search',
          bullets: [
            'Content security policy, HSTS, referrer, nosniff and permissions headers, with allowed origins derived from configuration.',
            'Robots and sitemap generated from the routes; staging and unvalidated detail pages stay noindex.',
            'Server-only modules keep the store token and feed keys out of the browser.',
          ],
        },
      ],
    },
    deliverables: {
      body: `A complete recruitment and community website delivered to production with live member photos, event pages, share cards and its deployment pipeline.`,
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            'Home with an illustrated hero, a cycling member photo frame, benefits, club introduction, teams, club life and a "day in the life" photo timeline.',
            'Our Club, Teams with team and player detail, Club Life, News & Events with article and event detail, Sponsors and Join.',
            'Moments: a full photo feed with an event filter, per-event pages and captions in 25 languages.',
            'A ticker with live Vancouver weather and current club notices.',
            'A club shop on the Shopify Storefront API with product pages, variants and a cart, ready and held back until pricing is set.',
          ],
        },
        {
          title: 'Integrations',
          bullets: [
            'The partner platform\'s chat assistant behind every join and enquiry button.',
            'Photo, events and blog feeds from the same platform, with a temporary event photo link and QR flow specified for the club.',
            'Weather from three providers with automatic fallback.',
          ],
        },
        {
          title: 'Infrastructure & Documentation',
          bullets: [
            'Dockerfile, Compose file, deploy script and CI pipeline for production and staging.',
            'Feed specifications for the partner platform: photo uploads, automatic moderation and captions, events and viewing time.',
            'A README covering structure, content sources, integrations, feature flags, SEO and security.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/burnaby-windies-web/burnaby-windies-01.webp',
      '/img/img/burnaby-windies-web/burnaby-windies-02.webp',
      '/img/img/burnaby-windies-web/burnaby-windies-03.webp',
      '/img/img/burnaby-windies-web/burnaby-windies-04.webp',
      '/img/img/burnaby-windies-web/burnaby-windies-05.webp',
      '/img/img/burnaby-windies-web/burnaby-windies-06.webp',
      '/img/img/burnaby-windies-web/burnaby-windies-07.webp',
      '/img/img/burnaby-windies-web/burnaby-windies-08.webp',
      '/img/img/burnaby-windies-web/burnaby-windies-09.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://www.burnabywindies.com',
  },
  {
    slug: 'digital-whale',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Marketing Technology • SaaS for Small Businesses',
    locations: [
      { flag: '🇨🇦', label: 'British Columbia, Canada' },
      { flag: '🌎', label: 'Canada & United States (EN / ES)' },
    ],
    year: '2026',
    title: 'Digital Whale',
    subtitle: 'Bilingual Marketing Website with a Live AI Assistant for a Growth SaaS',
    whatIs: `Digital Whale is the public website for Growth Desk, a SaaS product that helps small service businesses start conversations with website visitors, capture leads and learn what their customers need. The site carries the whole commercial journey for the product: it explains the proposition, presents four products with published monthly pricing, publishes editorial insights and setup guides, and takes a visitor from first question to a running trial account.

A visitor moves through 15 core pages in English and Spanish: a home built in eight sections, a Growth Desk overview and how-it-works walkthrough, a product hub with Conversation Bot, AI Blogging and Website pages, a pricing page with a product configurator, a demo, insights articles, partners, about, contact, legal pages, and three get-started guides covering installing the app, adding the bot and using Growth Desk. The product appears as its real interface recreated in code — conversations, leads, knowledge base and business insights screens that rotate on their own, pause on hover, keyboard focus or reduced motion, and are marked as illustrative.

Every page also hosts Whilly, the site's own conversation assistant. It answers in the language the visitor writes in, quotes the same prices the page shows, works within an explicit list of approved claims, and hands the conversation to the team when someone asks for a person. The get-started form creates the account, the business and the trial directly on the Growth Desk platform, and the site's content — every text, image and price, in both languages — is editable from a private admin with drafts, preview, version history and daily backups.`,
    problemSolved: `A product like Growth Desk is easy to describe as "another chatbot", and its buyers are small business owners who decide quickly and do not read documentation. The site had to make the product's real value visible — what customers ask reveals what the business should improve — and do it with the founder's approved copy, in two languages, without publishing a single claim the product could not back up. On top of that, the commercial details had to stay consistent everywhere: one price on the pricing page, the product pages, the structured data and the assistant's answers, shown in Canadian dollars to visitors in Canada and in US dollars elsewhere.

The system resolves that with concrete decisions. All copy, images and prices live in one typed content registry in English, with a Spanish translation file and admin overrides layered on top, so a price edited once in the admin propagates to every page, to the SoftwareApplication JSON-LD and to the assistant's system prompt. Currency is resolved from the visitor's country at the edge, and examples on the page use the visitor's city ("Do you serve Montréal?") while search engines always receive a fixed sample city, so what gets indexed never depends on where the crawler is. Translation is guarded by tests that fail when a Spanish string is missing or was written against an older version of its English source.

The assistant is built to be safe in front of real visitors: the language-model call happens only on the server, it is rate-limited per visitor, and when the model is unavailable the site falls back to a local scripted engine that still answers, builds the lead summary and completes the handoff — the site never goes silent. Leads are written to disk before the team email is sent, so a failed delivery does not lose a contact.`,
    techStack: [
      'TypeScript 5',
      'Next.js 16',
      'React 19',
      'Tailwind CSS v4',
      'Design tokens (CSS custom properties)',
      'Motion',
      'next/font (Geist, Newsreader)',
      'OpenAI API',
      'Postmark',
      'JSON-LD',
      'Cloudflare',
      'Vitest',
      'Playwright',
      'axe-core',
      'WordPress plugin (PHP)',
      'Docker',
      'GitHub Container Registry',
      'Bitbucket Pipelines',
      'nginx',
    ],
    learnings: [
      'One content source for copy, prices and structured data: every text, image and price lives in a typed English registry, with the Spanish file and the admin overrides layered on top. A price edited once reaches the pricing table, the product pages, the SoftwareApplication JSON-LD and the assistant prompt together, and copy never uses a hand-written price — only tokens like {price:<id>} resolved at render time.',
      'A language model used inside guardrails: the assistant runs server-side only, with a 12-second timeout, a 12-turn and 500-character cap, and a per-visitor limit of 30 requests every 10 minutes. Its system prompt is built from the published content and carries the single approved setup claim plus the list of things it must never confirm, so the bot and the page cannot contradict each other.',
      'A fallback that keeps the conversation alive: when the model is missing, over its limit or failing, a local scripted engine in English and Spanish answers, assembles what the owner would see on the other side — the lead, the summary and the signals — and completes the human handoff. The site never leaves a visitor without an answer.',
      'Personalization that does not affect indexing: the visitor\'s city comes from an edge header and fills the page examples on the client, while crawlers and link previews are detected and always receive the same sample city. The edge headers arrive as Latin-1, so accented city names are re-decoded as UTF-8 when the bytes allow it.',
      'Currency by country without a selector: visitors in Canada see the same amounts in CAD across the site and in the assistant\'s answers, and everyone else sees USD. The bundled package shows its discounted price against the computed sum of the three products it includes, so the crossed-out figure can never drift.',
      'Translation drift caught by tests: each Spanish string is stored with the English source it was translated from, and the test suite fails when a translation is missing or its English changed since. The admin flags the same drift per field and can suggest a translation that keeps every placeholder intact for a person to review.',
      'An admin without a database: edits live in a single JSON file on a Docker volume, written atomically through a temp file and rename, with queued writes so two saves cannot overwrite each other, reads cached by modification time, 40 published versions to roll back to, and a daily backup kept for 30 days.',
      'Lead capture that does not depend on email delivery: every handoff and form submission is appended to a lead log on the server volume before the team notification goes out, so a provider failure never loses a contact. Forms only report success once the provider confirms, and a hidden honeypot field quietly discards bots.',
      'Signup handed straight to the product: the get-started form calls the platform\'s public signup endpoint, which creates the account, the business and the trial and emails the visitor to set a password. If that integration is not configured or fails, the same request becomes a manual order for the team, and the team email states which path was taken.',
      'Accessibility tested in the pipeline: Playwright runs axe against nine key pages in both themes, with the largest text size and reduced motion so contrast is measured on finished states, and every animated product demo pauses offscreen, on hover, on keyboard focus and under reduced motion.',
    ],
    architecture: {
      body: `A Next.js 16 App Router site with a single localized route tree, statically generated and revalidated on publish. The central decision is that the site's content is data: one typed registry holds every text, image and price in English, and what a visitor sees is that registry merged with the Spanish translation and the published admin edits. Pages read content through one server and one client accessor and never import copy directly, which is what lets a non-developer change the site — and the assistant's knowledge of it — without a deploy.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'English served without a prefix and Spanish under /es/; a proxy rewrites unprefixed routes internally, redirects hand-typed /en/ URLs and folds the staging and www hosts into the apex domain in a single hop.',
            'A remembered language choice by cookie, with Spanish-speaking browsers offered the Spanish site and never redirected to it.',
            'Pages are static, rebuilt when the admin publishes and every 10 minutes as a safety net; the admin preview runs on draft mode.',
            'Reusable section components — hero, steps, product navigation, plans, promo cards — driven by the content registry.',
            'Legacy URLs from two earlier information architectures permanently redirected, in both languages, to their closest current page in one hop.',
          ],
        },
        {
          title: 'Design System',
          bullets: [
            'Two layers of design tokens — raw primitives and semantic tokens — with components using only the semantic layer, so re-skinning the site is re-pointing tokens.',
            'Light and dark themes as the same semantic set mapped to different primitives, applied before first paint to avoid a flash.',
            'Three text-size steps for visitors, defined as tokens, with the default matching the original design.',
            'A living styleguide route that renders every token and component variant for review.',
          ],
        },
        {
          title: 'Conversation Assistant',
          bullets: [
            'A server route calls the language model with a prompt built from the published products and prices; the API key never reaches the browser.',
            'Answers in the visitor\'s language, with the page language as the default.',
            'A local scripted engine in English and Spanish as the fallback, producing the lead, the summary and the customer signals the owner would see.',
            'A human handoff that collects name, contact and need, then notifies the team by email with the transcript.',
          ],
        },
        {
          title: 'SEO & Structured Data',
          chips: [
            'hreflang EN / ES',
            'Per-page canonical',
            'Generated sitemap',
            'Generated robots',
            'Organization',
            'BreadcrumbList',
            'SoftwareApplication',
            'Open Graph images',
            'Crawler-stable personalization',
            'Trailing-slash canonical URLs',
          ],
        },
      ],
    },
    infra: {
      body: `Shipped as a Docker image built on CI runners and pushed to a container registry, then pulled and started on the same server that hosts the Growth Desk platform, behind nginx and Cloudflare. The production host never runs a build: it only receives a finished image, which keeps a memory-hungry Next.js build off a machine that serves several live projects.`,
      groups: [
        {
          title: 'Containers & Build',
          bullets: [
            'Three-stage Dockerfile on Node 20 with standalone output, running as a non-root user.',
            'The container is limited to 256 MB of memory and exposed only on loopback, with nginx as the single entry point.',
            'Admin content and uploaded images live on a mounted volume owned by the container user, so they survive every deploy.',
            'A Node-based healthcheck every 30 seconds with a start period.',
          ],
        },
        {
          title: 'CI/CD',
          bullets: [
            'Bitbucket Pipelines: typecheck and lint on every pull request and on main.',
            'Main builds the production image with an inline layer cache, tags it with the commit and pushes it with retries.',
            'A deploy step copies the compose file and runs a remote script that pulls the commit image and restarts only this site\'s stack, without touching other projects on the host.',
            'Server secrets — the model key, the email key, the admin credentials and the signup secret — live only in a permission-restricted file on the server, never in git or in the image.',
          ],
        },
        {
          title: 'Edge & Security',
          bullets: [
            'Cloudflare in front, with an origin certificate and visitor country and city headers feeding currency and personalization.',
            'An nginx vhost script that only adds its own site, validates the configuration and rolls back its symlink if the check fails.',
            'Security headers on every response: nosniff, strict referrer policy, same-origin framing for the admin preview, a restrictive permissions policy and HSTS.',
            'A post-deploy check script verifying pages in both languages, canonical and hreflang, sitemap and robots, security headers, the hidden admin and the edge location headers.',
          ],
        },
      ],
    },
    deliverables: {
      body: `A complete bilingual marketing site for the product, delivered to production with its conversation assistant, its content admin, a WordPress plugin for customers and the deploy pipeline.`,
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            '15 core pages in English and Spanish: home, Growth Desk, how it works, demo, products, Conversation Bot, AI Blogging, Website, pricing, get started, insights, partners, about, contact, privacy and terms.',
            'Four insights articles and three get-started guides: installing the app, adding the bot and using Growth Desk.',
            'The product interface recreated in code for the heroes and key sections — conversations, leads, knowledge base and business insights — with an auto-advancing tour and desktop and phone views.',
            'A pricing configurator for four products with a live summary and the bundle price shown against its computed list price.',
            'Contact and get-started forms, with direct account and trial creation on the platform.',
          ],
        },
        {
          title: 'Content Admin',
          bullets: [
            'Single-user login with a scrypt-hashed password and an HMAC-signed session cookie that expires in 12 hours; without credentials configured the admin stays disabled.',
            'Editors for content in both languages, images, theme colours and typography with live contrast checks, and site settings such as the sample city.',
            'Drafts, preview on the real site, publishing, a 40-version history and daily automatic backups.',
            'Per-field warnings when the English source changed, and an optional translation suggestion for a person to review.',
          ],
        },
        {
          title: 'Integrations & Tooling',
          bullets: [
            'Language-model answers for the assistant and translation suggestions, with a scripted fallback.',
            'Postmark team notifications in HTML matching the platform\'s email design, for bot handoffs, contact messages and signups.',
            'Growth Desk public signup endpoint for direct account creation.',
            'A WordPress plugin that adds the Growth Desk chat to a customer\'s site, delivered as a pre-configured download.',
            'A privacy-safe analytics event layer on the data layer — IDs and categories only, never conversation text or personal data — ready to connect behind consent.',
            'Unit tests with Vitest, end-to-end and accessibility tests with Playwright and axe, and translation coverage tests.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/digital-whale-web/digital-whale-01.webp',
      '/img/img/digital-whale-web/digital-whale-02.webp',
      '/img/img/digital-whale-web/digital-whale-03.webp',
      '/img/img/digital-whale-web/digital-whale-04.webp',
      '/img/img/digital-whale-web/digital-whale-05.webp',
      '/img/img/digital-whale-web/digital-whale-06.webp',
      '/img/img/digital-whale-web/digital-whale-07.webp',
      '/img/img/digital-whale-web/digital-whale-08.webp',
      '/img/img/digital-whale-web/digital-whale-09.webp',
      '/img/img/digital-whale-web/digital-whale-10.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://digitalwhale.io',
  },
  {
    slug: 'chris-clarke',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Real Estate • Rental Property Management',
    locations: [
      { flag: '🇨🇦', label: 'Vancouver, British Columbia, Canada' },
    ],
    title: 'Chris Clarke Property Management',
    subtitle: 'Evidence-Controlled Website for a Licensed Rental Property Manager',
    whatIs: `Chris Clarke Property Management is the public website of a licensed rental property manager serving owners in Vancouver and the Lower Mainland. It speaks to people who own one or a few rental homes and are deciding whether to hand off the day-to-day work — tenant placement, rent administration, repair coordination and tenant communication — to a professional they can actually speak to.

Visitors can read what the service covers, find the situation that matches theirs (first-time landlord, owner moving away, small portfolio, owner switching managers), browse a Landlord Decision Centre with nine topics and the latest articles from the CMS, read verified Google reviews, verify the manager's licence with the provincial regulator, and reach a contact page with phone, email and an enquiry form. A hosted AI assistant is available from every call to action, with phone, email and the form always working as a fallback.

The site was rebuilt end to end from a 26-record editorial handoff that defined copy, routes, actions, content models and publication gates. The engineering work is concentrated in making those rules hold in code: copy that is verified line by line by automated tests, proof records that cannot render without an approved source, an enquiry pipeline that only reports success after every delivery channel accepts the lead, and a routing layer ready for seven additional languages without any of them going live before a reviewed translation exists.`,
    problemSolved: `A property manager working under a regulated licence sells trust, and every public claim carries weight: a property shown as managed, an owner story, an answer about BC tenancy rules or a rating all need to be true and permissioned. The editorial handoff behind the rebuild made that explicit, with publication gates for legal pages, proof records, translations and the enquiry form. The challenge was turning a document of rules into a site that enforces them on its own, so content can grow over time without anyone re-reading the handoff before each publish.

The system resolves that with gates written into the code. Properties, client stories and Decision Centre answers are typed records whose source, permission and last-verified date are required but never rendered; a record missing any of them is dropped before it reaches a page. Example records used to review the templates are labelled, noindexed, excluded from the sitemap and switched off in production builds. Legal pages stay out of the index until an approved body and effective date exist. The enquiry endpoint stays closed behind a feature flag until the privacy policy is approved and delivery is tested.

Correctness is enforced by a Playwright suite built from the handoff itself: every page record is checked for its exact SEO title, meta description, every line of copy and a single h1; a full crawl verifies internal links, canonicals, JSON-LD, redirects, sitemap, robots, security headers and a list of claims the brand brief rules out; and axe runs WCAG 2.1 A/AA checks on every page type on desktop and mobile.`,
    techStack: [
      'TypeScript 5',
      'Next.js 15',
      'React 19',
      'Tailwind CSS 3',
      'Keystone design system (CSS Modules)',
      'next/font (Fraunces, Figtree, Archivo)',
      'Strapi 5',
      'ISR + on-demand revalidation',
      'Zod',
      'React Hook Form',
      'Postmark',
      'Google Places API',
      'JSON-LD',
      'Google Analytics 4',
      'Playwright',
      'axe-core',
      'Docker',
      'Bitbucket Pipelines',
      'Cloudflare',
    ],
    learnings: [
      'Copy as a tested contract: the Playwright suite reads the handoff’s page records and asserts the exact SEO title, meta description, every line of visible copy and a single h1 per page, so an edit that drifts from the approved wording fails CI instead of reaching production.',
      'Brand rules enforced by a crawler: a full-site crawl checks every internal link, canonical and JSON-LD block, and scans visible text for claims the brand brief rules out, exclamation marks and unfilled placeholders. Google reviews are excluded from the scan because they are quoted verbatim in the reviewers’ own words.',
      'Evidence gating in the data layer: property, story and answer records carry source, permission and last-verified fields that are required and never rendered. A record missing one is dropped in the mapping layer, so an incomplete record degrades to absence instead of a page with gaps.',
      'Example content that cannot leak: sample records exist so the templates can be reviewed before real ones are published, and they are labelled "Example", noindexed, excluded from the sitemap and off in production builds unless explicitly enabled.',
      'Idempotent lead delivery: each enquiry carries an idempotency key, and delivery state is tracked per channel, so a retry after a partial failure repeats only the channel that failed. The visitor is told the enquiry was received only after the email and, when configured, the CRM webhook have both accepted it.',
      'Localization readiness without premature launch: seven additional languages are configured, typed against the English dictionary with satisfies, and switched on only when listed as enabled. A pseudo-locale renders accented, lengthened English to expose any text that bypasses the dictionary.',
      'Prefix-less English through middleware: unprefixed URLs are rewritten to the English route, /en paths redirect permanently to their canonical form, and a cookie restores a returning visitor’s chosen language once more than one is live.',
      'Server-only third-party data with a fallback: Google reviews come from the Places API on the server, cached for an hour, so the key never reaches the browser; when the API is unavailable the section renders a verbatim snapshot instead of an empty block.',
      'Measurement without personal data: eight GA4 events cover calls to action, assistant opens, contact channels, lead attempts and content views, and carry page and channel context only, never names, emails, phone numbers or chat text.',
      'Design chosen from options: eleven internal design directions were built as noindexed routes before the Keystone system was selected and applied across the site.',
    ],
    architecture: {
      body: `A server-rendered Next.js 15 App Router application organized as two route groups: the public site under a single localized tree, and an internal design-exploration area kept out of the index. Durable copy lives in typed TypeScript dictionaries, structural content such as Decision Centre topics and navigation lives in content modules, and records that change over time — properties, client stories, answers and articles — come from a shared headless CMS through ISR and an on-demand revalidation webhook.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Seventeen page routes covering home, services, who-we-help with a dedicated switching page, properties and client stories with detail pages, a nine-topic Decision Centre with answer pages, about, contact, legal pages and privacy preferences.',
            'Sitewide facts — contact details, navigation order, licence data and feature flags — defined once in a single content module and read by every page.',
            'A custom Keystone design system: tokens, headline primitives, section blocks and a reveal component that respects reduced-motion preferences.',
            'Legacy URLs mapped to their equivalent content with permanent redirects, never to the home page.',
          ],
        },
        {
          title: 'Content & Publication Gates',
          bullets: [
            'Typed records for properties, client stories and answers, with internal source, permission and verification fields.',
            'Property status labels derived from underlying facts — currently managed, available for rent, recently rented — instead of stored as a marketing label.',
            '"Read next" links render only for authored answers; proposed titles alone never produce a link.',
            'Legal pages stay noindex and out of the sitemap until an approved body and effective date are added.',
            'Optional sections disappear when empty, and copy is never shown with raw template tokens.',
          ],
        },
        {
          title: 'Enquiries & Assistant',
          bullets: [
            'Enquiry endpoint validated with Zod, protected by a honeypot field and a per-IP rate limit.',
            'Email delivery through Postmark plus an optional CRM webhook with its own idempotency header, bearer secret and timeout.',
            'Every chat call to action opens the hosted AI assistant and falls back to the contact page; phone, email and form always work.',
            'First-touch attribution captured on arrival and attached to the enquiry payload.',
          ],
        },
        {
          title: 'SEO & Structured Data',
          chips: [
            'Self-canonical per page',
            'hreflang-ready',
            'Organization',
            'Person',
            'ProfilePage',
            'EducationalOccupationalCredential',
            'BreadcrumbList',
            'Article',
            'Generated sitemap',
            'Generated robots',
          ],
        },
      ],
    },
    infra: {
      body: `Deployed as a Docker container on the studio's own server behind Cloudflare, with three deployment environments driven from Bitbucket Pipelines and every secret injected at deploy time.`,
      groups: [
        {
          title: 'Containers & Build',
          bullets: [
            'Multi-stage Dockerfile on node:21-alpine with development and production targets selected from the environment.',
            'Compose healthcheck polling the app every 30 seconds with a start period.',
            'Stale build artifacts removed before every build so each image starts clean.',
          ],
        },
        {
          title: 'CI/CD',
          bullets: [
            'Branch-based pipelines for production, staging and development, each piping a deploy script over SSH to its host.',
            'The deploy script hard-resets the checkout to the branch and rewrites the environment file on every deploy, so no credentials live in the repository.',
            'A test command that builds with example content and the enquiry form enabled, then runs the full end-to-end suite against that build.',
          ],
        },
        {
          title: 'Edge, Security & Freshness',
          bullets: [
            'Content security policy with an explicit allowlist for the assistant, the CMS, analytics and Cloudflare Insights, plus HSTS, frame, referrer and permissions headers.',
            'CMS records cached for ten minutes under a shared tag, Decision Centre articles refreshed every five minutes, and a secret-protected webhook that revalidates content on publish without a redeploy.',
            'An unreachable CMS renders empty states instead of breaking pages.',
          ],
        },
      ],
    },
    deliverables: {
      body: `A rebuilt public website in production, with its design system, content gates, automated test suite and deployment pipeline.`,
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            'Home with hero, owner situations, the manager’s introduction with licence verification, a Google reviews carousel, FAQ and closing call to action.',
            'Services page structured as five areas of work, plus who-we-help with four owner situations and a dedicated page for owners switching managers.',
            'Landlord Decision Centre with nine topics, answer templates and the latest CMS articles with a show-all control.',
            'Properties and client stories with listing and detail templates, about, contact with enquiry form, privacy, terms, privacy preferences and a custom 404.',
          ],
        },
        {
          title: 'Integrations',
          bullets: [
            'Shared headless CMS for articles and records, filtered by project.',
            'Google Places API for rating and reviews, with a verbatim fallback snapshot.',
            'Postmark transactional email, optional CRM webhook, hosted AI assistant and Google Analytics 4 with an opt-out page.',
          ],
        },
        {
          title: 'Quality & Documentation',
          bullets: [
            'Playwright suites for copy fidelity, site integrity, interactions, accessibility and localization readiness.',
            'A README mapping where every piece of content lives, the handoff rules the code enforces, the steps to launch a new language and the open publication gates.',
            'Eleven internal design explorations kept in the repository as noindexed reference.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/chris-clarke-web/chris-clarke-01.webp',
      '/img/img/chris-clarke-web/chris-clarke-02.webp',
      '/img/img/chris-clarke-web/chris-clarke-03.webp',
      '/img/img/chris-clarke-web/chris-clarke-04.webp',
      '/img/img/chris-clarke-web/chris-clarke-05.webp',
      '/img/img/chris-clarke-web/chris-clarke-06.webp',
      '/img/img/chris-clarke-web/chris-clarke-07.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://www.chrisclarkepm.com',
  },
  {
    slug: 'washme',
    role: 'Full-stack Engineer',
    engagement: 'Partner project',
    credit: 'Built in partnership with a Canadian studio',
    industry: 'Property Services • Exterior Cleaning',
    locations: [
      { flag: '🇨🇦', label: 'Greater Vancouver, Canada' },
    ],
    title: 'WashMe Property Services',
    subtitle: 'Website for an Exterior Cleaning and Property Care Company',
    whatIs: `WashMe Property Services is an exterior cleaning and property care company serving homes and managed strata properties across Greater Vancouver. Its website introduces the company, explains each service, separates the two audiences it works with — homeowners and the property managers and councils who run strata buildings — and sends every qualified visitor to the quote request flow the company already runs in its field-service software.

The site was rebuilt from a written developer handoff: a content manifest with page IDs, publication status, titles and descriptions; page copy; configuration and SEO contracts; and an image-governance brief. A visitor moves through a home, residential and strata pages, a services hub with six service pages, an Our Work page, About and Our People & Standards, a resources section with FAQs and two maintenance guides, service areas, contact, legal pages and a blog. The company's own job photos appear throughout, and before/after pairs shot from the same spot show real results in a comparison slider on the home and on the service pages.

The home opens on a rounded photo panel that cross-fades between four photos, with a card naming the service on screen and a pause control. A Three.js scene was also built for the home — a house that gets washed zone by zone as the visitor scrolls — and is currently parked at the owner's request, with the component and its assets kept ready to turn back on.`,
    problemSolved: `A property-care company is chosen on trust: the visitor is inviting a crew onto a roof, a balcony or a strata building, and wants proof of the work and clarity about the process before asking for a quote. The handoff added a second requirement: the site could only publish what the company was able to back up. Phone number, street address, founding year, project records, savings claims and city coverage all had open verification items when the build started.

The system answers that with content gating built into the routing layer. Every page in the register carries a publication status — published, commercially gated, evidence-gated, legal-gated, redirect-only or system — and that single field decides whether a page is linked, indexed and listed in the sitemap. Unverified business details stay hidden until they are supplied through configuration, and the structured data carries only confirmed facts: no ratings, prices, phone or address. Pages waiting on evidence exist and build, but stay unlinked and noindex until the owner clears them.

Quote requests go to the company's existing field-service client hub, so the site never duplicates a booking system. That destination is validated at build time — it must be HTTPS on the allowed host — and every quote button falls back to the contact page if it is ever misconfigured. Reviews come straight from Google, shown in Google's order without editing, and the module hides when no data is available.`,
    techStack: [
      'TypeScript 5',
      'Next.js 15',
      'React 19',
      'Custom CSS design tokens',
      'next/font (Figtree, Inter)',
      'Three.js (WebGL, custom GLSL)',
      'sharp (AVIF image pipeline)',
      'Headless CMS (blog)',
      'Google Places API',
      'Google Analytics 4 (consent-gated)',
      'JSON-LD',
      'react-icons',
      'Docker',
      'Bitbucket Pipelines',
      'Cloudflare',
    ],
    learnings: [
      'Publication status as the single source of routing truth: every page in the register carries a status, and three small functions derive from it whether the page is published, indexable and listed in the sitemap. Gating a page is a one-word change, and a gated page can never be linked by accident because the internal crawl checks it.',
      'Content separated from presentation: all copy lives in one typed content module, transcribed verbatim from the handoff, and a single catch-all route renders every page from a discriminated union of block types — prose, cards, link grids, audiences, FAQ, calls to action, reviews, before/after and contact. A new page is a register entry plus a content object.',
      'Structured data bounded by verified facts: the JSON-LD graph emits Organization, Service, BreadcrumbList and FAQPage, with no review schema, ratings, prices, phone or address, because those were not yet confirmed. Unverified business details are read from configuration and stay hidden while they are empty.',
      'One-hop redirects: legacy URLs and missing trailing slashes are resolved in the same middleware pass, so an old link reaches its destination in a single redirect instead of a chain. Renamed legal pages redirect permanently, and the old quote route redirects temporarily until the owner confirms its final destination.',
      'A before/after slider that does not fight the page scroll: with a mouse the handle follows the pointer, on touch screens only a horizontal drag moves it while vertical swipes still scroll the page, and a visually hidden range input carries the same value for keyboards and screen readers. Only pairs photographed from the same spot are used.',
      'An image pipeline that never resizes on request: a build script pre-renders every photo at fixed widths in AVIF, plus a 24-pixel preview for the blur-up, and a custom next/image loader picks the smallest static file wide enough for the slot. Photos load straight from the CDN, and the hero no longer sits empty while the server encodes.',
      'Analytics only after consent: the consent banner offers analytics or essential only, the measurement script is injected only after the visitor accepts, IP anonymization is on, and withdrawing consent disables collection and clears the analytics cookies.',
      'Accessible motion: the hero rotation has a pause control and never starts for visitors who prefer reduced motion, the scrim behind the title was measured so white text keeps at least 4.5:1 contrast over the brightest tenth of each photo, and entrance animations respect the same preference.',
      'A third-party chat with a fallback: the assistant widget loads from its own host, the site buttons open it through the widget API, and if it has not loaded within 8 seconds those buttons open a panel offering the quote link and the contact page instead.',
      'A 3D scene tuned for real devices: the house is drawn with custom GLSL dirt and wash shaders, cleaned zone by zone as the visitor scrolls with a capped clean rate so a fast scroll never rushes it, and ambient occlusion only on desktop while phones get smaller textures and a lower pixel ratio. The scene loads only when its section is within one screen of view.',
    ],
    architecture: {
      body: `A server-rendered Next.js 15 App Router site with no database of its own. The central decision is a typed content layer: a route register mirroring the handoff manifest — page ID, URL, status, title, description and parent — and a content module holding every page as a list of typed blocks. One catch-all route resolves a URL to its register entry, renders its blocks and derives metadata, breadcrumbs and structured data from the same record, so the navigation, the sitemap and the JSON-LD cannot drift from the content.`,
      groups: [
        {
          title: 'Application Architecture',
          bullets: [
            'Next.js 15 App Router with a single catch-all route for the site and separate route groups for the blog and the hidden legacy pages.',
            'A route register with 34 entries and seven publication statuses, from which publishing, indexing, sitemap inclusion and breadcrumb trails are derived.',
            'Page content as a discriminated union of block types rendered by one view component, with copy kept verbatim from the handoff.',
            'Middleware that resolves legacy redirects and trailing slashes in one hop.',
            'Client components limited to concrete interaction: hero rotation, before/after slider, mobile menu, consent, chat launcher and the 3D scene.',
          ],
        },
        {
          title: 'Platform Features',
          bullets: [
            'Home hero with four cross-fading photos, a service card with one progress bar per photo and a pause control.',
            'Before/after comparison slider with the company’s own job photos on the home and the service pages.',
            'Residential and strata audience pages, a services hub with six service pages, resources with FAQs and maintenance guides, and service areas.',
            'Blog read from a headless CMS, refreshed every 10 minutes, with reading time and dates in Vancouver time.',
            'Live Google reviews through the Places API, cached for a day and hidden when no data is available.',
            'Every quote button links to the company’s existing field-service client hub, validated at build time with a fallback to the contact page.',
          ],
        },
        {
          title: '3D Scene',
          bullets: [
            'A two-storey house with garage, porch and garden at golden hour, built in Three.js with CC0 textures and a sky panorama.',
            'Custom GLSL for dirt by surface type — siding, roof streaks, moss, gutters, glass, concrete and wood — with wet and freshly washed states.',
            'Five wash zones in cleaning order, driven by scroll progress and eased so the clean never outruns the page.',
            'Ambient occlusion and post-processing on desktop; smaller textures, fewer leaves and a lower pixel ratio on phones; a still render when WebGL is unavailable.',
          ],
        },
        {
          title: 'SEO & Trust Layer',
          chips: [
            'Per-page metadata',
            'Generated sitemap',
            'Generated robots',
            'Organization',
            'Service',
            'BreadcrumbList',
            'FAQPage',
            'Noindex for gated pages',
            'Staging noindex switch',
            'Consent-gated analytics',
          ],
        },
      ],
    },
    infra: {
      body: `Deployed as a Docker container on the partner studio's own servers behind Cloudflare, with production and staging fed from separate branches. Runtime behaviour is controlled by a small configuration contract with safe defaults, so a missing variable keeps the site working instead of breaking it.`,
      groups: [
        {
          title: 'Containers & Build',
          bullets: [
            'Multi-stage Dockerfile on node:21-alpine with development and production targets, selected from the environment in Compose.',
            'Compose healthcheck polling the app every 30 seconds with a start period.',
            'Photos pre-built at fixed widths by a build script, so the running server never resizes images.',
          ],
        },
        {
          title: 'CI/CD',
          bullets: [
            'Bitbucket Pipelines: the main branch deploys to production and the develop branch to staging.',
            'Each deploy pipes a script over SSH to the deployer account, which updates the checkout, writes a fresh environment file from deployment variables and rebuilds the container.',
            'No credentials in the repository.',
          ],
        },
        {
          title: 'Configuration & Edge',
          bullets: [
            'A configuration contract for the quote URL, site origin, contact details, analytics ID, chat tenant and indexing.',
            'A single switch turns staging noindex and makes robots disallow everything, so staging never competes with production.',
            'A content security policy in production allowlisting only the payment, analytics, maps, CMS and chat origins the site uses.',
            '3D assets served with year-long immutable caching, with versioned URLs so a change still propagates.',
          ],
        },
      ],
    },
    deliverables: {
      body: `A complete rebuild of the company's website on the approved design direction, delivered to production with its content model, configuration contract and an implementation record of every decision taken with the owner.`,
      groups: [
        {
          title: 'Application Surfaces',
          bullets: [
            'Home, Residential, Strata, Services with six service pages, Our Work, About, Our People & Standards, Resources with FAQs and two maintenance guides, Service Areas, Contact, Privacy, Terms and Blog.',
            'Header that sits transparent over the hero and turns solid on scroll, a full-screen mobile menu, a services sub-navigation, breadcrumbs and a footer with full navigation.',
            'Mobile layout where card groups become horizontal snap rows, cutting the home on a 375px phone from 13,588px to 7,673px tall.',
            'Gated pages — city pages, project pages and plan pages — built and ready, kept unlinked and noindex until their content is verified.',
          ],
        },
        {
          title: 'Integrations',
          bullets: [
            'Field-service client hub for quote requests.',
            'Google Places API for live reviews.',
            'Headless CMS for the blog and an embedded AI chat assistant with a fallback panel.',
            'Google Analytics 4 behind a consent banner.',
          ],
        },
        {
          title: 'Documentation & QA',
          bullets: [
            'An implementation record listing each owner decision with its date, each deviation from the handoff and the release gates still open.',
            'Image records with source and licence for every stock photo, kept apart from the company’s own work photos.',
            'Checked on a production build: 32 routes returning 200 with exactly one H1, no broken internal links, no gated page linked, and 17 pages at six widths from 320 to 1440px with no horizontal scroll and 44px minimum touch targets.',
          ],
        },
      ],
    },
    screenshots: [
      '/img/img/washme-web/washme-01.webp',
      '/img/img/washme-web/washme-02.webp',
      '/img/img/washme-web/washme-03.webp',
      '/img/img/washme-web/washme-04.webp',
      '/img/img/washme-web/washme-05.webp',
      '/img/img/washme-web/washme-06.webp',
      '/img/img/washme-web/washme-07.webp',
      '/img/img/washme-web/washme-08.webp',
      '/img/img/washme-web/washme-09.webp',
    ],
    githubLink: null as any,
    liveDemoLink: 'https://washmeproperty.ca',
  },
];