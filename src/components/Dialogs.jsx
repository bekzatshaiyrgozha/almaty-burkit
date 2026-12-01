import { useEffect, useRef, useState } from "react";
import { act, store, useStore, useText } from "../state/store";
import { BADGES, PLACES } from "../data/places";
import { Icon } from "./icons";

function Dialog({ title, onClose, children, wide }) {
  const ref = useRef(null), { t } = useText();
  useEffect(() => { const el = ref.current, back = document.activeElement; el.showModal(); return () => { el.close(); back?.focus?.(); }; }, []);
  return <dialog ref={ref} className={`dialog ${wide ? "wide" : ""}`} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => e.target === ref.current && onClose()}><div className="inside"><header><h2>{title}</h2><button type="button" className="x" aria-label={t.close} onClick={onClose}><Icon name="close" /></button></header>{children}</div></dialog>;
}
function Journal() {
  const { t, i } = useText(), found = useStore((s) => s.found), badges = useStore((s) => s.badges), [ask, setAsk] = useState(false);
  return (
    <Dialog wide title={t.journal} onClose={() => act.panel(null)}>
      <h3>{t.places} {found.length}/{PLACES.length}</h3>
      <ul className="places">{PLACES.map((p) => { const ok = found.includes(p.id); return <li key={p.id} className={ok ? "ok" : ""}><b><Icon name={ok ? p.id : "lock"} /></b><div><strong>{p.n[i]}</strong><span>{ok ? p.f[i] : t.hidden}</span></div><button type="button" onClick={() => act.goal(p.id)}>{t.flyThere}</button></li>; })}</ul>
      <h3>{t.badges} {badges.length}/{BADGES.length}</h3>
      <ul className="badges">{BADGES.map((b) => <li key={b.id} className={badges.includes(b.id) ? "ok" : ""}><b><Icon name="star" /></b><div><strong>{b.n[i]}</strong><span>{b.d[i]}</span></div></li>)}</ul>
      {(found.length > 0 || badges.length > 0) && <div className="reset">{ask ? <><span>{t.resetAsk}</span><button type="button" onClick={act.reset}>{t.yes}</button><button type="button" onClick={() => setAsk(false)}>{t.no}</button></> : <button type="button" onClick={() => setAsk(true)}>{t.reset}</button>}</div>}
    </Dialog>
  );
}
function Help() {
  const { t } = useText();
  return <Dialog title={t.help} onClose={() => act.panel(null)}><dl className="helps">{["h1", "h2", "h3", "h4"].map((k) => <div key={k}><dt>{t[k]}</dt><dd>{t[`${k}t`]}</dd></div>)}</dl></Dialog>;
}
function Postcard() {
  const { t } = useText(), url = useStore((s) => s.postcard), close = () => store.set({ panel: null, postcard: null });
  return <Dialog wide title={t.photo} onClose={close}><img className="postcard" src={url} alt={`${t.title}, ${t.sub}`} /><a className="primary" href={url} download="almaty-burkit.jpg">{t.save}</a></Dialog>;
}
export default function Dialogs() {
  const panel = useStore((s) => s.panel), url = useStore((s) => s.postcard);
  if (panel === "journal") return <Journal />; if (panel === "help") return <Help />; if (panel === "postcard" && url) return <Postcard />; return null;
}
export function Toast() {
  const toast = useStore((s) => s.toast), { t, i } = useText();
  useEffect(() => { if (!toast) return undefined; const timer = setTimeout(() => store.set((s) => (s.toast?.id === toast.id ? { toast: null } : null)), toast.kind === "link" ? 30000 : 5000); return () => clearTimeout(timer); }, [toast]);
  return <div className="toasts" role="status">{toast && <div className="glass toast" key={toast.id}>{toast.kind === "locked" && <><Icon name="lock" /><span>{t.locked}</span><button type="button" onClick={() => act.goal(toast.place)}>{t.flyThere}</button></>}{toast.kind === "badge" && <><Icon name="star" /><span>{t.newBadge} <b>{BADGES.find((b) => b.id === toast.badge).n[i]}</b></span></>}{toast.kind === "copied" && <span>{t.copied}</span>}{toast.kind === "link" && <label>{t.copyThis}<input readOnly value={toast.url} onFocus={(e) => e.target.select()} /></label>}</div>}</div>;
}
