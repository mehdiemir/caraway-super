export default function Cta() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-grid">
          <div className="cta-content">
            <h2 className="cta-title">
              Ready to Sell Your Car?
            </h2>
            <p className="cta-description">
              Get a free instant offer and same-day pickup across Brisbane,
              Gold Coast, Ipswich, Logan & Redlands.
            </p>
            <div className="cta-features">
              <div className="cta-feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <span>No obligation quote</span>
              </div>
              <div className="cta-feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <span>Free car removal</span>
              </div>
              <div className="cta-feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <span>Cash paid on the spot</span>
              </div>
            </div>
          </div>
          <div className="cta-card">
            <div className="cta-card-inner">
              <span className="cta-card-label">Get Started</span>
              <p className="cta-card-text">Call us now or request a free quote online</p>
              <a className="btn cta-btn-primary" href="#quote-form">
                Get Free Quote
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              <div className="cta-divider">
                <span>or call directly</span>
              </div>
              <a className="cta-phone" href="tel:0481438444">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                0481 438 444
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
