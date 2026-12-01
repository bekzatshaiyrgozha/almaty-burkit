import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { store, hud, act, award } from "../state/store";
import { PLACES, PLACE } from "../data/places";
import { LANG_IDS } from "../data/i18n";
import { EX, almatyHour, bearing, clamp, dist, turn } from "../lib/geo";
import { ICONS } from "../components/icons";
import { css, lightAt, mixc } from "./light";
import { KIND, beams, facade, wall, worldStyle } from "./style";
import { createEagle } from "./eagle";
import { createWeather } from "./weather";
import { Flight } from "./flight";

const KEYS = /^(Arrow(Left|Right|Up|Down)|Key[WASD]|Space)$/;
const typing = (el) => el.closest?.("input, textarea, select, [role=dialog]") || false;

// Joins the map, the eagle, the weather, the flight and the sound into one loop.
export function createEngine({ mapEl, birdEl, skyEl, audio }) {
  let map, bird;
  try {
    map = new maplibregl.Map({ container: mapEl, style: worldStyle(store.get().found), center: [76.955, 43.235], zoom: 13.1, pitch: 72, bearing: 163, maxPitch: 100, centerClampedToGround: false, attributionControl: false, fadeDuration: 0, pixelRatio: Math.min(1.5, devicePixelRatio || 1), canvasContextAttributes: { antialias: true } });
    bird = createEagle(birdEl);
  } catch (e) { console.error(e); map?.remove(); store.set({ error: "gl" }); return { destroy() {}, capture: async () => null, flight: null }; }

  const weather = createWeather(skyEl), flight = new Flight(), calm = matchMedia("(prefers-reduced-motion: reduce)"), off = [];
  const on = (el, type, fn, opt) => { el.addEventListener(type, fn, opt); off.push(() => el.removeEventListener(type, fn, opt)); };
  map.addControl(new maplibregl.AttributionControl({ compact: innerWidth < 820 || innerHeight < 480, customAttribution: '<a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Weather data by Open-Meteo.com</a>' }), "bottom-right");
  let tiles = 0, fails = 0, light = lightAt(store.get().time), raf = 0, dead = false;
  map.on("data", (e) => { if (e.dataType === "source" && e.tile) tiles++; });
  map.on("error", (e) => { fails++; if (fails <= 3) console.warn("map:", e.error?.message); if (fails > 6 && tiles < 2) store.set({ error: "map" }); });
  const slow = setTimeout(() => { if (!store.get().ready) store.set({ error: "map" }); }, 30000); off.push(() => clearTimeout(slow));
  on(map.getCanvas(), "webglcontextlost", () => { if (!dead) store.set({ error: "map" }); });

  /* ----- light of the day ----- */
  let painted = "";
  let lamps = null;
  function paint(force) {
    const s = store.get(), key = `${s.time.toFixed(2)}|${s.sky}|${s.live?.pm}`; light = lightAt(s.time);
    if (!map.getLayer("roofs") || !map.hasImage("n5") || (key === painted && !force)) return; painted = key;
    const { sky, horizon, fog, light: glow, ground, night: n, sun } = light, smog = clamp(((s.live?.pm ?? 20) - 10) / 110), wet = s.sky === "clear" ? 0 : 0.3, dir = clamp(sun.az, 70, 290);
    map.setSky({ "sky-color": css(mixc(sky, "#55606e", wet)), "horizon-color": css(mixc(horizon, "#b9a58c", smog * 0.3)), "fog-color": css(mixc(fog, "#a08f7c", smog * 0.3 * (1 - n))), "sky-horizon-blend": 0.72, "horizon-fog-blend": 0.8, "fog-ground-blend": clamp(0.62 - smog * 0.16 - wet * 0.3, 0.2, 0.9) });
    const set = (id, p, v) => map.setPaintProperty(id, p, v);
    set("sat", "raster-brightness-max", clamp(ground - wet * 0.16, 0.16, 1)); set("sat", "raster-saturation", 0.12 - n * 0.45); set("sat", "raster-contrast", 0.12 - n * 0.1); set("sat", "raster-hue-rotate", n * 14);
    set("snow", "color-relief-opacity", 1 - n * 0.72); set("shade", "hillshade-highlight-color", css(glow)); set("shade", "hillshade-illumination-direction", dir);
    if (lamps !== n > 0.02) { lamps = n > 0.02; for (const id of ["glow", "core"]) map.setLayoutProperty(id, "visibility", lamps ? "visible" : "none"); } set("glow", "line-opacity", n * 0.34); set("core", "line-opacity", ["match", ["get", "class"], ["motorway", "trunk", "primary"], n * 0.95, ["secondary", "tertiary"], n * 0.7, n * 0.28]); set("road", "line-opacity", 0.8 - n * 0.35); set("road", "line-color", n > 0.5 ? "#1d2332" : "#646a67");
    set("water", "fill-color", css(mixc("#2f9aa6", "#0c2740", n))); set("houses", "fill-extrusion-pattern", wall(n > 0.42 ? "n" : "d"));
    const roof = (h) => css(mixc(mixc(h, glow, 0.18 * (1 - n)), "#10182a", n * 0.9)); set("roofs", "fill-extrusion-color", ["match", KIND, 0, roof("#a79f92"), 1, roof("#8f8b84"), 2, roof("#a2705a"), 3, roof("#8d9494"), 4, roof("#b8b1a4"), roof("#93624f")]);
    map.setLight({ anchor: "map", color: css(mixc(glow, "#ffffff", 0.42 + n * 0.5)), intensity: 0.42 - n * 0.34, position: [1.4, dir, 52] });
  }
  map.on("style.load", () => { for (let i = 0; i < 6; i++) for (const k of ["d", "n"]) map.addImage(k + i, facade(i, k === "n"), { pixelRatio: 13 }); map.setVerticalFieldOfView(54); map.setSourceTileLodParams(5, 2); paint(true); });

  /* ----- pins ----- */
  const pins = PLACES.map((p) => {
    const el = document.createElement("button"); el.type = "button"; el.className = "pin"; el.innerHTML = `<i>${ICONS[p.id]}</i><span></span>`;
    el.addEventListener("click", (e) => { e.stopPropagation(); const s = store.get(); if (s.phase !== "play" || dragged) return; if (s.mode === "fly") act.goal(p.id); else act.toggleSound(p.id); });
    map.getCanvasContainer().append(el); return { p, el, name: el.querySelector("span"), seen: false, x: 0, y: 0 };
  });
  let dragged = false; // a drag that starts on a pin steers the eagle and does not press the pin
  const drawPins = (s) => pins.forEach(({ p, el, name }) => { const i = LANG_IDS.indexOf(s.lang); name.textContent = p.n[i]; el.setAttribute("aria-label", p.n[i]); el.classList.toggle("on", s.mode === "fly" ? s.found.includes(p.id) : Boolean(s.mix[p.id])); el.classList.toggle("locked", s.mode === "mix" && !s.found.includes(p.id) && !s.mix[p.id]); if (s.mode === "mix") el.setAttribute("aria-pressed", Boolean(s.mix[p.id])); else el.removeAttribute("aria-pressed"); });
  // Pins are placed by hand: MapLibre markers read pixels back from the GPU on every frame while the camera flies.
  const eye = () => { const p = flight.pos, s = store.get(); if (s.mode === "fly") return { lng: p.lng, lat: p.lat, alt: p.alt, head: flight.head }; const c = map.transform.getCameraLngLat(); return { lng: c.lng, lat: c.lat, alt: map.transform.getCameraAltitude(), head: map.getBearing() }; };
  function placePins() { const e = eye(); for (const q of pins) { const ahead = Math.abs(turn(bearing(e, q.p.at) - e.head)) < 75, { x, y } = map.project(q.p.at); q.seen = ahead && !q.behind && x > -60 && x < innerWidth + 60 && y > -60 && y < innerHeight + 60; q.x = x; q.y = y; q.el.style.visibility = q.seen ? "visible" : "hidden"; if (q.seen) q.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`; } }
  function tidyPins() { // pins behind a mountain are hidden, names never overlap: the closest one wins
    const e = eye(), taken = [];
    for (const q of pins) { const [lng, lat] = q.p.at, h = ground(lng, lat) + 60; q.behind = false; for (let k = 0.08; k < 0.97; k += 0.06) if (ground(e.lng + (lng - e.lng) * k, e.lat + (lat - e.lat) * k) > e.alt + (h - e.alt) * k) { q.behind = true; break; } }
    for (const { name, x, y } of pins.filter((q) => q.seen).sort((m, n) => n.y - m.y)) { const w = name.offsetWidth / 2 + 4, box = [x - w, y - 26, x + w, y + 2], hit = taken.some((o) => box[0] < o[2] && box[2] > o[0] && box[1] < o[3] && box[3] > o[1]); name.classList.toggle("hide", hit); if (!hit) taken.push(box); taken.push([x - 20, y - 68, x + 20, y - 26]); }
  }

  /* ----- camera ----- */
  const ground = (lng, lat) => (map.terrain && map.terrain.getElevationForLngLatZoom(new maplibregl.LngLat(lng, lat), 11)) || 820;
  const look = () => { const p = flight.pos; map.jumpTo(map.calculateCameraOptionsFromCameraLngLatAltRotation({ lng: p.lng, lat: p.lat }, p.alt, flight.head, clamp(81 + flight.pitch * 30, 60, 94), calm.matches ? 0 : flight.roll * 13)); };
  const HANDLERS = ["dragPan", "dragRotate", "scrollZoom", "touchZoomRotate", "touchPitch", "doubleClickZoom", "keyboard", "boxZoom"];
  const setMode = (mode) => { HANDLERS.forEach((h) => map[h]?.[mode === "mix" ? "enable" : "disable"]()); flight.keys = {}; flight.drag = null; if (mode === "mix") { const slim = innerWidth < 760; map.jumpTo(map.calculateCameraOptionsFromCameraLngLatAltRotation(slim ? { lng: 76.938, lat: 43.296 } : { lng: 76.944, lat: 43.284 }, slim ? 3000 : 2350, 167, slim ? 66 : 69, 0)); } };

  /* ----- input ----- */
  on(window, "keydown", (e) => { const s = store.get(); if (!KEYS.test(e.code) || s.phase !== "play" || s.mode !== "fly" || s.panel || typing(e.target) || (e.code === "Space" && e.target.closest?.("button"))) return; flight.keys[e.code] = 1; e.preventDefault(); });
  on(window, "keyup", (e) => delete flight.keys[e.code]); on(window, "blur", () => { flight.keys = {}; flight.drag = null; flight.boost = false; });
  const pad = map.getCanvasContainer(); let from = null;
  on(pad, "pointerdown", (e) => { const s = store.get(); dragged = false; if (s.mode !== "fly" || s.phase !== "play") return; from = [e.clientX, e.clientY]; });
  on(pad, "pointermove", (e) => { if (!from) return; if (!dragged) { if (Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 7) return; dragged = true; pad.setPointerCapture(e.pointerId); } const r = Math.min(160, innerWidth * 0.3); flight.drag = { x: clamp((e.clientX - from[0]) / r, -1, 1), y: clamp((from[1] - e.clientY) / r, -1, 1) }; });
  for (const n of ["pointerup", "pointercancel"]) on(pad, n, () => { from = null; flight.drag = null; });

  /* ----- reacting to the state ----- */
  let prev = store.get(); drawPins(prev);
  off.push(store.sub((s) => { if (s.phase !== prev.phase && s.phase === "play") flight.reset(); if (s.mode !== prev.mode) setMode(s.mode); if (s.found !== prev.found) map.getSource("beams")?.setData(beams(s.found)); if (s.found !== prev.found || s.mode !== prev.mode || s.mix !== prev.mix || s.lang !== prev.lang) drawPins(s); if (s.time !== prev.time || s.sky !== prev.sky || s.live !== prev.live) paint(); if (s.card && s.card !== prev.card) audio.chime(); prev = s; }));
  const tick = setInterval(() => { const s = store.get(); if (s.followClock && Math.abs(s.time - almatyHour()) > 0.02) store.set({ time: almatyHour() }); }, 20000); off.push(() => clearInterval(tick));

  /* ----- the loop ----- */
  let last = performance.now(), hudAt = 0, pinAt = 0, frames = 0, since = last, best = Math.min(1.5, devicePixelRatio || 1);
  function frame(now) {
    raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; }
    const dt = Math.min(0.4, (now - last) / 1000), t = now / 1000, s = store.get(); last = now;
    if (s.mode === "fly" && s.ready) {
      const paused = s.panel && s.phase === "play", goal = (s.goal && PLACE[s.goal]) || flight.nearest(s.found) || flight.nearest([]);
      if (!paused) { const near = flight.advance(dt, ground, { auto: s.phase !== "play" || s.auto, goal: goal?.at }); look();
        if (s.phase === "play") { if (flight.steering && s.auto) store.set({ auto: false, goal: s.goal }); near.forEach((id) => { if (!store.get().found.includes(id)) act.find(id, light.night > 0.6); }); if (s.goal && near.includes(s.goal)) store.set({ goal: null, auto: false }); if (flight.metres > 1600 && flight.overCity) award("smog"); if (flight.metres > 4000) award("peak"); if (flight.low > 4) award("low"); } }
      const fast = clamp((flight.speed - 300) / 260); bird.render(t, { pitch: flight.pitch, roll: flight.roll, fast, flap: calm.matches ? 0.06 : clamp(0.1 + flight.pitch * 2.4 + Math.max(0, Math.sin(t * 0.55)) * 0.5 - fast * 0.35, 0.06, 1), night: light.night, warm: light.warm, side: light.sun.morning ? -1 : 1 });
      if (now - hudAt > 140) { hudAt = now; const target = s.goal ? PLACE[s.goal] : flight.nearest(s.found); hud.set({ alt: Math.round(flight.metres / 10) * 10, speed: Math.round((flight.speed * 3.6) / EX / 10) * 10, target: target?.id ?? null, dist: target ? dist(flight.pos, target.at) : 0, turn: target ? Math.round(turn(bearing(flight.pos, target.at) - flight.head)) : 0 }); }
    }
    weather(t, s.sky, calm.matches); if (s.ready) placePins(); if (s.ready && now - pinAt > 260) { pinAt = now; tidyPins(); }
    audio.update({ s, flight, dt });
    if (++frames && now - since > 2000) { const fps = (frames * 1000) / (now - since); frames = 0; since = now; if (s.ready && fps < 42 && best > 0.8) { best = Math.max(0.75, best - 0.25); map.setPixelRatio(best); bird.quality(Math.max(1, best)); } } // slower computers get a softer picture instead of a slideshow
  }
  map.once("load", () => { if (dead) return; clearTimeout(slow); if (innerWidth < 820 || innerHeight < 480) mapEl.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show"); setMode(store.get().mode); paint(true); store.set({ ready: true, error: null }); });
  raf = requestAnimationFrame(frame);

  return {
    flight, map,
    async capture() { // the map and the eagle drawn onto one picture
      return new Promise((done) => { map.once("render", () => { const src = map.getCanvas(), c = document.createElement("canvas"); c.width = src.width; c.height = src.height; const g = c.getContext("2d"); g.drawImage(src, 0, 0); if (store.get().mode === "fly") { const t = performance.now() / 1000; bird.render(t, { pitch: flight.pitch, roll: flight.roll, fast: 0, flap: 0.2, night: light.night, warm: light.warm, side: light.sun.morning ? -1 : 1 }); g.drawImage(birdEl, 0, 0, c.width, c.height); } if (store.get().sky !== "clear") g.drawImage(skyEl, 0, 0, c.width, c.height); done(c); }); map.triggerRepaint(); });
    },
    destroy() { dead = true; cancelAnimationFrame(raf); off.forEach((f) => f()); bird.destroy(); map.remove(); store.set({ ready: false }); },
  };
}
