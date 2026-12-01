import { CITY, EX, RAD, bearing, clamp, dist, turn } from "../lib/geo";
import { PLACES } from "../data/places";
// The flight model. It knows nothing about the map or React: give it time, input and the height of the ground.
export const REACH = 620; // metres to a place that count as "found"

export class Flight {
  constructor() { this.pos = { lng: 76.93, lat: 43.3, alt: 1750 }; this.head = 160; this.pitch = 0; this.roll = 0; this.speed = 240; this.low = 0; this.over = 500; this.keys = {}; this.drag = null; this.boost = false; }
  reset() { Object.assign(this.pos, { lng: 76.9, lat: 43.315, alt: 1700 }); this.head = 150; this.pitch = this.roll = 0; this.speed = 240; this.low = 0; }
  input() {
    const k = this.keys, dx = (k.ArrowRight || k.KeyD ? 1 : 0) - (k.ArrowLeft || k.KeyA ? 1 : 0), dy = (k.ArrowUp || k.KeyW ? 1 : 0) - (k.ArrowDown || k.KeyS ? 1 : 0);
    return this.drag ? { dx: this.drag.x, dy: this.drag.y } : { dx, dy };
  }
  // Long frames are cut into short steps, so a slow computer does not turn the flight into slow motion.
  advance(dt, ground, opt) { const seen = new Set(); for (let left = Math.min(dt, 0.4); left > 1e-6; left -= 0.04) this.step(Math.min(0.04, left), ground, opt).forEach((id) => seen.add(id)); return [...seen]; }
  step(dt, ground, { auto = false, goal = null } = {}) {
    const p = this.pos, v = [Math.sin(this.head * RAD), Math.cos(this.head * RAD)], cos = Math.cos(p.lat * RAD) * 111320;
    const ahead = (m) => ground(p.lng + (v[0] * m) / cos, p.lat + (v[1] * m) / 110540), here = ahead(0), top = Math.max(here, ahead(700), ahead(1600));
    let { dx, dy } = this.input(); const steering = Boolean(dx || dy); this.steering = steering;
    if (auto && !steering) { dx = goal ? clamp(turn(bearing(p, goal) - this.head) / 34, -1, 1) : 0.22; dy = clamp((Math.max(top, ahead(3000)) + 480 - p.alt) / 300, -1, 1); }
    else if (!steering) dy = clamp((top + 190 - p.alt) / 220, 0, 1); // never fly into a mountain by accident
    this.roll += (dx * 0.6 - this.roll) * Math.min(1, dt * 2.8); this.pitch += (dy * 0.34 - this.pitch) * Math.min(1, dt * 2.6);
    const want = (this.boost || this.keys.Space ? 560 : 240) - this.pitch * 190; this.speed += (want - this.speed) * Math.min(1, dt * 1.4);
    this.head = (this.head + this.roll * 52 * dt + 360) % 360;
    p.lng += (v[0] * this.speed * dt) / cos; p.lat += (v[1] * this.speed * dt) / 110540; const under = ground(p.lng, p.lat); p.alt = clamp(p.alt + this.pitch * this.speed * 1.3 * dt, under + 95, 7600);
    this.over = p.alt - under; this.low = this.over < 140 ? this.low + dt : 0;
    if (dist(p, [77, 43.18]) > 34000) this.head += turn(bearing(p, [77, 43.18]) - this.head) * Math.min(1, dt * 1.2); // gently turn back at the edge of the world
    return PLACES.filter((q) => dist(p, q.at) < REACH && p.alt - ground(q.at[0], q.at[1]) < 1300).map((q) => q.id);
  }
  get metres() { return this.pos.alt / EX; } // real altitude above the sea
  get overCity() { return dist(this.pos, CITY) < 8000; }
  nearest(skip) { return PLACES.filter((q) => !skip.includes(q.id)).sort((a, b) => dist(this.pos, a.at) - dist(this.pos, b.at))[0] || null; }
}
