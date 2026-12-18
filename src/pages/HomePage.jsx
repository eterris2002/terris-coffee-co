import { Link } from "react-router-dom";
import { BLENDS, SINGLE_ORIGINS } from "../data/coffees";

const FEATURED = [
  BLENDS[0],          // Crème de la Crème
  SINGLE_ORIGINS[6],  // Ethiopian Mocha Djimma
  BLENDS[3],          // Pico de Orizaba Mountain Water Blend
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
              Browse the Store
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Wholesale &amp; Enquiries
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header section-header-row">
            <div>
              <h2>Featured Roasts</h2>
              <p>A taste of our current blends and single origins.</p>
            </div>
            <Link to="/store" className="card-link">
              View all 17 coffees →
            </Link>
          </div>

          <div className="roast-grid">
            {FEATURED.map((coffee) => (
              <article key={coffee.id} className="roast-card">
                <div className="card-badges">
                  <span className="roast-tag">{coffee.roast}</span>
                  {coffee.badge && (
                    <span className="roast-badge badge-decaf">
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
                  <Link to="/store" className="card-link">
                    View in Store →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container story-grid">
          <div>
            <p className="eyebrow">Our Approach</p>
            <h2>No shortcuts. Just great coffee.</h2>
            <p className="story-copy">
              Terris Coffee Co. started with a simple goal: bring consistent,
              traceable specialty coffee to everyday brewers without the
              pretension. Every batch is profiled to highlight the natural
              character of the bean.
            </p>
          </div>

          <div className="pillars">
            <div className="pillar">
              <h3>Traceable Origins</h3>
              <p>Seasonally selected lots from trusted farms and co-ops.</p>
            </div>
            <div className="pillar">
              <h3>Roasted Fresh</h3>
              <p>Dispatched shortly after roasting for peak flavour.</p>
            </div>
            <div className="pillar">
              <h3>Built for Any Brewer</h3>
              <p>Balanced profiles that shine in espresso and filter alike.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-box">
          <h2>Get in Touch</h2>
          <p>
            Interested in stocking Terris Coffee Co., placing an order, or
            collaborating? Drop us a message and we&apos;ll get right back to
            you.
          </p>
          <a
            href="mailto:eterris@terriscoffeeco.com"
            className="btn btn-primary"
          >
            eterris@terriscoffeeco.com
          </a>
        </div>
      </section>
    </>
  );
}