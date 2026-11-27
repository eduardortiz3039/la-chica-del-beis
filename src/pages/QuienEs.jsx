import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useScene } from "../lib/useScene.js";
import { triggerFlash } from "../lib/effects.js";
import lcbMark from "../assets/brand/lcb-mark.png";
import "./QuienEs.css";

const stats = [
  { value: "3+", label: "ligas cubiertas cada semana" },
  { value: "Semanal", label: "contenido nuevo en video" },
  { value: "GDL", label: "con base en Jalisco" },
];

const story = [
  "Soy tapatía y el béisbol me enganchó desde las gradas.",
  "Cubro Grandes Ligas, LMB y LMP, sin tecnicismos.",
  "Cada temporada es una historia que vale la pena contar.",
];

function StoryScene() {
  const ref = useRef(null);
  useScene(ref, { mode: "pin" });
  return (
    <section className="story" ref={ref} aria-label="Mi historia">
      <div className="story-stage">
        <img className="story-media" src="/media/fotos/chica-del-beis-historia.jpg" alt="La Chica del Beis en el estadio" />
        <div className="story-copy">
          {story.map((line, i) => (
            <p key={line} className="story-line" style={{ "--a": 0.1 + i * 0.22 }}>{line}</p>
          ))}
          <Link
            to="/contacto"
            className="btn btn-cereza story-cta"
            style={{ "--a": 0.78 }}
            onClick={triggerFlash}
          >
            Escríbeme
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function QuienEs() {
  return (
    <>
      <section className="about-hero">
        <img src={lcbMark} alt="" aria-hidden="true" className="about-hero-mark" />
        <div className="wrap about-hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-eyebrow section-eyebrow--light">Quién es</span>
            <h1>La Chica del Beis</h1>
            <p>
              Soy tapatía, de Guadalajara, Jalisco, y el béisbol se volvió mi manera de contar
              historias: de las Grandes Ligas a la Liga Mexicana de Béisbol, pasando por la Liga
              Mexicana del Pacífico y lo que se mueve en República Dominicana.
            </p>
          </motion.div>
        </div>
      </section>

      <StoryScene />

      <section className="about-body">
        <div className="wrap about-body-grid">
          <motion.div
            className="about-media"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            <img src="/media/fotos/chica-del-beis-retrato.jpg" alt="Retrato de La Chica del Beis" loading="lazy" />
          </motion.div>

          <div className="about-copy">
            <p>
              Aquí encuentras noticias explicadas sin tecnicismos, análisis de temporada, cobertura
              de playoffs y todo lo que pasa fuera del diamante — porque el béisbol también se vive
              en las redes.
            </p>
            <p>
              Desde la carrera por octubre en las Grandes Ligas hasta la Serie del Rey en la LMB y el
              arranque del invierno en la LMP, mi trabajo es traducir cada temporada a algo que se
              disfrute igual si llevas años siguiendo el béisbol o si apenas te está enganchando.
            </p>

            <motion.div
              className="about-stats"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.4 }}
                >
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
