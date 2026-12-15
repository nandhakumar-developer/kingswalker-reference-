import fs from "node:fs";
import { feature } from "topojson-client";
import topology from "world-atlas/land-110m.json" with { type: "json" };
import countriesTopology from "world-atlas/countries-50m.json" with { type: "json" };

const width = 720;
const height = 348;
const project = ([longitude, latitude]) => [(longitude + 180) * 2, (84 - latitude) * 2];
const land = feature(topology, topology.objects.land);
const rings = land.features.flatMap(({ geometry }) =>
  geometry.type === "MultiPolygon" ? geometry.coordinates.flat() : geometry.coordinates,
);
function ringPaths(ring) {
  let offset = 0;
  const points = ring.map((point, index) => {
    if (index > 0) {
      const delta = point[0] - ring[index - 1][0];
      if (delta > 180) offset -= width;
      if (delta < -180) offset += width;
    }
    const [x, y] = project(point);
    return [x + offset, y];
  });

  const firstX = points[0][0];
  const lastX = points.at(-1)[0];
  if (Math.abs(lastX - firstX) >= width - 1) {
    const pole = ring[0][1] < 0 ? height : 0;
    points.push([lastX, pole], [firstX, pole]);
  }

  const xs = points.map(([x]) => x);
  const firstCopy = Math.ceil(-Math.max(...xs) / width);
  const lastCopy = Math.floor((width - Math.min(...xs)) / width);
  return Array.from({ length: lastCopy - firstCopy + 1 }, (_, copy) => {
    const shift = (firstCopy + copy) * width;
    return points.map(([x, y], index) =>
      `${index ? "L" : "M"}${(x + shift).toFixed(1)} ${y.toFixed(1)}`,
    ).join("") + "Z";
  });
}

const path = rings.flatMap(ringPaths).join("");

function ringArea(ring) {
  return Math.abs(ring.slice(1).reduce((area, [x, y], index) => {
    const [previousX, previousY] = ring[index];
    return area + previousX * y - x * previousY;
  }, 0));
}

// Pick a point inside the largest polygon, including for archipelagos and shapes with holes.
function markerPosition(geometry) {
  const polygons = geometry.type === "MultiPolygon" ? geometry.coordinates : [geometry.coordinates];
  const [polygon] = polygons
    .map(rings => ({ rings, area: ringArea(rings[0]) }))
    .sort((a, b) => b.area - a.area)
    .map(({ rings }) => rings);
  const latitudes = polygon[0].map(([, latitude]) => latitude);
  const south = Math.min(...latitudes);
  const north = Math.max(...latitudes);
  let widest = 0;
  let marker = polygon[0][0];

  for (let step = 1; step < 16; step++) {
    const latitude = south + ((north - south) * step) / 16;
    const intersections = [];
    for (const ring of polygon) {
      for (let i = 1; i < ring.length; i++) {
        const [x1, y1] = ring[i - 1];
        const [x2, y2] = ring[i];
        if ((y1 > latitude) === (y2 > latitude)) continue;
        intersections.push(x1 + ((latitude - y1) * (x2 - x1)) / (y2 - y1));
      }
    }
    intersections.sort((a, b) => a - b);
    for (let i = 1; i < intersections.length; i += 2) {
      const span = intersections[i] - intersections[i - 1];
      if (span <= widest) continue;
      widest = span;
      marker = [(intersections[i] + intersections[i - 1]) / 2, latitude];
    }
  }
  return project(marker).map(value => Number(value.toFixed(2)));
}

const locations = feature(countriesTopology, countriesTopology.objects.countries).features
  .map(({ properties, geometry }) => {
    const [x, y] = markerPosition(geometry);
    return { name: properties.name, x, y };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

fs.writeFileSync("public/media/world.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><defs><pattern id="dot" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="white"/></pattern><path id="land" d="${path}" fill-rule="evenodd"/></defs><use href="#land" fill="white" opacity=".28"/><use href="#land" fill="url(#dot)"/></svg>\n`);
fs.writeFileSync("app/lib/trade-map.json", `{\n  "width": ${width},\n  "height": ${height},\n  "locations": [\n    ${locations.map(location => JSON.stringify(location)).join(",\n    ")}\n  ]\n}\n`);
