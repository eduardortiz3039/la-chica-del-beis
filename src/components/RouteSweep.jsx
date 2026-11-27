import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { REDUCED } from "../lib/quality.js";
import lcbMark from "../assets/brand/lcb-mark.png";
import "./RouteSweep.css";

// Barrido de marca al saltar entre secciones del menú (sin flash).
export default function RouteSweep() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!REDUCED) setN((v) => v + 1);
  }, [pathname]);

  return n ? (
    <div key={n} className="sweep" aria-hidden="true">
      <img src={lcbMark} alt="" />
    </div>
  ) : null;
}
