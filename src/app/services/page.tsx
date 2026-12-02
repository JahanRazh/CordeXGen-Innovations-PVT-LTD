import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getSiteConfig } from "@/lib/siteConfigServer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore CordeXGen Innovations services: Web Development, Mobile Applications, Custom Software Solutions, and Applied AI.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const config = await getSiteConfig();

  return (
    <>
      <Navbar brand={config.brand} serviceDetails={config.serviceDetails} />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="container">
            <div className="eyebrow">OUR SERVICES</div>
            <h1 className="subpage-title">
              End-To-End <span className="gradient">Digital Engineering.</span>
            </h1>
            <p className="section-desc subpage-lead">
              From initial architecture and UI/UX design to cloud deployment and
              applied AI, we deliver reliable software tailored to measurable
              goals.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="subpage-cards-2">
              {config.serviceDetails.map((service) => (
                <article key={service.title} className="service subpage-card service-visual-card">
                  <div className="service-card-banner">
                    <img
                      src={service.image || "/images/service-web.jpg"}
                      alt={`${service.title} illustration`}
                    />
                  </div>
                  <div className="service-card-body">
                    <div className="service-icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p className="subpage-card-tagline">{service.tagline}</p>
                    <p>{service.description}</p>
                    <ul className="deliverable-list">
                      {service.deliverables.map((item) => (
                        <li key={item}>
                          <span className="check">✦</span> {item}
                        </li>
                      ))}
                    </ul>
                    <div className="service-card-links">
                      <Link href={`/services/${service.slug}`} className="learn">
                        Explore Service Details ↗
                      </Link>
                      <Link href="/#contact" className="learn">
                        Request Estimate ↗
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process">
          <div className="container">
            <div className="center">
              <div className="eyebrow">DELIVERY PROCESS</div>
              <h2 className="section-heading">
                From Idea To <span className="gradient">Production.</span>
              </h2>
            </div>
            <div className="process-grid">
              {config.processSteps.map((step) => (
                <div key={step.number} className="step">
                  <div className="step-number">{step.number}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer brand={config.brand} />
    </>
  );
}
