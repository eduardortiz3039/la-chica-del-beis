// Si existe el logo en /public/equipos/<liga>/<slug>.png se muestra; si no,
// se genera una insignia con las iniciales (color determinista por nombre).
// La lista de equipos y nombres de archivo vive en src/data/teams.js.
import { useState } from "react";
import { teams } from "../data/teams.js";

const PALETTE = ["cereza-osc", "tinta", "acento-osc", "beige-osc"];

const norm = (s) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

function findTeam(name) {
  const n = norm(name);
  return (
    teams.find((t) => norm(t.name) === n) ||
    teams.find((t) => norm(t.name).startsWith(n + " ")) ||
    null
  );
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getInitials(name) {
  const stopWords = new Set(["de", "del", "la", "los", "las", "el"]);
  const words = name.split(" ").filter((w) => !stopWords.has(w.toLowerCase()));
  const chars = (words.length ? words : name.split(" ")).slice(0, 2).map((w) => w[0]);
  return chars.join("").toUpperCase().slice(0, 2);
}

export default function TeamBadge({ name, liga }) {
  const [failed, setFailed] = useState(false);
  const team =
    teams.find((t) => (!liga || t.liga === liga) && norm(t.name) === norm(name)) ||
    findTeam(name);

  if (team && !failed) {
    return (
      <img
        className="team-badge team-badge--logo"
        src={`/equipos/${team.liga}/${team.slug}.png`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }
  const tone = PALETTE[hashString(name) % PALETTE.length];
  return (
    <span className={`team-badge team-badge--${tone}`} aria-hidden="true">
      {getInitials(name)}
    </span>
  );
}
