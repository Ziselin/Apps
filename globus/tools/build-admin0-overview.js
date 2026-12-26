const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const assets = path.resolve(__dirname, "../../assets/geojson/natural-earth/10m");
const app = fs.readFileSync(path.resolve(__dirname, "../earthmap.js"), "utf8");
const source = fs.readFileSync(path.join(assets, "ne_10m_admin_0_countries.coastless.boundaries.js"), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);

// The coastless dataset stores borders as individual segments. Join them
// before simplification so redundant vertices can actually be removed.
const nodes = new Map();
const edges = new Set();
function node(point) {
  const key = point.slice(0, 2).join(",");
  if (!nodes.has(key)) nodes.set(key, { key, point: point.slice(0, 2), edges: [] });
  return nodes.get(key);
}
for (const feature of sandbox.window.EarthMapNaturalEarthAdmin0Boundaries10m.features) {
  const geometry = feature.geometry;
  for (const line of geometry.type === "LineString" ? [geometry.coordinates] : geometry.coordinates) {
    for (let i = 1; i < line.length; i++) {
      const a = node(line[i - 1]);
      const b = node(line[i]);
      const key = [a.key, b.key].sort().join("|");
      if (a === b || edges.has(key)) continue;
      edges.add(key);
      const edge = { a, b, visited: false };
      a.edges.push(edge);
      b.edges.push(edge);
    }
  }
}
const lines = [];
for (const start of [...nodes.values()].sort((a, b) => Number(a.edges.length === 2) - Number(b.edges.length === 2))) {
  for (const first of start.edges) {
    if (first.visited) continue;
    const line = [start.point];
    let node = start;
    let edge = first;
    while (edge && !edge.visited) {
      edge.visited = true;
      node = edge.a === node ? edge.b : edge.a;
      line.push(node.point);
      edge = node.edges.length === 2 ? node.edges.find(candidate => !candidate.visited) : null;
    }
    lines.push(line);
  }
}

const functions = [
  "clamp", "getSquaredDistanceToSegment", "simplifyOpenLine", "simplifyClosedRing",
  "simplifyLineStringCoordinates", "createLowZoomBoundaryLineCollection",
];
const declarations = functions.map(name => {
  const start = app.indexOf(`function ${name}(`);
  if (start < 0) throw new Error(`Missing simplification function ${name}`);
  return app.slice(start, app.indexOf("\nfunction ", start + 1));
});
const data = vm.runInNewContext(
  declarations.join("\n") + "\ncreateLowZoomBoundaryLineCollection(source, { tolerance: 0.045 });",
  { source: { features: [{ geometry: { type: "MultiLineString", coordinates: lines } }] } },
);
if (!data.features.length) throw new Error("Missing overview boundaries");
const overview = {
  type: "FeatureCollection",
  features: [{
    type: "Feature",
    properties: {},
    geometry: {
      type: "MultiLineString",
      coordinates: data.features.map(feature => feature.geometry.coordinates),
    },
  }],
};
fs.writeFileSync(path.join(assets, "ne_10m_admin_0_boundaries.overview.js"),
  `window.GlobusAdmin0Overview = ${JSON.stringify(overview)};\n`);
