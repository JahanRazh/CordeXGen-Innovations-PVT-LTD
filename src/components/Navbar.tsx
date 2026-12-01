"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/siteData";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    if (!isHome) {
      setActiveId(pathname.replace("/", ""));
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

  return (
    <header>
      <nav className="container">
        <Link href="/#home" className="logo">
          Corde<span>XGen.</span>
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
            const href =
              item.id === "about" || item.id === "services"
                ? isHome
                  ? `#${item.id}`
                  : `/${item.id}`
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
