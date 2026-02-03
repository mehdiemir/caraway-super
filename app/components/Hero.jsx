import Image from "next/image";
import QuoteForm from "./QuoteForm";

export default function Hero() {
  return (
    <section className="hero">
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        quality={75}
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
        aria-hidden="true"
      />
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">CARAWAY · Runcorn, QLD</p>
          <h1>Cash for Cars Brisbane</h1>
          <p className="lead">
            Get an instant offer for your car today. We buy cars, utes, 4WDs,
            vans, and trucks in any condition. Free towing, instant payment,
            and same-day pickup across Brisbane and surrounding regions.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#quote">
              Get Instant Offer
            </a>
            <a className="btn btn-outline" href="tel:0481438444">
              Call 0481 438 444
            </a>
          </div>
          <ul className="hero-points">
            <li>
              <strong>Instant Cash</strong> paid on pickup
            </li>
            <li>
              <strong>Free Towing</strong> across Brisbane &amp; surrounds
            </li>
            <li>
              <strong>Same-Day</strong> removal available
            </li>
          </ul>
        </div>
        <div className="hero-card" id="quote">
          <h2>Get Cash for Your Car</h2>
          <p>Tell us about your vehicle. We respond within 15 minutes.</p>
          <QuoteForm />
        </div>
      </div>
      <div className="container hero-highlights">
        <div className="highlight">
          <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm1 11H7a1 1 0 0 1 0-2h5V6a1 1 0 0 1 2 0v6a1 1 0 0 1-1 1Z" />
            </svg>
          </span>
          <div>
            <h3>Same-Day Pickup</h3>
            <p>Book today, we collect your car today.</p>
          </div>
        </div>
        <div className="highlight">
          <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 7H4a2 2 0 0 0-2 2v6h20V9a2 2 0 0 0-2-2Zm-2 4h-4a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2Z" />
              <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-1H2Z" />
            </svg>
          </span>
          <div>
            <h3>Instant Cash Payment</h3>
            <p>Cash or bank transfer on the spot.</p>
          </div>
        </div>
        <div className="highlight">
          <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2 1 7l11 5 9-4.09V17h2V7Zm0 7L3.74 7 12 3.74 20.26 7ZM4 10.91V17a8 8 0 0 0 16 0v-6.09l-8 3.64Z" />
            </svg>
          </span>
          <div>
            <h3>Licensed &amp; Insured</h3>
            <p>Local Queensland car buyers.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
