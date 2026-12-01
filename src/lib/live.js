// Live weather and air quality of Almaty. Weather data by Open-Meteo.com (CC BY 4.0).
const AT = "latitude=43.24&longitude=76.95";
const get = async (url) => { const c = new AbortController(), timer = setTimeout(() => c.abort(), 9000); try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(timer); } };

export async function loadLive() {
  const [w, a] = await Promise.allSettled([get(`https://api.open-meteo.com/v1/forecast?${AT}&current=temperature_2m,precipitation,weather_code`), get(`https://air-quality-api.open-meteo.com/v1/air-quality?${AT}&current=pm2_5`)]);
  const c = w.value?.current, code = c?.weather_code ?? 0, snow = (code >= 71 && code <= 77) || code === 85 || code === 86, wet = code >= 51;
  const num = (v) => (Number.isFinite(v) ? v : null), live = { temp: num(c?.temperature_2m), pm: num(a.value?.current?.pm2_5), sky: snow ? "snow" : wet ? "rain" : "clear" };
  return live.temp === null && live.pm === null ? null : live;
}
