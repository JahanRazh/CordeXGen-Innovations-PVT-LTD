"use client";

import { useState } from "react";
import {
  ABOUT_FEATURES,
  CLIENT_IMPRESSIONS,
  KPI_STATS,
  PROCESS_STEPS,
  SERVICES,
  TECH_STACK,
  TRUST_ITEMS,
} from "@/data/siteData";
import { BackToTop } from "./BackToTop";
import { ContactSection } from "./ContactSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { PortfolioSection } from "./PortfolioSection";
import { ScrollReveal } from "./ScrollReveal";

export function LandingPage() {
  const [selectedService, setSelectedService] = useState("Web Development");
  const currentYear = new Date().getFullYear();

  return (
    <>
      <ScrollReveal />
      <Navbar />

      <main>
        <HeroSection />

        {/* TRUST BAR */}
        <div className="trust">
          <div className="container trust-inner">
            {TRUST_ITEMS.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="container about-grid reveal">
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
              <div className="eyebrow">ABOUT CORDEXGEN</div>
              <h2 className="section-heading">
                Technology That{" "}
                <span className="gradient">Moves You Forward.</span>
              </h2>
              <p className="section-desc">
                CordeXGen Innovations (PVT) LTD partners with founders, product
                leaders, and enterprises to ship fast web applications,
                cross-platform mobile apps, bespoke software, and intelligent
                digital workflows tailored to measurable business goals.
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
              {SERVICES.map((svc) => (
                <article key={svc.title} className="service reveal">
                  <div className="service-icon">{svc.icon}</div>
                  <h3>{svc.title}</h3>
                  <p>{svc.description}</p>
                  <a
                    className="learn"
                    href="#contact"
                    onClick={() => setSelectedService(svc.selectService)}
                  >
                    Discuss a project ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <PortfolioSection onSelectService={setSelectedService} />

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
                partnering with CordeXGen Innovations.
              </p>
            </div>

            <div className="kpi-strip reveal">
              {KPI_STATS.map((kpi) => (
                <div key={kpi.label} className="kpi-box">
                  <strong>{kpi.value}</strong>
                  <span>{kpi.label}</span>
                </div>
              ))}
            </div>

            <div className="impression-grid reveal">
              {CLIENT_IMPRESSIONS.map((item) => (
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
              {TECH_STACK.map((tech) => (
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
              {PROCESS_STEPS.map((step) => (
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
        />
      </main>

      <footer>
        <div className="container">
          <div className="footer-top">
            <div>
              <a href="#home" className="logo">
                Corde<span>XGen.</span>
              </a>
              <p>Connecting Ideas. Creating Digital Futures.</p>
            </div>
            <div className="footer-links">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#impressions">Impressions</a>
              <a href="#technology">Technology</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            © {currentYear} CordeXGen Innovations (PVT) LTD. All Rights
            Reserved.
          </div>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
