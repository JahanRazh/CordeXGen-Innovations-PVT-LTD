import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import {
  getSiteConfig,
  resetSiteConfig,
  saveSiteConfig,
} from "@/lib/siteConfigServer";
import type { SiteConfig } from "@/lib/siteConfigTypes";

function revalidateAllPublicPages() {
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
  revalidatePath("/careers");
  revalidatePath("/privacy");
  revalidatePath("/terms");
}

export async function GET() {
  const config = await getSiteConfig();
  return NextResponse.json(config);
}

export async function PUT(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = (await request.json()) as Partial<SiteConfig>;
    if (!body || typeof body !== "object" || !body.brand || !body.hero) {
      return NextResponse.json(
        { error: "Invalid site configuration payload." },
        { status: 400 }
      );
    }

    const saved = await saveSiteConfig(body as SiteConfig);
    revalidateAllPublicPages();
    return NextResponse.json(saved);
  } catch (error) {
    console.error("Failed to save site config:", error);
    return NextResponse.json(
      { error: "Failed to save configuration to Firestore." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const reset = await resetSiteConfig();
    revalidateAllPublicPages();
    return NextResponse.json(reset);
  } catch (error) {
    console.error("Failed to reset site config:", error);
    return NextResponse.json(
      { error: "Failed to reset configuration." },
      { status: 500 }
    );
  }
}
