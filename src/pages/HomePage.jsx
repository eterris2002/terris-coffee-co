import { Link } from "react-router-dom";
import CoffeeCard from "../components/CoffeeCard";
import OriginMap from "../components/OriginMap";
import { BLENDS, SINGLE_ORIGINS } from "../data/coffees";

const HERO_ORIGIN = SINGLE_ORIGINS.find((c) => c.id === "brazilian");
const FEATURED = [
  SINGLE_ORIGINS.find((c) => c.id === "brazilian"),
  SINGLE_ORIGINS.find((c) => c.id === "ethiopian-mocha-djimma"),
  BLENDS.find((c) => c.id === "creme-de-la-creme"),
].filter(Boolean);

export default function HomePage() {
  return (
    <>
      <section className="hero hero-editorial">
        <div className="container hero-split">
          <div className="hero-inner">
            <p className="eyebrow">Small-Batch Specialty Roasters</p>
            <h1>
              Thoughtfully sourced. <em>Roasted for clarity.</em>
            </h1>
            <p className="hero-sub">
              Single-origin lots and house-crafted blends, roasted to order in
              small batches as whole beans or custom ground for your brewer.
            </p>
            <div className="hero-actions">
              <Link to="/store" className="btn btn-primary">
                Explore the Store
              </Link>
              <Link to="/finder" className="btn btn-secondary">
                Coffee Finder
              </Link>
            </div>
          </div>

          {HERO_ORIGIN && (
            <Link to={`/store/${HERO_ORIGIN.id}`} className="hero-atlas-card">
              <div className="hero-atlas-header">
                <span className="eyebrow">Origin Spotlight</span>
                <span className="atlas-index">
                  01 / {SINGLE_ORIGINS.length}
                </span>
              </div>
              <OriginMap
                isoCode={HERO_ORIGIN.isoCode}
                coords={HERO_ORIGIN.coords}
                coordLabel={HERO_ORIGIN.coordLabel}
                region={HERO_ORIGIN.region}
                gridStep={HERO_ORIGIN.gridStep}
                variant="detail"
              />
              <div className="hero-atlas-footer">
                <div>
                  <strong>{HERO_ORIGIN.name}</strong>
                  <span>{HERO_ORIGIN.notes}</span>
                </div>
                <span className="card-link">View →</span>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Craft Metrics Strip */}
      <div className="craft-strip">
        <div className="container craft-strip-inner">
          <span>
            <strong>{SINGLE_ORIGINS.length}</strong> Single-Origin Regions
          </span>
          <span className="strip-divider" />
          <span>
            <strong>{BLENDS.length}</strong> Signature Blends
          </span>
          <span className="strip-divider" />
          <span>Whole Beans &amp; Custom Ground</span>
          <span className="strip-divider" />
          <span>Small-Batch Roasted to Order</span>
        </div>
      </div>

      {/* Category Split */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">The Collection</p>
            <h2>Shop by Category</h2>
          </div>

          <div className="category-grid">
            <Link to="/store?category=blends" className="category-card">
              <div className="category-card-top">
                <span className="category-num">01</span>
                <span className="roast-tag">{BLENDS.length} Coffees</span>
              </div>
              <h3>Signature Blends</h3>
              <p>
                Balanced espresso and everyday blends, including our
                chemical-free Mountain Water decaf from Mexico.
              </p>
              <span className="card-link">Explore Blends →</span>
            </Link>

            <Link to="/store?category=single-origin" className="category-card">
              <div className="category-card-top">
                <span className="category-num">02</span>
                <span className="roast-tag">
                  {SINGLE_ORIGINS.length} Coffees
                </span>
              </div>
              <h3>Single Origin</h3>
              <p>
                Traceable micro-regional lots spanning South &amp; Central
                America, East &amp; West Africa, India, and Indonesia.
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
              <p className="eyebrow">Roaster&apos;s Selection</p>
              <h2>Popular Roasts</h2>
            </div>
            <Link to="/store" className="card-link">
              View all {BLENDS.length + SINGLE_ORIGINS.length} coffees →
            </Link>
          </div>

          <div className="roast-grid">
            {FEATURED.map((coffee) => (
              <CoffeeCard key={coffee.id} coffee={coffee} />
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale CTA */}
      <section className="section">
        <div className="container contact-box">
          <p className="eyebrow eyebrow-light">Trade &amp; Hospitality</p>
          <h2>Wholesale Supply</h2>
          <p>
            Serving specialty coffee in your café, restaurant, or workplace?
            Reach out for sample packs and trade pricing.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Enquire About Wholesale
          </Link>
        </div>
      </section>
    </>
  );
}