import { useState } from "react";
import { motion } from "framer-motion";
import { leaguePanorama } from "../data/content.js";
import TeamBadge from "./TeamBadge.jsx";
import "./LeaguePanorama.css";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

// Foto de relleno: public/media/panorama/<liga>.jpg (mlb.jpg, lmb.jpg).
// Si el archivo no existe, no se dibuja nada.
function PanoramaPhoto({ liga, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div className="panorama-photo">
      <img src={`/media/panorama/${liga}.jpg`} alt={alt} loading="lazy" onError={() => setFailed(true)} />
    </div>
  );
}

export default function LeaguePanorama() {
  return (
    <section className="panorama">
      <div className="wrap">
        <div className="section-head">
          <span className="section-eyebrow">Ahora mismo</span>
          <h2>Las tablas del día</h2>
          <p className="section-sub">Cómo va cada liga que sigo, con el dato real detrás de cada historia.</p>
        </div>

        <motion.div
          className="panorama-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {leaguePanorama.map((l) => (
            <motion.article className="panorama-card" key={l.liga} variants={item} whileHover={{ y: -6 }}>
              <span className="panorama-liga">{l.ligaLabel}</span>
              <h3>{l.heading}</h3>
              <p>{l.body}</p>
              <span className="panorama-tag">{l.tag}</span>

              {l.liga !== "lmp" && <PanoramaPhoto liga={l.liga} alt={l.heading} />}

              <div className="panorama-table-wrap">
                <div className="panorama-table-head">
                  <h4>{l.tableTitle}</h4>
                  <span>{l.tableNote}</span>
                </div>
                <table className="panorama-table">
                  <thead>
                    <tr>
                      {l.columns.map((col, i) => (
                        <th key={col} scope="col" className={i === 0 ? "col-team" : ""}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {l.rows.map((row, ri) => (
                      <tr key={ri} className={ri === 0 ? "is-leader" : ""}>
                        {row.map((cell, ci) => (
                          ci === 0
                            ? (
                              <th key={ci} scope="row">
                                <span className="team-cell">
                                  {l.columns[0] === "Equipo" && <TeamBadge name={cell} liga={l.liga} />}
                                  <span>{cell}</span>
                                </span>
                              </th>
                            )
                            : <td key={ci}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}