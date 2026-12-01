import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for CordeXGen Innovations (PVT) LTD.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="container">
            <div className="eyebrow">LEGAL</div>
            <h1 className="subpage-title">
              Terms of <span className="gradient">Service.</span>
            </h1>
            <p className="section-desc subpage-lead">
              Last updated: December 2026 · CordeXGen Innovations (PVT) LTD
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container legal-content">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing this website, you agree to comply with these Terms of
              Service and all applicable laws. All project engagements with
              CordeXGen Innovations (PVT) LTD are governed by separate written
              statements of work and master service agreements.
            </p>

            <h2>2. Intellectual Property</h2>
            <p>
              All brand marks, visual assets, copy, and code presented on this
              website are the property of CordeXGen Innovations (PVT) LTD unless
              otherwise stated. Client deliverables and IP ownership are defined
              explicitly in each signed project contract.
            </p>

            <h2>3. Project Inquiries &amp; Estimates</h2>
            <p>
              Submitting a form inquiry on this website does not create a
              binding contract. All timelines, pricing, and technical scopes are
              confirmed in writing after discovery.
            </p>

            <h2>4. Contact</h2>
            <p>
              For legal or contractual inquiries, reach out to{" "}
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
