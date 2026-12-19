import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import worldData from "world-atlas/countries-50m.json";
import { RoastScale } from "./CoffeeCard";
import OriginMap from "./OriginMap";
import { MAP_ORIGINS } from "../data/coffees";

const ALL_COUNTRIES = feature(worldData, worldData.objects.countries).features.filter(
  (f) => String(f.id).padStart(3, "0") !== "010"
);

const ORIGIN_BY_ISO = new Map(
  MAP_ORIGINS.map((coffee) => [String(coffee.isoCode).padStart(3, "0"), coffee])
);

const MAP_WIDTH = 960;
const MAP_HEIGHT = 480;
const REGIONS = ["All", "Americas", "Africa", "Asia"];

export default function WorldOriginMap() {
  const [regionFilter, setRegionFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(MAP_ORIGINS[0]?.id || null);
  const [hoveredId, setHoveredId] = useState(null);

  const visibleOrigins = useMemo(() => {
    if (regionFilter === "All") return MAP_ORIGINS;
    return MAP_ORIGINS.filter((c) => c.continent === regionFilter);
  }, [regionFilter]);

  const visibleIsoSet = useMemo(
    () => new Set(visibleOrigins.map((c) => String(c.isoCode).padStart(3, "0"))),
    [visibleOrigins]
  );

  const mapGeometry = useMemo(() => {
    const projection = geoNaturalEarth1().fitExtent(
      [
        [18, 20],
        [MAP_WIDTH - 18, MAP_HEIGHT - 20],
      ],
      { type: "FeatureCollection", features: ALL_COUNTRIES }
    );

    const pathGen = geoPath(projection);
    const tropicNorthY = projection([0, 23.4])[1];
    const tropicSouthY = projection([0, -23.4])[1];

    const countries = ALL_COUNTRIES.map((country) => {
      const iso = String(country.id).padStart(3, "0");
      return {
        id: iso,
        d: pathGen(country),
        coffee: ORIGIN_BY_ISO.get(iso) || null,
      };
    });

    const pins = MAP_ORIGINS.map((coffee) => {
      const projected = coffee.coords ? projection(coffee.coords) : null;
      return projected
        ? {
            coffee,
            x: projected[0],
            y: projected[1],
            leftPct: (projected[0] / MAP_WIDTH) * 100,
            topPct: (projected[1] / MAP_HEIGHT) * 100,
          }
        : null;
    }).filter(Boolean);

    return {
      countries,
      pins,
      tropicBand: {
        y: tropicNorthY,
        height: Math.max(0, tropicSouthY - tropicNorthY),
      },
    };
  }, []);

  const hoveredPin = useMemo(
    () => mapGeometry.pins.find((p) => p.coffee.id === hoveredId) || null,
    [mapGeometry.pins, hoveredId]
  );

  // Inspector stays anchored to the clicked origin so it never flickers on hover
  const activeCoffee = useMemo(() => {
    return (
      MAP_ORIGINS.find((c) => c.id === selectedId) ||
      visibleOrigins[0] ||
      MAP_ORIGINS[0]
    );
  }, [selectedId, visibleOrigins]);

  const handleSelectRegion = (region) => {
    setRegionFilter(region);
    setHoveredId(null);
    const matching =
      region === "All"
        ? MAP_ORIGINS
        : MAP_ORIGINS.filter((c) => c.continent === region);
    if (matching.length > 0 && !matching.some((c) => c.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  return (
    <div className="world-atlas-wrap">
      {/* Region Filter + Legend */}
      <div className="atlas-toolbar">
        <div className="filter-bar" role="tablist" aria-label="Filter by region">
          {REGIONS.map((region) => (
            <button
              key={region}
              type="button"
              role="tab"
              aria-selected={regionFilter === region}
              className={`filter-pill ${
                regionFilter === region ? "active" : ""
              }`}
              onClick={() => handleSelectRegion(region)}
            >
              {region === "All" ? `All Origins (${MAP_ORIGINS.length})` : region}
            </button>
          ))}
        </div>

        <div className="atlas-legend">
          <span className="legend-swatch" />
          <span>Hover to preview · Click to inspect</span>
        </div>
      </div>

      {/* Interactive Map + Locked-Height Side Inspector */}
      <div className="world-atlas-grid">
        <div className="world-map-stage">
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="world-map-svg"
            role="img"
            aria-label="Interactive world map of Terris Coffee Co. origins"
          >
            {/* Coffee Belt Band */}
            <rect
              x="0"
              y={mapGeometry.tropicBand.y}
              width={MAP_WIDTH}
              height={mapGeometry.tropicBand.height}
              className="map-coffee-belt"
            />
            <line
              x1="0"
              x2={MAP_WIDTH}
              y1={mapGeometry.tropicBand.y}
              y2={mapGeometry.tropicBand.y}
              className="map-tropic-line"
            />
            <line
              x1="0"
              x2={MAP_WIDTH}
              y1={mapGeometry.tropicBand.y + mapGeometry.tropicBand.height}
              y2={mapGeometry.tropicBand.y + mapGeometry.tropicBand.height}
              className="map-tropic-line"
            />
            <text
              x="16"
              y={mapGeometry.tropicBand.y + mapGeometry.tropicBand.height + 15}
              className="belt-label"
            >
              COFFEE BELT · 23.5° N – 23.5° S
            </text>

            {/* Countries */}
            <g>
              {mapGeometry.countries.map((country) => {
                const isOrigin =
                  country.coffee && visibleIsoSet.has(country.id);
                const isSelected = isOrigin && country.coffee.id === selectedId;
                const isHovered = isOrigin && country.coffee.id === hoveredId;

                return (
                  <path
                    key={country.id}
                    d={country.d}
                    className={
                      isOrigin
                        ? `world-country-origin ${
                            isSelected ? "is-active" : ""
                          } ${isHovered ? "is-hovered" : ""}`
                        : "world-country-base"
                    }
                    onMouseEnter={
                      isOrigin ? () => setHoveredId(country.coffee.id) : undefined
                    }
                    onMouseLeave={
                      isOrigin ? () => setHoveredId(null) : undefined
                    }
                    onClick={
                      isOrigin
                        ? () => setSelectedId(country.coffee.id)
                        : undefined
                    }
                  />
                );
              })}
            </g>

            {/* Interactive Origin Pins */}
            <g>
              {mapGeometry.pins.map((pin) => {
                const iso = String(pin.coffee.isoCode).padStart(3, "0");
                if (!visibleIsoSet.has(iso)) return null;

                const isSelected = pin.coffee.id === selectedId;
                const isHovered = pin.coffee.id === hoveredId;
                const isHighlighted = isSelected || isHovered;

                return (
                  <g
                    key={pin.coffee.id}
                    transform={`translate(${pin.x}, ${pin.y})`}
                    className={`world-pin ${isSelected ? "is-active" : ""} ${
                      isHovered ? "is-hovered" : ""
                    }`}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect ${pin.coffee.name} (${pin.coffee.region})`}
                    onMouseEnter={() => setHoveredId(pin.coffee.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setSelectedId(pin.coffee.id)}
                    onClick={() => setSelectedId(pin.coffee.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(pin.coffee.id);
                      }
                    }}
                  >
                    <circle r="13" fill="transparent" />
                    <circle
                      r={isHighlighted ? 10 : 6.5}
                      className="world-pin-halo"
                    />
                    <circle
                      r={isHighlighted ? 4.2 : 3}
                      className="world-pin-core"
                    />
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Floating Hover Tooltip */}
          {hoveredPin && (
            <div
              className={`map-tooltip ${
                hoveredPin.topPct < 24 ? "map-tooltip--below" : ""
              }`}
              style={{
                left: `${Math.min(82, Math.max(18, hoveredPin.leftPct))}%`,
                top: `${hoveredPin.topPct}%`,
              }}
              aria-hidden="true"
            >
              <span className="map-tooltip-region">
                {hoveredPin.coffee.region}
              </span>
              <strong>{hoveredPin.coffee.name}</strong>
              <span className="map-tooltip-meta">
                {hoveredPin.coffee.roast} · {hoveredPin.coffee.price}
              </span>
            </div>
          )}
        </div>

        {/* Locked-Height Inspector Panel */}
        {activeCoffee && (
          <aside className="atlas-inspector" aria-live="polite">
            <div key={activeCoffee.id} className="atlas-inspector-inner">
              <div className="atlas-inspector-map">
                <OriginMap
                  isoCode={activeCoffee.isoCode}
                  coords={activeCoffee.coords}
                  coordLabel={activeCoffee.coordLabel}
                  region={activeCoffee.region}
                  mapPadding={activeCoffee.mapPadding}
                  gridStep={activeCoffee.gridStep}
                  variant="card"
                />
              </div>

              <div className="atlas-inspector-body">
                <div className="card-badges">
                  <span className="roast-tag">
                    {activeCoffee.badge === "Decaf"
                      ? "Mountain Water Decaf"
                      : "Single Origin"}
                  </span>
                  {activeCoffee.badge && (
                    <span className="roast-badge badge-decaf">
                      {activeCoffee.badge}
                    </span>
                  )}
                </div>

                <h3>{activeCoffee.name}</h3>
                <p className="roast-origin">
                  {activeCoffee.subtitle} — {activeCoffee.region}
                </p>

                <RoastScale
                  level={activeCoffee.roastLevel}
                  label={activeCoffee.roast}
                />

                <p className="atlas-inspector-notes">{activeCoffee.notes}</p>

                <div className="atlas-inspector-footer">
                  <span className="roast-price">
                    {activeCoffee.price} <small>/ {activeCoffee.weight}</small>
                  </span>
                  <Link
                    to={`/store/${activeCoffee.id}`}
                    className="btn btn-primary"
                  >
                    Choose Grind &amp; Order
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Quick-Select Origin Chips */}
      <div className="origin-chip-list">
        {visibleOrigins.map((coffee) => {
          const isSelected = coffee.id === selectedId;
          const isHovered = coffee.id === hoveredId;
          return (
            <button
              key={coffee.id}
              type="button"
              className={`origin-chip ${isSelected ? "active" : ""} ${
                isHovered && !isSelected ? "is-hovered" : ""
              }`}
              onMouseEnter={() => setHoveredId(coffee.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedId(coffee.id)}
            >
              <span>{coffee.name}</span>
              <small>{coffee.region}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}