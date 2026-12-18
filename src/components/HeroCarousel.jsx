import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconChevronLeft, IconChevronRight } from "./icons.jsx";
import "./HeroCarousel.css";

const DURATION = 5000;

export default function HeroCarousel({ slides }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);
  const hoveringRef = useRef(false);

  function go(newIndex, dir) {
    setDirection(dir);
    setIndex((newIndex + slides.length) % slides.length);
  }

  function start() {
    stop();
    timerRef.current = setInterval(() => {
      if (!hoveringRef.current) go(index + 1, 1);
    }, DURATION);
  }
  function stop() {
    if (timerRef.current) clearInterval(timerRef.current);
  }

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const slide = slides[index];

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <section
      className="hero"
      aria-roledescription="carrusel"
      aria-label="Últimas noticias"
      onMouseEnter={() => { hoveringRef.current = true; }}
      onMouseLeave={() => { hoveringRef.current = false; }}
    >
      <div className={`hero-media hero-media--${slide.liga}`}>
        {slide.photos?.[0]?.src && (
          <img
            key={slide.id}
            className="hero-photo"
            src={slide.photos[0].src}
            alt=""
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        )}
        <div className="hero-shade" />
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={slide.id}
          className="hero-copy"
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-tag">{slide.ligaLabel}</span>
          <h1 className="hero-title">{slide.title}</h1>
          <p className="hero-excerpt">{slide.excerpt}</p>
          <div className="hero-meta">Noticias · {slide.date}</div>
        </motion.div>
      </AnimatePresence>

      <button className="hero-arrow hero-arrow--prev" onClick={() => go(index - 1, -1)} aria-label="Noticia anterior">
        <IconChevronLeft />
      </button>
      <button className="hero-arrow hero-arrow--next" onClick={() => go(index + 1, 1)} aria-label="Noticia siguiente">
        <IconChevronRight />
      </button>

      <div className="hero-dots" role="tablist" aria-label="Selecciona una noticia">
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={`hero-dot ${i === index ? "is-active" : ""}`}
            role="tab"
            aria-selected={i === index}
            aria-label={`Noticia ${i + 1}`}
            onClick={() => go(i, i > index ? 1 : -1)}
          >
            {i === index && (
              <motion.span
                className="hero-dot-fill"
                key={slide.id + "-progress"}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: DURATION / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}