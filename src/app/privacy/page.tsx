import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getSiteConfig } from "@/lib/siteConfigServer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for CordeXGen Innovations (PVT) LTD.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const config = await getSiteConfig();

  return (
    <>
      <Navbar brand={config.brand} serviceDetails={config.serviceDetails} />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="container">
            <div className="eyebrow">LEGAL</div>
            <h1 className="subpage-title">
              Privacy <span className="gradient">Policy.</span>
            </h1>
            <p className="section-desc subpage-lead">
              Last updated: {config.legal.lastUpdated} · {config.brand.companyName}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container legal-content">
            <h2>1. Information We Collect &amp; How We Use It</h2>
            <p>{config.legal.privacySummary}</p>

            <h2>2. Data Security &amp; Retention</h2>
            <p>
              Inquiry communications are transmitted over encrypted connections
              and retained only as long as necessary to support active client
              discussions or legal obligations.
            </p>

            <h2>3. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or wish to request
              deletion of your inquiry data, please email us at{" "}
              <a
                href={`mailto:${config.brand.contactEmail}`}
                className="legal-link"
              >
                {config.brand.contactEmail}
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer brand={config.brand} />
    </>
  );
}
