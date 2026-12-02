"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, SERVICE_DETAILS } from "@/data/siteData";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/lib/siteConfigTypes";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  brand?: SiteConfig["brand"];
  serviceDetails?: SiteConfig["serviceDetails"];
}

export function Navbar({
  brand = DEFAULT_SITE_CONFIG.brand,
  serviceDetails = SERVICE_DETAILS,
}: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isHome) {
      setActiveId(pathname.startsWith("/services") ? "services" : pathname.replace("/", ""));
      return;
    }

    const handleScroll = () => {
      const sections = document.querySelectorAll<HTMLElement>("main section[id]");
      let current = "home";
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 160) {
          current = sec.id;
        }
      });
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header>
      <nav className="container">
        <Link href="/#home" className="nav-full-logo-wrap" aria-label={`${brand.companyName} Home`}>
          <img
            src={brand.navbarLogo || "/images/logo/CordeXGen Full Logo .png"}
            alt={brand.companyName}
            className="nav-full-logo"
          />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <div className={`nav-links${menuOpen ? " open" : ""}`}>
          {NAV_ITEMS.map((item) => {
            if (item.id === "services") {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className={`nav-dropdown${servicesOpen ? " open" : ""}`}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    className={`nav-dropdown-trigger${
                      activeId === "services" ? " active" : ""
                    }`}
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((prev) => !prev)}
                  >
                    Services <span className="nav-caret">▾</span>
                  </button>
                  <div className="nav-dropdown-menu" role="menu">
                    <div className="nav-dropdown-header">
                      SOLUTIONS FOR A DIGITAL WORLD
                    </div>
                    {serviceDetails.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        role="menuitem"
                        className={`nav-dropdown-item${
                          pathname === `/services/${svc.slug}` ? " active" : ""
                        }`}
                        onClick={() => {
                          setServicesOpen(false);
                          setMenuOpen(false);
                        }}
                      >
                        <span className="nav-dropdown-icon">{svc.icon}</span>
                        <div>
                          <strong>{svc.title}</strong>
                          <small>{svc.tagline}</small>
                        </div>
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      role="menuitem"
                      className="nav-dropdown-footer"
                      onClick={() => {
                        setServicesOpen(false);
                        setMenuOpen(false);
                      }}
                    >
                      View All Services ↗
                    </Link>
                  </div>
                </div>
              );
            }

            const href =
              item.id === "about"
                ? isHome
                  ? "#about"
                  : "/about"
                : isHome
                  ? `#${item.id}`
                  : `/#${item.id}`;

            return (
              <Link
                key={item.id}
                href={href}
                className={activeId === item.id ? "active" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/careers"
            className={pathname === "/careers" ? "active" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Careers
          </Link>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <Link className="btn" href={isHome ? "#contact" : "/#contact"}>
            Let&apos;s Talk ↗
          </Link>
        </div>
      </nav>
    </header>
  );
}
