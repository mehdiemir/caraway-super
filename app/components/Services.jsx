import Link from "next/link";
import { vehicleTypes } from "../data/vehicleTypes";

export default function Services() {
  return (
    <section className="section alt" id="services">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">We Buy All Vehicles</p>
          <h2>Cash for Cars, Utes, 4WDs &amp; Trucks</h2>
          <p>
            Any make, any model, any condition. CARAWAY buys vehicles across
            Brisbane with free towing and fast payment.
          </p>
        </div>
        <div className="image-cards">
          {vehicleTypes.map((vehicle) => (
            <Link
              key={vehicle.slug}
              href={`/vehicles-we-buy/${vehicle.slug}`}
              className="image-card"
            >
              <div
                className="image-card-bg"
                style={{ backgroundImage: `url(${vehicle.image})` }}
              />
              <div className="image-card-overlay" />
              <div className="image-card-content">
                <h3>{vehicle.title}</h3>
                <p>{vehicle.shortDesc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
