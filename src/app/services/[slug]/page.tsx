import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SERVICE_DETAILS } from "@/data/siteData";
import { getSiteConfig } from "@/lib/siteConfigServer";

export const dynamic = "force-dynamic";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = await getSiteConfig();
  const service =
    config.serviceDetails.find((s) => s.slug === slug) ??
    SERVICE_DETAILS.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found | CordeXGen Innovations" };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | CordeXGen Innovations (PVT) LTD`,
      description: service.description,
      images: [{ url: service.image || "/images/service-web.jpg" }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const config = await getSiteConfig();

  const service =
    config.serviceDetails.find((s) => s.slug === slug) ??
    SERVICE_DETAILS.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedProjects = config.projects.filter(
    (p) => p.category === service.category
  );

  const otherServices = config.serviceDetails.filter(
    (s) => s.slug !== service.slug
  );

  return (
    <>
      <Navbar brand={config.brand} serviceDetails={config.serviceDetails} />
      <main className="subpage-main">
        {/* HERO */}
        <section className="subpage-hero">
          <div className="container subpage-hero-grid">
            <div>
              <div className="service-breadcrumb">
                <Link href="/services">Solutions For A Digital World</Link>
                <span>/</span>
                <span>{service.title}</span>
              </div>
              <div className="service-hero-head">
                <div className="service-icon service-icon-lg">{service.icon}</div>
                <div>
                  <div className="eyebrow">SERVICE CAPABILITY</div>
                  <h1 className="subpage-title" style={{ marginBottom: "10px" }}>
                    {service.title}
                  </h1>
                  <p className="subpage-card-tagline" style={{ fontSize: "16px" }}>
                    {service.tagline}
                  </p>
                </div>
              </div>
              <p className="section-desc subpage-lead" style={{ marginTop: "18px" }}>
                {service.description}
              </p>
              <div className="hero-actions" style={{ marginTop: "28px" }}>
                <Link href="/#contact" className="btn">
                  Start a {service.title} Project ↗
                </Link>
                <Link href="/services" className="outline-btn">
                  All Services
                </Link>
              </div>
            </div>

            <div className="subpage-hero-media">
              <img
                src={service.image || "/images/service-web.jpg"}
                alt={`${service.title} illustration`}
              />
            </div>
          </div>
        </section>

        {/* DELIVERABLES & OUTCOMES */}
        <section className="section">
          <div className="container subpage-cards-2">
            <div className="service subpage-card">
              <div className="eyebrow">WHAT WE DELIVER</div>
              <h2 style={{ fontSize: "22px", margin: "10px 0 8px" }}>
                Key Deliverables
              </h2>
              <ul className="deliverable-list" style={{ borderTop: 0, paddingTop: 0 }}>
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <span className="check">✦</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="service subpage-card">
              <div className="eyebrow">BUSINESS IMPACT</div>
              <h2 style={{ fontSize: "22px", margin: "10px 0 8px" }}>
                Expected Outcomes
              </h2>
              <ul className="deliverable-list" style={{ borderTop: 0, paddingTop: 0 }}>
                {(service.outcomes ?? []).map((outcome) => (
                  <li key={outcome}>
                    <span className="check">✦</span> {outcome}
                  </li>
                ))}
              </ul>
              <div className="tech-grid" style={{ justifyContent: "flex-start", marginTop: "18px" }}>
                {(service.techUsed ?? []).map((tech) => (
                  <span key={tech} className="modal-tag-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RELATED PORTFOLIO */}
        {relatedProjects.length > 0 && (
          <section className="section services">
            <div className="container">
              <div className="center" style={{ marginBottom: "40px" }}>
                <div className="eyebrow">RELATED WORK</div>
                <h2 className="section-heading">
                  Recent <span className="gradient">{service.title}</span> Projects.
                </h2>
              </div>
              <div className="project-grid">
                {relatedProjects.map((project) => (
                  <article key={project.id} className="project">
                    <div className="project-art">
                      <img src={project.img} alt={project.imgAlt} />
                      <span className="project-pill">{project.pill}</span>
                    </div>
                    <div className="project-info">
                      <h3>{project.title}</h3>
                      <p>{project.shortDesc}</p>
                      <div className="project-meta">
                        <span>{project.metric}</span>
                        <Link href="/#portfolio">View in Portfolio ↗</Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* DELIVERY PROCESS */}
        <section className="section process">
          <div className="container">
            <div className="center">
              <div className="eyebrow">HOW WE WORK</div>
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

        {/* OTHER SERVICES */}
        <section className="section">
          <div className="container">
            <div className="center" style={{ marginBottom: "36px" }}>
              <div className="eyebrow">EXPLORE MORE</div>
              <h2 className="section-heading">
                Other <span className="gradient">Solutions.</span>
              </h2>
            </div>
            <div className="project-grid">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="service"
                >
                  <div className="service-icon">{other.icon}</div>
                  <h3>{other.title}</h3>
                  <p>{other.tagline}</p>
                  <span className="learn">Explore Service ↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer brand={config.brand} />
    </>
  );
}
