import TeamBadge from "./TeamBadge.jsx";
import { marqueeTeams } from "../data/content.js";
import "./TeamsMarquee.css";

export default function TeamsMarquee() {
  // Se duplica la lista una vez: la animación recorre el primer juego
  // completo y, justo cuando termina, empieza el segundo juego idéntico
  // — por eso el loop no se nota, se ve como una cinta infinita.
  const items = [...marqueeTeams, ...marqueeTeams];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((name, i) => (
          <span className="marquee-item" key={`${name}-${i}`}>
            <TeamBadge name={name} />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
