import { act, useStore, useText } from "../state/store";
import { PLACES } from "../data/places";
import { Langs } from "./Top";

export default function Intro({ audio }) {
  const { t } = useText(), ready = useStore((s) => s.ready), error = useStore((s) => s.error), n = useStore((s) => s.found.length), friend = useStore((s) => s.fromFriend);
  const start = async () => { const on = audio.start(); act.start(); await on; setTimeout(audio.overture, 250); };
  return (
    <main className="intro">
      <Langs />
      <div>
        <h1>{t.title}<small>{t.sub}</small></h1>
        {error ? <><p>{error === "gl" ? t.noGl : t.noMap}</p>{error === "map" && <button type="button" className="primary big" onClick={() => location.reload()}>{t.retry}</button>}</> : <>
          <p>{friend ? t.gotMix : t.intro}</p>
          <button type="button" className="primary big" disabled={!ready} onClick={start}>{!ready ? `${t.loading}…` : n ? `${t.cont} (${n}/${PLACES.length})` : t.start}</button>
          <span className="hint">{t.phones}</span></>}
      </div>
    </main>
  );
}
