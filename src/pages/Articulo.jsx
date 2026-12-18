import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { news } from "../data/content.js";
import Photo from "../components/Photo.jsx";
import { IconClose, IconChevronLeft, IconChevronRight, IconArrowUpRight } from "../components/icons.jsx";
import "./Articulo.css";

function Lightbox({ photos, index, liga, onClose, onNav }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [onClose, onNav]);
  const p = photos[index];
  return (
    <motion.div className="lb" role="dialog" aria-modal="true" aria-label={p.alt}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button className="lb-btn lb-close" onClick={onClose} aria-label="Cerrar"><IconClose /></button>
      {photos.length > 1 && (
        <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1); }} aria-label="Foto anterior"><IconChevronLeft /></button>
      )}
      <figure className="lb-fig" onClick={(e) => e.stopPropagation()}>
        <Photo src={p.src} alt={p.alt} liga={liga} className="lb-img" />
        <figcaption>{p.alt}{p.credit ? ` · ${p.credit}` : ""}</figcaption>
      </figure>
      {photos.length > 1 && (
        <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); onNav(1); }} aria-label="Foto siguiente"><IconChevronRight /></button>
      )}
    </motion.div>
  );
}

export default function Articulo() {
  const { id } = useParams();
  const n = news.find((x) => x.id === id);
  const [open, setOpen] = useState(null);
  const count = n ? n.photos.length : 0;
  const nav = useCallback((d) => setOpen((c) => (c === null ? c : (c + d + count) % count)), [count]);
  const close = useCallback(() => setOpen(null), []);

  if (!n) {
    return (
      <section className="articulo">
        <div className="wrap articulo-wrap">
          <h1>No encontramos esa noticia</h1>
          <Link to="/noticias" className="btn btn-cereza">Ver todas las noticias</Link>
        </div>
      </section>
    );
  }
  const more = news.filter((x) => x.id !== n.id).slice(0, 3);
  const [cover, ...rest] = n.photos;

  return (
    <article className="articulo">
      <div className="wrap articulo-wrap">
        <Link to="/noticias" className="articulo-back"><IconChevronLeft /> Todas las noticias</Link>
        <span className={`noticia-tag noticia-tag--${n.liga}`}>{n.ligaLabel}</span>
        <h1>{n.title}</h1>
        <p className="articulo-lead">{n.excerpt}</p>
        <div className="articulo-meta">{n.date}</div>

        {cover && (
          <button className="articulo-cover" onClick={() => setOpen(0)} aria-label="Ampliar foto">
            <Photo src={cover.src} alt={cover.alt} liga={n.liga} />
            <span className="articulo-credit">{cover.credit}</span>
          </button>
        )}

        {n.video && (
          <div className="articulo-video">
            <iframe src={`https://www.instagram.com/${n.video}/embed`} title={n.title} loading="lazy" allowFullScreen />
          </div>
        )}

        <div className="articulo-body">
          {n.body.map((t, i) => <p key={i}>{t}</p>)}
        </div>

        {rest.length > 0 && (
          <div className="articulo-gallery" data-count={rest.length}>
            {rest.map((p, i) => (
              <button key={p.src} onClick={() => setOpen(i + 1)} aria-label={`Ampliar: ${p.alt}`}>
                <Photo src={p.src} alt={p.alt} liga={n.liga} />
              </button>
            ))}
          </div>
        )}

        {n.source && (
          <p className="articulo-source">
            Fuente de los datos:{" "}
            <a href={n.source.url} target="_blank" rel="noopener noreferrer">{n.source.name} <IconArrowUpRight /></a>
          </p>
        )}

        <h2 className="articulo-more-title">Sigue leyendo</h2>
        <div className="articulo-more">
          {more.map((m) => (
            <Link key={m.id} to={`/noticias/${m.id}`} className="articulo-more-card">
              <span className={`noticia-tag noticia-tag--${m.liga}`}>{m.ligaLabel}</span>
              <strong>{m.title}</strong>
              <span>{m.date}</span>
            </Link>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox photos={n.photos} index={open} liga={n.liga} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </article>
  );
}
