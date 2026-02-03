import Link from "next/link";
import SiteLayout from "../components/SiteLayout";
import { serviceAreas } from "../data/serviceAreas";

export const metadata = {
  title: "CARAWAY Service Areas | Brisbane, Gold Coast, Ipswich",
  description:
    "Cash for cars across Brisbane, the Gold Coast, Ipswich, Logan, and Redlands. Same-day car removal, instant offer options, and free towing.",
  alternates: {
    canonical: "/areas",
  },
  openGraph: {
    title: "CARAWAY Service Areas",
    description:
      "We buy cars for cash across Brisbane, Gold Coast, Ipswich, Logan, and Redlands with free towing and same-day pickup.",
    url: "/areas",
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
      name: "Service Areas",
      item: "https://caraway.au/areas",
    },
  ],
};

export default function AreasPage() {
  return (
    <SiteLayout>
      <main className="page">
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">Service Areas</p>
            <h1>CARAWAY Service Areas</h1>
            <p>
              CARAWAY provides cash for cars across Greater Brisbane and the
              Gold Coast, Ipswich, Logan, and Redlands regions. Select your
              area to see how quickly we can buy your car.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="area-grid">
              {serviceAreas.map((area) => (
                <Link
                  key={area.slug}
                  className="area-card"
                  href={`/areas/${area.slug}`}
                >
                  <h3>{area.name}</h3>
                  <p>Cash for cars with an instant offer and same-day removal.</p>
                  <span className="area-link">Get instant offer</span>
                </Link>
              ))}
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
