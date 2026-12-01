import { act, store, toast, useStore, useText } from "../state/store";
import { MOODS, PLACES } from "../data/places";
import { shareLink } from "../lib/share";
import { Icon } from "./icons";

export function Moods() {
  const { t, i } = useText(), mood = useStore((s) => s.mood), sky = useStore((s) => s.sky);
  return (
    <aside className="glass moods" aria-label={t.moods}>
      <h2>{t.moods}</h2>
      <div className="list">{MOODS.map((m) => <button key={m.id} type="button" aria-pressed={m.id === mood} onClick={() => act.mood(m.id)}><i style={{ background: m.g }} />{m.n[i]}</button>)}</div>
      <div className="seg sky" role="group" aria-label={t.sky}>{["clear", "rain", "snow"].map((k) => <button key={k} type="button" aria-pressed={k === sky} onClick={() => act.sky(k)}>{t[k]}</button>)}</div>
    </aside>
  );
}
export default function Mix() {
  const { t, i } = useText(), mix = useStore((s) => s.mix), rows = PLACES.filter((p) => mix[p.id]);
  async function share() {
    const url = shareLink(store.get());
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: `${t.title}: ${t.sub}`, url }); } catch { /* closed by the person */ } return; }
    try { await navigator.clipboard.writeText(url); toast("copied"); } catch { toast("link", { url }); }
  }
  return (
    <aside className="glass mixer" aria-label={t.mine}>
      <h2>{t.mine}</h2>
      {rows.length === 0 && <p className="empty">{t.empty}</p>}
      {rows.map((p) => <div className="row" key={p.id}><b><Icon name={p.id} /></b><span>{p.n[i]}<small>{p.s[i]}</small></span><button type="button" className="x" aria-label={`${t.close}: ${p.n[i]}`} onClick={() => act.toggleSound(p.id)}><Icon name="close" /></button><input type="range" min="1" max="100" value={mix[p.id]} style={{ "--v": `${mix[p.id]}%` }} aria-label={`${p.n[i]}: ${t.vol}`} onChange={(e) => act.volume(p.id, +e.target.value)} /></div>)}
      {rows.length > 0 && <button type="button" className="primary share" onClick={share}>{t.share}</button>}
    </aside>
  );
}
