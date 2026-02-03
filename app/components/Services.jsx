const vehicles = [
  {
    title: "Old & Unwanted Cars",
    description: "Turn your unused car into cash. We buy all makes and models.",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=600&q=80",
  },
  {
    title: "Damaged Cars",
    description: "Body damage, hail damage, or mechanical issues. We still buy it.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
  },
  {
    title: "Scrap & Non-Running",
    description: "No rego or non-running? We tow it away for free.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80",
  },
  {
    title: "4WDs & SUVs",
    description: "Land Cruisers, Patrols, Rangers accepted in any condition.",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80",
  },
  {
    title: "Utes & Vans",
    description: "Work vehicles, tradies' utes, delivery vans - we buy them all.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    title: "Trucks & Commercial",
    description: "Fleet vehicles and bulk removals for businesses.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
  },
];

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
          {vehicles.map((vehicle) => (
            <article key={vehicle.title} className="image-card">
              <div
                className="image-card-bg"
                style={{ backgroundImage: `url(${vehicle.image})` }}
              />
              <div className="image-card-overlay" />
              <div className="image-card-content">
                <h3>{vehicle.title}</h3>
                <p>{vehicle.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
