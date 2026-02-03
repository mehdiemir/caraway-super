import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "../../components/SiteLayout";
import { vehicleTypes } from "../../data/vehicleTypes";

const siteUrl = "https://caraway.au";

export function generateStaticParams() {
  return vehicleTypes.map((type) => ({ slug: type.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const vehicle = vehicleTypes.find((item) => item.slug === slug);

  if (!vehicle) {
    return { title: "Vehicles We Buy" };
  }

  const title = `Cash for ${vehicle.title} Brisbane | Free Towing | CARAWAY`;
  const description = `Sell your ${vehicle.title.toLowerCase()} for cash in Brisbane. ${vehicle.shortDesc} Free towing, same-day pickup, instant payment. Get your free quote today.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/vehicles-we-buy/${vehicle.slug}`,
    },
    openGraph: {
      title: `Cash for ${vehicle.title} | CARAWAY Brisbane`,
      description,
      url: `/vehicles-we-buy/${vehicle.slug}`,
    },
  };
}

export default async function VehicleTypePage({ params }) {
  const { slug } = await params;
  const vehicle = vehicleTypes.find((item) => item.slug === slug);

  if (!vehicle) {
    notFound();
  }

  const otherTypes = vehicleTypes.filter((item) => item.slug !== vehicle.slug);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Vehicles We Buy",
        item: `${siteUrl}/vehicles-we-buy`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: vehicle.title,
        item: `${siteUrl}/vehicles-we-buy/${vehicle.slug}`,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `Cash for ${vehicle.title}`,
    name: `Cash for ${vehicle.title} Brisbane`,
    description: vehicle.description,
    provider: {
      "@type": "LocalBusiness",
      name: "CARAWAY",
      telephone: "+61481438444",
      address: {
        "@type": "PostalAddress",
        streetAddress: "20 Bonemill Rd",
        addressLocality: "Runcorn",
        addressRegion: "QLD",
        addressCountry: "AU",
      },
    },
    areaServed: {
      "@type": "Place",
      name: "Brisbane, QLD",
    },
    offers: {
      "@type": "Offer",
      description: "Free towing and instant cash payment",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: vehicle.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <SiteLayout>
      <main className="page">
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">We Buy {vehicle.title}</p>
            <h1>Cash for {vehicle.title} in Brisbane</h1>
            <p>{vehicle.heroText}</p>
            <div className="inline-actions">
              <Link className="btn btn-primary" href="/quote">
                Get Instant Offer
              </Link>
              <a className="btn btn-outline" href="tel:0481438444">
                Call 0481 438 444
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container area-detail">
            <div>
              <h2>{vehicle.headline}</h2>
              <p>{vehicle.description}</p>
              <h3>What We Accept</h3>
              <ul className="checklist">
                {vehicle.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>
            <div className="area-card callout">
              <h3>Sell Your {vehicle.title.split(" ")[0]} Today</h3>
              <p>
                Get a free instant offer. We provide same-day pickup and instant
                cash payment across Brisbane.
              </p>
              <Link className="btn btn-dark" href="/quote">
                Get Instant Offer
              </Link>
              <p className="form-note">
                Free quote. No obligation. We respond in 15 minutes.
              </p>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-heading">
              <h2>Frequently Asked Questions</h2>
              <p>Common questions about selling {vehicle.title.toLowerCase()}.</p>
            </div>
            <div className="faq-list">
              {vehicle.faq.map((item, index) => (
                <details key={index} className="faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>How It Works</h2>
              <p>Selling your {vehicle.title.toLowerCase()} is quick and easy.</p>
            </div>
            <div className="cards">
              <article>
                <h3>1. Get a Quote</h3>
                <p>
                  Fill out our online form or call us. Provide basic details
                  about your vehicle and we'll give you an instant offer.
                </p>
              </article>
              <article>
                <h3>2. Accept the Offer</h3>
                <p>
                  Happy with the quote? Accept and we'll schedule a convenient
                  pickup time. Same-day pickup available.
                </p>
              </article>
              <article>
                <h3>3. Get Paid</h3>
                <p>
                  We come to you with free towing. Once we verify your vehicle,
                  you get paid instantly via cash or bank transfer.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Other Vehicle Types</p>
              <h2>We Also Buy</h2>
            </div>
            <div className="area-grid">
              {otherTypes.map((type) => (
                <Link
                  key={type.slug}
                  className="area-card"
                  href={`/vehicles-we-buy/${type.slug}`}
                >
                  <h3>{type.title}</h3>
                  <p>{type.shortDesc}</p>
                  <span className="area-link">Learn more</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container cta-inner">
            <div>
              <h2>Ready to Sell Your {vehicle.title.split(" ")[0]}?</h2>
              <p>
                Get an instant offer today. Free towing and same-day pickup
                across Brisbane.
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
          __html: JSON.stringify(serviceSchema),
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
