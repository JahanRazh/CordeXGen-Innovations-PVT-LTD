"use client";

import Link from "next/link";
import { useState } from "react";
import { SERVICE_DETAILS } from "@/data/siteData";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/lib/siteConfigTypes";
import { BackToTop } from "./BackToTop";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { PortfolioSection } from "./PortfolioSection";
import { ScrollReveal } from "./ScrollReveal";

interface LandingPageProps {
  config?: SiteConfig;
}

export function LandingPage({ config = DEFAULT_SITE_CONFIG }: LandingPageProps) {
  const [selectedService, setSelectedService] = useState("Web Development");

  return (
    <>
      <ScrollReveal />
      <Navbar brand={config.brand} serviceDetails={config.serviceDetails} />

      <main>
        <HeroSection
          hero={config.hero}
          emblem={config.emblem}
          showreelChapters={config.showreelChapters}
        />

        {/* TRUST BAR */}
        <div className="trust">
          <div className="container trust-inner">
            {config.trustItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="container about-grid reveal">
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
              <div className="eyebrow">{config.about.eyebrow}</div>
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

        {/* SERVICES */}
        <section className="section services" id="services">
          <div className="container">
            <div className="center reveal">
              <div className="eyebrow">OUR EXPERTISE</div>
              <h2 className="section-heading">
                Solutions For A{" "}
                <span className="gradient">Digital World.</span>
              </h2>
              <p className="section-desc">
                End-to-end engineering services designed to turn ambitious ideas
                into production software.
              </p>
            </div>
            <div className="grid-4">
              {config.services.map((svc, idx) => {
                const detailSlug =
                  config.serviceDetails[idx]?.slug ||
                  SERVICE_DETAILS[idx]?.slug ||
                  svc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                return (
                  <article key={svc.title} className="service reveal">
                    <div className="service-icon">{svc.icon}</div>
                    <h3>{svc.title}</h3>
                    <p>{svc.description}</p>
                    <div className="service-card-links">
                      <Link href={`/services/${detailSlug}`} className="learn">
                        Learn more ↗
                      </Link>
                      <a
                        className="learn"
                        href="#contact"
                        onClick={() => setSelectedService(svc.selectService)}
                      >
                        Discuss ↗
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <PortfolioSection
          onSelectService={setSelectedService}
          projects={config.projects}
        />

        {/* CLIENT IMPRESSIONS & COMPANY PROOF */}
        <section className="section impressions" id="impressions">
          <div className="container">
            <div className="center reveal">
              <div className="eyebrow">CLIENT IMPRESSIONS</div>
              <h2 className="section-heading">
                Trusted By Teams{" "}
                <span className="gradient">Worldwide.</span>
              </h2>
              <p className="section-desc">
                Measurable outcomes and direct feedback from companies
                partnering with {config.brand.companyName}.
              </p>
            </div>

            <div className="kpi-strip reveal">
              {config.kpis.map((kpi) => (
                <div key={kpi.label} className="kpi-box">
                  <strong>{kpi.value}</strong>
                  <span>{kpi.label}</span>
                </div>
              ))}
            </div>

            <div className="impression-grid reveal">
              {config.impressions.map((item) => (
                <article key={item.company} className="impression-card">
                  <div className="impression-top">
                    <div className="client-brand">
                      <div className="client-mark">{item.initials}</div>
                      <div>
                        <div>{item.company}</div>
                        <small className="client-subtitle">{item.sector}</small>
                      </div>
                    </div>
                    <span className="stars" aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                  </div>
                  <p className="impression-quote">&ldquo;{item.quote}&rdquo;</p>
                  <div className="impression-footer">
                    <span>{item.author}</span>
                    <span className="impression-metric">{item.metric}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section className="section" id="technology">
          <div className="container center reveal">
            <div className="eyebrow">OUR TECH STACK</div>
            <h2 className="section-heading">
              Built With <span className="gradient">Modern Technology.</span>
            </h2>
            <p className="section-desc">
              Proven tools and frameworks selected to fit your product
              requirements.
            </p>
            <div className="tech-grid">
              {config.techStack.map((tech) => (
                <span key={tech} className="tech-item">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section process">
          <div className="container">
            <div className="center reveal">
              <div className="eyebrow">HOW WE WORK</div>
              <h2 className="section-heading">
                From Idea To <span className="gradient">Innovation.</span>
              </h2>
            </div>
            <div className="process-grid">
              {config.processSteps.map((step) => (
                <div key={step.number} className="step reveal">
                  <div className="step-number">{step.number}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          brand={config.brand}
        />
      </main>

      <Footer brand={config.brand} />

      <BackToTop />
    </>
  );
}
