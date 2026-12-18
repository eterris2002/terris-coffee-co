import { Link } from "react-router-dom";
import { BLENDS, SINGLE_ORIGINS } from "../data/coffees";

const FEATURED = [
  BLENDS[0],          // Crème de la Crème
  SINGLE_ORIGINS[6],  // Ethiopian Mocha Djimma
  SINGLE_ORIGINS[7],  // Genuine Jamaican Blue Mountain
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">Small-Batch Specialty Roasters</p>
          <h1>Thoughtfully sourced. Roasted for clarity.</h1>
          <p className="hero-sub">
            Freshly roasted whole bean and ground coffee, crafted in small
            batches for your morning espresso, pour-over, or cafetière.
          </p>
          <div className="hero-actions">
            <Link to="/store" className="btn btn-primary">
              Shop All Coffees
            </Link>
            <Link to="/story" className="btn btn-secondary">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Two-Column Category Split */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Explore the Range</p>
            <h2>Shop by Category</h2>
          </div>

          <div className="category-grid">
            <Link to="/store?category=blends" className="category-card">
              <span className="roast-tag">{BLENDS.length} Coffees</span>
              <h3>Signature Blends</h3>
              <p>
                House-crafted espresso and all-day blends, including our
                Mountain Water decaf.
              </p>
              <span className="card-link">Explore Blends →</span>
            </Link>

            <Link to="/store?category=single-origin" className="category-card">
              <span className="roast-tag">{SINGLE_ORIGINS.length} Coffees</span>
              <h3>Single Origin</h3>
              <p>
                Distinctive lots from East Africa, Central &amp; South America,
                India, Indonesia, and Jamaica.
              </p>
              <span className="card-link">Explore Single Origins →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Roasts */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header-row">
            <div>
              <h2>Popular Roasts</h2>
              <p>Click any coffee to choose your bag size and grind.</p>
            </div>
            <Link to="/store" className="card-link">
              View all {BLENDS.length + SINGLE_ORIGINS.length} coffees →
            </Link>
          </div>

          <div className="roast-grid">
            {FEATURED.map((coffee) => (
              <Link
                key={coffee.id}
                to={`/store/${coffee.id}`}
                className="roast-card roast-card-link"
              >
                <div className="card-badges">
                  <span className="roast-tag">{coffee.roast}</span>
                  {coffee.badge && (
                    <span
                      className={`roast-badge ${
                        coffee.badge === "Decaf"
                          ? "badge-decaf"
                          : "badge-reserve"
                      }`}
                    >
                      {coffee.badge}
                    </span>
                  )}
                </div>
                <h3>{coffee.name}</h3>
                <p className="roast-origin">{coffee.subtitle}</p>
                <p className="roast-notes">{coffee.notes}</p>
                <div className="roast-footer">
                  <span className="roast-price">
                    {coffee.price} <small>/ {coffee.weight}</small>
                  </span>
                  <span className="card-link">View Coffee →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Wholesale / Contact Strip */}
      <section className="section">
        <div className="container contact-box">
          <h2>Wholesale &amp; Trade Supply</h2>
          <p>
            Looking to serve Terris Coffee Co. in your café, restaurant, or
            workplace?
          </p>
          <Link to="/contact" className="btn btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}