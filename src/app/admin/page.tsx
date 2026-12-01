import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getSiteConfig } from "@/lib/siteConfigServer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel | CordeXGen Innovations (PVT) LTD",
  description: "Customize website content, images, services, and portfolio.",
};

export default async function AdminPage() {
  const [authenticated, config] = await Promise.all([
    isAdminAuthenticated(),
    getSiteConfig(),
  ]);

  return (
    <AdminDashboard
      initialAuthenticated={authenticated}
      initialConfig={config}
    />
  );
}
