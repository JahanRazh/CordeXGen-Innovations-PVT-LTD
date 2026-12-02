import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getSiteConfig } from "@/lib/siteConfigServer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about CordeXGen Innovations (PVT) LTD—our mission, engineering values, and how we partner with teams worldwide.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const config = await getSiteConfig();

  return (
    <>
      <Navbar brand={config.brand} serviceDetails={config.serviceDetails} />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="container">
            <div className="eyebrow">{config.about.eyebrow}</div>
            <h1 className="subpage-title">
              Engineering Digital Products{" "}
              <span className="gradient">Built To Scale.</span>
            </h1>
            <p className="section-desc subpage-lead">
              {config.brand.companyName} is a digital technology agency
              partnering with founders, product leaders, and enterprises to ship
              high-impact web, mobile, software, and applied AI systems.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container about-grid">
            <div className="about-media">
              <img
                src={config.about.studioImage}
                alt={`${config.brand.companyName} digital engineering workspace`}
              />
              <div className="about-media-badge">
                <div>
                  <strong>{config.about.studioTitle}</strong>
                  <span>{config.about.studioSubtitle}</span>
                </div>
                <span>{config.about.studioSla}</span>
              </div>
            </div>
            <div>
              <div className="eyebrow">WHO WE ARE</div>
              <h2 className="section-heading">
                {config.about.heading}{" "}
                <span className="gradient">{config.about.headingHighlight}</span>
              </h2>
              <p className="section-desc">{config.about.description}</p>
              <div className="feature-list">
                {config.about.features.map((feat) => (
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
              {config.companyValues.map((val) => (
                <div key={val.number} className="step">
                  <div className="step-number">{val.number}</div>
                  <h3>{val.title}</h3>
                  <p>{val.description}</p>
                </div>
              ))}
            </div>

            <div className="kpi-strip" style={{ marginTop: "56px", marginBottom: 0 }}>
              {config.kpis.map((kpi) => (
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
      <Footer brand={config.brand} />
    </>
  );
}
