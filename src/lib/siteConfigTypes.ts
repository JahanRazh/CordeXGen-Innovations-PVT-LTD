import {
  ABOUT_FEATURES,
  CAREER_PERKS,
  CLIENT_IMPRESSIONS,
  COMPANY_VALUES,
  KPI_STATS,
  OPEN_ROLES,
  PROCESS_STEPS,
  PROJECTS,
  SERVICE_DETAILS,
  SERVICES,
  SHOWREEL_CHAPTERS,
  TECH_STACK,
  TRUST_ITEMS,
  type CompanyValue,
  type ImpressionItem,
  type KpiItem,
  type OpenRole,
  type ProcessStep,
  type ProjectItem,
  type ServiceDetail,
  type ServiceItem,
  type ShowreelChapter,
} from "@/data/siteData";

export interface SiteConfig {
  brand: {
    logoPrimary: string;
    logoAccent: string;
    navbarLogo: string;
    footerLogo: string;
    tagline: string;
    companyName: string;
    contactEmail: string;
    availability: string;
  };
  hero: {
    defaultMode: "reel" | "3d";
    statusBadge: string;
    eyebrow: string;
    headingLine1: string;
    headingHighlight: string;
    headingLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  emblem: {
    style?: "prism" | "orbital" | "hex";
    image: string;
    centerCode: string;
    centerSubtitle: string;
    tagOne: string;
    tagTwo: string;
  };
  showreelChapters: ShowreelChapter[];
  trustItems: string[];
  about: {
    eyebrow: string;
    heading: string;
    headingHighlight: string;
    description: string;
    studioImage: string;
    studioTitle: string;
    studioSubtitle: string;
    studioSla: string;
    features: string[];
  };
  companyValues: CompanyValue[];
  services: ServiceItem[];
  serviceDetails: ServiceDetail[];
  projects: ProjectItem[];
  kpis: KpiItem[];
  impressions: ImpressionItem[];
  techStack: string[];
  processSteps: ProcessStep[];
  careers: {
    heroImage: string;
    perks: string[];
    openRoles: OpenRole[];
  };
  legal: {
    lastUpdated: string;
    privacySummary: string;
    termsSummary: string;
  };
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brand: {
    logoPrimary: "Corde",
    logoAccent: "XGen.",
    navbarLogo: "/images/logo/CordeXGen Full Logo .png",
    footerLogo: "/images/logo/CordeXGen Full Logo .png",
    tagline: "Connecting Ideas. Creating Digital Futures.",
    companyName: "CordeXGen Innovations (PVT) LTD",
    contactEmail: "hello@cordexgen.com",
    availability: "Project inquiries welcome",
  },
  hero: {
    defaultMode: "reel",
    statusBadge: "DIGITAL INNOVATION & ENGINEERING",
    eyebrow: "WELCOME TO CORDEXGEN INNOVATIONS",
    headingLine1: "Building The Future Of",
    headingHighlight: "Digital",
    headingLine2: "Innovation.",
    description:
      "We transform ambitious ideas into high-impact digital products. From responsive web and mobile platforms to custom enterprise software and applied AI, we engineer systems built to scale.",
    primaryCta: "Explore Portfolio ↗",
    secondaryCta: "▶ Watch Agency Reel",
  },
  emblem: {
    style: "prism",
    image: "/images/logo/logo XGen.png",
    centerCode: "CXG",
    centerSubtitle: "INNOVATE / CREATE",
    tagOne: "✦ Smart Technology",
    tagTwo: "⌘ Digital Solutions",
  },
  showreelChapters: SHOWREEL_CHAPTERS.map((c) => ({ ...c })),
  trustItems: [...TRUST_ITEMS],
  about: {
    eyebrow: "ABOUT CORDEXGEN",
    heading: "Technology That",
    headingHighlight: "Moves You Forward.",
    description:
      "CordeXGen Innovations (PVT) LTD partners with founders, product leaders, and enterprises to ship fast web applications, cross-platform mobile apps, bespoke software, and intelligent digital workflows tailored to measurable business goals.",
    studioImage: "/images/about-studio.jpg",
    studioTitle: "CordeXGen Innovations Studio",
    studioSubtitle: "Beyond Technology · Built for Scale",
    studioSla: "99.98% SLA",
    features: [...ABOUT_FEATURES],
  },
  companyValues: COMPANY_VALUES.map((v) => ({ ...v })),
  services: SERVICES.map((s) => ({ ...s })),
  serviceDetails: SERVICE_DETAILS.map((s) => ({
    ...s,
    techUsed: [...s.techUsed],
    outcomes: [...s.outcomes],
    deliverables: [...s.deliverables],
  })),
  projects: PROJECTS.map((p) => ({ ...p, stack: [...p.stack] })),
  kpis: KPI_STATS.map((k) => ({ ...k })),
  impressions: CLIENT_IMPRESSIONS.map((i) => ({ ...i })),
  techStack: [...TECH_STACK],
  processSteps: PROCESS_STEPS.map((p) => ({ ...p })),
  careers: {
    heroImage: "/images/careers-team.jpg",
    perks: [...CAREER_PERKS],
    openRoles: OPEN_ROLES.map((r) => ({ ...r })),
  },
  legal: {
    lastUpdated: "December 2026",
    privacySummary:
      "When you submit a project inquiry through our website, we collect the name, email address, selected service, and project details you voluntarily provide. We use your contact details solely to respond to your inquiry and never sell or rent your personal information to third parties.",
    termsSummary:
      "By accessing this website, you agree to comply with these Terms of Service and all applicable laws. All project engagements with CordeXGen Innovations (PVT) LTD are governed by separate written statements of work and master service agreements.",
  },
};
