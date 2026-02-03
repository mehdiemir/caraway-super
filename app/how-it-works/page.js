import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

export const metadata = {
  title: "How Cash for Cars Works | CARAWAY Brisbane",
  description:
    "Learn how to sell your car for cash in Brisbane. 3 simple steps: get an instant offer, schedule free pickup, and get paid cash on the spot. Same-day service available.",
  alternates: {
    canonical: "/how-it-works",
  },
  openGraph: {
    title: "How Cash for Cars Works | CARAWAY",
    description:
      "Sell your car for cash in 3 easy steps. Instant offers, free towing, and same-day payment across Brisbane.",
    url: "/how-it-works",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://caraway.au",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "How It Works",
      item: "https://caraway.au/how-it-works",
    },
  ],
};

export default function HowItWorksPage() {
  return (
    <SiteLayout>
      <main className="page">
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">How It Works</p>
            <h1>How Cash for Cars Works in Brisbane</h1>
            <p>
              Selling your car for cash has never been easier. CARAWAY makes the
              process simple with 3 easy steps. No listings, no negotiations, no
              hassle.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="steps">
              <article>
                <span>1</span>
                <h3>Request an Instant Offer</h3>
                <p>
                  Submit your vehicle details online or call us for an instant
                  offer. We make fair offers on all cars in Brisbane. Just
                  provide the year, make, model, and condition of your vehicle.
                </p>
              </article>
              <article>
                <span>2</span>
                <h3>Schedule Free Pickup</h3>
                <p>
                  Choose a time that suits you. Same-day car removal available
                  across Brisbane and surrounding regions with free towing. We
                  work around your schedule.
                </p>
              </article>
              <article>
                <span>3</span>
                <h3>Get Paid Cash Instantly</h3>
                <p>
                  We inspect your car, pay you cash on the spot, and tow it away
                  for free. Payment is made by cash or instant bank transfer
                  before we leave.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Why Choose CARAWAY</p>
              <h2>The Easiest Way to Sell Your Car</h2>
            </div>
            <div className="benefits">
              <article>
                <h3>No Hidden Fees</h3>
                <p>
                  The price we quote is the price you get. Free towing, free
                  paperwork assistance, no surprises.
                </p>
              </article>
              <article>
                <h3>Same-Day Service</h3>
                <p>
                  Need cash today? We offer same-day pickup across Brisbane when
                  available.
                </p>
              </article>
              <article>
                <h3>Any Condition</h3>
                <p>
                  Running or not, registered or not. We buy cars in any
                  condition.
                </p>
              </article>
              <article>
                <h3>Local Team</h3>
                <p>
                  We're based in Runcorn, QLD. Licensed and insured local car
                  buyers.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container cta-inner">
            <div>
              <h2>Ready to Sell Your Car?</h2>
              <p>
                Get an instant offer now. Free quote, free towing, instant
                payment.
              </p>
            </div>
            <div className="cta-actions">
              <Link className="btn btn-primary" href="/quote">
                Get Instant Offer
              </Link>
              <a className="btn btn-outline" href="tel:0481438444">
                Call 0481 438 444
              </a>
            </div>
          </div>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
    </SiteLayout>
  );
}
