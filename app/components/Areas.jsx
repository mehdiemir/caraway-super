import Link from "next/link";
import { serviceAreas } from "../data/serviceAreas";

export default function Areas() {
  return (
    <section className="section" id="areas">
      <div className="container">
        <div className="split">
          <div>
            <p className="eyebrow">Service Areas</p>
            <h2>Brisbane, Gold Coast, Ipswich, Logan &amp; Redlands</h2>
            <p>
              CARAWAY provides cash for cars across Greater Brisbane and
              surrounding regions including the Gold Coast, Ipswich, Logan,
              and Redlands. Free towing and same-day pickup available.
            </p>
            <div className="inline-actions">
              <a className="btn btn-primary" href="tel:0481438444">
                Check Your Area
              </a>
              <Link className="btn btn-outline" href="/areas">
                View All Areas
              </Link>
            </div>
          </div>
          <div className="area-list">
            <ul>
              {serviceAreas.map((area) => (
                <li key={area.slug}>
                  <Link href={`/areas/${area.slug}`}>
                    Cash for Cars {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
