import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  getSiteConfig,
  resetSiteConfig,
  saveSiteConfig,
} from "@/lib/siteConfigServer";
import type { SiteConfig } from "@/lib/siteConfigTypes";

export async function GET() {
  const config = await getSiteConfig();
  return NextResponse.json(config);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as SiteConfig;
    const saved = await saveSiteConfig(body);
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/services");
    revalidatePath("/careers");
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
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const reset = await resetSiteConfig();
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/services");
    revalidatePath("/careers");
    return NextResponse.json(reset);
  } catch (error) {
    console.error("Failed to reset site config:", error);
    return NextResponse.json(
      { error: "Failed to reset configuration." },
      { status: 500 }
    );
  }
}
