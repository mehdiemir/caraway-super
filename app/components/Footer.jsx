import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">
            <Image
              src="/logo.svg"
              alt="CARAWAY"
              width={140}
              height={35}
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </div>
          <p>
            CARAWAY is a cash for cars service based in Runcorn, QLD. We buy
            vehicles in any condition with free towing and same-day pickup
            across Greater Brisbane, the Gold Coast, Ipswich, Logan, and
            Redlands.
          </p>
        </div>
        <div>
          <h4>Contact Us</h4>
          <ul>
            <li>
              <a href="tel:0481438444">0481 438 444</a>
            </li>
            <li>
              <a href="mailto:info@caraway.au">info@caraway.au</a>
            </li>
            <li>20 Bonemill Rd, Runcorn QLD</li>
          </ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="/how-it-works">How Cash for Cars Works</a>
            </li>
            <li>
              <a href="/vehicles-we-buy">Vehicles We Buy</a>
            </li>
            <li>
              <a href="/areas">Service Areas</a>
            </li>
            <li>
              <a href="/faq">Cash for Cars FAQ</a>
            </li>
            <li>
              <a href="/quote">Get Instant Offer</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {year} CARAWAY. All rights reserved.</p>
        <p className="fine-print">
          Cash offers depend on vehicle condition and inspection.
        </p>
      </div>
    </footer>
  );
}
