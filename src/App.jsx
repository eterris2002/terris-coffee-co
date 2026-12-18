import { useState } from "react";
import "./App.css";

const ROASTS = [
  {
    name: "House Espresso",
    origin: "Brazil & Colombia",
    roast: "Medium-Dark",
    notes: "Dark chocolate, toasted hazelnut, caramel",
    price: "£10.50",
    weight: "250g",
  },
  {
    name: "Single Origin Filter",
    origin: "Ethiopia, Yirgacheffe",
    roast: "Light-Medium",
    notes: "Bergamot, white peach, floral honey",
    price: "£12.00",
    weight: "250g",
  },
  {
    name: "Swiss Water Decaf",
    origin: "Colombia, Huila",
    roast: "Medium",
    notes: "Milk chocolate, brown sugar, smooth finish",
    price: "£11.00",
    weight: "250g",
  },
];

export default function App() {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="page">
      {/* Navigation */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="#" className="brand" aria-label="Terris Coffee Co. Home">
            {!logoError ? (
              <img
                src="/logo.png"
                alt="Terris Coffee Co."
                className="brand-logo"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="brand-name">Terris Coffee Co.</span>
            )}
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#coffee">Coffee</a>
            <a href="#story">Our Story</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container hero-inner">
            <p className="eyebrow">Small-Batch Specialty Roasters</p>
            <h1>Thoughtfully sourced. Roasted for clarity.</h1>
            <p className="hero-sub">
              Freshly roasted whole bean and ground coffee, crafted in small
              batches for your morning espresso, pour-over, or cafetière.
            </p>
            <div className="hero-actions">
              <a href="#coffee" className="btn btn-primary">
                Explore the Roasts
              </a>
              <a href="#contact" className="btn btn-secondary">
                Wholesale &amp; Enquiries
              </a>
            </div>
          </div>
        </section>

        {/* Featured Roasts */}
        <section id="coffee" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Current Roasts</h2>
              <p>Roasted to order in whole bean or ground for your brewer.</p>
            </div>

            <div className="roast-grid">
              {ROASTS.map((coffee) => (
                <article key={coffee.name} className="roast-card">
                  <div className="roast-tag">{coffee.roast}</div>
                  <h3>{coffee.name}</h3>
                  <p className="roast-origin">{coffee.origin}</p>
                  <p className="roast-notes">{coffee.notes}</p>
                  <div className="roast-footer">
                    <span className="roast-price">
                      {coffee.price} <small>/ {coffee.weight}</small>
                    </span>
                    <a href="#contact" className="card-link">
                      Enquire →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Story / Values */}
        <section id="story" className="section section-alt">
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

        {/* Contact / Wholesale CTA */}
        <section id="contact" className="section">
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
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            {!logoError ? (
              <img
                src="/logo.png"
                alt="Terris Coffee Co."
                className="footer-logo"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="brand-name">Terris Coffee Co.</span>
            )}
          </div>
          <div className="footer-info">
            <span>© {new Date().getFullYear()} Terris Coffee Co.</span>
            <span className="dot">•</span>
            <span>terriscoffeeco.com</span>
          </div>
        </div>
      </footer>
    </div>
  );
}