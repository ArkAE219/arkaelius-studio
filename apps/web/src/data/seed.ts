import type {
  PricingTier,
  ProjectItem,
  ServiceItem,
} from "@/types/studio";

export const STUDIO_CONTACT = {
  brand: "ArkAelius Studio",
  tagline: "Build the Future with AI",
  email: "arkaeliusstudio@gmail.com",
  website: "https://arkaelius-studio-web.vercel.app",
  github: "https://github.com/ArkAE219/arkaelius-studio",
} as const;

export const BUDGET_RANGES = [
  "Under $3,500",
  "$3,500 – $7,000",
  "$7,000 – $15,000",
  "$15,000 – $30,000",
  "$30,000+",
  "Not sure yet",
] as const;

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "srv-ai-dev",
    slug: "ai-development",
    title: "AI Development",
    shortLabel: "Applied AI & Agents",
    description:
      "Production AI systems built around real business workflows—LLM integrations, retrieval pipelines, intelligent assistants, and evaluation harnesses.",
    deliverables: [
      "Custom RAG & vector search pipelines",
      "Multi-step AI agents & tool calling",
      "Prompt engineering & latency optimization",
      "Guardrails, logging & eval benchmarks",
    ],
    iconName: "brain",
    featured: true,
    order: 1,
  },
  {
    id: "srv-fullstack-web",
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    shortLabel: "Web Platforms",
    description:
      "Fast, accessible, SEO-ready web applications engineered with Next.js, React, TypeScript, and resilient server architectures.",
    deliverables: [
      "Next.js App Router & React 19 systems",
      "Type-safe APIs & database architecture",
      "Core Web Vitals & technical SEO",
      "Authentication, roles & audit security",
    ],
    iconName: "globe",
    featured: true,
    order: 2,
  },
  {
    id: "srv-saas-dev",
    slug: "saas-development",
    title: "SaaS Development",
    shortLabel: "Multi-Tenant SaaS",
    description:
      "End-to-end SaaS product engineering from MVP validation to multi-tenant billing, analytics dashboards, and team workspaces.",
    deliverables: [
      "Multi-tenant workspace architecture",
      "Subscription billing & usage metering",
      "Admin consoles & customer portals",
      "CI/CD & scalable cloud deployment",
    ],
    iconName: "layers",
    featured: true,
    order: 3,
  },
  {
    id: "srv-ui-ux",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortLabel: "Product Design",
    description:
      "Clarity-first product interfaces, design systems, and interactive prototypes crafted to elevate brand trust and usability.",
    deliverables: [
      "Information architecture & user flows",
      "Component libraries & design tokens",
      "Responsive light/dark interface systems",
      "Interactive prototypes & usability review",
    ],
    iconName: "palette",
    featured: false,
    order: 4,
  },
  {
    id: "srv-automation",
    slug: "automation",
    title: "Automation",
    shortLabel: "Workflow Ops",
    description:
      "Reliable background pipelines that connect CRMs, internal tools, notifications, and AI classification to eliminate repetitive manual work.",
    deliverables: [
      "Webhook & event-driven orchestration",
      "Automated lead routing & reporting",
      "Document extraction & data sync",
      "Retry logic, alerting & observability",
    ],
    iconName: "workflow",
    featured: false,
    order: 5,
  },
  {
    id: "srv-ecommerce",
    slug: "e-commerce-development",
    title: "E-commerce Development",
    shortLabel: "Digital Commerce",
    description:
      "High-conversion storefronts and custom commerce platforms engineered for speed, structured inventory, and seamless checkout.",
    deliverables: [
      "Custom storefronts & headless commerce",
      "Catalog filtering & instant search",
      "Checkout, payments & order workflows",
      "Inventory & fulfillment integrations",
    ],
    iconName: "shopping-bag",
    featured: false,
    order: 6,
  },
  {
    id: "srv-custom-software",
    slug: "custom-software-solutions",
    title: "Custom Software Solutions",
    shortLabel: "Bespoke Engineering",
    description:
      "Tailored internal platforms, APIs, and domain-specific software built cleanly when off-the-shelf tools create bottlenecks.",
    deliverables: [
      "Technical discovery & system blueprint",
      "Bespoke portals & internal dashboards",
      "Third-party API & legacy integrations",
      "Documentation & team handover",
    ],
    iconName: "code",
    featured: false,
    order: 7,
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-healthcare",
    slug: "ai-healthcare-platform",
    title: "AI Healthcare Platform",
    category: "AI & Web Application",
    tagline:
      "Clinical triage, appointment scheduling, and AI-assisted intake synthesis.",
    description:
      "An AI-powered healthcare web platform designed for patient management, structured appointment scheduling, and clinician-ready diagnostic summaries.",
    challenge:
      "Clinics often juggle fragmented intake forms, manual appointment coordination, and unstructured patient notes that slow down consultation prep.",
    solution:
      "We engineered a unified Next.js & TypeScript workspace that structures patient intake data, assists staff with AI-generated pre-visit summaries, and provides an accessible real-time scheduling calendar.",
    architecture:
      "Server-rendered App Router application backed by strict Zod schema validation, role-scoped clinical views, and structured OpenAI API pipelines with deterministic JSON outputs.",
    deliverables: [
      "Patient intake & triage interface",
      "Clinician schedule & status console",
      "Structured AI summary workflow",
      "Responsive light/dark clinical UI",
    ],
    image: "/projects/healthcare.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API"],
    featured: true,
    year: "2025",
    order: 1,
  },
  {
    id: "proj-farmer",
    slug: "farmer-marketplace",
    title: "Farmer Marketplace",
    category: "B2B Marketplace",
    tagline:
      "Direct-to-buyer agricultural commerce with transparent harvest pricing.",
    description:
      "A B2B marketplace platform connecting agricultural producers directly with wholesale buyers through structured produce catalogs and order matching.",
    challenge:
      "Regional producers lacked direct digital visibility to wholesale buyers, resulting in opaque pricing and slow manual order coordination.",
    solution:
      "Built a clean marketplace web application featuring real-time produce listings, lot-level pricing tables, and direct buyer-farmer inquiry and order workflows.",
    architecture:
      "Modular React frontend paired with a Node.js API and MongoDB document store optimized for catalog filtering, inventory updates, and order lifecycle tracking.",
    deliverables: [
      "Producer listing & lot management",
      "Buyer discovery & filtering catalog",
      "Transparent harvest pricing view",
      "Order tracking & notification flow",
    ],
    image: "/projects/farmer.png",
    tech: ["React", "Node.js", "MongoDB", "TypeScript"],
    featured: true,
    year: "2025",
    order: 2,
  },
  {
    id: "proj-dashboard",
    slug: "ai-saas-dashboard",
    title: "AI SaaS Dashboard",
    category: "SaaS & Analytics",
    tagline:
      "Unified telemetry, automated workflow runs, and model latency monitoring.",
    description:
      "A modern SaaS analytics and automation dashboard built for monitoring AI usage trends, pipeline execution states, and system latency.",
    challenge:
      "Product teams deploying multiple LLM workflows needed a single, uncluttered control plane to inspect throughput, errors, and automation health.",
    solution:
      "Designed and implemented a Linear-inspired telemetry workspace with crisp typographic hierarchy, filterable workflow status tables, and real-time performance indicators.",
    architecture:
      "Next.js App Router dashboard utilizing server-fetched metrics, accessible chart layouts, and modular Tailwind v4 design tokens across light and dark modes.",
    deliverables: [
      "Usage & cost trend visualization",
      "Automated pipeline status monitor",
      "Model latency & reliability views",
      "Full light & dark design system",
    ],
    image: "/projects/dashboard.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "AI Pipelines"],
    githubUrl: "https://github.com/ArkAE219/arkaelius-studio",
    featured: true,
    year: "2026",
    order: 3,
  },
];

