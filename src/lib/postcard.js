import { clock } from "./geo";
// Turns a picture of the map into a postcard.
export async function makePostcard(src, { title, sub, time, live, place }) {
  await document.fonts.ready;
  const W = 1500, pad = 44, foot = 168, H = 1000, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  g.fillStyle = "#f7f4ea"; g.fillRect(0, 0, W, H); const w = W - pad * 2, h = H - pad - foot, k = Math.max(w / src.width, h / src.height), sw = w / k, sh = h / k;
  g.drawImage(src, (src.width - sw) / 2, (src.height - sh) / 2, sw, sh, pad, pad, w, h);
  const font = (weight, size) => `${weight} ${size}px "Golos Text Variable", sans-serif`; g.textBaseline = "alphabetic"; g.fillStyle = "#053d2d"; g.font = font(800, 60); g.fillText(title, pad, H - 92); const tw = g.measureText(title).width; g.font = font(500, 34); g.fillText(sub, pad + tw + 22, H - 92);
  g.font = font(500, 26); g.fillStyle = "#47675c"; g.fillText([place, clock(time), Number.isFinite(live?.temp) ? `${live.temp > 0 ? "+" : ""}${Math.round(live.temp)}°C` : ""].filter(Boolean).join("   "), pad, H - 48);
  g.font = font(400, 14); g.textAlign = "right"; ["EOxCloudless by EOX IT Services GmbH", "Contains modified Copernicus Sentinel data 2024", "© OpenMapTiles, data from OpenStreetMap, SRTM: USGS"].forEach((t, i) => g.fillText(t, W - pad, H - 88 + i * 20));
  return c.toDataURL("image/jpeg", 0.9);
}
