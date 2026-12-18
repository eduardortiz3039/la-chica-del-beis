import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { news } from "../data/content.js";
import Photo from "../components/Photo.jsx";
import "./Noticias.css";

const filters = [
  { id: "todas", label: "Todas" },
  { id: "mlb", label: "Grandes Ligas" },
  { id: "lmb", label: "LMB" },
  { id: "lmp", label: "LMP" },
];

const fmt = (iso) =>
  new Date(iso).toLocaleDateString("es-MX", { day: "numeric", month: "short" });

export default function Noticias() {
  const [active, setActive] = useState("todas");
  const [auto, setAuto] = useState([]);

  // Titulares automáticos (función /api/noticias en Vercel). Si no está
  // disponible (por ejemplo en tu computadora), simplemente no se muestran.
  useEffect(() => {
    let alive = true;
    fetch("/api/noticias")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (alive && d && Array.isArray(d.items)) setAuto(d.items); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const items = useMemo(
    () => (active === "todas" ? news : news.filter((n) => n.liga === active)),
    [active]
  );

  const autoItems = useMemo(
    () => (active === "todas" ? auto : auto.filter((a) => a.liga === active)).slice(0, 8),
    [active, auto]
  );

  return (
    <section className="noticias-page">
      <div className="wrap">
        <div className="section-head">
          <span className="section-eyebrow">Noticias</span>
          <h2>Todo lo que se mueve en el béisbol</h2>
          <p className="section-sub">Grandes Ligas, Liga Mexicana de Béisbol y Liga Mexicana del Pacífico, explicado sin tecnicismos.</p>
        </div>

        <div className="noticias-filters" role="tablist" aria-label="Filtrar por liga">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={active === f.id}
              className={`filter-chip ${active === f.id ? "is-active" : ""}`}
              onClick={() => setActive(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="noticias-grid">
          <AnimatePresence mode="popLayout">
            {items.map((n) => (
              <motion.article
                layout
                key={n.id}
                className="noticia-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
              >
                <Link to={`/noticias/${n.id}`} className="noticia-link">
                  <div className="noticia-cover">
                    <Photo src={n.photos?.[0]?.src} alt={n.photos?.[0]?.alt || n.title} liga={n.liga} />
                  </div>
                  <div className="noticia-body">
                    <span className={`noticia-tag noticia-tag--${n.liga}`}>{n.ligaLabel}</span>
                    <h3>{n.title}</h3>
                    <p>{n.excerpt}</p>
                    <span className="noticia-date">{n.date}</span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {autoItems.length > 0 && (
          <div className="auto">
            <h2 className="auto-title">Al momento</h2>
            <p className="auto-sub">Titulares que se actualizan solos desde medios de béisbol. Al abrirlos vas a la nota original.</p>
            <ul className="auto-list">
              {autoItems.map((a) => (
                <li key={a.url}>
                  <a href={a.url} target="_blank" rel="noopener noreferrer">
                    <span className={`noticia-tag noticia-tag--${a.liga}`}>{a.ligaLabel}</span>
                    <strong>{a.title}</strong>
                    <span className="auto-src">{a.source} · {fmt(a.date)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
