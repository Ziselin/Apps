const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const directory = path.resolve(__dirname, "../../assets/geojson/natural-earth/10m/tiles-vector-hierarchy");
const sandbox = { window: {} };
const runAsset = file => vm.runInNewContext(fs.readFileSync(path.join(directory, file), "utf8"), sandbox);
runAsset("ne_10m_land_vector_hierarchy_index.js");
const index = sandbox.window.EarthMapNaturalEarthTileIndex["10m-land-vector-hierarchy"];
for (const { file } of [index.global, ...index.tiles]) runAsset(file);

// Use the same simplification threshold for every land ring, including islands.
const threshold = 0.075;
const name = "ne_10m_land_hierarchy_regional_surface";
const features = Object.values(sandbox.window.EarthMapNaturalEarthTileData).flatMap(collection =>
  collection.features.flatMap(feature => {
    const ring = feature.geometry.coordinates[0];
    const coordinates = ring
      .filter((point, index) => index === 0 || index === ring.length - 1 || point[2] >= threshold)
      .map(([lon, lat]) => [Number(lon.toFixed(5)), Number(lat.toFixed(5))]);
    if (coordinates.length < 4) return [];
    return [{
      type: "Feature",
      properties: feature.properties,
      bbox: feature.bbox,
      geometry: { type: "Polygon", coordinates: [coordinates] },
    }];
  })
);
const collection = { type: "FeatureCollection", name, features };
fs.writeFileSync(path.join(directory, `${name}.js`),
  `window.GlobusRegionalLandSurface = ${JSON.stringify(collection)};\n`);
