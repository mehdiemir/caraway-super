import Link from "next/link";
import SiteLayout from "../components/SiteLayout";
import QuoteForm from "../components/QuoteForm";

export const metadata = {
  title: "Get Instant Offer | Cash for Cars Brisbane | CARAWAY",
  description:
    "Get an instant cash offer for your car in Brisbane. Free quote, free towing, same-day pickup. We buy cars, utes, 4WDs, and trucks in any condition.",
  alternates: {
    canonical: "/quote",
  },
  openGraph: {
    title: "Get Instant Offer | CARAWAY Brisbane",
    description:
      "Get an instant cash offer for your car. Free towing, same-day pickup across Brisbane.",
    url: "/quote",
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
      name: "Get Instant Offer",
      item: "https://caraway.au/quote",
    },
  ],
};

export default function QuotePage() {
  return (
    <SiteLayout>
      <main className="page">
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">Instant Offer</p>
            <h1>Get Cash for Your Car Today</h1>
            <p>
              Fill out the form below and we'll respond with an instant offer
              within 15 minutes. Free towing, same-day pickup, instant payment.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="quote-page-grid">
              <div className="quote-form-container">
                <h2>Request Your Instant Offer</h2>
                <p>
                  Tell us about your vehicle and we'll get back to you with a
                  cash offer. No obligation, no hidden fees.
                </p>
                <QuoteForm />
              </div>
              <div className="quote-info">
                <h3>What Happens Next?</h3>
                <div className="quote-steps">
                  <div className="quote-step">
                    <span>1</span>
                    <div>
                      <h4>We Review Your Details</h4>
                      <p>
                        Our team reviews your vehicle information and prepares a
                        fair cash offer.
                      </p>
                    </div>
                  </div>
                  <div className="quote-step">
                    <span>2</span>
                    <div>
                      <h4>We Call You Back</h4>
                      <p>
                        We'll call you within 15 minutes with your instant offer
                        and answer any questions.
                      </p>
                    </div>
                  </div>
                  <div className="quote-step">
                    <span>3</span>
                    <div>
                      <h4>Schedule Pickup</h4>
                      <p>
                        Accept the offer and choose a pickup time. Same-day
                        available.
                      </p>
                    </div>
                  </div>
                  <div className="quote-step">
                    <span>4</span>
                    <div>
                      <h4>Get Paid Cash</h4>
                      <p>
                        We inspect your car, pay you cash, and tow it away for
                        free.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="quote-benefits">
                  <h3>Why Choose CARAWAY?</h3>
                  <ul className="checklist">
                    <li>Instant offers within 15 minutes</li>
                    <li>Free towing across Brisbane</li>
                    <li>Same-day pickup available</li>
                    <li>Cash or bank transfer payment</li>
                    <li>No hidden fees or charges</li>
                    <li>Licensed and insured</li>
                  </ul>
                </div>

                <div className="quote-contact">
                  <h3>Prefer to Call?</h3>
                  <p>
                    Speak directly with our team for an instant quote over the
                    phone.
                  </p>
                  <a className="btn btn-primary" href="tel:0481438444">
                    Call 0481 438 444
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-heading">
              <h2>We Buy All Vehicles</h2>
              <p>
                Any make, any model, any condition. Here's what we accept:
              </p>
            </div>
            <div className="benefits">
              <article>
                <h3>Cars & Sedans</h3>
                <p>All makes and models, any age or condition.</p>
              </article>
              <article>
                <h3>Utes & Vans</h3>
                <p>Work vehicles, tradies' utes, delivery vans.</p>
              </article>
              <article>
                <h3>4WDs & SUVs</h3>
                <p>Land Cruisers, Patrols, Rangers, and more.</p>
              </article>
              <article>
                <h3>Damaged Vehicles</h3>
                <p>Accident, hail, flood damage accepted.</p>
              </article>
            </div>
            <div className="inline-actions" style={{ marginTop: "2rem", justifyContent: "center" }}>
              <Link className="btn btn-secondary" href="/vehicles-we-buy">
                View All Vehicles We Buy
              </Link>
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
