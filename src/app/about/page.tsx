import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ABOUT_FEATURES, COMPANY_VALUES, KPI_STATS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us | CordeXGen Innovations (PVT) LTD",
  description:
    "Learn about CordeXGen Innovations (PVT) LTD—our mission, engineering values, and how we partner with teams worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="container">
            <div className="eyebrow">ABOUT CORDEXGEN</div>
            <h1 className="subpage-title">
              Engineering Digital Products{" "}
              <span className="gradient">Built To Scale.</span>
            </h1>
            <p className="section-desc subpage-lead">
              CordeXGen Innovations (PVT) LTD is a digital technology agency
              partnering with founders, product leaders, and enterprises to ship
              high-impact web, mobile, software, and applied AI systems.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container about-grid">
            <div className="about-media">
              <img
                src="/images/about-studio.jpg"
                alt="CordeXGen Innovations digital engineering workspace"
              />
              <div className="about-media-badge">
                <div>
                  <strong>CordeXGen Innovations Studio</strong>
                  <span>Beyond Technology · Built for Scale</span>
                </div>
                <span>99.98% SLA</span>
              </div>
            </div>
            <div>
              <div className="eyebrow">WHO WE ARE</div>
              <h2 className="section-heading">
                Connecting Ideas.{" "}
                <span className="gradient">Creating Digital Futures.</span>
              </h2>
              <p className="section-desc">
                We combine product strategy, crisp interface design, and
                production-grade software engineering under one roof. Instead of
                handing off brittle prototypes, we build maintainable systems
                ready for real users and long-term growth.
              </p>
              <div className="feature-list">
                {ABOUT_FEATURES.map((feat) => (
                  <div key={feat} className="feature">
                    <span className="check">✦</span> {feat}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section services">
          <div className="container">
            <div className="center">
              <div className="eyebrow">OUR PRINCIPLES</div>
              <h2 className="section-heading">
                How We <span className="gradient">Operate.</span>
              </h2>
            </div>
            <div className="process-grid">
              {COMPANY_VALUES.map((val) => (
                <div key={val.number} className="step">
                  <div className="step-number">{val.number}</div>
                  <h3>{val.title}</h3>
                  <p>{val.description}</p>
                </div>
              ))}
            </div>

            <div className="kpi-strip" style={{ marginTop: "56px", marginBottom: 0 }}>
              {KPI_STATS.map((kpi) => (
                <div key={kpi.label} className="kpi-box">
                  <strong>{kpi.value}</strong>
                  <span>{kpi.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container center">
            <div className="eyebrow">WORK WITH US</div>
            <h2 className="section-heading">
              Ready To Build Your <span className="gradient">Next Product?</span>
            </h2>
            <p className="section-desc subpage-lead" style={{ margin: "0 auto 28px" }}>
              Explore our engineering capabilities or reach out to scope your
              upcoming launch.
            </p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <Link href="/#contact" className="btn">
                Start a Project ↗
              </Link>
              <Link href="/services" className="outline-btn">
                Explore Services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
