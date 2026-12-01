export const RAD = Math.PI / 180;
export const EX = 1.25; // how much the relief is exaggerated
export const CITY = [76.945, 43.245];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const turn = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
export const dist = (a, b) => Math.hypot((b[0] - a.lng) * 111320 * Math.cos(a.lat * RAD), (b[1] - a.lat) * 110540);
export const bearing = (a, b) => Math.atan2((b[0] - a.lng) * Math.cos(a.lat * RAD), b[1] - a.lat) / RAD;
export const almatyHour = (now = Date.now()) => (now / 3600000 + 5) % 24; // UTC+5 all year
export const clock = (t) => `${String(Math.floor(t)).padStart(2, "0")}:${String(Math.floor((t % 1) * 60)).padStart(2, "0")}`;

// Where the sun really is over Almaty today at this hour. Degrees.
export function sunAt(hour, date = new Date()) {
  const day = Math.floor((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - Date.UTC(date.getUTCFullYear(), 0, 0)) / 864e5);
  const b = ((day - 81) * 360) / 365 * RAD, decl = 23.45 * Math.sin(b) * RAD, eq = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const solar = hour + (4 * (CITY[0] - 75) + eq) / 60, h = (solar - 12) * 15 * RAD, lat = CITY[1] * RAD;
  const el = Math.asin(Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(h));
  const az = Math.atan2(Math.sin(h), Math.cos(h) * Math.sin(lat) - Math.tan(decl) * Math.cos(lat)) / RAD + 180;
  return { el: el / RAD, az: (az + 360) % 360, morning: solar < 12 };
}
