import { useSearchParams } from "react-router-dom";
import CoffeeQuiz from "../components/CoffeeQuiz";
import WorldOriginMap from "../components/WorldOriginMap";
import { MAP_ORIGINS } from "../data/coffees";

export default function FinderPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = searchParams.get("mode") === "map" ? "map" : "quiz";

  const setMode = (nextMode) => {
    if (nextMode === "quiz") {
      setSearchParams({});
    } else {
      setSearchParams({ mode: "map" });
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Coffee Finder</p>
          <h1>
            Find Your Next <em>Favourite Roast</em>
          </h1>
          <p className="hero-sub">
            Answer five quick questions for three personalised recommendations,
            or explore our single-origin harvests directly across the Coffee
            Belt.
          </p>

          <div
            className="mode-switcher"
            role="tablist"
            aria-label="Coffee finder method"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "quiz"}
              className={`mode-tab ${mode === "quiz" ? "active" : ""}`}
              onClick={() => setMode("quiz")}
            >
              <span className="mode-tab-num">01</span>
              <span>
                <strong>Taste Quiz</strong>
                <small>5 questions · 3 tailored matches</small>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === "map"}
              className={`mode-tab ${mode === "map" ? "active" : ""}`}
              onClick={() => setMode("map")}
            >
              <span className="mode-tab-num">02</span>
              <span>
                <strong>World Origin Map</strong>
                <small>Explore {MAP_ORIGINS.length} highlighted origins</small>
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {mode === "quiz" ? (
            <CoffeeQuiz onSwitchToMap={() => setMode("map")} />
          ) : (
            <WorldOriginMap />
          )}
        </div>
      </section>
    </>
  );
}