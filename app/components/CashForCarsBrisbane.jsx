import Link from "next/link";

export default function CashForCarsBrisbane() {
  return (
    <section className="section" id="cash-for-cars-brisbane">
      <div className="container split">
        <div>
          <p className="eyebrow">Cash for Cars Brisbane</p>
          <h2>Cash for Cars Brisbane with CARAWAY</h2>
          <p>
            Looking for cash for cars Brisbane? CARAWAY provides an instant
            offer, free towing, and same-day pickup across Greater Brisbane.
            Our team is based in Runcorn and also services the Gold Coast,
            Ipswich, Logan, and Redlands regions.
          </p>
          <div className="inline-actions">
            <a className="btn btn-primary" href="/#quote">
              Get Instant Offer
            </a>
            <Link className="btn btn-outline" href="/areas">
              View Service Areas
            </Link>
            <a className="btn btn-ghost" href="/#faq">
              Read FAQs
            </a>
          </div>
        </div>
        <div className="area-card callout">
          <h3>What You Get</h3>
          <p>
            A simple process with clear communication from quote to pickup.
          </p>
          <ul className="checklist">
            <li>Instant offer based on your vehicle details</li>
            <li>Free towing anywhere in Brisbane</li>
            <li>Same-day pickup when available</li>
            <li>Instant payment on pickup</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
