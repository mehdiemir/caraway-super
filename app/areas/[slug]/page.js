import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "../../components/SiteLayout";
import areaCopy from "../../data/areaCopy";
import { serviceAreas } from "../../data/serviceAreas";

const siteUrl = "https://caraway.au";

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ slug: area.slug }));
}

export function generateMetadata({ params }) {
  const area = serviceAreas.find((item) => item.slug === params.slug);

  if (!area) {
    return { title: "Service Area" };
  }

  const title = `Cash for Cars ${area.name} | CARAWAY`;
  const description = `Get cash for your car in ${area.name}, QLD. CARAWAY offers same-day car removal, free towing, and an instant offer.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/areas/${area.slug}`,
    },
    openGraph: {
      title: `Cash for Cars ${area.name}`,
      description,
      url: `/areas/${area.slug}`,
    },
  };
}

export default function ServiceAreaPage({ params }) {
  const areaIndex = serviceAreas.findIndex((item) => item.slug === params.slug);
  const area = serviceAreas[areaIndex];

  if (!area) {
    notFound();
  }

  const regionalAreas = new Set([
    "Gold Coast",
    "Ipswich",
    "Logan Region",
    "Redlands Region",
  ]);
  const areaLabel = regionalAreas.has(area.name)
    ? `${area.name}, QLD`
    : `${area.name}, Brisbane`;

  const copy = areaCopy[areaIndex % areaCopy.length];
  const otherAreas = serviceAreas.filter((item) => item.slug !== area.slug);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `CARAWAY - ${area.name}`,
    description: `Cash for cars service in ${area.name}, QLD. We buy all vehicles with an instant offer, instant payment, and free towing.`,
    url: `${siteUrl}/areas/${area.slug}`,
    telephone: "+61481438444",
    email: "info@caraway.au",
    address: {
      "@type": "PostalAddress",
      streetAddress: "20 Bonemill Rd",
      addressLocality: "Runcorn",
      addressRegion: "QLD",
      addressCountry: "AU",
    },
    areaServed: {
      "@type": "Place",
      name: area.name,
    },
    parentOrganization: {
      "@type": "Organization",
      name: "CARAWAY",
      url: siteUrl,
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
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Service Areas",
        item: `${siteUrl}/areas`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: area.name,
        item: `${siteUrl}/areas/${area.slug}`,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Cash for Cars",
    name: `Cash for Cars ${area.name}`,
    description: `Professional cash for cars service in ${area.name}. We buy all vehicles including cars, utes, 4WDs, and trucks with an instant offer, instant payment, and free towing.`,
    provider: {
      "@type": "LocalBusiness",
      name: "CARAWAY",
    },
    areaServed: {
      "@type": "Place",
      name: `${area.name}, QLD`,
    },
  };

  return (
    <SiteLayout>
      <main className="page">
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">{areaLabel}</p>
            <h1>Cash for Cars {area.name}</h1>
            <p>
              Get cash for your car in {area.name}. CARAWAY offers same-day car
              removal with free towing, an instant offer, and instant payment
              across South East Queensland.
            </p>
            <div className="inline-actions">
              <a className="btn btn-primary" href="/#quote">
                Get Instant Offer
              </a>
              <a className="btn btn-outline" href="tel:0481438444">
                Call 0481 438 444
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container area-detail">
            <div>
              <h2>{copy.headline} in {area.name}</h2>
              <p>{copy.detail}</p>
              <p>{copy.pickupNote}</p>
              <ul className="checklist">
                <li>Same-day car pickup in {area.name}</li>
                <li>Instant cash or bank transfer payment</li>
                <li>Free towing and car removal</li>
                <li>We buy all cars, utes, 4WDs, and trucks</li>
                <li>No registration required</li>
                <li>All paperwork handled</li>
              </ul>
            </div>
            <div className="area-card callout" id="quote">
              <h3>Sell Your Car in {area.name}</h3>
              <p>
                Get a free instant offer for your car. We offer same-day pickup
                and instant payment in {area.name} and surrounding suburbs.
              </p>
              <a className="btn btn-dark" href="/#quote">
                Get Instant Offer
              </a>
              <p className="form-note">
                Free quote. No obligation. We respond in 15 minutes.
              </p>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">More Areas</p>
              <h2>Cash for Cars in Other Brisbane Suburbs</h2>
            </div>
            <div className="area-grid">
              {otherAreas.map((item) => (
                <Link
                  key={item.slug}
                  className="area-card"
                  href={`/areas/${item.slug}`}
                >
                  <h3>{item.name}</h3>
                  <p>Cash for cars with same-day removal.</p>
                  <span className="area-link">Get offer</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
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
    </SiteLayout>
  );
}
