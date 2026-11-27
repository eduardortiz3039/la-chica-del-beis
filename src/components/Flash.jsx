import { useEffect, useState } from "react";
import { REDUCED } from "../lib/quality.js";
import "./Flash.css";

// Flash de cámara: solo para foto y video.
export default function Flash() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (REDUCED) return undefined;
    const on = () => setN((v) => v + 1);
    window.addEventListener("lcb:flash", on);
    return () => window.removeEventListener("lcb:flash", on);
  }, []);
  return n ? <div key={n} className="flash" aria-hidden="true" /> : null;
}
