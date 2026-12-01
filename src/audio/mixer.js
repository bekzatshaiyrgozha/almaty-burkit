import { PLACES } from "../data/places";
import { RAD, bearing, clamp, dist, turn } from "../lib/geo";
import { TRIM, VOICES, fanfare, flyingWind, opening } from "./voices";
// Decides how loud each place is and from which side it is heard.
const HEAR = 9000; // metres from which a hidden place can be heard

export function loudness({ s, flight }) {
  const out = {};
  for (const p of PLACES) {
    const mixed = (s.mix[p.id] || 0) / 100;
    if (s.mode === "mix") { out[p.id] = { v: mixed, pan: clamp((p.at[0] - 76.96) * 9, -0.75, 0.75) }; continue; }
    const d = dist(flight.pos, p.at), side = Math.sin(turn(bearing(flight.pos, p.at) - flight.head) * RAD), near = clamp(1 - d / HEAR);
    const hidden = !s.found.includes(p.id);
    out[p.id] = { v: hidden ? near ** 2.2 * 0.95 + (near > 0 ? 0.03 : 0) : mixed * (0.28 + 0.5 * near), pan: hidden ? side * 0.92 : side * 0.6 };
  }
  out.rain = { v: s.sky === "rain" ? 0.4 : 0, pan: 0 };
  return out;
}

export function createAudio() {
  let ctx = null, master, wind, meter, timer = 0, at = 0; const wave = new Float32Array(1024); const live = {};
  function voice(id) { if (live[id]) return live[id]; const g = ctx.createGain(), p = ctx.createStereoPanner(), trim = ctx.createGain(); g.gain.value = 0; trim.gain.value = TRIM[id]; g.connect(trim); trim.connect(p); p.connect(master); const v = VOICES[id](ctx, g); return (live[id] = { g, p, step: v.step, next: ctx.currentTime + 0.05, v: 0 }); }
  const schedule = () => { const now = ctx.currentTime; for (const id in live) { const l = live[id]; if (!l.step) continue; if (l.v < 0.004) { l.next = now + 0.05; continue; } if (l.next < now) l.next = now + 0.03; let guard = 0; while (l.next < now + 0.28 && guard++ < 60) l.next = l.step(l.next); } };
  return {
    get state() { return ctx?.state ?? "off"; },
    async start() {
      if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ctx = new A(); } catch { return; } master = ctx.createGain(); master.gain.value = 0; const c = ctx.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; master.connect(c); c.connect(ctx.destination); const w = ctx.createGain(); w.gain.value = 1.5; w.connect(master); meter = ctx.createAnalyser(); meter.fftSize = 1024; c.connect(meter); wind = flyingWind(ctx, w); timer = setInterval(() => ctx && ctx.state === "running" && schedule(), 90); }
      try { await ctx.resume(); } catch { /* the browser will allow it after the next tap */ }
    },
    update({ s, flight }) {
      if (!ctx || ctx.state !== "running") return; const now = ctx.currentTime; if (now - at < 0.08) return; at = now;
      master.gain.setTargetAtTime(s.muted || s.phase !== "play" || document.hidden ? 0 : 0.85, now, 0.12); wind(s.mode === "fly" && !s.panel ? flight.speed : 0, now);
      const want = loudness({ s, flight }); for (const id in want) { const { v, pan } = want[id]; if (v > 0.004 || live[id]) { const l = voice(id); l.v = v; l.g.gain.setTargetAtTime(v, now, 0.22); l.p.pan.setTargetAtTime(pan, now, 0.12); } }
    },
    level() { // 0..1, for the little bars on the sound button
      if (!meter || ctx?.state !== "running") return 0; meter.getFloatTimeDomainData(wave); let m = 0; for (const v of wave) m = Math.max(m, Math.abs(v)); return Math.min(1, m * 2.2);
    },
    overture() { if (ctx?.state === "running") opening(ctx, master, ctx.currentTime + 0.15); },
    chime() { if (ctx?.state === "running" && master) fanfare(ctx, master, ctx.currentTime + 0.03); },
    destroy() { clearInterval(timer); ctx?.close(); ctx = null; for (const id in live) delete live[id]; },
  };
}
