import { height, locations, width } from "../lib/trade-map.json";

const destinationNames = [
  "United States of America",
  "Brazil",
  "United Kingdom",
  "South Africa",
  "Japan",
  "Australia",
];
const destinations = locations.filter(({ name }) => destinationNames.includes(name));
const india = locations.find(({ name }) => name === "India")!;

export function TradeMap() {
  return (
    <div className="trade-map" data-reveal="media">
      <h3>Explore the trade map</h3>
      <div
        className="trade-map-canvas"
        style={{ aspectRatio: `${width} / ${height}` }}
        role="img"
        aria-label={`World map with illustrative connections from India to ${destinations.map(place => place.name).join(", ")}`}
      >
        <svg viewBox={`0 0 ${width} ${height}`} className="trade-map-overlay" aria-hidden="true">
          {destinations.map(({ name, x, y }) => {
            const curveX = (india.x + x) / 2;
            const curveY = Math.min(india.y, y) - Math.min(48, Math.abs(india.x - x) * 0.18);
            return (
              <g key={name}>
                <path className="trade-map-route" d={`M ${india.x} ${india.y} Q ${curveX} ${curveY} ${x} ${y}`} />
                <circle className="trade-map-dot" cx={x} cy={y} r="4" />
              </g>
            );
          })}
          <circle className="trade-map-dot trade-map-hub" cx={india.x} cy={india.y} r="8" />
        </svg>
        <span
          className="trade-map-origin"
          style={{ left: `${(india.x / width) * 100}%`, top: `${(india.y / height) * 100}%` }}
          aria-hidden="true"
        >India</span>
      </div>
    </div>
  );
}
