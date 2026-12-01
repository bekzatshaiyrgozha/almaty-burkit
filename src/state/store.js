import { useSyncExternalStore } from "react";
import { PLACE, PLACES, MOODS, BADGES } from "../data/places";
import { LANG_IDS, TEXT } from "../data/i18n";
import { almatyHour } from "../lib/geo";
import { readShare } from "../lib/share";

const KEY = "almaty-burkit-v1";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const saved = load(), shared = readShare(location.hash);
const known = (list, all) => (Array.isArray(list) ? list.filter((x) => all.includes(x)) : []);
const ids = PLACES.map((p) => p.id);
const guess = () => { const l = (navigator.language || "kk").slice(0, 2); return LANG_IDS.includes(l) ? l : "kk"; };

function createStore(initial) {
  let state = initial; const subs = new Set();
  return { get: () => state, set: (patch) => { const p = typeof patch === "function" ? patch(state) : patch; if (!p) return; state = { ...state, ...p }; subs.forEach((f) => f(state)); }, sub: (f) => { subs.add(f); return () => subs.delete(f); } };
}

export const store = createStore({
  phase: "intro", // intro -> play
  ready: false, error: null, // error: null | "gl" | "map"
  lang: LANG_IDS.includes(shared?.lang) ? shared.lang : LANG_IDS.includes(saved.lang) ? saved.lang : guess(),
  mode: "fly", time: shared?.time ?? almatyHour(), followClock: shared == null, sky: shared?.sky ?? "clear",
  mix: shared?.mix ?? {}, mood: null, fromFriend: Boolean(shared),
  found: known(saved.found, ids), badges: known(saved.badges, BADGES.map((b) => b.id)),
  goal: null, auto: false, muted: Boolean(saved.muted), live: null,
  card: null, toast: null, panel: null, postcard: null,
});
// changes several times a second, so it has its own store and does not rerender the whole interface
export const hud = createStore({ alt: 0, speed: 0, target: null, dist: 0, turn: 0 });

export const useStore = (pick) => useSyncExternalStore(store.sub, () => pick(store.get()));
export const useHud = () => useSyncExternalStore(hud.sub, hud.get);
export const useText = () => { const lang = useStore((s) => s.lang); return { t: TEXT[lang], i: LANG_IDS.indexOf(lang) }; };

let last = "";
store.sub((s) => { const v = JSON.stringify({ lang: s.lang, found: s.found, badges: s.badges, muted: s.muted }); if (v === last) return; last = v; try { localStorage.setItem(KEY, v); } catch { /* private window: progress stays in memory */ } });

let toastId = 0;
export const toast = (kind, data = {}) => store.set({ toast: { id: ++toastId, kind, ...data } });
export function award(id) { const s = store.get(); if (s.phase !== "play" || s.badges.includes(id)) return; store.set({ badges: [...s.badges, id] }); toast("badge", { badge: id }); }

export const act = {
  start: () => store.set((s) => ({ phase: "play", auto: false, mode: s.fromFriend ? "mix" : "fly", fromFriend: false })),
  lang: (lang) => store.set({ lang }),
  mode: (mode) => store.set({ mode, card: null, panel: null }),
  time: (time) => store.set({ time: Math.min(23.99, Math.max(0, time)), followClock: false, mood: null }),
  now: () => store.set((s) => ({ time: almatyHour(), followClock: true, sky: s.live?.sky ?? "clear", mood: null })),
  sky: (sky) => store.set({ sky, mood: null }),
  volume: (id, v) => { store.set((s) => ({ mix: { ...s.mix, [id]: v }, mood: null })); },
  mood: (id) => { const m = MOODS.find((x) => x.id === id); store.set({ mood: id, mix: { ...m.mix }, time: m.t, followClock: false, sky: m.sky }); },
  goal: (id) => store.set({ goal: id, mode: "fly", toast: null, auto: true, panel: null }),
  toggleSound(id) {
    const s = store.get();
    if (s.mix[id]) { const mix = { ...s.mix }; delete mix[id]; store.set({ mix, mood: null }); return; }
    if (!s.found.includes(id)) { toast("locked", { place: id }); return; }
    const mix = { ...s.mix, [id]: 60 }; store.set({ mix, mood: null });
    if (Object.keys(mix).length >= 4) award("dj");
  },
  find(id, dark) {
    const s = store.get(); if (s.found.includes(id) || !PLACE[id]) return;
    const found = [...s.found, id];
    store.set({ found, mix: { ...s.mix, [id]: s.mix[id] ?? 60 }, card: id, goal: s.goal === id ? null : s.goal, mood: null });
    award("first"); if (dark) award("night"); if (found.length === PLACES.length) award("all");
  },
  panel: (panel) => store.set({ panel }),
  mute: () => store.set((s) => ({ muted: !s.muted })),
  auto: () => store.set((s) => ({ auto: !s.auto, goal: s.auto ? null : s.goal })),
  reset: () => store.set({ found: [], badges: [], mix: {}, mood: null, card: null, goal: null, panel: null, auto: false }),
};
