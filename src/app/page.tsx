import { LandingPage } from "@/components/LandingPage";
import { getSiteConfig } from "@/lib/siteConfigServer";

export const dynamic = "force-dynamic";

export default async function Home() {
  const config = await getSiteConfig();
  return <LandingPage config={config} />;
}
