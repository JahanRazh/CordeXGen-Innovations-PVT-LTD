export type ProjectCategory = "all" | "web" | "mobile" | "software" | "ai";

export interface ShowreelChapter {
  id: number;
  buttonLabel: string;
  title: string;
  headline: string;
  sub: string;
  accent: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  selectService: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  title: string;
  shortDesc: string;
  pill: string;
  metric: string;
  tag: string;
  service: string;
  img: string;
  imgAlt: string;
  quote: string;
  client: string;
  stack: string[];
  summary: string;
}

export interface KpiItem {
  value: string;
  label: string;
}

export interface ImpressionItem {
  initials: string;
  company: string;
  sector: string;
  quote: string;
  author: string;
  metric: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "impressions", label: "Impressions" },
  { id: "contact", label: "Contact" },
] as const;

export const TRUST_ITEMS = [
  "WEB DEVELOPMENT",
  "MOBILE APPLICATIONS",
  "SOFTWARE ENGINEERING",
  "AI & DIGITAL SOLUTIONS",
] as const;

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 0,
    buttonLabel: "01 Web",
    title: "01 / Web Architecture",
    headline: "SUB-SECOND WEB PLATFORMS",
    sub: "Next.js · Edge Delivery · +142% Conversion",
    accent: "#00E5FF",
  },
  {
    id: 1,
    buttonLabel: "02 Mobile",
    title: "02 / Mobile Craft",
    headline: "CROSS-PLATFORM MOBILE APPS",
    sub: "Flutter · iOS & Android · 4.9★ UX",
    accent: "#6657FF",
  },
  {
    id: 2,
    buttonLabel: "03 Systems",
    title: "03 / Enterprise Systems",
    headline: "CUSTOM BUSINESS SOFTWARE",
    sub: "Microservices · Live Telemetry · 99.98% SLA",
    accent: "#00E5A0",
  },
  {
    id: 3,
    buttonLabel: "04 AI / ML",
    title: "04 / Applied AI & ML",
    headline: "INTELLIGENT AUTOMATION",
    sub: "Neural Pipelines · 65% Faster Workflows",
    accent: "#8C79FF",
  },
];

export const ABOUT_FEATURES = [
  "Modern, maintainable, and scalable cloud architecture",
  "Responsive interfaces crafted around real user journeys",
  "Practical AI and automation where they add clear ROI",
  "Transparent engineering from prototype to production",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    icon: "🌐",
    title: "Web Development",
    description:
      "High-performance websites, e-commerce storefronts, admin portals, and modern SaaS apps.",
    selectService: "Web Development",
  },
  {
    icon: "📱",
    title: "Mobile Development",
    description:
      "Smooth Android and iOS applications with clean UI, offline support, and reliable APIs.",
    selectService: "Mobile App Development",
  },
  {
    icon: "⚙️",
    title: "Software Solutions",
    description:
      "Custom business platforms, workflow automation, microservices, and internal tooling.",
    selectService: "Software Development",
  },
  {
    icon: "🤖",
    title: "AI & IT Solutions",
    description:
      "AI-assisted workflows, data pipelines, intelligent assistants, and cloud integrations.",
    selectService: "AI & IT Solutions",
  },
];

