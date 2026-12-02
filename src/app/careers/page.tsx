import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getSiteConfig } from "@/lib/siteConfigServer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join CordeXGen Innovations (PVT) LTD. Explore open engineering, AI, mobile, and product design roles.",
  alternates: { canonical: "/careers" },
};

export default async function CareersPage() {
  const config = await getSiteConfig();

  return (
    <>
      <Navbar brand={config.brand} serviceDetails={config.serviceDetails} />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="container subpage-hero-grid">
            <div>
              <div className="eyebrow">CAREERS AT CORDEXGEN</div>
              <h1 className="subpage-title">
                Build What&apos;s Next{" "}
                <span className="gradient">With Us.</span>
              </h1>
              <p className="section-desc subpage-lead">
                We&apos;re a builder-first engineering studio where designers and
                developers ship real products with clean architecture and high
                autonomy.
              </p>
              <div
                className="tech-grid"
                style={{ justifyContent: "flex-start", marginTop: "28px" }}
              >
                {config.careers.perks.map((perk) => (
                  <span key={perk} className="tech-item">
                    ✦ {perk}
                  </span>
                ))}
              </div>
            </div>

            <div className="subpage-hero-media">
              <img
                src={config.careers.heroImage || "/images/careers-team.jpg"}
                alt="CordeXGen Innovations engineering and design workspace"
              />
            </div>
          </div>
        </section>

        <section className="section services">
          <div className="container">
            <div className="center" style={{ marginBottom: "42px" }}>
              <div className="eyebrow">OPEN POSITIONS</div>
              <h2 className="section-heading">
                Current <span className="gradient">Opportunities.</span>
              </h2>
            </div>

            <div className="roles-list">
              {config.careers.openRoles.map((role, idx) => (
                <article key={`${role.title}-${idx}`} className="role-card">
                  <div>
                    <div className="role-meta">
                      <span className="impression-metric">{role.department}</span>
                      <span>{role.type}</span>
                      <span>{role.location}</span>
                    </div>
                    <h3>{role.title}</h3>
                    <p>{role.summary}</p>
                  </div>
                  <Link href="/#contact" className="btn">
                    Apply Now ↗
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer brand={config.brand} />
    </>
  );
}
