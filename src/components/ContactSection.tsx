"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICE_OPTIONS } from "@/data/siteData";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/lib/siteConfigTypes";

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  brand?: SiteConfig["brand"];
}

export function ContactSection({
  selectedService,
  onServiceChange,
  brand = DEFAULT_SITE_CONFIG.brand,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [toastText, setToastText] = useState(
    "Inquiry sent successfully!"
  );
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastText(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 4500);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setFormStatus("Sending your inquiry...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: selectedService,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        const errMsg =
          data.error || "Unable to send inquiry. Please try again.";
        setFormStatus(errMsg);
        showToast(errMsg);
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setFormStatus(
        "Thank you! Your inquiry has been sent to our team."
      );
      showToast("Inquiry sent successfully!");
    } catch {
      const errMsg = "Network error while sending inquiry. Please try again.";
      setFormStatus(errMsg);
      showToast(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="section" id="contact">
        <div className="container">
          <div className="center reveal">
            <div className="eyebrow">LET&apos;S CONNECT</div>
            <h2 className="section-heading">
              Let&apos;s Build Something{" "}
              <span className="gradient">Amazing.</span>
            </h2>
            <p className="section-desc">
              Have a project in mind? Share your goals and timeline with us.
            </p>
          </div>
          <div className="contact-grid reveal">
            <div>
              <h3 style={{ fontSize: "25px" }}>
                Let&apos;s talk about your next project.
              </h3>
              <p className="section-desc" style={{ marginTop: "15px" }}>
                Whether you are launching an MVP, modernizing an internal tool,
                or integrating AI, we can help scope the right next step.
              </p>
              <div className="contact-details">
                <div className="contact-detail">
                  <small>EMAIL</small>
                  <p>{brand.contactEmail}</p>
                </div>
                <div className="contact-detail">
                  <small>COMPANY</small>
                  <p>{brand.companyName}</p>
                </div>
                <div className="contact-detail">
                  <small>AVAILABILITY</small>
                  <p>{brand.availability}</p>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    id="name"
                    required
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="field full">
                  <label htmlFor="service">Interested Service</label>
                  <select
                    id="service"
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value)}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="message">Project Details *</label>
                  <textarea
                    id="message"
                    required
                    placeholder="Tell us about your goals, features, and target timeline..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
              </div>
              <button className="btn" type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send Project Inquiry ↗"}
              </button>
              <p id="formMessage" role="status">
                {formStatus}
              </p>
            </form>
          </div>
        </div>
      </section>

      <div
        className={`toast${toastVisible ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        <span className="toast-dot" />
        <span>{toastText}</span>
      </div>
    </>
  );
}