export const DEFAULT_PRICING: PricingTier[] = [
  {
    id: "price-mvp",
    slug: "launch-mvp",
    name: "Launch Sprint",
    tagline: "For early-stage teams validating a product or AI workflow",
    priceRange: "$3,500 – $7,000",
    timeline: "3 – 5 weeks",
    description:
      "Focused design and full-stack engineering to ship a clean, production-grade v1 without bloat.",
    features: [
      "Product architecture & technical specification",
      "Custom responsive UI/UX (light & dark ready)",
      "Core Next.js + TypeScript web application",
      "Authentication, database & contact/lead workflows",
      "Production deployment & source code handover",
    ],
    highlighted: false,
    ctaLabel: "Start Launch Sprint",
    order: 1,
  },
  {
    id: "price-growth",
    slug: "growth-saas",
    name: "SaaS & AI Platform",
    tagline: "For startups and businesses building full digital products",
    priceRange: "$8,000 – $18,000",
    timeline: "6 – 10 weeks",
    description:
      "Comprehensive UI/UX design, scalable full-stack development, and production AI or automation capabilities.",
    features: [
      "Full product design system & interactive flows",
      "Multi-tenant SaaS or custom web platform",
      "Applied AI integration (RAG, agents, workflows)",
      "Admin dashboard, analytics & role-based access",
      "Automated testing, SEO & post-launch support window",
    ],
    highlighted: true,
    ctaLabel: "Build Your Platform",
    order: 2,
  },
  {
    id: "price-custom",
    slug: "custom-enterprise",
    name: "Custom Engagement",
    tagline: "For complex software systems and ongoing engineering partnership",
    priceRange: "Custom Scope",
    timeline: "Tailored roadmap",
    description:
      "Dedicated architecture, bespoke integrations, or multi-phase product engineering scoped around your roadmap.",
    features: [
      "Technical discovery & system audit",
      "Custom APIs, legacy integrations & automation",
      "Dedicated engineering & design milestones",
      "Security review & performance optimization",
      "Flexible retainer or milestone-based delivery",
    ],
    highlighted: false,
    ctaLabel: "Request Custom Quote",
    order: 3,
  },
];
