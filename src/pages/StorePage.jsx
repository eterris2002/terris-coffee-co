import { useSearchParams } from "react-router-dom";
import CoffeeCard from "../components/CoffeeCard";
import { BLENDS, SINGLE_ORIGINS } from "../data/coffees";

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
          <h1>
            Small-Batch Blends &amp; <em>Single Origins</em>
          </h1>
          <p className="hero-sub">
            Select any coffee to inspect its origin profile and choose your bag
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
              <p className="eyebrow">01 — House Crafted</p>
              <h2>Signature Blends</h2>
              <p>
                Multi-origin profiles balanced for rich espresso, milk drinks,
                and dependable daily brewing.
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
              <p className="eyebrow">02 — Traceable Lots</p>
              <h2>Single Origin Coffees</h2>
              <p>
                Distinctive regional harvests, each roasted to preserve the
                character of its terroir.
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