import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

export const metadata = {
  title: "Cash for Cars FAQ | Common Questions | CARAWAY Brisbane",
  description:
    "Frequently asked questions about selling your car for cash in Brisbane. Learn about instant offers, same-day pickup, payment methods, and what vehicles we buy.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Cash for Cars FAQ | CARAWAY Brisbane",
    description:
      "Get answers to common questions about selling your car for cash in Brisbane with CARAWAY.",
    url: "/faq",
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
      name: "FAQ",
      item: "https://caraway.au/faq",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How quickly can you pick up my car in Brisbane?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer same-day car pickup across Brisbane and surrounding regions when available. Contact us with your suburb and we'll confirm the earliest available time slot for your free car removal.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get an instant offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Share your vehicle details and we'll provide an instant offer based on the information you send us.",
      },
    },
    {
      "@type": "Question",
      name: "What affects my instant offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your car's make, model, year, condition, and location influence the offer. Accurate details help us give the most precise offer.",
      },
    },
    {
      "@type": "Question",
      name: "Do you buy cars without registration in Brisbane?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we buy unregistered, damaged, and non-running vehicles throughout Brisbane. We provide free towing for all cars regardless of condition or registration status.",
      },
    },
    {
      "@type": "Question",
      name: "How do I get paid cash for my car?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We pay by cash or instant bank transfer at the time of pickup. Once your vehicle is inspected, you receive payment on the spot before we tow the car away.",
      },
    },
    {
      "@type": "Question",
      name: "Are there any hidden fees for cash for cars Brisbane?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No hidden fees. Our cash for cars quotes include free towing, removal, and paperwork assistance. The amount we quote is exactly what you receive.",
      },
    },
  ],
};

export default function FaqPage() {
  return (
    <SiteLayout>
      <main className="page">
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">FAQ</p>
            <h1>Cash for Cars Brisbane Questions</h1>
            <p>
              Find answers to common questions about selling your car for cash
              with CARAWAY. If you can't find what you're looking for, give us a
              call.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>Getting Started</h2>
            </div>
            <div className="faq">
              <details open>
                <summary>How quickly can you pick up my car in Brisbane?</summary>
                <p>
                  We offer same-day car pickup across Brisbane and surrounding
                  regions when available. Let us know your suburb and we'll
                  confirm the earliest time slot for your free car removal. In
                  most cases, we can collect your vehicle within 24 hours.
                </p>
              </details>
              <details>
                <summary>Can I get an instant offer?</summary>
                <p>
                  Yes. Share your vehicle details through our online form or
                  call us, and we'll provide an instant offer based on the
                  information you send us. We respond to all enquiries within 15
                  minutes during business hours.
                </p>
              </details>
              <details>
                <summary>What information do I need to provide?</summary>
                <p>
                  To give you an accurate offer, we need the year, make, model,
                  and condition of your vehicle. Photos are helpful but not
                  required. The more details you provide, the more accurate your
                  instant offer will be.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-heading">
              <h2>Pricing & Payment</h2>
            </div>
            <div className="faq">
              <details>
                <summary>What affects my instant offer?</summary>
                <p>
                  Your car's make, model, year, condition, and location
                  influence the offer. Vehicles with lower kilometres, good
                  mechanical condition, and complete documentation typically
                  receive higher offers. Accurate details help us give the most
                  precise offer.
                </p>
              </details>
              <details>
                <summary>How do I get paid cash for my car?</summary>
                <p>
                  We pay by cash or instant bank transfer at the time of pickup.
                  Once your vehicle is inspected and matches the description,
                  you receive payment on the spot before we tow the car away.
                  You choose the payment method.
                </p>
              </details>
              <details>
                <summary>Are there any hidden fees for cash for cars Brisbane?</summary>
                <p>
                  No hidden fees. Our cash for cars quotes include free towing,
                  removal, and paperwork assistance. The amount we quote is
                  exactly what you receive. We never charge for pickup or
                  towing.
                </p>
              </details>
              <details>
                <summary>Can the offer change after inspection?</summary>
                <p>
                  If your vehicle matches the description you provided, the
                  offer stays the same. If there are significant undisclosed
                  issues (major mechanical problems, hidden damage), we may need
                  to adjust the offer. We always discuss this before proceeding.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>Vehicle Conditions</h2>
            </div>
            <div className="faq">
              <details>
                <summary>Do you buy cars without registration in Brisbane?</summary>
                <p>
                  Yes, we buy unregistered, damaged, and non-running vehicles
                  throughout Brisbane. We provide free towing for all cars
                  regardless of condition or registration status. No rego? No
                  problem.
                </p>
              </details>
              <details>
                <summary>Do you buy damaged or accident cars?</summary>
                <p>
                  Yes, we buy cars with all types of damage including accident
                  damage, hail damage, flood damage, and fire damage. We also
                  buy written-off vehicles and cars with mechanical issues.
                </p>
              </details>
              <details>
                <summary>What types of vehicles do you buy?</summary>
                <p>
                  We buy all types of vehicles: cars, utes, 4WDs, SUVs, vans,
                  and trucks. We accept all makes and models, including Toyota,
                  Holden, Ford, Mazda, Nissan, Mitsubishi, and European brands.
                </p>
              </details>
              <details>
                <summary>Do you buy non-running cars?</summary>
                <p>
                  Absolutely. We buy cars that don't start, don't run, or have
                  major mechanical issues. We provide free towing, so you don't
                  need to worry about getting the car to us.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-heading">
              <h2>Service Areas</h2>
            </div>
            <div className="faq">
              <details>
                <summary>What areas do you service?</summary>
                <p>
                  We provide cash for cars across Greater Brisbane, the Gold
                  Coast, Ipswich, Logan, and Redlands regions. We're based in
                  Runcorn, QLD, and offer free pickup throughout Southeast
                  Queensland.
                </p>
              </details>
              <details>
                <summary>Is towing really free?</summary>
                <p>
                  Yes, towing is 100% free across all our service areas. Whether
                  you're in Brisbane CBD, Ipswich, Logan, Gold Coast, or
                  Redlands, we come to you at no extra cost.
                </p>
              </details>
              <details>
                <summary>Can you pick up from my workplace?</summary>
                <p>
                  Yes, we can pick up from your home, workplace, or any location
                  that's convenient for you within our service area. Just let us
                  know the address when booking.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container cta-inner">
            <div>
              <h2>Still Have Questions?</h2>
              <p>
                Give us a call or get an instant offer online. We're happy to
                help.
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </SiteLayout>
  );
}
