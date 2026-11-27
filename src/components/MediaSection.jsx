import { motion } from "framer-motion";
import ClipsDeck from "./ClipsDeck.jsx";
import { IconPlay } from "./icons.jsx";
import "./MediaSection.css";

export default function MediaSection() {
  return (
    <section className="media-section">
      <div className="wrap">
        <div className="section-head">
          <span className="section-eyebrow">En video</span>
          <h2>Lo último en video</h2>
          <p className="section-sub">Análisis, reacciones y detrás de cámaras desde el estadio.</p>
        </div>

        <motion.div
          className="video-frame"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.button
            className="play-button"
            aria-label="Reproducir video destacado"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
          >
            <IconPlay />
          </motion.button>
          <span className="video-caption">
            Análisis: qué le dejó el trade deadline a la Liga Americana
          </span>
        </motion.div>
      </div>

      <ClipsDeck />
    </section>
  );
}
