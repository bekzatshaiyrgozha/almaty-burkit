import { Color, ConeGeometry, DirectionalLight, DoubleSide, Group, HemisphereLight, Mesh, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, Scene, SphereGeometry, WebGLRenderer } from "three";
// A golden eagle seen from behind, built feather by feather. No model files.
export function createEagle(canvas) {
  const r = new WebGLRenderer({ canvas, alpha: true, antialias: true }); r.setPixelRatio(Math.min(1.5, devicePixelRatio || 1));
  const scene = new Scene(), cam = new PerspectiveCamera(36, 1, 0.1, 60), sun = new DirectionalLight("#fff", 2.4), amb = new HemisphereLight("#cfe6ff", "#5a4a38", 1.5); scene.add(sun, amb);
  const mats = new Map(), mat = (c) => { if (!mats.has(c)) mats.set(c, new MeshStandardMaterial({ color: c, roughness: 0.82, side: DoubleSide })); return mats.get(c); };
  const geos = new Map();
  const feather = (len, w, c) => { // grows towards +z, with a rounded tip and a light bend
    const key = `${len.toFixed(2)}|${w}`; let g = geos.get(key);
    if (!g) { g = new PlaneGeometry(w, len, 4, 10); g.rotateX(-Math.PI / 2); g.translate(0, 0, len / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = p.getZ(i) / len, s = Math.min(1, 0.5 + k * 2.2) * Math.sqrt(Math.max(0, 1 - Math.max(0, k - 0.74) ** 2 / 0.0676)); p.setX(i, p.getX(i) * s); p.setY(i, -Math.abs(p.getX(i)) * 0.16 - k * k * 0.05 * len); } g.computeVertexNormals(); geos.set(key, g); }
    return new Mesh(g, mat(c));
  };
  const sphere = new SphereGeometry(1, 24, 18), cone = new ConeGeometry(0.05, 0.18, 10); geos.set("s", sphere); geos.set("c", cone);
  const ball = (x, y, z, sx, sy, sz, c) => { const m = new Mesh(sphere, mat(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; };
  const eagle = new Group(); scene.add(eagle);
  eagle.add(ball(0, 0, 0, 0.27, 0.22, 0.74, "#4b301d"), ball(0, 0.06, -0.42, 0.22, 0.19, 0.4, "#6e4a2a"), ball(0, 0.12, -0.74, 0.145, 0.14, 0.2, "#b98646"), ball(0, 0.13, -0.86, 0.12, 0.115, 0.15, "#8f6233"));
  const beak = new Mesh(cone, mat("#e6b23f")); beak.rotation.x = -Math.PI / 2 - 0.3; beak.position.set(0, 0.1, -1.02); eagle.add(beak);
  for (let k = 0; k < 9; k++) for (let i = -5; i <= 5; i++) { // the back: feathers lie like roof tiles
    const z = -0.6 + k * 0.125 + (i & 1) * 0.02, q = Math.sqrt(Math.max(0.02, 1 - (z / 0.78) ** 2)), an = i * 0.27, f = feather(0.26, 0.115, k < 2 ? ["#b98646", "#a6763c", "#c69453"][(i + 9) % 3] : ["#5a3b23", "#4a301c", "#6a4628", "#533620"][(i + k * 3 + 12) % 4]);
    f.position.set(0.275 * q * Math.sin(an), 0.225 * q * Math.cos(an) + 0.012, z); f.rotation.order = "ZXY"; f.rotation.z = -an; f.rotation.x = Math.atan2(0.225 * z, 0.78 * 0.78 * q) * 0.95; eagle.add(f);
  }
  const tail = new Group(); tail.position.set(0, 0.03, 0.52); eagle.add(tail);
  for (let i = 0; i < 9; i++) { const f = feather(0.82 - Math.abs(i - 4) * 0.025, 0.17, i % 2 ? "#3a2617" : "#4a3220"); f.rotation.y = (i - 4) * 0.105; f.position.y = -Math.abs(i - 4) * 0.008; const b = feather(0.5 - Math.abs(i - 4) * 0.02, 0.16, "#8a7052"); b.rotation.y = f.rotation.y; b.position.y = f.position.y + 0.012; tail.add(f, b); }
  const wings = [-1, 1].map((s) => {
    const arm = new Group(), hand = new Group(); arm.position.set(s * 0.16, 0.08, -0.28); hand.position.set(s * 1.32, 0, -0.06); arm.add(hand); eagle.add(arm);
    const row = (g, n, span, len, w, cols, y, z, a0, a1) => { for (let i = 0; i < n; i++) { const k = i / (n - 1), f = feather(len(k), w, cols[i % cols.length]); f.position.set(s * span * k, y + (i % 2) * 0.004, z(k)); f.rotation.y = s * (a0 + (a1 - a0) * k); g.add(f); } };
    row(arm, 15, 1.36, (k) => 0.78 + 0.06 * Math.sin(k * 3), 0.17, ["#39251a", "#432c1c", "#35221a"], 0, () => 0, -0.06, 0.1);
    row(arm, 17, 1.38, () => 0.52, 0.15, ["#6b4a2c", "#5d3f26", "#755232"], 0.022, () => -0.02, -0.04, 0.1);
    row(arm, 19, 1.38, () => 0.33, 0.13, ["#54371f", "#4a301c", "#634326"], 0.042, () => -0.05, 0, 0.1);
    row(arm, 20, 1.38, () => 0.2, 0.12, ["#7a5430", "#6a4728"], 0.058, () => -0.08, 0, 0.1);
    row(hand, 10, 0.34, (k) => 0.86 + 0.42 * Math.sin(k * 2.2), 0.155, ["#2b1b13", "#37241a"], 0, (k) => -k * 0.04, 0.12, 1.42);
    row(hand, 10, 0.32, (k) => 0.5 + 0.12 * k, 0.14, ["#5d3f26", "#6b4a2c"], 0.024, (k) => -0.02 - k * 0.04, 0.12, 1.36);
    row(hand, 10, 0.3, () => 0.28, 0.12, ["#4a301c", "#634326"], 0.044, (k) => -0.05 - k * 0.04, 0.12, 1.3);
    arm.add(ball(s * 0.68, 0.035, -0.08, 0.74, 0.05, 0.075, "#5a3b22")); hand.add(ball(s * 0.16, 0.035, -0.07, 0.22, 0.04, 0.06, "#5a3b22"));
    return { s, arm, hand };
  });
  const moon = new Color("#8ea9e6"), nightSky = new Color("#5a75b8");
  return {
    quality(q) { r.setPixelRatio(q); },
    render(t, st) {
      const w = canvas.clientWidth, h = canvas.clientHeight, k = r.getPixelRatio(); if (!w || !h) return; if (canvas.width !== Math.floor(w * k) || canvas.height !== Math.floor(h * k)) r.setSize(w, h, false);
      const slim = w / h < 0.9, flat = h < 480; cam.aspect = w / h; cam.position.set(0, slim ? 5 : 2.5, slim ? 18.5 : flat ? 10.5 : 9.2); cam.lookAt(0, slim ? 1.9 : flat ? 0.75 : 1.35, 0); cam.updateProjectionMatrix();
      const beat = Math.sin(t * 4.4); // mostly soaring, with a few wing beats now and then
      wings.forEach(({ s, arm, hand }) => { arm.rotation.z = s * (0.16 + beat * 0.5 * st.flap); arm.rotation.y = s * (0.07 + st.fast * 0.16); hand.rotation.z = s * (0.1 + Math.sin(t * 4.4 - 0.9) * 0.52 * st.flap + 0.06 * Math.sin(t * 1.3)); hand.rotation.y = -s * st.fast * 0.34; });
      eagle.rotation.set(0.12 - st.pitch * 0.9, 0, -st.roll * 1.15); eagle.position.set(-st.roll * 0.8, Math.sin(t * 1.1) * 0.05 - beat * 0.07 * st.flap, 0); tail.rotation.set(-0.04 + st.pitch * 0.5, 0, st.roll * 0.35);
      sun.color.set("#fff5e4").lerp(new Color("#ffc58a"), st.warm).lerp(moon, st.night); sun.intensity = 3 - st.night * 1.4; sun.position.set(st.side * 4, 3.2, 3); amb.color.set("#d4e8ff").lerp(nightSky, st.night); amb.intensity = 1.9 - st.night * 0.7;
      r.render(scene, cam);
    },
    destroy() { geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); r.dispose(); },
  };
}
