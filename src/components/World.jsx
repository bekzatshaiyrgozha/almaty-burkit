import { useEffect, useRef } from "react";
import { createEngine } from "../world/engine";

// The only bridge between React and the 3D world.
export default function World({ audio, engineRef }) {
  const mapEl = useRef(null), birdEl = useRef(null), skyEl = useRef(null);
  useEffect(() => { const e = createEngine({ mapEl: mapEl.current, birdEl: birdEl.current, skyEl: skyEl.current, audio }); engineRef.current = e; return () => { engineRef.current = null; e.destroy(); }; }, [audio, engineRef]);
  return <div className="world"><div className="map" ref={mapEl} /><canvas className="bird" ref={birdEl} /><canvas className="weather" ref={skyEl} /></div>;
}
