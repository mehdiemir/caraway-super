import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

export const metadata = {
  title: "Vehicles We Buy | Cash for Cars, Utes, 4WDs & Trucks | CARAWAY",
  description:
    "CARAWAY buys all vehicles in Brisbane: cars, utes, 4WDs, vans, trucks in any condition. Old, damaged, scrap, or non-running. Free towing and instant cash payment.",
  alternates: {
    canonical: "/vehicles-we-buy",
  },
  openGraph: {
    title: "Vehicles We Buy | CARAWAY Brisbane",
    description:
      "We buy all vehicles in any condition. Cars, utes, 4WDs, vans, and trucks. Free towing and instant cash.",
    url: "/vehicles-we-buy",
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
      name: "Vehicles We Buy",
      item: "https://caraway.au/vehicles-we-buy",
    },
  ],
};

export default function VehiclesWeBuyPage() {
  return (
    <SiteLayout>
      <main className="page">
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">We Buy All Vehicles</p>
            <h1>Cash for Cars, Utes, 4WDs & Trucks</h1>
            <p>
              Any make, any model, any condition. CARAWAY buys vehicles across
              Brisbane with free towing and fast payment. Turn your unwanted
              vehicle into cash today.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>Vehicle Types We Buy</h2>
              <p>
                We accept all types of vehicles regardless of age, condition, or
                registration status.
              </p>
            </div>
            <div className="cards">
              <article>
                <h3>Old & Unwanted Cars</h3>
                <p>
                  Turn your unused car into cash. We buy all makes and models,
                  from sedans to hatchbacks. Japanese, European, American, or
                  Australian - we buy them all.
                </p>
              </article>
              <article>
                <h3>Damaged Cars</h3>
                <p>
                  Body damage, hail damage, flood damage, or mechanical issues.
                  We still buy it. Don't spend money on repairs - sell it to us
                  as-is.
                </p>
              </article>
              <article>
                <h3>Scrap & Non-Running Cars</h3>
                <p>
                  No rego or non-running? No problem. We tow it away for free
                  and pay you cash on the spot.
                </p>
              </article>
              <article>
                <h3>4WDs & SUVs</h3>
                <p>
                  Land Cruisers, Patrols, Hiluxes, Rangers, and more. We pay
                  competitive prices for 4WDs in any condition.
                </p>
              </article>
              <article>
                <h3>Utes & Vans</h3>
                <p>
                  Personal or commercial utes and vans accepted. Work vehicles,
                  tradies' utes, delivery vans - we buy them all.
                </p>
              </article>
              <article>
                <h3>Trucks & Commercial Vehicles</h3>
                <p>
                  Light trucks, medium trucks, and commercial vehicles. Fleet
                  vehicles and bulk removals welcome.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-heading">
              <h2>Any Condition Accepted</h2>
              <p>
                We buy vehicles in all conditions. Here's what we accept:
              </p>
            </div>
            <div className="split">
              <div>
                <ul className="checklist">
                  <li>Running or non-running vehicles</li>
                  <li>Registered or unregistered</li>
                  <li>Accident damaged</li>
                  <li>Hail damaged</li>
                  <li>Flood damaged</li>
                  <li>Fire damaged</li>
                </ul>
              </div>
              <div>
                <ul className="checklist">
                  <li>Mechanical problems</li>
                  <li>Engine or transmission issues</li>
                  <li>High kilometres</li>
                  <li>Old and outdated models</li>
                  <li>Written off vehicles</li>
                  <li>Scrap and junk cars</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>Popular Brands We Buy</h2>
              <p>
                We buy all makes and models. Here are some of the most common:
              </p>
            </div>
            <div className="benefits">
              <article>
                <h3>Toyota</h3>
                <p>Camry, Corolla, Hilux, Land Cruiser, RAV4, Prado</p>
              </article>
              <article>
                <h3>Holden</h3>
                <p>Commodore, Colorado, Captiva, Cruze, Astra</p>
              </article>
              <article>
                <h3>Ford</h3>
                <p>Falcon, Ranger, Territory, Focus, Fiesta</p>
              </article>
              <article>
                <h3>Mazda</h3>
                <p>Mazda 3, Mazda 6, CX-5, BT-50, MX-5</p>
              </article>
              <article>
                <h3>Nissan</h3>
                <p>Patrol, Navara, X-Trail, Pulsar, Pathfinder</p>
              </article>
              <article>
                <h3>Mitsubishi</h3>
                <p>Triton, Pajero, Outlander, Lancer, ASX</p>
              </article>
              <article>
                <h3>Hyundai</h3>
                <p>i30, Tucson, Santa Fe, Elantra, Accent</p>
              </article>
              <article>
                <h3>European & Other</h3>
                <p>BMW, Mercedes, Audi, VW, Subaru, Honda, Kia</p>
              </article>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container cta-inner">
            <div>
              <h2>Ready to Sell Your Vehicle?</h2>
              <p>
                Get an instant offer for your car, ute, 4WD, or truck. Free
                towing across Brisbane.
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
