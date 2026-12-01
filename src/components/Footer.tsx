import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/#home" className="logo">
              Corde<span>XGen.</span>
            </Link>
            <p>Connecting Ideas. Creating Digital Futures.</p>
          </div>
          <div className="footer-links">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/#portfolio">Portfolio</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/#contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
        <div className="footer-bottom">
          © {currentYear} CordeXGen Innovations (PVT) LTD. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
