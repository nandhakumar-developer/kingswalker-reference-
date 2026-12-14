import fs from "node:fs";
import { feature } from "topojson-client";
import topology from "world-atlas/land-110m.json" with { type: "json" };

const land = feature(topology, topology.objects.land);
const rings = land.features.flatMap(({ geometry }) =>
  geometry.type === "MultiPolygon" ? geometry.coordinates.flat() : geometry.coordinates,
);
const path = rings.map(ring => ring.map(([lon, lat], index) =>
  `${index ? "L" : "M"}${((lon + 180) * 2).toFixed(1)} ${((84 - lat) * 2).toFixed(1)}`,
).join("") + "Z").join("");

fs.writeFileSync("public/media/world.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 292"><defs><pattern id="dot" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="#C4A36A"/></pattern></defs><path d="${path}" fill="url(#dot)" fill-rule="evenodd"/></svg>\n`);
