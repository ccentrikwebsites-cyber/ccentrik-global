import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link
            className="footer-brand"
            href="/"
            aria-label="Ccentrik Global home"
          >
            <img src="/assets/ccentrik-logo-circular.png" alt="Ccentrik" />
          </Link>
          <p>
            Global workforce and talent solutions for businesses building
            stronger teams.
          </p>
        </div>
        <div>
          <strong>Explore</strong>
          <Link href="/about-us">About</Link>
          <Link href="/our-services">Solutions</Link>
          <Link href="/industries-we-serve">Industries</Link>
          <Link href="/why-ccentrik">Why Ccentrik</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact-us">Contact</Link>
        </div>
        <div>
          <strong>Connect</strong>
          <a href="mailto:reachus@ccentrik.com">reachus@ccentrik.com</a>
          <p>
            G18, G-Block, Sector 63
            <br />
            Noida, Uttar Pradesh 201301
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Ccentrik Global</span>
        <span>India · North America · UK &amp; Europe · Middle East · Asia Pacific</span>
      </div>
    </footer>
  );
}
