import { useEffect, useRef, useState } from "react";
import { award, hud, store, useStore, useText } from "./state/store";
import { PLACE } from "./data/places";
import { LANG_IDS, TEXT } from "./data/i18n";
import { createAudio } from "./audio/mixer";
import { loadLive } from "./lib/live";
import { makePostcard } from "./lib/postcard";
import World from "./components/World";
import Intro from "./components/Intro";
import Top from "./components/Top";
import Dock from "./components/Dock";
import { Boost, FoundCard, Target, Tools } from "./components/Fly";
import Mix, { Moods } from "./components/Mix";
import Dialogs, { Toast } from "./components/Dialogs";

export default function App() {
  const [audio] = useState(createAudio), engineRef = useRef(null), busy = useRef(false);
  const phase = useStore((s) => s.phase), mode = useStore((s) => s.mode), error = useStore((s) => s.error), lang = useStore((s) => s.lang), { t } = useText();

  useEffect(() => { document.documentElement.lang = lang; document.title = `${t.title}: ${t.sub}`; }, [lang, t]);
  useEffect(() => { // live weather, again every 15 minutes
    let gone = false; const load = () => loadLive().then((live) => { if (gone || !live) return; store.set((s) => ({ live, ...(s.followClock ? { sky: live.sky } : {}) })); });
    load(); const timer = setInterval(load, 15 * 60000); return () => { gone = true; clearInterval(timer); };
  }, []);
  useEffect(() => { // a phone may put the sound to sleep: wake it up with the next touch
    if (phase !== "play") return undefined; const wake = () => { if (audio.state !== "running") audio.start(); }; window.addEventListener("pointerdown", wake); window.addEventListener("keydown", wake); return () => { window.removeEventListener("pointerdown", wake); window.removeEventListener("keydown", wake); };
  }, [phase, audio]);

  async function photo() {
    if (busy.current || !engineRef.current) return; busy.current = true;
    try { const s = store.get(), shot = await engineRef.current.capture(), x = TEXT[s.lang], h = hud.get(), place = s.mode === "fly" && h.target && h.dist < 2500 ? PLACE[h.target].n[LANG_IDS.indexOf(s.lang)] : ""; store.set({ postcard: await makePostcard(shot, { title: x.title, sub: x.sub, time: s.time, live: s.followClock ? s.live : null, place }), panel: "postcard" }); award("photo"); }
    catch (e) { console.error(e); } finally { busy.current = false; }
  }
  return (
    <div className={`app ${phase} ${mode}`}>
      <World audio={audio} engineRef={engineRef} />
      {phase === "intro" || error ? <Intro audio={audio} /> : <>
        <Top />
        {mode === "fly" ? <><Target /><FoundCard /><Boost engineRef={engineRef} /></> : <><Moods /><Mix /></>}
        <Tools onPhoto={photo} audio={audio} /><Dock /><Toast /><Dialogs />
      </>}
    </div>
  );
}
