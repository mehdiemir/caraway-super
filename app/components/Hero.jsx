"use client";

import Image from "next/image";
import QuoteForm from "./QuoteForm";

export default function Hero() {
  return (
    <section className="hero">
      {/* Background image */}
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        quality={75}
        sizes="100vw"
        className="hero-bg"
        style={{ objectFit: "cover", objectPosition: "center" }}
        aria-hidden="true"
      />

      <div className="container">
        <div className="hero-layout">
          {/* Left column - Main content */}
          <div className="hero-main">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              Brisbane's Trusted Car Buyers
            </div>

            <h1 className="hero-title">
              <span className="hero-title-line">We Buy</span>
              <span className="hero-title-line hero-title-accent">Any Car.</span>
              <span className="hero-title-line">Any Condition.</span>
            </h1>

            <p className="hero-subtitle">
              Instant cash offers. Free pickup across Brisbane.
              Same-day service available.
            </p>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">15</span>
                <span className="stat-label">Min Response</span>
              </div>
              <div className="stat">
                <span className="stat-number">$0</span>
                <span className="stat-label">Towing Fee</span>
              </div>
              <div className="stat">
                <span className="stat-number">24hr</span>
                <span className="stat-label">Same-Day Pickup</span>
              </div>
            </div>

            <div className="hero-cta">
              <a className="btn btn-hero-primary" href="#quote-form">
                Get Your Offer
              </a>
              <a className="btn btn-hero-outline" href="tel:0481438444">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                0481 438 444
              </a>
            </div>
          </div>

          {/* Right column - Quote form */}
          <div className="hero-form-wrapper" id="quote-form">
            <div className="hero-form-card">
              <h2>Get Cash for Your Car</h2>
              <p>Tell us about your vehicle. We respond within 15 minutes.</p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar with trust indicators */}
      <div className="hero-trust-bar">
        <div className="container">
          <div className="trust-items">
            <div className="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm-1 15l-4-4 1.41-1.41L11 14.17l6.59-6.59L19 9l-8 8z"/>
              </svg>
              Licensed & Insured
            </div>
            <div className="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
              </svg>
              Instant Payment
            </div>
            <div className="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
              </svg>
              Free Car Removal
            </div>
            <div className="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
              Same-Day Service
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
