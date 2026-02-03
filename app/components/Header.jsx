"use client";

import { useState } from "react";

const navLinks = [
  { href: "/#how", label: "How It Works" },
  { href: "/#services", label: "What We Buy" },
  { href: "/areas", label: "Service Areas" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  const [navOpen, setNavOpen] = useState(false);

  const handleLinkClick = () => {
    setNavOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="/" aria-label="CARAWAY home">
          CARAWAY
          <span>Cash for Cars</span>
        </a>
        <nav className={`nav${navOpen ? " open" : ""}`} id="primary-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-cta">
          <div className="phone">
            <span>Call Now</span>
            <a href="tel:0481438444">0481 438 444</a>
          </div>
          <a className="btn btn-primary" href="/#quote">
            Get Instant Offer
          </a>
          <button
            className="nav-toggle"
            aria-controls="primary-nav"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((open) => !open)}
            type="button"
          >
            {navOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
