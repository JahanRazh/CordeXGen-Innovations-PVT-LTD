import Link from "next/link";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/lib/siteConfigTypes";

interface FooterProps {
  brand?: SiteConfig["brand"];
}

export function Footer({ brand = DEFAULT_SITE_CONFIG.brand }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/#home" className="footer-logo-wrap">
              <img
                src={brand.footerLogo || "/images/logo/CordeXGen Full Logo .png"}
                alt={brand.companyName}
                className="footer-full-logo"
              />
            </Link>
            <p>{brand.tagline}</p>
          </div>
          <div className="footer-links">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/#portfolio">Portfolio</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/#contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
        <div className="footer-bottom">
          © {currentYear} {brand.companyName}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
