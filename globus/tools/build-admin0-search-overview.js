const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "../..");
const directory = path.join(root, "assets/earthmap-engine/boundary-sets/natural-earth/10m/admin0");
const index = JSON.parse(fs.readFileSync(path.join(directory, "index.json"), "utf8"));
const app = fs.readFileSync(path.resolve(__dirname, "../earthmap.js"), "utf8");
const names = ["clamp", "getSquaredDistanceToSegment", "simplifyOpenLine", "simplifyClosedRing"];
const declarations = names.map(name => {
  const start = app.indexOf(`function ${name}(`);
  if (start < 0) throw new Error(`Missing simplification function ${name}`);
  return app.slice(start, app.indexOf("\nfunction ", start + 1));
});
const simplify = vm.runInNewContext(declarations.join("\n") + "\nsimplifyClosedRing");
const tolerance = 0.09;
const roundRing = ring => ring.map(point => point.slice(0, 2).map(value => Number(value.toFixed(4))));
const countries = {};
for (const entry of index.chunks) {
  const {features} = JSON.parse(fs.readFileSync(path.join(directory, entry.file), "utf8"));
  const polygons = features.flatMap(({geometry}) => geometry.type === "Polygon"
    ? [geometry.coordinates]
    : geometry.type === "MultiPolygon" ? geometry.coordinates : []);
  const coordinates = polygons.map(([outer, ...holes]) => {
    const ring = simplify(outer, tolerance);
    if (ring.length < 4) return null;
    return [ring, ...holes.map(hole => simplify(hole, tolerance)).filter(hole => hole.length >= 4)];
  }).filter(Boolean);
  if (!coordinates.length && polygons.length) coordinates.push(polygons[0]);
  if (!coordinates.length) continue;
  countries[entry.country_iso3] = { type: "MultiPolygon", coordinates: coordinates.map(polygon => polygon.map(roundRing)) };
}
fs.writeFileSync(path.join(directory, "search-overview.js"),
  `window.GlobusCountrySearchOverview = ${JSON.stringify(countries)};\n`);
