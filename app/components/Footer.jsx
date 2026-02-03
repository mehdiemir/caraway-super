import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-centered">
        <Link href="/" aria-label="CARAWAY home" className="footer-logo">
          <Image
            src="/logo.svg"
            alt="CARAWAY"
            width={160}
            height={40}
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </Link>

        <p className="footer-tagline">
          Cash for cars. Any condition. Same-day pickup.
        </p>

        <nav className="footer-nav">
          <Link href="/how-it-works">How It Works</Link>
          <Link href="/vehicles-we-buy">What We Buy</Link>
          <Link href="/areas">Service Areas</Link>
          <Link href="/faq">FAQ</Link>
        </nav>

        <div className="footer-contact">
          <a href="tel:0481438444" className="footer-phone">
            0481 438 444
          </a>
          <span className="footer-divider"></span>
          <a href="mailto:info@caraway.au">info@caraway.au</a>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} CARAWAY</span>
          <span className="footer-dot">·</span>
          <span>Runcorn, QLD</span>
          <span className="footer-dot">·</span>
          <span>Offers subject to inspection</span>
        </div>
      </div>
    </footer>
  );
}
