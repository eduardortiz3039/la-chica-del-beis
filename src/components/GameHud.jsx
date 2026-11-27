import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import { subscribeFrame } from "../lib/scrollEngine.js";
import { getState, subscribe, noteScroll, notePage, xpOf, levelOf } from "../lib/game.js";
import "./GameHud.css";

export default function GameHud() {
  const s = useSyncExternalStore(subscribe, getState);
  const { pathname } = useLocation();
  const lvl = levelOf(xpOf(s));
  const prev = useRef(lvl.idx);
  const [toast, setToast] = useState(null);

  useEffect(() => { notePage(pathname); }, [pathname]);

  useEffect(() => subscribeFrame(({ doc }) => noteScroll(doc)), []);

  useEffect(() => {
    if (lvl.idx > prev.current) {
      setToast(lvl.name);
      const t = setTimeout(() => setToast(null), 2600);
      prev.current = lvl.idx;
      return () => clearTimeout(t);
    }
    prev.current = lvl.idx;
    return undefined;
  }, [lvl.idx, lvl.name]);

  return (
    <>
      <div className="hud" role="status" aria-label={`Nivel: ${lvl.name}`}>
        <span className="hud-name">{lvl.name}</span>
        <span className="hud-bar"><i style={{ transform: `scaleX(${lvl.pct})` }} /></span>
      </div>
      {toast && <div className="hud-toast" role="alert">¡Subiste de nivel! {toast}</div>}
    </>
  );
}
