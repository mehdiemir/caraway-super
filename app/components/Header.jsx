"use client";

import { useState } from "react";
import Link from "next/link";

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
        </nav>

        <div className="header-cta">
          <a className="header-phone" href="tel:0481438444">
            0481 438 444
          </a>
          <Link className="btn btn-primary" href="/quote">
            Get Quote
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
