import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BLENDS, SINGLE_ORIGINS } from "../data/coffees";

const GRINDS = [
  "Whole Bean",
  "Espresso",
  "Filter / Pour-Over",
  "Cafetière",
  "Aeropress",
  "Moka Pot",
];

const WEIGHTS = ["250g", "500g", "1kg"];

export default function CoffeeDetailPage() {
  const { id } = useParams();
  const [grind, setGrind] = useState("Whole Bean");
  const [weight, setWeight] = useState("250g");
  const [quantity, setQuantity] = useState(1);

  const blendMatch = BLENDS.find((c) => c.id === id);
  const singleMatch = SINGLE_ORIGINS.find((c) => c.id === id);
  const coffee = blendMatch || singleMatch;
  const category = blendMatch ? "Signature Blend" : "Single Origin";
  const categorySlug = blendMatch ? "blends" : "single-origin";

  if (!coffee) {
    return (
      <section className="section">
        <div className="container not-found-box">
          <p className="eyebrow">Coffee Not Found</p>
          <h1>We couldn&apos;t find that roast.</h1>
          <p className="hero-sub">
            It may have been rotated out of stock or moved.
          </p>
          <Link to="/store" className="btn btn-primary">
            Back to Store
          </Link>
        </div>
      </section>
    );
  }

  const related = (blendMatch ? BLENDS : SINGLE_ORIGINS)
    .filter((item) => item.id !== coffee.id)
    .slice(0, 3);

  const subject = encodeURIComponent(`Order Enquiry: ${coffee.name}`);
  const body = encodeURIComponent(
    `Hi Terris Coffee Co.,\n\nI'd like to order:\n- Coffee: ${coffee.name}\n- Bag Size: ${weight}\n- Grind: ${grind}\n- Quantity: ${quantity}\n\nPlease let me know next steps for payment and delivery.`
  );

  return (
    <>
      <section className="detail-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/store">Store</Link>
            <span>/</span>
            <Link to={`/store?category=${categorySlug}`}>{category}</Link>
            <span>/</span>
            <span aria-current="page">{coffee.name}</span>
          </nav>

          <div className="detail-grid">
            {/* Left: Visual Card / Spec Overview */}
            <div className="detail-visual">
              <div className="detail-visual-inner">
                <span className="eyebrow">{category}</span>
                <h2>{coffee.name}</h2>
                <p className="detail-visual-sub">{coffee.subtitle}</p>
                <div className="detail-specs">
                  <div className="spec-item">
                    <span className="spec-label">Roast Profile</span>
                    <strong>{coffee.roast}</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Origin / Style</span>
                    <strong>{coffee.subtitle}</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Format</span>
                    <strong>Whole Bean or Custom Ground</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Details & Order Options */}
            <div className="detail-info">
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

              <h1>{coffee.name}</h1>
              <p className="detail-price">
                {coffee.price} <small>/ {coffee.weight} bag</small>
              </p>
              <p className="detail-notes">{coffee.notes}</p>

              <div className="option-group">
                <label className="option-label">Bag Size</label>
                <div className="option-pills">
                  {WEIGHTS.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`option-pill ${
                        weight === size ? "active" : ""
                      }`}
                      onClick={() => setWeight(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label className="option-label">Grind</label>
                <div className="option-pills">
                  {GRINDS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`option-pill ${
                        grind === option ? "active" : ""
                      }`}
                      onClick={() => setGrind(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label className="option-label" htmlFor="qty-select">
                  Quantity
                </label>
                <div className="qty-control">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span id="qty-select">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="detail-actions">
                <a
                  href={`mailto:eterris@terriscoffeeco.com?subject=${subject}&body=${body}`}
                  className="btn btn-primary"
                >
                  Order {coffee.name}
                </a>
                <Link to="/store" className="btn btn-secondary">
                  Back to Store
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header section-header-row">
            <div>
              <h2>More {blendMatch ? "Signature Blends" : "Single Origins"}</h2>
            </div>
            <Link to={`/store?category=${categorySlug}`} className="card-link">
              View all →
            </Link>
          </div>

          <div className="roast-grid">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/store/${item.id}`}
                className="roast-card roast-card-link"
              >
                <div className="card-badges">
                  <span className="roast-tag">{item.roast}</span>
                  {item.badge && (
                    <span
                      className={`roast-badge ${
                        item.badge === "Decaf"
                          ? "badge-decaf"
                          : "badge-reserve"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <h3>{item.name}</h3>
                <p className="roast-origin">{item.subtitle}</p>
                <p className="roast-notes">{item.notes}</p>
                <div className="roast-footer">
                  <span className="roast-price">
                    {item.price} <small>/ {item.weight}</small>
                  </span>
                  <span className="card-link">View Coffee →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}