export const PORTFOLIO_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "software", label: "Software" },
  { id: "ai", label: "AI / ML" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "business-web-platform",
    category: "web",
    title: "Business Web Platform",
    shortDesc:
      "Modern corporate website experience engineered for speed and conversion.",
    pill: "WEB PLATFORM",
    metric: "+142% Conversion",
    tag: "WEB DEVELOPMENT",
    service: "Web Development",
    img: "/images/project-web-platform.jpg",
    imgAlt: "Business Web Platform UI mockup",
    quote:
      "CordeXGen Innovations rebuilt our entire digital presence into a fast, conversion-ready web platform.",
    client: "Elena Vance · VP Digital, Northstar Corp",
    stack: ["Next.js", "TypeScript", "Edge CDN", "+142% Lead Lift"],
    summary:
      "Responsive multi-section corporate platform engineered for sub-second load times, clear conversion funnels, and structured content management.",
  },
  {
    id: "mobile-app-experience",
    category: "mobile",
    title: "Mobile App Experience",
    shortDesc:
      "Cross-platform iOS & Android application with real-time telemetry.",
    pill: "MOBILE APP",
    metric: "4.9★ Rating",
    tag: "MOBILE DEVELOPMENT",
    service: "Mobile App Development",
    img: "/images/project-mobile-app.jpg",
    imgAlt: "Mobile App Experience UI mockup",
    quote:
      "The mobile experience feels effortless—our daily active users doubled within sixty days of launch.",
    client: "Marcus Chen · Product Lead, PulsePay",
    stack: ["Flutter", "Firebase", "REST APIs", "4.9★ App Rating"],
    summary:
      "Cross-platform mobile experience focused on crisp navigation, real-time notifications, biometric security, and resilient offline state handling.",
  },
  {
    id: "business-management-system",
    category: "software",
    title: "Business Management System",
    shortDesc:
      "Custom workflow, inventory, and role-based operations platform.",
    pill: "ENTERPRISE",
    metric: "3.2x Faster Ops",
    tag: "SOFTWARE ENGINEERING",
    service: "Software Development",
    img: "/images/project-enterprise-system.jpg",
    imgAlt: "Business Management System dashboard",
    quote:
      "We replaced four disconnected spreadsheets with one unified operations hub.",
    client: "David K. · COO, Vanguard Logistics",
    stack: ["React.js", "Node.js", "PostgreSQL", "3.2x Faster Ops"],
    summary:
      "Role-based operational platform streamlining orders, inventory, team approvals, and audit trails with reliable backend services.",
  },
  {
    id: "ai-intelligence-platform",
    category: "ai",
    title: "AI Intelligence Platform",
    shortDesc: "Applied machine learning workflow for intelligent automation.",
    pill: "AI / ML",
    metric: "65% Time Saved",
    tag: "AI / MACHINE LEARNING",
    service: "AI & IT Solutions",
    img: "/images/project-ai-platform.jpg",
    imgAlt: "AI Intelligence Platform neural visualization",
    quote:
      "Automated document triage cut our manual review queue by more than 65%.",
    client: "Priya Nair · Head of Data, MetricFlow",
    stack: ["Python", "AI Pipelines", "FastAPI", "65% Time Saved"],
    summary:
      "Decision-support and automation workflow combining structured business data, model inference APIs, and human-in-the-loop review.",
  },
  {
    id: "ecommerce-experience",
    category: "web",
    title: "E-Commerce Experience",
    shortDesc:
      "High-converting digital storefront with instant catalog filtering.",
    pill: "COMMERCE",
    metric: "-38% Drop-off",
    tag: "WEB DEVELOPMENT",
    service: "Web Development",
    img: "/images/project-ecommerce.jpg",
    imgAlt: "E-Commerce digital storefront UI",
    quote:
      "Checkout abandonment dropped immediately thanks to the streamlined mobile-first storefront.",
    client: "Sonia Patel · Founder, NexaRetail",
    stack: ["Next.js", "Stripe", "MongoDB", "-38% Drop-off"],
    summary:
      "Conversion-focused digital storefront with instant catalog filtering, streamlined checkout flow, and mobile-first merchandising.",
  },
  {
    id: "analytics-dashboard",
    category: "software",
    title: "Analytics Dashboard",
    shortDesc: "Executive reporting and live telemetry visualization suite.",
    pill: "ANALYTICS",
    metric: "Live Telemetry",
    tag: "SOFTWARE SOLUTIONS",
    service: "Software Development",
    img: "/images/about-studio.jpg",
    imgAlt: "Analytics Dashboard workspace",
    quote:
      "Leadership now has real-time visibility into every KPI without waiting for Friday exports.",
    client: "Liam Brooks · Director, Apex Cloud",
    stack: ["React.js", "Python", "MySQL", "Real-Time KPIs"],
    summary:
      "Executive reporting workspace turning raw operational metrics into actionable KPIs, trend comparisons, and exportable views.",
  },
];

