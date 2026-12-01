import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for CordeXGen Innovations (PVT) LTD.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="container">
            <div className="eyebrow">LEGAL</div>
            <h1 className="subpage-title">
              Privacy <span className="gradient">Policy.</span>
            </h1>
            <p className="section-desc subpage-lead">
              Last updated: December 2026 · CordeXGen Innovations (PVT) LTD
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container legal-content">
            <h2>1. Information We Collect</h2>
            <p>
              When you submit a project inquiry through our website, we collect
              the name, email address, selected service, and project details you
              voluntarily provide. We may also collect basic, aggregated usage
              analytics to improve website performance.
            </p>

            <h2>2. How We Use Your Information</h2>
            <p>
              We use your contact details solely to respond to your project
              inquiry, prepare technical proposals, and communicate with you
              regarding services requested from CordeXGen Innovations (PVT) LTD.
              We never sell or rent your personal information to third parties.
            </p>

            <h2>3. Data Security &amp; Retention</h2>
            <p>
              Inquiry communications are transmitted over encrypted connections
              and retained only as long as necessary to support active client
              discussions or legal obligations.
            </p>

            <h2>4. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or wish to request
              deletion of your inquiry data, please email us at{" "}
              <a href="mailto:hello@cordexgen.com" className="legal-link">
                hello@cordexgen.com
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
