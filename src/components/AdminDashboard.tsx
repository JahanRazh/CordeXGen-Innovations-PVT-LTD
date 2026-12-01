"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { InquiryRecord } from "@/app/api/admin/inquiries/route";
import type { SiteConfig } from "@/lib/siteConfigTypes";
import { ThemeToggle } from "./ThemeToggle";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialConfig: SiteConfig;
}

type AdminTab =
  | "brand"
  | "about"
  | "services"
  | "portfolio"
  | "impressions"
  | "tech"
  | "careers"
  | "inquiries";

const TABS: { id: AdminTab; label: string }[] = [
  { id: "brand", label: "Brand & Hero" },
  { id: "about", label: "About & Studio" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "impressions", label: "KPIs & Reviews" },
  { id: "tech", label: "Tech & Process" },
  { id: "careers", label: "Careers" },
  { id: "inquiries", label: "Inquiries (Leads)" },
];

export function AdminDashboard({
  initialAuthenticated,
  initialConfig,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [config, setConfig] = useState<SiteConfig>(initialConfig);
  const [activeTab, setActiveTab] = useState<AdminTab>("brand");
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  const loadInquiries = useCallback(async () => {
    setLoadingInquiries(true);
    try {
      const res = await fetch("/api/admin/inquiries");
      const data = (await res.json()) as {
        inquiries?: InquiryRecord[];
        error?: string;
      };
      if (res.ok && data.inquiries) {
        setInquiries(data.inquiries);
      } else if (data.error) {
        setStatusMessage(data.error);
      }
    } catch {
      setStatusMessage("Failed to load inquiries.");
    } finally {
      setLoadingInquiries(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated && activeTab === "inquiries") {
      loadInquiries();
    }
  }, [authenticated, activeTab, loadInquiries]);

  const updateInquiryStatus = async (
    id: string,
    status: InquiryRecord["status"]
  ) => {
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      }
    } catch {
      setStatusMessage("Failed to update inquiry status.");
    }
  };

  const deleteInquiry = async (id: string) => {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      setStatusMessage("Failed to delete inquiry.");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || "Invalid password.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMessage("Saving changes to Firestore...");
    try {
      const res = await fetch("/api/site-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      const data = (await res.json()) as SiteConfig & { error?: string };
      if (!res.ok) {
        setStatusMessage(data.error || "Failed to save changes.");
        return;
      }
      setConfig(data);
      setStatusMessage("Saved! Live website updated.");
    } catch {
      setStatusMessage("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset all website content back to defaults?")) return;
    setSaving(true);
    setStatusMessage("Resetting to default configuration...");
    try {
      const res = await fetch("/api/site-config", { method: "DELETE" });
      const data = (await res.json()) as SiteConfig & { error?: string };
      if (!res.ok) {
        setStatusMessage(data.error || "Failed to reset.");
        return;
      }
      setConfig(data);
      setStatusMessage("Reset to defaults.");
    } catch {
      setStatusMessage("Network error while resetting.");
    } finally {
      setSaving(false);
    }
  };

  const uploadImage = async (
    key: string,
    file: File,
    onSuccess: (url: string) => void
  ) => {
    setUploadingKey(key);
    setStatusMessage("Uploading image to Cloudinary...");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setStatusMessage(data.error || "Image upload failed.");
        return;
      }
      onSuccess(data.url);
      setStatusMessage("Image uploaded! Click Save Changes to publish.");
    } catch {
      setStatusMessage("Network error during upload.");
    } finally {
      setUploadingKey(null);
    }
  };

  if (!authenticated) {
    return (
      <div className="admin-auth-wrap">
        <div className="admin-auth-card">
          <div className="admin-auth-top">
            <Link href="/" className="logo">
              Corde<span>XGen.</span>
            </Link>
            <ThemeToggle />
          </div>
          <div className="eyebrow" style={{ marginTop: "18px" }}>
            ADMIN CONSOLE
          </div>
          <h1>Website Customizer</h1>
          <p className="section-desc" style={{ marginBottom: "22px" }}>
            Sign in with your admin password to customize text, images,
            services, portfolio items, and reviews.
          </p>
          <form onSubmit={handleLogin}>
            <div className="field">
              <label htmlFor="admin-password">Admin Password</label>
              <input
                id="admin-password"
                type="password"
                required
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {authError && <p className="admin-error">{authError}</p>}
            <button
              type="submit"
              className="btn"
              style={{ width: "100%" }}
              disabled={loggingIn}
            >
              {loggingIn ? "Signing in..." : "Sign In to Admin Panel ↗"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <div className="admin-header-left">
            <Link href="/" className="logo">
              Corde<span>XGen.</span>
            </Link>
            <span className="admin-badge">ADMIN CMS</span>
          </div>
          <div className="admin-header-actions">
            <ThemeToggle />
            <Link href="/" target="_blank" className="outline-btn">
              View Live Site ↗
            </Link>
            <button
              type="button"
              className="outline-btn"
              onClick={handleReset}
              disabled={saving}
            >
              Reset Defaults
            </button>
            <button
              type="button"
              className="btn"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              className="outline-btn"
              onClick={handleLogout}
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      <main className="container admin-main">
        {statusMessage && (
          <div className="admin-status-bar" role="status">
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage("")}
              aria-label="Dismiss status"
            >
              ×
            </button>
          </div>
        )}

        <div className="admin-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`admin-tab${activeTab === tab.id ? " active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* BRAND & HERO */}
        {activeTab === "brand" && (
          <div className="admin-panel-grid">
            <section className="admin-card">
              <h2>Brand &amp; Contact Info</h2>
              <div className="form-grid">
                <div className="field">
                  <label>Logo Primary Text</label>
                  <input
                    value={config.brand.logoPrimary}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        brand: { ...config.brand, logoPrimary: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Logo Accent Text</label>
                  <input
                    value={config.brand.logoAccent}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        brand: { ...config.brand, logoAccent: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Company Legal Name</label>
                  <input
                    value={config.brand.companyName}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        brand: { ...config.brand, companyName: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Contact Email</label>
                  <input
                    value={config.brand.contactEmail}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        brand: { ...config.brand, contactEmail: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Availability Label</label>
                  <input
                    value={config.brand.availability}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        brand: { ...config.brand, availability: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Footer Tagline</label>
                  <input
                    value={config.brand.tagline}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        brand: { ...config.brand, tagline: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </section>

            <section className="admin-card">
              <h2>Hero Section</h2>
              <div className="form-grid">
                <div className="field">
                  <label>Status Badge</label>
                  <input
                    value={config.hero.statusBadge}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, statusBadge: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Eyebrow</label>
                  <input
                    value={config.hero.eyebrow}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, eyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Heading Line 1</label>
                  <input
                    value={config.hero.headingLine1}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, headingLine1: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Gradient Highlight Word</label>
                  <input
                    value={config.hero.headingHighlight}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: {
                          ...config.hero,
                          headingHighlight: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Heading Line 2</label>
                  <input
                    value={config.hero.headingLine2}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, headingLine2: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>Primary Button Label</label>
                  <input
                    value={config.hero.primaryCta}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, primaryCta: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="field full">
                  <label>Hero Description</label>
                  <textarea
                    value={config.hero.description}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, description: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ABOUT & STUDIO */}
        {activeTab === "about" && (
          <section className="admin-card">
            <h2>About Section &amp; Studio Media</h2>
            <div className="form-grid">
              <div className="field">
                <label>Eyebrow</label>
                <input
                  value={config.about.eyebrow}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      about: { ...config.about, eyebrow: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Heading</label>
                <input
                  value={config.about.heading}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      about: { ...config.about, heading: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Heading Highlight</label>
                <input
                  value={config.about.headingHighlight}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      about: {
                        ...config.about,
                        headingHighlight: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Studio SLA Badge</label>
                <input
                  value={config.about.studioSla}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      about: { ...config.about, studioSla: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Studio Card Title</label>
                <input
                  value={config.about.studioTitle}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      about: { ...config.about, studioTitle: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Studio Card Subtitle</label>
                <input
                  value={config.about.studioSubtitle}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      about: {
                        ...config.about,
                        studioSubtitle: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="field full">
                <label>Studio Image URL (or Upload to Cloudinary)</label>
                <div className="admin-upload-row">
                  {config.about.studioImage && (
                    <img
                      src={config.about.studioImage}
                      alt="Studio preview"
                      className="admin-thumb"
                    />
                  )}
                  <input
                    value={config.about.studioImage}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        about: { ...config.about, studioImage: e.target.value },
                      })
                    }
                  />
                  <label className="outline-btn admin-upload-btn">
                    {uploadingKey === "studio" ? "Uploading..." : "Upload Image"}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          uploadImage("studio", file, (url) =>
                            setConfig((prev) => ({
                              ...prev,
                              about: { ...prev.about, studioImage: url },
                            }))
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="field full">
                <label>About Description</label>
                <textarea
                  value={config.about.description}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      about: { ...config.about, description: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field full">
                <label>Key Highlights (one per line)</label>
                <textarea
                  value={config.about.features.join("\n")}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      about: {
                        ...config.about,
                        features: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                />
              </div>
            </div>
          </section>
        )}

        {/* SERVICES */}
        {activeTab === "services" && (
          <section className="admin-card">
            <div className="admin-card-head">
              <h2>Services ({config.services.length})</h2>
              <button
                type="button"
                className="outline-btn"
                onClick={() =>
                  setConfig({
                    ...config,
                    services: [
                      ...config.services,
                      {
                        icon: "✦",
                        title: "New Service",
                        description: "Describe this service offering.",
                        selectService: "Other",
                      },
                    ],
                  })
                }
              >
                + Add Service
              </button>
            </div>
            <div className="admin-list">
              {config.services.map((svc, idx) => (
                <div key={idx} className="admin-subcard">
                  <div className="form-grid">
                    <div className="field">
                      <label>Icon / Emoji</label>
                      <input
                        value={svc.icon}
                        onChange={(e) => {
                          const next = [...config.services];
                          next[idx] = { ...svc, icon: e.target.value };
                          setConfig({ ...config, services: next });
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Title</label>
                      <input
                        value={svc.title}
                        onChange={(e) => {
                          const next = [...config.services];
                          next[idx] = { ...svc, title: e.target.value };
                          setConfig({ ...config, services: next });
                        }}
                      />
                    </div>
                    <div className="field full">
                      <label>Description</label>
                      <textarea
                        value={svc.description}
                        onChange={(e) => {
                          const next = [...config.services];
                          next[idx] = { ...svc, description: e.target.value };
                          setConfig({ ...config, services: next });
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="admin-delete-btn"
                    onClick={() =>
                      setConfig({
                        ...config,
                        services: config.services.filter((_, i) => i !== idx),
                      })
                    }
                  >
                    Remove Service
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PORTFOLIO */}
        {activeTab === "portfolio" && (
          <section className="admin-card">
            <div className="admin-card-head">
              <h2>Portfolio Projects ({config.projects.length})</h2>
              <button
                type="button"
                className="outline-btn"
                onClick={() =>
                  setConfig({
                    ...config,
                    projects: [
                      ...config.projects,
                      {
                        id: `project-${Date.now()}`,
                        category: "web",
                        title: "New Project",
                        shortDesc: "Short project summary.",
                        pill: "WEB",
                        metric: "+100% Growth",
                        tag: "WEB DEVELOPMENT",
                        service: "Web Development",
                        img: "/images/project-web-platform.jpg",
                        imgAlt: "Project preview",
                        quote: "Client testimonial quote.",
                        client: "Client Name · Company",
                        stack: ["Next.js", "TypeScript"],
                        summary: "Detailed project case study summary.",
                      },
                    ],
                  })
                }
              >
                + Add Project
              </button>
            </div>
            <div className="admin-list">
              {config.projects.map((proj, idx) => (
                <div key={proj.id} className="admin-subcard">
                  <div className="form-grid">
                    <div className="field">
                      <label>Title</label>
                      <input
                        value={proj.title}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...proj, title: e.target.value };
                          setConfig({ ...config, projects: next });
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Category</label>
                      <select
                        value={proj.category}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = {
                            ...proj,
                            category: e.target.value as
                              | "web"
                              | "mobile"
                              | "software"
                              | "ai",
                          };
                          setConfig({ ...config, projects: next });
                        }}
                      >
                        <option value="web">Web</option>
                        <option value="mobile">Mobile</option>
                        <option value="software">Software</option>
                        <option value="ai">AI / ML</option>
                      </select>
                    </div>
                    <div className="field">
                      <label>Badge Pill</label>
                      <input
                        value={proj.pill}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...proj, pill: e.target.value };
                          setConfig({ ...config, projects: next });
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Result Metric</label>
                      <input
                        value={proj.metric}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...proj, metric: e.target.value };
                          setConfig({ ...config, projects: next });
                        }}
                      />
                    </div>
                    <div className="field full">
                      <label>Image URL (or Upload to Cloudinary)</label>
                      <div className="admin-upload-row">
                        {proj.img && (
                          <img
                            src={proj.img}
                            alt={proj.title}
                            className="admin-thumb"
                          />
                        )}
                        <input
                          value={proj.img}
                          onChange={(e) => {
                            const next = [...config.projects];
                            next[idx] = { ...proj, img: e.target.value };
                            setConfig({ ...config, projects: next });
                          }}
                        />
                        <label className="outline-btn admin-upload-btn">
                          {uploadingKey === proj.id
                            ? "Uploading..."
                            : "Upload Image"}
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                uploadImage(proj.id, file, (url) =>
                                  setConfig((prev) => {
                                    const next = [...prev.projects];
                                    next[idx] = { ...next[idx], img: url };
                                    return { ...prev, projects: next };
                                  })
                                );
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="field full">
                      <label>Short Card Description</label>
                      <input
                        value={proj.shortDesc}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...proj, shortDesc: e.target.value };
                          setConfig({ ...config, projects: next });
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Client Quote</label>
                      <input
                        value={proj.quote}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...proj, quote: e.target.value };
                          setConfig({ ...config, projects: next });
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Client Attribution</label>
                      <input
                        value={proj.client}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...proj, client: e.target.value };
                          setConfig({ ...config, projects: next });
                        }}
                      />
                    </div>
                    <div className="field full">
                      <label>Tech Stack Tags (comma-separated)</label>
                      <input
                        value={proj.stack.join(", ")}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = {
                            ...proj,
                            stack: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setConfig({ ...config, projects: next });
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="admin-delete-btn"
                    onClick={() =>
                      setConfig({
                        ...config,
                        projects: config.projects.filter((_, i) => i !== idx),
                      })
                    }
                  >
                    Remove Project
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* KPIs & IMPRESSIONS */}
        {activeTab === "impressions" && (
          <div className="admin-panel-grid">
            <section className="admin-card">
              <h2>KPI Metrics</h2>
              <div className="admin-list">
                {config.kpis.map((kpi, idx) => (
                  <div key={idx} className="form-grid">
                    <div className="field">
                      <label>Value</label>
                      <input
                        value={kpi.value}
                        onChange={(e) => {
                          const next = [...config.kpis];
                          next[idx] = { ...kpi, value: e.target.value };
                          setConfig({ ...config, kpis: next });
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Label</label>
                      <input
                        value={kpi.label}
                        onChange={(e) => {
                          const next = [...config.kpis];
                          next[idx] = { ...kpi, label: e.target.value };
                          setConfig({ ...config, kpis: next });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="admin-card">
              <div className="admin-card-head">
                <h2>Client Impressions ({config.impressions.length})</h2>
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() =>
                    setConfig({
                      ...config,
                      impressions: [
                        ...config.impressions,
                        {
                          initials: "CL",
                          company: "New Client",
                          sector: "Technology",
                          quote: "Great experience working with CordeXGen.",
                          author: "Founder",
                          metric: "+100% ROI",
                        },
                      ],
                    })
                  }
                >
                  + Add Review
                </button>
              </div>
              <div className="admin-list">
                {config.impressions.map((imp, idx) => (
                  <div key={idx} className="admin-subcard">
                    <div className="form-grid">
                      <div className="field">
                        <label>Company</label>
                        <input
                          value={imp.company}
                          onChange={(e) => {
                            const next = [...config.impressions];
                            next[idx] = { ...imp, company: e.target.value };
                            setConfig({ ...config, impressions: next });
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Sector</label>
                        <input
                          value={imp.sector}
                          onChange={(e) => {
                            const next = [...config.impressions];
                            next[idx] = { ...imp, sector: e.target.value };
                            setConfig({ ...config, impressions: next });
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Author</label>
                        <input
                          value={imp.author}
                          onChange={(e) => {
                            const next = [...config.impressions];
                            next[idx] = { ...imp, author: e.target.value };
                            setConfig({ ...config, impressions: next });
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Metric Pill</label>
                        <input
                          value={imp.metric}
                          onChange={(e) => {
                            const next = [...config.impressions];
                            next[idx] = { ...imp, metric: e.target.value };
                            setConfig({ ...config, impressions: next });
                          }}
                        />
                      </div>
                      <div className="field full">
                        <label>Quote</label>
                        <textarea
                          value={imp.quote}
                          onChange={(e) => {
                            const next = [...config.impressions];
                            next[idx] = { ...imp, quote: e.target.value };
                            setConfig({ ...config, impressions: next });
                          }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() =>
                        setConfig({
                          ...config,
                          impressions: config.impressions.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                    >
                      Remove Review
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TECH & PROCESS */}
        {activeTab === "tech" && (
          <div className="admin-panel-grid">
            <section className="admin-card">
              <h2>Trust Bar &amp; Tech Stack</h2>
              <div className="field">
                <label>Trust Bar Items (comma-separated)</label>
                <input
                  value={config.trustItems.join(", ")}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      trustItems: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Tech Stack Badges (comma-separated)</label>
                <textarea
                  value={config.techStack.join(", ")}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      techStack: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
            </section>

            <section className="admin-card">
              <h2>Process Steps</h2>
              <div className="admin-list">
                {config.processSteps.map((step, idx) => (
                  <div key={step.number} className="admin-subcard">
                    <div className="form-grid">
                      <div className="field">
                        <label>Step Number</label>
                        <input
                          value={step.number}
                          onChange={(e) => {
                            const next = [...config.processSteps];
                            next[idx] = { ...step, number: e.target.value };
                            setConfig({ ...config, processSteps: next });
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Title</label>
                        <input
                          value={step.title}
                          onChange={(e) => {
                            const next = [...config.processSteps];
                            next[idx] = { ...step, title: e.target.value };
                            setConfig({ ...config, processSteps: next });
                          }}
                        />
                      </div>
                      <div className="field full">
                        <label>Description</label>
                        <input
                          value={step.description}
                          onChange={(e) => {
                            const next = [...config.processSteps];
                            next[idx] = {
                              ...step,
                              description: e.target.value,
                            };
                            setConfig({ ...config, processSteps: next });
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* CAREERS */}
        {activeTab === "careers" && (
          <div className="admin-panel-grid">
            <section className="admin-card">
              <h2>Team Perks</h2>
              <div className="field">
                <label>Perks (one per line)</label>
                <textarea
                  value={config.careers.perks.join("\n")}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      careers: {
                        ...config.careers,
                        perks: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                />
              </div>
            </section>

            <section className="admin-card">
              <div className="admin-card-head">
                <h2>Open Roles ({config.careers.openRoles.length})</h2>
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() =>
                    setConfig({
                      ...config,
                      careers: {
                        ...config.careers,
                        openRoles: [
                          ...config.careers.openRoles,
                          {
                            title: "New Open Position",
                            department: "Engineering",
                            type: "Full-Time",
                            location: "Remote",
                            summary: "Describe the responsibilities and impact.",
                          },
                        ],
                      },
                    })
                  }
                >
                  + Add Role
                </button>
              </div>
              <div className="admin-list">
                {config.careers.openRoles.map((role, idx) => (
                  <div key={idx} className="admin-subcard">
                    <div className="form-grid">
                      <div className="field">
                        <label>Role Title</label>
                        <input
                          value={role.title}
                          onChange={(e) => {
                            const next = [...config.careers.openRoles];
                            next[idx] = { ...role, title: e.target.value };
                            setConfig({
                              ...config,
                              careers: { ...config.careers, openRoles: next },
                            });
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Department</label>
                        <input
                          value={role.department}
                          onChange={(e) => {
                            const next = [...config.careers.openRoles];
                            next[idx] = { ...role, department: e.target.value };
                            setConfig({
                              ...config,
                              careers: { ...config.careers, openRoles: next },
                            });
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Employment Type</label>
                        <input
                          value={role.type}
                          onChange={(e) => {
                            const next = [...config.careers.openRoles];
                            next[idx] = { ...role, type: e.target.value };
                            setConfig({
                              ...config,
                              careers: { ...config.careers, openRoles: next },
                            });
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Location</label>
                        <input
                          value={role.location}
                          onChange={(e) => {
                            const next = [...config.careers.openRoles];
                            next[idx] = { ...role, location: e.target.value };
                            setConfig({
                              ...config,
                              careers: { ...config.careers, openRoles: next },
                            });
                          }}
                        />
                      </div>
                      <div className="field full">
                        <label>Summary</label>
                        <textarea
                          value={role.summary}
                          onChange={(e) => {
                            const next = [...config.careers.openRoles];
                            next[idx] = { ...role, summary: e.target.value };
                            setConfig({
                              ...config,
                              careers: { ...config.careers, openRoles: next },
                            });
                          }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() =>
                        setConfig({
                          ...config,
                          careers: {
                            ...config.careers,
                            openRoles: config.careers.openRoles.filter(
                              (_, i) => i !== idx
                            ),
                          },
                        })
                      }
                    >
                      Remove Role
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* INQUIRIES / LEADS */}
        {activeTab === "inquiries" && (
          <section className="admin-card">
            <div className="admin-card-head">
              <h2>Contact Inquiries ({inquiries.length})</h2>
              <button
                type="button"
                className="outline-btn"
                onClick={loadInquiries}
                disabled={loadingInquiries}
              >
                {loadingInquiries ? "Refreshing..." : "Refresh"}
              </button>
            </div>
            {inquiries.length === 0 ? (
              <p className="section-desc">
                {loadingInquiries
                  ? "Loading inquiries from Firebase Firestore..."
                  : "No inquiries recorded yet. Submissions from the contact form appear here."}
              </p>
            ) : (
              <div className="admin-list">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="admin-subcard">
                    <div className="admin-inquiry-head">
                      <div>
                        <strong>{inq.name}</strong> ·{" "}
                        <a href={`mailto:${inq.email}`} className="legal-link">
                          {inq.email}
                        </a>
                        <div className="role-meta" style={{ marginTop: "6px" }}>
                          <span className="impression-metric">
                            {inq.service}
                          </span>
                          <span>
                            {inq.createdAt
                              ? new Date(inq.createdAt).toLocaleString()
                              : ""}
                          </span>
                        </div>
                      </div>
                      <div className="admin-inquiry-actions">
                        <select
                          aria-label="Inquiry status"
                          value={inq.status}
                          onChange={(e) =>
                            updateInquiryStatus(
                              inq.id,
                              e.target.value as InquiryRecord["status"]
                            )
                          }
                        >
                          <option value="new">New</option>
                          <option value="in_progress">In Progress</option>
                          <option value="replied">Replied</option>
                        </select>
                        <button
                          type="button"
                          className="admin-delete-btn"
                          onClick={() => deleteInquiry(inq.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p
                      className="section-desc"
                      style={{ whiteSpace: "pre-wrap", marginTop: "10px" }}
                    >
                      {inq.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
