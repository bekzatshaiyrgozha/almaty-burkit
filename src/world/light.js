import { clamp, sunAt } from "../lib/geo";
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const rgb = (h) => (Array.isArray(h) ? h : hex(h));
export const mixc = (a, b, k) => rgb(a).map((v, i) => v + (rgb(b)[i] - v) * k);
export const css = (c) => `rgb(${rgb(c).map((v) => Math.round(v)).join(",")})`;

// height of the sun, sky, horizon, fog, colour of light, brightness of the ground
const DAWN = [[-90, "#060d22", "#15294b", "#111f36", "#8ea6e0", 0.29], [-14, "#081029", "#1c2e55", "#16233d", "#93a5da", 0.29], [-6, "#1d2f68", "#8a6288", "#57496b", "#b9a3c8", 0.42], [-0.5, "#3b5aa0", "#f2a088", "#b88e92", "#ffbf98", 0.66], [6, "#4288cc", "#f3d3b0", "#c0c0bd", "#ffe0b8", 0.92], [16, "#3a86d2", "#cfe3ee", "#b6cbd6", "#fff1da", 0.99], [40, "#2f7fd0", "#c3def0", "#b3ccdc", "#ffffff", 1], [90, "#2f7fd0", "#c3def0", "#b3ccdc", "#ffffff", 1]];
const DUSK = DAWN.map((k) => ({ "-6": [-6, "#222a66", "#b0567c", "#62466c", "#d58ca4", 0.46], "-0.5": [-0.5, "#34489a", "#ff8f5c", "#b07a78", "#ffab76", 0.68], 6: [6, "#4780c6", "#f4c795", "#c2b6aa", "#ffd29c", 0.9] })[k[0]] || k);

export function lightAt(hour, date) {
  const sun = sunAt(hour, date), keys = sun.morning ? DAWN : DUSK; let i = 0; while (i < keys.length - 2 && keys[i + 1][0] <= sun.el) i++;
  const a = keys[i], b = keys[i + 1], k = clamp((sun.el - a[0]) / (b[0] - a[0])), c = a.map((v, j) => (typeof v === "string" ? mixc(v, b[j], k) : v + (b[j] - v) * k));
  return { sun, sky: c[1], horizon: c[2], fog: c[3], light: c[4], ground: c[5], night: clamp((2 - sun.el) / 9), warm: clamp(1 - Math.abs(sun.el - 3) / 11) };
}
export const dayGradient = (date) => `linear-gradient(90deg, ${Array.from({ length: 25 }, (_, h) => { const l = lightAt(Math.min(h, 23.99), date); return `${css(mixc(l.sky, l.horizon, 0.45))} ${(h / 24) * 100}%`; }).join(", ")})`;