export const KPI_STATS: KpiItem[] = [
  { value: "40+", label: "Digital Products Shipped" },
  { value: "99.98%", label: "Production Uptime SLA" },
  { value: "4.9 / 5", label: "Client Impression Score" },
  { value: "3.2x", label: "Avg. Workflow Speedup" },
];

export const CLIENT_IMPRESSIONS: ImpressionItem[] = [
  {
    initials: "VL",
    company: "Vanguard Logistics",
    sector: "Enterprise Operations",
    quote:
      "CordeXGen Innovations engineered our custom dispatch and inventory portal ahead of schedule. Their code quality and architectural clarity set a new bar for our internal teams.",
    author: "David K., COO",
    metric: "3.2x Faster Ops",
  },
  {
    initials: "PP",
    company: "PulsePay FinTech",
    sector: "Mobile Platform",
    quote:
      "From interactive prototypes to App Store release, every screen felt cohesive and fast. Customer onboarding completion jumped significantly in week one.",
    author: "Marcus Chen, Product Lead",
    metric: "+68% Onboarding",
  },
  {
    initials: "NR",
    company: "NexaRetail Group",
    sector: "E-Commerce & AI",
    quote:
      "Their team combined a high-converting storefront with smart catalog recommendations. Support tickets dropped while average order value climbed.",
    author: "Sonia Patel, Founder",
    metric: "+142% Conversion",
  },
];

export const TECH_STACK = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Python",
  "Flutter",
  "React Native",
  "Firebase",
  "MySQL",
  "MongoDB",
  "AI / ML",
  "REST APIs",
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Clarify business objectives, target users, scope, and success metrics.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Map user journeys, interface architecture, and technical milestones.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Build iteratively with clean code, API integrations, and thorough QA.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Launch smoothly, monitor performance, and iterate as you grow.",
  },
];

export const SERVICE_OPTIONS = [
  "Web Development",
  "Mobile App Development",
  "Software Development",
  "AI & IT Solutions",
  "Other",
] as const;

export interface CompanyValue {
  number: string;
  title: string;
  description: string;
}

export interface ServiceDetail {
  slug: string;
  icon: string;
  image: string;
  title: string;
  tagline: string;
  description: string;
  selectService: string;
  category: Exclude<ProjectCategory, "all">;
  techUsed: string[];
  outcomes: string[];
  deliverables: string[];
}

export interface OpenRole {
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
}

