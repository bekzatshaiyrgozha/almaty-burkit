import { useEffect, useRef } from "react";
import { act, store, useHud, useStore, useText } from "../state/store";
import { PLACE, PLACES } from "../data/places";
import { Icon } from "./icons";

export function Target() {
  const h = useHud(), { t, i } = useText(), n = useStore((s) => s.found.length);
  if (!h.target) return n === PLACES.length ? <div className="glass target">{t.done}</div> : null;
  return <div className="glass target"><span className="needle" style={{ transform: `rotate(${h.turn}deg)` }}><Icon name="arrow" /></span><span className="visually-hidden">{t.next}: </span><span>{PLACE[h.target].n[i]}</span><em>{(h.dist / 1000).toFixed(1)} {t.km}</em></div>;
}
export function FoundCard() {
  const id = useStore((s) => s.card), { t, i } = useText();
  useEffect(() => { if (!id) return undefined; const timer = setTimeout(() => store.set((s) => (s.card === id ? { card: null } : null)), 9000); return () => clearTimeout(timer); }, [id]);
  const p = id && PLACE[id];
  return <div className={`card ${p ? "show" : ""}`} role="status">{p && <><button type="button" className="x" aria-label={t.close} onClick={() => store.set({ card: null })}><Icon name="close" /></button><b>{p.n[i]}</b><p>{p.f[i]}</p><span>{t.plus} {p.s[i]}</span></>}</div>;
}
export function Boost({ engineRef }) {
  const { t } = useText(), set = (v) => () => { if (engineRef.current?.flight) engineRef.current.flight.boost = v; };
  return <button type="button" className="glass boost" aria-label={t.boost} title={`${t.boost} (Space)`} onPointerDown={set(true)} onPointerUp={set(false)} onPointerLeave={set(false)} onPointerCancel={set(false)} onContextMenu={(e) => e.preventDefault()}><Icon name="boost" /></button>;
}
const B = ({ icon, label, children, ...p }) => <button type="button" className="glass" aria-label={label} title={label} {...p}><Icon name={icon} />{children}</button>;
function Bars({ audio }) { // shows that the sound is really playing
  const ref = useRef(null);
  useEffect(() => { let raf = 0, v = 0, at = 0; const f = (now) => { raf = requestAnimationFrame(f); if (now - at < 70 || !ref.current) return; at = now; v += (audio.level() - v) * 0.5; [...ref.current.children].forEach((e, i) => { e.style.transform = `scaleY(${Math.max(0.12, Math.min(1, v * (0.7 + 0.6 * Math.abs(Math.sin(now / 160 + i * 1.7)))))})`; }); }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, [audio]);
  return <span className="bars" ref={ref} aria-hidden="true"><i /><i /><i /><i /></span>;
}
export function Tools({ onPhoto, audio }) {
  const { t } = useText(), mode = useStore((s) => s.mode), muted = useStore((s) => s.muted), auto = useStore((s) => s.auto), n = useStore((s) => s.found.length);
  return (
    <nav className="tools" aria-label={t.help}>
      <B icon="book" label={`${t.journal}: ${n}/${PLACES.length}`} onClick={() => act.panel("journal")}><span className="count">{n}</span></B>
      <B icon="photo" label={t.photo} onClick={onPhoto} />
      {mode === "fly" && <B icon="auto" label={t.auto} aria-pressed={auto} onClick={act.auto} />}
      <B icon={muted ? "mute" : "sound"} label={muted ? t.unmute : t.mute} aria-pressed={muted} onClick={act.mute}>{!muted && <Bars audio={audio} />}</B>
      <B icon="help" label={t.help} onClick={() => act.panel("help")} />
    </nav>
  );
}
