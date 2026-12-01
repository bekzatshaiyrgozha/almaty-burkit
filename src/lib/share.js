import { PLACES } from "../data/places";
// The whole mix lives in the link itself: #m=dombra.60,cafe.45&t=18.2&w=rain&l=kk
const IDS = PLACES.map((p) => p.id), SKIES = ["clear", "rain", "snow"];

export function readShare(hash) {
  const q = new URLSearchParams(String(hash || "").replace(/^#/, "")); if (!q.get("m")) return null;
  const mix = {};
  for (const part of q.get("m").split(",")) { const [id, v] = part.split("."), n = Math.round(Number(v)); if (IDS.includes(id) && n >= 1 && n <= 100) mix[id] = n; }
  if (!Object.keys(mix).length) return null;
  const t = q.get("t") === null ? NaN : Number(q.get("t"));
  return { mix, time: t >= 0 && t < 24 ? t : 18, sky: SKIES.includes(q.get("w")) ? q.get("w") : "clear", lang: q.get("l") };
}
export function shareLink({ mix, time, sky, lang }) {
  const m = Object.entries(mix).map(([id, v]) => `${id}.${v}`).join(",");
  return `${location.origin}${location.pathname}#m=${m}&t=${time.toFixed(1)}&w=${sky}&l=${lang}`;
}
