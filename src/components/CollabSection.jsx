import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useScene } from "../lib/useScene.js";
import { TIER, FINE_POINTER } from "../lib/quality.js";
import { IconArrowUpRight } from "./icons.jsx";
import { collabs } from "../data/content.js";
import "./CollabSection.css";

const HOLO = TIER === "high" && FINE_POINTER;

function HandCard({ c, t }) {
  const [flipped, setFlipped] = useState(false);

  const onMove = (e) => {
    if (!HOLO) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty("--mx", `${x * 100}%`);
    e.currentTarget.style.setProperty("--my", `${y * 100}%`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    e.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
  };
  const onLeave = (e) => {
    ["--rx", "--ry"].forEach((k) => e.currentTarget.style.removeProperty(k));
  };

  return (
    <div className="hc" style={{ "--t": t }}>
      <button
        className={`hc-card ${flipped ? "is-flipped" : ""} ${c.isCta ? "hc-card--cta" : ""} ${HOLO ? "has-holo" : ""}`}
        onClick={() => setFlipped((v) => !v)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        aria-pressed={flipped}
        aria-label={`${c.brand}: ${flipped ? "ver frente" : "voltear carta"}`}
      >
        <span className="hc-face hc-front">
          {!c.isCta && <span className="collab-tag">Contenido pagado</span>}
          <h3>{c.brand}</h3>
          <span className="hc-flip">Toca para voltear</span>
          {HOLO && <i className="hc-holo" />}
        </span>
        <span className="hc-face hc-back">
          <p>{c.body}</p>
        </span>
      </button>
      {c.isCta ? (
        <Link to="/contacto" className="collab-link">Hablemos <IconArrowUpRight /></Link>
      ) : (
        <a href="#" className="collab-link">Ver el video <IconArrowUpRight /></a>
      )}
    </div>
  );
}

export default function CollabSection() {
  const ref = useRef(null);
  useScene(ref, { mode: "pass" });
  const mid = (collabs.length - 1) / 2;

  return (
    <section className="collabs" ref={ref}>
      <div className="wrap">
        <div className="section-head section-head--light">
          <span className="section-eyebrow section-eyebrow--light">Con marcas</span>
          <h2>Colaboraciones</h2>
          <p className="section-sub section-sub--light">Contenido hecho junto a marcas que también le entran al béisbol.</p>
        </div>

        <div className="hand">
          {collabs.map((c, i) => (
            <HandCard key={c.id} c={c} t={i - mid} />
          ))}
        </div>
      </div>
    </section>
  );
}
