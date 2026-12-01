import { EX, RAD } from "../lib/geo";
import { PLACES } from "../data/places";
// Everything on the map is open data, loaded at runtime without keys. Credits are shown on the map and in the README.
const DEM = { type: "raster-dem", tileSize: 256, maxzoom: 14, encoding: "terrarium", tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"] };
const circle = ([lng, lat], r) => Array.from({ length: 25 }, (_, i) => [lng + (Math.cos(i * 15 * RAD) * r) / (111320 * Math.cos(lat * RAD)), lat + (Math.sin(i * 15 * RAD) * r) / 110540]);
export const beams = (found) => ({ type: "FeatureCollection", features: PLACES.map((p) => ({ type: "Feature", properties: { c: found.includes(p.id) ? "#ffcf6b" : "#5fe6b4", h: found.includes(p.id) ? 260 : 560 }, geometry: { type: "Polygon", coordinates: [circle(p.at, p.at[1] < 43.2 ? 55 : 24)] } })) });

const H = ["*", EX, ["max", 5, ["coalesce", ["get", "render_height"], 6]]], BASE = ["*", EX, ["coalesce", ["get", "render_min_height"], 0]];
export const KIND = ["%", ["to-number", ["id"], 7], 6];
export const wall = (k) => ["match", KIND, 0, `${k}0`, 1, `${k}1`, 2, `${k}2`, 3, `${k}3`, 4, `${k}4`, `${k}5`];
const ROADS = ["in", "class", "motorway", "trunk", "primary", "secondary", "tertiary", "minor"], BIG = ["motorway", "trunk", "primary"];
const line = (id, extra) => ({ id, type: "line", source: "osm", "source-layer": "transportation", filter: ROADS, layout: { "line-cap": "round" }, ...extra });

// A wall with 8 x 8 windows, by day or with the lights on.
export function facade(i, lit) {
  const n = 128, c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"); let q = 11 + i * 97; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  g.fillStyle = lit ? ["#171c2b", "#1a1f2c", "#1d1e2a", "#141b2b", "#1c2130", "#201f29"][i] : ["#d8cdbb", "#c3bfb4", "#cbb49a", "#b4bbbb", "#e0d9cb", "#bfa08a"][i]; g.fillRect(0, 0, n, n);
  for (let y = 0; y < 8; y++) { g.fillStyle = lit ? "rgba(255,255,255,.03)" : "rgba(0,0,0,.07)"; g.fillRect(0, y * 16, n, 2); for (let x = 0; x < 8; x++) { const on = r(), w = i === 3 ? 13 : 8; g.fillStyle = lit ? (on < 0.4 ? ["#ffd58a", "#ffe9bd", "#ffbe66", "#dfe9ff"][Math.floor(r() * 4)] : "#222a3e") : ["#5f7079", "#6d7f88", "#51626c"][Math.floor(on * 3)]; g.fillRect(x * 16 + (16 - w) / 2, y * 16 + 5, w, 8); } }
  return g.getImageData(0, 0, n, n);
}

export function worldStyle(found, date = new Date()) {
  const m = date.getUTCMonth(), winter = m >= 10 || m <= 3, s = winter ? [1500, 2100, 2800, 3500] : [2900, 3300, 3700, 4200]; // the snow line moves with the season
  return {
    version: 8, transition: { duration: 0, delay: 0 }, terrain: { source: "dem", exaggeration: EX },
    sources: {
      sat: { type: "raster", tileSize: 256, maxzoom: 14, tiles: ["https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg"], attribution: '<a href="https://cloudless.eox.at" target="_blank" rel="noreferrer">EOxCloudless</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024)' },
      dem: { ...DEM, attribution: '<a href="https://registry.opendata.aws/terrain-tiles" target="_blank" rel="noreferrer">Terrain Tiles</a>: SRTM data courtesy of the U.S. Geological Survey' },
      relief: { ...DEM }, osm: { type: "vector", url: "https://tiles.openfreemap.org/planet" }, beams: { type: "geojson", data: beams(found) },
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#1b2b2a" } },
      { id: "sat", type: "raster", source: "sat", paint: { "raster-fade-duration": 0 } },
      { id: "park", type: "fill", source: "osm", "source-layer": "park", paint: { "fill-color": "#3c6a45", "fill-opacity": 0.2 } },
      { id: "green", type: "fill", source: "osm", "source-layer": "landcover", minzoom: 13, filter: ["in", "class", "grass", "wood"], paint: { "fill-color": "#3f7048", "fill-opacity": 0.26 } },
      line("road", { minzoom: 12, paint: { "line-color": "#646a67", "line-width": ["interpolate", ["exponential", 2], ["zoom"], 12, ["match", ["get", "class"], BIG, 2, ["secondary", "tertiary"], 1.4, 0.7], 17, ["match", ["get", "class"], BIG, 34, ["secondary", "tertiary"], 18, 8]], "line-opacity": 0.8 } }),
      { id: "snow", type: "color-relief", source: "relief", paint: { "color-relief-color": ["interpolate", ["linear"], ["elevation"], s[0], "rgba(255,255,255,0)", s[1], "rgba(244,249,255,.34)", s[2], "rgba(250,252,255,.74)", s[3], "rgba(255,255,255,.95)"] } },
      { id: "shade", type: "hillshade", source: "relief", paint: { "hillshade-exaggeration": 0.46, "hillshade-shadow-color": "#0b1c2e" } },
      { id: "water", type: "fill", source: "osm", "source-layer": "water", paint: { "fill-color": "#2f9aa6", "fill-opacity": 0.72 } },
      line("glow", { filter: ["in", "class", "motorway", "trunk", "primary", "secondary", "tertiary"], paint: { "line-color": "#ff9d3f", "line-blur": 8, "line-width": ["interpolate", ["linear"], ["zoom"], 10, 2, 13, 7, 16, 26], "line-opacity": 0 } }),
      line("core", { paint: { "line-color": ["match", ["get", "class"], BIG, "#fff0c9", "#ffd79a"], "line-width": ["interpolate", ["linear"], ["zoom"], 10, 0.5, 13, 1.1, 16, 5], "line-opacity": 0 } }),
      { id: "houses", type: "fill-extrusion", source: "osm", "source-layer": "building", minzoom: 10, paint: { "fill-extrusion-height": H, "fill-extrusion-base": BASE, "fill-extrusion-color": "#b9b2a6" } },
      { id: "roofs", type: "fill-extrusion", source: "osm", "source-layer": "building", minzoom: 10, paint: { "fill-extrusion-height": ["+", H, 0.7], "fill-extrusion-base": ["-", H, 0.2], "fill-extrusion-color": "#aaaaaa" } },
      { id: "beams", type: "fill-extrusion", source: "beams", paint: { "fill-extrusion-color": ["get", "c"], "fill-extrusion-height": ["get", "h"], "fill-extrusion-opacity": 0.42, "fill-extrusion-vertical-gradient": false } },
    ],
  };
}
