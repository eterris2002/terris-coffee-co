import { Link, useSearchParams } from "react-router-dom";
import { BLENDS, SINGLE_ORIGINS } from "../data/coffees";

function CoffeeCard({ coffee }) {
  return (
    <Link to={`/store/${coffee.id}`} className="roast-card roast-card-link">
      <div className="card-badges">
        <span className="roast-tag">{coffee.roast}</span>
        {coffee.badge && (
          <span
            className={`roast-badge ${
              coffee.badge === "Decaf" ? "badge-decaf" : "badge-reserve"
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
        <span className="card-link">Select Options →</span>
      </div>
    </Link>
  );
}

export default function StorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get("category");
  const filter =
    rawCategory === "blends" || rawCategory === "single-origin"
      ? rawCategory
      : "all";

  const setFilter = (next) => {
    if (next === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: next });
    }
  };

  const showBlends = filter === "all" || filter === "blends";
  const showSingleOrigins = filter === "all" || filter === "single-origin";

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Coffee Store</p>
          <h1>Small-Batch Blends &amp; Single Origins</h1>
          <p className="hero-sub">
            Select any coffee below to view tasting notes and choose your bag
            size and grind.
          </p>

          <div className="filter-bar" role="tablist" aria-label="Filter coffees">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`filter-pill ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All Coffees ({BLENDS.length + SINGLE_ORIGINS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "blends"}
              className={`filter-pill ${filter === "blends" ? "active" : ""}`}
              onClick={() => setFilter("blends")}
            >
              Blends ({BLENDS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "single-origin"}
              className={`filter-pill ${
                filter === "single-origin" ? "active" : ""
              }`}
              onClick={() => setFilter("single-origin")}
            >
              Single Origin ({SINGLE_ORIGINS.length})
            </button>
          </div>
        </div>
      </section>

      {showBlends && (
        <section className="section store-section">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">House Crafted</p>
              <h2>Signature Blends</h2>
              <p>
                Balanced multi-origin profiles designed for espresso, milk
                drinks, and everyday brewing.
              </p>
            </div>

            <div className="roast-grid">
              {BLENDS.map((coffee) => (
                <CoffeeCard key={coffee.id} coffee={coffee} />
              ))}
            </div>
          </div>
        </section>
      )}

      {showSingleOrigins && (
        <section
          className={`section store-section ${showBlends ? "section-alt" : ""}`}
        >
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">Traceable Lots</p>
              <h2>Single Origin Coffees</h2>
              <p>
                Distinctive coffees from across the globe, each roasted to
                highlight the character of its growing region.
              </p>
            </div>

            <div className="roast-grid">
              {SINGLE_ORIGINS.map((coffee) => (
                <CoffeeCard key={coffee.id} coffee={coffee} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}