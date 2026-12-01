"use client";

import { useEffect, useState } from "react";
import {
  PORTFOLIO_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/siteData";

interface PortfolioSectionProps {
  onSelectService: (service: string) => void;
  projects?: ProjectItem[];
}

export function PortfolioSection({
  onSelectService,
  projects = PROJECTS,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedProject) {
        setSelectedProject(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const handleInquire = () => {
    if (!selectedProject) return;
    onSelectService(selectedProject.service);
    setSelectedProject(null);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="section portfolio" id="portfolio">
        <div className="container">
          <div className="center reveal">
            <div className="eyebrow">SELECTED WORK</div>
            <h2 className="section-heading">
              Explore Our <span className="gradient">Portfolio.</span>
            </h2>
            <p className="section-desc">
              Select any project card to preview visual design, client
              impressions, and technical outcomes.
            </p>
          </div>
          <div
            className="filters"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PORTFOLIO_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter${
                  activeFilter === filter.id ? " active" : ""
                }`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="project"
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-art">
                  <img src={project.img} alt={project.imgAlt} />
                  <span className="project-pill">{project.pill}</span>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.shortDesc}</p>
                  <div className="project-meta">
                    <span>{project.metric}</span>
                    <span>View Impression ↗</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CASE PREVIEW MODAL */}
      <div
        className={`modal-backdrop${selectedProject ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <div className="modal-card">
            <button
              type="button"
              className="modal-close"
              aria-label="Close project preview"
              onClick={() => setSelectedProject(null)}
            >
              &times;
            </button>
            <img
              className="modal-image"
              src={selectedProject.img}
              alt={selectedProject.title}
            />
            <div className="modal-body">
              <span className="eyebrow">{selectedProject.tag}</span>
              <h3 id="modalTitle">{selectedProject.title}</h3>
              <p className="modal-summary">{selectedProject.summary}</p>
              <blockquote className="modal-quote">
                <span>&ldquo;{selectedProject.quote}&rdquo;</span>
                <small>{selectedProject.client}</small>
              </blockquote>
              <div className="modal-tags">
                {selectedProject.stack.map((tag) => (
                  <span key={tag} className="modal-tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
              <button type="button" className="btn" onClick={handleInquire}>
                Inquire About This Scope ↗
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
