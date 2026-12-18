import { useState } from "react";
import { motion } from "framer-motion";
import ClipsDeck from "./ClipsDeck.jsx";
import { IconPlay } from "./icons.jsx";
import { featuredVideo as fv } from "../data/content.js";
import { useInstagram, igCode } from "../lib/useInstagram.js";
import "./MediaSection.css";

const appear = {
  initial: { opacity: 0, scale: 0.94, y: 40 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

function FeaturedYoutube() {
  const [on, setOn] = useState(false);
  return (
    <motion.div className="video-frame" {...appear}>
      {on ? (
        <iframe
          className="video-embed"
          src={`https://www.youtube-nocookie.com/embed/${fv.youtube}?autoplay=1&rel=0`}
          title={fv.title}
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
        />
      ) : (
        <>
          <img className="video-cover" src={`https://i.ytimg.com/vi/${fv.youtube}/hqdefault.jpg`} alt="" loading="lazy" />
          <motion.button className="play-button" aria-label={`Reproducir: ${fv.title}`} onClick={() => setOn(true)} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.96 }}>
            <IconPlay />
          </motion.button>
          <span className="video-caption">{fv.title}</span>
        </>
      )}
    </motion.div>
  );
}

function FeaturedInstagram() {
  const [on, setOn] = useState(false);
  const ig = useInstagram();
  const cover = ig[igCode(fv.ig)]?.cover;
  return (
    <motion.div className="video-ig" {...appear}>
      <div className="video-ig-media">
        {on ? (
          <iframe
            className="video-ig-embed"
            src={`https://www.instagram.com/${fv.ig}/embed`}
            title={fv.title}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
          />
        ) : (
          <button className="video-ig-poster" onClick={() => setOn(true)} aria-label={`Reproducir: ${fv.title}`}>
            <img src={cover || "/media/clips/destacado.jpg"} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <span className="play-button play-button--static"><IconPlay /></span>
          </button>
        )}
      </div>
      <div className="video-ig-text">
        <span className="section-eyebrow">Video principal</span>
        <h3>{fv.title}</h3>
        {fv.blurb && <p>{fv.blurb}</p>}
        <a className="btn btn-cereza" href={`https://www.instagram.com/${fv.ig}/`} target="_blank" rel="noopener noreferrer">
          Verlo en Instagram
        </a>
      </div>
    </motion.div>
  );
}

export default function MediaSection() {
  return (
    <section className="media-section">
      <div className="wrap">
        <div className="section-head">
          <span className="section-eyebrow">En video</span>
          <h2>Lo último en video</h2>
          <p className="section-sub">Análisis, reacciones y detrás de cámaras desde el estadio.</p>
        </div>
        {fv.youtube ? <FeaturedYoutube /> : <FeaturedInstagram />}
      </div>
      <ClipsDeck />
    </section>
  );
}