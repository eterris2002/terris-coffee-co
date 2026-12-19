import { Link } from "react-router-dom";
import { BLENDS, SINGLE_ORIGINS } from "../data/coffees";

export default function StoryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container hero-inner">
          <p className="eyebrow">Our Story</p>
          <h1>Small-batch coffee, roasted without pretension.</h1>
          <p className="hero-sub">
            From classic espresso blends to distinctive single-origin lots,
            every bag from Terris Coffee Co. is roasted with consistency and
            clarity in mind.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container story-grid">
          <div>
            <h2>What We Stand For</h2>
            <p className="story-copy">
              Whether you&apos;re pulling espresso first thing in the morning or
              brewing a slow weekend cafetière, great coffee should be
              approachable, transparent, and freshly roasted.
            </p>
          </div>

          <div className="pillars">
            <div className="pillar">
              <h3>{SINGLE_ORIGINS.length} Single Origins</h3>
              <p>
                Spanning East &amp; West Africa, Central &amp; South America,
                India, and Indonesia.
              </p>
            </div>
            <div className="pillar">
              <h3>{BLENDS.length} Signature Blends</h3>
              <p>
                House-crafted profiles including our chemical-free Mountain
                Water decaf.
              </p>
            </div>
            <div className="pillar">
              <h3>Roasted to Order</h3>
              <p>Freshly packed as whole beans or ground to suit your setup.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-box">
          <h2>Ready to Taste the Range?</h2>
          <p>Explore our full lineup of blends and single-origin roasts.</p>
          <Link to="/store" className="btn btn-primary">
            Visit the Store
          </Link>
        </div>
      </section>
    </>
  );
}