export const COMPANY_VALUES: CompanyValue[] = [
  {
    number: "01",
    title: "Engineering Rigor",
    description:
      "Clean architecture, automated checks, and maintainable codebases built to outlast initial launch.",
  },
  {
    number: "02",
    title: "Outcome Obsessed",
    description:
      "Every feature is measured against business KPIs—conversion lift, latency, and operational speed.",
  },
  {
    number: "03",
    title: "Transparent Delivery",
    description:
      "Weekly demos, clear milestones, and direct access to the engineers building your product.",
  },
  {
    number: "04",
    title: "Practical AI",
    description:
      "Applied intelligence and automation where they genuinely reduce manual effort and improve accuracy.",
  },
];

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "web-development",
    icon: "🌐",
    image: "/images/service-web.jpg",
    title: "Web Development",
    tagline: "Sub-second marketing sites, SaaS platforms & storefronts",
    description:
      "We architect responsive web applications with Next.js, React, and edge delivery so your brand loads fast, ranks well, and converts visitors into customers.",
    selectService: "Web Development",
    category: "web",
    techUsed: ["Next.js", "React.js", "TypeScript", "Edge CDN", "Stripe"],
    outcomes: [
      "Sub-second page transitions & Core Web Vitals",
      "SEO-ready server rendering & structured metadata",
      "Conversion-optimized responsive UI across devices",
    ],
    deliverables: [
      "Custom Next.js & TypeScript web applications",
      "High-converting e-commerce & checkout flows",
      "Role-based admin portals & CMS integration",
      "Core Web Vitals & technical SEO optimization",
    ],
  },
  {
    slug: "mobile-development",
    icon: "📱",
    image: "/images/service-mobile.jpg",
    title: "Mobile Development",
    tagline: "Cross-platform iOS & Android experiences",
    description:
      "From consumer fintech to field-ops apps, we build smooth mobile experiences with resilient offline state, push notifications, and biometric security.",
    selectService: "Mobile App Development",
    category: "mobile",
    techUsed: ["Flutter", "React Native", "Firebase", "REST APIs", "Biometrics"],
    outcomes: [
      "Single codebase for iOS & Android with native feel",
      "Resilient offline-first sync & push notifications",
      "End-to-end App Store & Play Store deployment",
    ],
    deliverables: [
      "Flutter & React Native iOS/Android apps",
      "Real-time sync, offline caching & push alerts",
      "Secure REST & GraphQL API integrations",
      "App Store & Google Play release management",
    ],
  },
  {
    slug: "software-solutions",
    icon: "⚙️",
    image: "/images/service-software.jpg",
    title: "Software Solutions",
    tagline: "Bespoke internal platforms & enterprise automation",
    description:
      "Replace fragmented spreadsheets and manual approvals with unified operational hubs tailored to your exact workflows and compliance needs.",
    selectService: "Software Development",
    category: "software",
    techUsed: ["Node.js", "Python", "PostgreSQL", "MySQL", "Microservices"],
    outcomes: [
      "Unified operations replacing manual spreadsheets",
      "Real-time executive telemetry & audit trails",
      "Scalable role-based permissions & APIs",
    ],
    deliverables: [
      "Custom ERP, inventory & dispatch portals",
      "Microservices & event-driven backend APIs",
      "Executive analytics & live telemetry dashboards",
      "Role-based access control & audit logging",
    ],
  },
  {
    slug: "ai-it-solutions",
    icon: "🤖",
    image: "/images/service-ai.jpg",
    title: "AI & IT Solutions",
    tagline: "Intelligent workflows & cloud modernization",
    description:
      "Integrate practical AI pipelines, document triage, and automated customer workflows into your existing cloud infrastructure.",
    selectService: "AI & IT Solutions",
    category: "ai",
    techUsed: ["Python", "AI / ML", "FastAPI", "RAG Pipelines", "Cloud CI/CD"],
    outcomes: [
      "65%+ reduction in manual document & ticket triage",
      "Human-in-the-loop accuracy & auditability",
      "Hardened cloud infrastructure with 99.98% SLA",
    ],
    deliverables: [
      "LLM-powered assistants & RAG knowledge bases",
      "Automated document & ticket triage pipelines",
      "Cloud migration, CI/CD & observability setup",
      "API security hardening & SLA monitoring",
    ],
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    title: "Senior Full-Stack Engineer (Next.js / Node.js)",
    department: "Web Engineering",
    type: "Full-Time",
    location: "Remote / Hybrid (Sri Lanka)",
    summary:
      "Lead architecture and delivery for client SaaS platforms, APIs, and high-traffic web applications.",
  },
  {
    title: "Mobile Application Developer (Flutter / React Native)",
    department: "Mobile Craft",
    type: "Full-Time",
    location: "Remote / Hybrid (Sri Lanka)",
    summary:
      "Build polished cross-platform iOS and Android apps with smooth animations and offline-first sync.",
  },
  {
    title: "Applied AI & Backend Engineer (Python / FastAPI)",
    department: "AI & Systems",
    type: "Full-Time",
    location: "Remote / Hybrid (Sri Lanka)",
    summary:
      "Design data pipelines, model inference APIs, and intelligent workflow automations for enterprise clients.",
  },
  {
    title: "UI/UX Product Designer",
    department: "Design Studio",
    type: "Full-Time / Contract",
    location: "Remote",
    summary:
      "Craft interactive prototypes, design systems, and conversion-focused web and mobile interfaces.",
  },
];

export const CAREER_PERKS = [
  "Flexible remote-first schedule",
  "Direct ownership of real production products",
  "Modern tech stack (Next.js, Flutter, Python, Cloud)",
  "Continuous learning & certification support",
] as const;
