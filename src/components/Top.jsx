import { act, useStore, useText } from "../state/store";
import { LANGS } from "../data/i18n";

export function Langs() {
  const lang = useStore((s) => s.lang), { t } = useText();
  return <div className="seg glass langs" role="group" aria-label={t.lang}>{Object.entries(LANGS).map(([id, label]) => <button key={id} type="button" lang={id} aria-pressed={id === lang} onClick={() => act.lang(id)}>{label}</button>)}</div>;
}
export function Live() {
  const live = useStore((s) => s.live), { t } = useText(); if (!live) return null;
  const c = live.pm > 55 ? "#ff6b57" : live.pm > 35 ? "#ffb13d" : live.pm > 12 ? "#ffe066" : "#5fe6b4";
  return <div className="glass live">{live.temp !== null && <span title={t.temp}>{live.temp > 0.5 ? "+" : ""}{Math.round(live.temp)}°C</span>}{live.pm !== null && <span title={t.air}><i style={{ background: c }} />PM2.5 {Math.round(live.pm)}</span>}</div>;
}
export default function Top() {
  const mode = useStore((s) => s.mode), { t } = useText();
  return (
    <header className="top">
      <h1>{t.title}<small>{t.sub}</small></h1>
      <div className="seg glass modes" role="group" aria-label={t.mode}>{["fly", "mix"].map((m) => <button key={m} type="button" aria-pressed={m === mode} onClick={() => act.mode(m)}>{t[m]}</button>)}</div>
      <div className="right"><Live /><Langs /></div>
    </header>
  );
}
