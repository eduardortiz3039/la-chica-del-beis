import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useScene } from "../lib/useScene.js";
import { triggerFlash } from "../lib/effects.js";
import { noteClip } from "../lib/game.js";
import { clips } from "../data/content.js";
import { useInstagram, igCode } from "../lib/useInstagram.js";
import { IconPlay, IconChevronLeft, IconChevronRight, IconClose } from "./icons.jsx";
import "./ClipsDeck.css";

function ClipModal({ index, dir, onClose, onNav }) {
  const clip = clips[index];
  const closeRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNav]);

  return (
    <motion.div
      className="clipmodal"
      role="dialog"
      aria-modal="true"
      aria-label={clip.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <button className="clipmodal-close" ref={closeRef} onClick={onClose} aria-label="Cerrar">
        <IconClose />
      </button>

      <div className="clipmodal-body" onClick={(e) => e.stopPropagation()}>
        <button className="clipmodal-nav" onClick={() => onNav(-1)} aria-label="Clip anterior">
          <IconChevronLeft />
        </button>

        {/* Se cambia de clip sin cerrar el visor */}
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={clip.id}
            className="clipmodal-card"
            custom={dir}
            initial={{ opacity: 0, x: dir * 60, rotate: dir * 4 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: dir * -60, rotate: dir * -4 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={`clipmodal-video deck-bg--${clip.id}`}>
              <iframe
                key={clip.id}
                className="clipmodal-embed"
                src={`https://www.instagram.com/${clip.ig}/embed`}
                title={clip.title}
                loading="lazy"
                allowFullScreen
                allow="autoplay; encrypted-media; fullscreen"
              />
            </div>
            <div className="clipmodal-info">
              <span className="clipmodal-count">{index + 1} / {clips.length}</span>
              <h3>{clip.title}</h3>
              <a
                className="btn btn-outline-light"
                href={`https://www.instagram.com/${clip.ig}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Verlo en Instagram
              </a>
              <Link to="/contacto" className="btn btn-cereza" onClick={onClose}>
                Colaboremos
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <button className="clipmodal-nav" onClick={() => onNav(1)} aria-label="Clip siguiente">
          <IconChevronRight />
        </button>
      </div>
    </motion.div>
  );
}

export default function ClipsDeck() {
  const ref = useRef(null);
  const [open, setOpen] = useState(null);
  const [dir, setDir] = useState(1);
  useScene(ref, { mode: "pin" });

  const openClip = (i) => {
    setDir(1);
    setOpen(i);
    triggerFlash(); // flash de cámara: es video
    noteClip(clips[i].id);
  };
  const nav = useCallback((d) => {
    setDir(d);
    setOpen((cur) => {
      if (cur === null) return cur;
      const next = (cur + d + clips.length) % clips.length;
      noteClip(clips[next].id);
      return next;
    });
  }, []);
  const close = useCallback(() => setOpen(null), []);

  const mid = (clips.length - 1) / 2;
  const ig = useInstagram();

  return (
    <section className="deck" ref={ref} aria-label="Clips en video">
      <div className="deck-stage">
        <h3 className="deck-title">Saca tu carta</h3>
        <p className="deck-hint">Toca un clip para verlo a pantalla completa</p>

        <div className="deck-hand">
          {clips.map((clip, i) => {
            const t = i - mid;
            return (
              <button
                key={clip.id}
                className={`deck-card deck-bg--${clip.id}`}
                style={{ "--t": t, zIndex: 10 - Math.round(Math.abs(t)) }}
                onClick={() => openClip(i)}
                aria-label={`Ver: ${clip.title}`}
              >
                <img
                  className="deck-cover"
                  src={ig[igCode(clip.ig)]?.cover || `/media/clips/${clip.id}.jpg`}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
                <span className="deck-play"><IconPlay /></span>
                <span className="deck-cap">{clip.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <ClipModal index={open} dir={dir} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </section>
  );
}