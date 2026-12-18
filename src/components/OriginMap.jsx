import { useMemo } from "react";
import { geoGraticule, geoMercator, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import worldData from "world-atlas/countries-50m.json";

// Decode TopoJSON once at module load and drop Antarctica to prevent Mercator infinity
const ALL_COUNTRIES = feature(worldData, worldData.objects.countries).features.filter(
  (f) => String(f.id).padStart(3, "0") !== "010"
);

const COUNTRY_BY_ID = new Map(
  ALL_COUNTRIES.map((f) => [String(f.id).padStart(3, "0"), f])
);

const DEFAULT_WIDTH = 400;
const DEFAULT_HEIGHT = 240;

export default function OriginMap({
  isoCode,
  coords,
  coordLabel,
  region,
  blendPins = [],
  mapPadding,
  gridStep = 4,
  variant = "card", // "card" | "detail"
}) {
  const width = DEFAULT_WIDTH;
  const height = variant === "detail" ? 320 : DEFAULT_HEIGHT;

  const mapData = useMemo(() => {
    // Mode 1: Single-country (or single-origin decaf) cartographic zoom
    if (isoCode) {
      const target = COUNTRY_BY_ID.get(String(isoCode).padStart(3, "0"));
      if (!target) return null;

      const padX = mapPadding ? mapPadding[0] : Math.round(width * 0.24);
      const padY = mapPadding ? mapPadding[1] : Math.round(height * 0.22);

      const projection = geoMercator().fitExtent(
        [
          [padX, padY],
          [width - padX, height - padY],
        ],
        target
      );

      const pathGen = geoPath(projection);
      const graticule = geoGraticule().step([gridStep, gridStep])();

      return {
        mode: "country",
        graticulePath: pathGen(graticule),
        targetPath: pathGen(target),
        neighborPaths: ALL_COUNTRIES.filter((c) => c !== target).map((c) => ({
          id: c.id,
          d: pathGen(c),
        })),
        pin: coords ? projection(coords) : null,
      };
    }

    // Mode 2: Multi-origin blend — minimalist Coffee Belt view
    const projection = geoNaturalEarth1().fitExtent(
      [
        [14, 16],
        [width - 14, height - 16],
      ],
      { type: "FeatureCollection", features: ALL_COUNTRIES }
    );

    const pathGen = geoPath(projection);
    const tropicNorthY = projection([0, 23.4])[1];
    const tropicSouthY = projection([0, -23.4])[1];

    return {
      mode: "world",
      countries: ALL_COUNTRIES.map((c) => ({ id: c.id, d: pathGen(c) })),
      tropicBand: {
        y: tropicNorthY,
        height: Math.max(0, tropicSouthY - tropicNorthY),
      },
      pins: blendPins.map((pt) => projection(pt)).filter(Boolean),
    };
  }, [isoCode, coords, blendPins, mapPadding, gridStep, width, height]);

  if (!mapData) return null;

  return (
    <div className={`origin-map origin-map--${variant}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        className="origin-map-svg"
      >
        {mapData.mode === "country" ? (
          <>
            {/* Faint lat/lon cartographic grid */}
            <path d={mapData.graticulePath} className="map-graticule" />

            {/* Bordering & surrounding countries shown faintly */}
            <g className="map-neighbors">
              {mapData.neighborPaths.map((c) => (
                <path key={c.id} d={c.d} />
              ))}
            </g>

            {/* Highlighted origin country */}
            <path d={mapData.targetPath} className="map-target" />

            {/* Growing-region pin */}
            {mapData.pin && (
              <g
                className="map-pin"
                transform={`translate(${mapData.pin[0]}, ${mapData.pin[1]})`}
              >
                <circle r="11" className="map-pin-halo" />
                <circle r="4.5" className="map-pin-ring" />
                <circle r="2.2" className="map-pin-core" />
              </g>
            )}
          </>
        ) : (
          <>
            {/* Subtle equatorial Coffee Belt band */}
            <rect
              x="0"
              y={mapData.tropicBand.y}
              width={width}
              height={mapData.tropicBand.height}
              className="map-coffee-belt"
            />
            <line
              x1="0"
              x2={width}
              y1={mapData.tropicBand.y}
              y2={mapData.tropicBand.y}
              className="map-tropic-line"
            />
            <line
              x1="0"
              x2={width}
              y1={mapData.tropicBand.y + mapData.tropicBand.height}
              y2={mapData.tropicBand.y + mapData.tropicBand.height}
              className="map-tropic-line"
            />

            {/* Minimalist world landmass silhouettes */}
            <g className="map-neighbors map-world-land">
              {mapData.countries.map((c) => (
                <path key={c.id} d={c.d} />
              ))}
            </g>

            {/* Blend origin pins */}
            {mapData.pins.map((pt, idx) => (
              <g
                key={idx}
                className="map-pin"
                transform={`translate(${pt[0]}, ${pt[1]})`}
              >
                <circle r="7.5" className="map-pin-halo" />
                <circle r="2.6" className="map-pin-core" />
              </g>
            ))}
          </>
        )}
      </svg>

      {/* Editorial corner stamps */}
      {region && <span className="map-stamp map-stamp-left">{region}</span>}
      {coordLabel && (
        <span className="map-stamp map-stamp-right">{coordLabel}</span>
      )}
    </div>
  );
}