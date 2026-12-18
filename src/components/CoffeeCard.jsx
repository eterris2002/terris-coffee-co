import { Link } from "react-router-dom";
import OriginMap from "./OriginMap";

export function RoastScale({ level = 3, label }) {
  return (
    <div className="roast-scale" aria-label={`Roast level: ${label}`}>
      <span className="roast-scale-dots">
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className={`roast-dot ${step <= level ? "filled" : ""}`}
          />
        ))}
      </span>
      <span className="roast-scale-label">{label}</span>
    </div>
  );
}

export default function CoffeeCard({ coffee }) {
  return (
    <Link to={`/store/${coffee.id}`} className="roast-card roast-card-link">
      <div className="roast-card-media">
        <OriginMap
          isoCode={coffee.isoCode}
          coords={coffee.coords}
          coordLabel={coffee.coordLabel}
          region={coffee.region}
          blendPins={coffee.blendPins}
          mapPadding={coffee.mapPadding}
          gridStep={coffee.gridStep}
          variant="card"
        />
        {coffee.badge && (
          <span
            className={`card-corner-badge ${
              coffee.badge === "Decaf" ? "badge-decaf" : "badge-reserve"
            }`}
          >
            {coffee.badge}
          </span>
        )}
      </div>

      <div className="roast-card-body">
        <RoastScale level={coffee.roastLevel} label={coffee.roast} />
        <h3>{coffee.name}</h3>
        <p className="roast-origin">{coffee.subtitle}</p>
        <p className="roast-notes">{coffee.notes}</p>

        <div className="roast-footer">
          <span className="roast-price">
            {coffee.price} <small>/ {coffee.weight}</small>
          </span>
          <span className="card-link">Explore →</span>
        </div>
      </div>
    </Link>
  );
}