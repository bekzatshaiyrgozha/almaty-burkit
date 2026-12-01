import { useMemo } from "react";
import { act, useHud, useStore, useText } from "../state/store";
import { PLACES } from "../data/places";
import { clock } from "../lib/geo";
import { dayGradient } from "../world/light";

function Hud() {
  const h = useHud(), n = useStore((s) => s.found.length), { t } = useText();
  return <dl className="hud"><div><dt>{t.alt}</dt><dd>{h.alt} {t.m}</dd></div><div className="wide"><dt>{t.speed}</dt><dd>{h.speed} {t.kmh}</dd></div><div><dt>{t.found}</dt><dd>{n}/{PLACES.length}</dd></div></dl>;
}
export default function Dock() {
  const time = useStore((s) => s.time), follow = useStore((s) => s.followClock), mode = useStore((s) => s.mode), { t } = useText(), day = useMemo(() => dayGradient(), []);
  return (
    <div className={`glass dock ${mode}`}>
      <output className="clock">{clock(time)}</output>
      <input type="range" className="time" min="0" max="23.95" step="0.05" value={time} style={{ "--day": day }} aria-label={t.time} aria-valuetext={clock(time)} onChange={(e) => act.time(+e.target.value)} />
      <button type="button" className="primary" aria-pressed={follow} onClick={act.now}>{t.now}</button>
      {mode === "fly" && <Hud />}
    </div>
  );
}
