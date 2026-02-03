"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/vehicles-we-buy", label: "What We Buy" },
  { href: "/areas", label: "Service Areas" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const [navOpen, setNavOpen] = useState(false);

  const handleLinkClick = () => {
    setNavOpen(false);
  };

  useEffect(() => {
    if (!navOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [navOpen]);

  useEffect(() => {
    if (!navOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setNavOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" href="/" aria-label="CARAWAY home">
          <span className="logo-text">CARAWAY</span>
        </Link>

        <nav className={`nav${navOpen ? " open" : ""}`} id="primary-nav">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={handleLinkClick}>
              {link.label}
            </Link>
          ))}

          <div className="nav-mobile-actions">
            <Link className="btn btn-primary" href="/quote" onClick={handleLinkClick}>
              Get Instant Offer
            </Link>
            <a className="btn btn-outline" href="tel:0481438444" onClick={handleLinkClick}>
              Call 0481 438 444
            </a>
          </div>
        </nav>

        <div className="header-cta">
          <a className="header-phone" href="tel:0481438444">
            0481 438 444
          </a>
          <Link className="btn btn-primary" href="/quote">
            Get Offer
          </Link>
          <button
            className="nav-toggle"
            aria-controls="primary-nav"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((open) => !open)}
            type="button"
            aria-label={navOpen ? "Close menu" : "Open menu"}
          >
            <span className={`hamburger${navOpen ? " open" : ""}`}>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
