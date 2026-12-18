import { useMemo, useRef } from "react";
import HeroCarousel from "./HeroCarousel.jsx";
import { useScene } from "../lib/useScene.js";
import { TIER } from "../lib/quality.js";
import { news, clips } from "../data/content.js";
import { useInstagram, igCode } from "../lib/useInstagram.js";
import "./HeroTunnel.css";

const TYPE_LABEL = { mlb: "MLB", lmb: "LMB", lmp: "LMP", clip: "VIDEO", cta: "LCB" };

// 12 tarjetas (8 en calidad baja): noticias y videos intercalados, y al final
// una invitación a colaborar.
function buildCards(limit) {
  const n = news.map((x) => ({ id: x.id, type: x.liga, title: x.title, meta: x.date, img: x.photos?.[0]?.src }));
  const c = clips.map((x) => ({ id: `clip-${x.id}`, type: "clip", title: x.title, meta: "Video", code: igCode(x.ig), local: `/media/clips/${x.id}.jpg` }));
  const out = [];
  for (let i = 0; i < Math.max(n.length, c.length); i++) {
    if (n[i]) out.push(n[i]);
    if (c[i]) out.push(c[i]);
  }
  out.push({ id: "cta", type: "cta", title: "Tu marca aquí", meta: "Hablemos" });
  return out.slice(0, limit);
}

const Z_START = -4200;
const Z_GAP = 480;

export default function HeroTunnel({ slides }) {
  const ref = useRef(null);
  const heroRef = useRef(null);
  const passed = useRef(false);

  // Cuando el hero ya se fue al fondo del túnel lo desactivamos del todo
  // (solo se toca el DOM al cruzar el umbral, no en cada cuadro).
  useScene(ref, {
    mode: "pin",
    onProgress: (p) => {
      const gone = p > 0.34;
      if (gone !== passed.current && heroRef.current) {
        passed.current = gone;
        heroRef.current.classList.toggle("is-gone", gone);
      }
    },
  });

  const limit = TIER === "low" ? 8 : 12;
  const cards = useMemo(() => buildCards(limit), [limit]);
  const rings = TIER === "low" ? 0 : 9;
  const ig = useInstagram();

  return (
    <section className="ht" ref={ref} id="inicio" aria-label="Últimas noticias de béisbol">
      <div className="ht-stage">
        {/* Túnel: ya está esperando detrás del hero */}
        <div className="ht-tunnel" aria-hidden="true">
          <div className="ht-glow" />
          <div className="ht-world">
            {Array.from({ length: rings }).map((_, j) => (
              <span className="ht-ring" key={j} style={{ "--z0": -8800 + j * 1100 }} />
            ))}
            {cards.map((c, i) => {
              const angle = i * 2.4;
              const radius = i === 0 ? 0 : 150 + (i % 4) * 55;
              return (
                <article
                  className={`tn-card tn-card--${c.type}`}
                  key={c.id}
                  style={{
                    "--z0": Z_START - i * Z_GAP,
                    "--x": Math.round(Math.cos(angle) * radius),
                    "--y": Math.round(Math.sin(angle) * radius * 0.65),
                    "--r": `${((i * 37) % 13) - 6}deg`,
                  }}
                >
                  <div className="tn-photo">
                    <span>{TYPE_LABEL[c.type]}</span>
                    {(c.img || ig[c.code]?.cover || c.local) && (
                      <img
                        src={c.img || ig[c.code]?.cover || c.local}
                        alt=""
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                      />
                    )}
                  </div>
                  <div className="tn-caption">
                    <strong>{c.title}</strong>
                    <small>{c.meta}</small>
                  </div>
                </article>
              );
            })}
          </div>
          <h2 className="ht-title">Lo que se juega ahora</h2>
        </div>

        {/* Hero: se encoge en una polaroid y se va al fondo */}
        <div className="ht-hero" ref={heroRef}>
          <div className="ht-polaroid">
            <HeroCarousel slides={slides} />
            <span className="ht-polaroid-label">La foto que nos tomó el béisbol</span>
          </div>
        </div>

        <div className="ht-hint" aria-hidden="true">
          <span>Desliza</span>
          <i />
        </div>

        {/* Empalme: al final el fondo se pinta del color de la siguiente sección */
        }
        <div className="ht-fade" aria-hidden="true" />
      </div>
    </section>
  );
}