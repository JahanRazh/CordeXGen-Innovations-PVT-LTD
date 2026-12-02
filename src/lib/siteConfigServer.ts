import { getFirestore } from "firebase-admin/firestore";
import { adminApp } from "@/lib/firebaseAdmin";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/lib/siteConfigTypes";

const COLLECTION = "site_config";
const DOC_ID = "main";

function mergeWithDefaults(partial: Partial<SiteConfig> | undefined): SiteConfig {
  if (!partial) return DEFAULT_SITE_CONFIG;
  return {
    brand: { ...DEFAULT_SITE_CONFIG.brand, ...partial.brand },
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...partial.hero },
    emblem: { ...DEFAULT_SITE_CONFIG.emblem, ...partial.emblem },
    showreelChapters:
      partial.showreelChapters ?? DEFAULT_SITE_CONFIG.showreelChapters,
    trustItems: partial.trustItems ?? DEFAULT_SITE_CONFIG.trustItems,
    about: { ...DEFAULT_SITE_CONFIG.about, ...partial.about },
    companyValues: partial.companyValues ?? DEFAULT_SITE_CONFIG.companyValues,
    services: partial.services ?? DEFAULT_SITE_CONFIG.services,
    serviceDetails: partial.serviceDetails ?? DEFAULT_SITE_CONFIG.serviceDetails,
    projects: partial.projects ?? DEFAULT_SITE_CONFIG.projects,
    kpis: partial.kpis ?? DEFAULT_SITE_CONFIG.kpis,
    impressions: partial.impressions ?? DEFAULT_SITE_CONFIG.impressions,
    techStack: partial.techStack ?? DEFAULT_SITE_CONFIG.techStack,
    processSteps: partial.processSteps ?? DEFAULT_SITE_CONFIG.processSteps,
    careers: {
      heroImage:
        partial.careers?.heroImage ?? DEFAULT_SITE_CONFIG.careers.heroImage,
      perks: partial.careers?.perks ?? DEFAULT_SITE_CONFIG.careers.perks,
      openRoles:
        partial.careers?.openRoles ?? DEFAULT_SITE_CONFIG.careers.openRoles,
    },
    legal: { ...DEFAULT_SITE_CONFIG.legal, ...partial.legal },
  };
}

export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const db = getFirestore(adminApp);
    const snap = await db.collection(COLLECTION).doc(DOC_ID).get();
    if (!snap.exists) {
      return DEFAULT_SITE_CONFIG;
    }
    return mergeWithDefaults(snap.data() as Partial<SiteConfig>);
  } catch (error) {
    console.warn("Using default site config (Firestore unavailable):", error);
    return DEFAULT_SITE_CONFIG;
  }
}

export async function saveSiteConfig(config: SiteConfig): Promise<SiteConfig> {
  const merged = mergeWithDefaults(config);
  const db = getFirestore(adminApp);
  await db.collection(COLLECTION).doc(DOC_ID).set(merged, { merge: false });
  return merged;
}

export async function resetSiteConfig(): Promise<SiteConfig> {
  const db = getFirestore(adminApp);
  await db.collection(COLLECTION).doc(DOC_ID).delete();
  return DEFAULT_SITE_CONFIG;
}
