// Rain and snow in front of the camera.
export function createWeather(canvas) {
  const g = canvas.getContext("2d"), drops = Array.from({ length: 420 }, () => [Math.random(), Math.random(), 0.5 + Math.random(), Math.random() * 6.3]);
  return (t, sky, calm) => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    g.clearRect(0, 0, w, h); if (sky === "clear") return; const n = Math.min(drops.length, Math.round((w * h) / 3100));
    if (sky === "rain") { g.strokeStyle = "rgba(215,232,250,.34)"; g.lineWidth = 1; g.beginPath(); for (const [x, y, v] of drops.slice(0, n)) { const Y = ((y + t * v * (calm ? 0.5 : 1.5)) % 1) * h, X = x * w * 1.1 - Y * 0.07; g.moveTo(X, Y); g.lineTo(X - 2, Y + 22 * v); } g.stroke(); }
    else { g.fillStyle = "rgba(255,255,255,.82)"; for (const [x, y, v, p] of drops.slice(0, n)) { const Y = ((y + t * v * (calm ? 0.05 : 0.15)) % 1) * h, X = (x * w + Math.sin(t * 0.7 + p) * 26 + w) % w; g.beginPath(); g.arc(X, Y, 0.8 + v * 1.4, 0, 7); g.fill(); } }
  };
}
