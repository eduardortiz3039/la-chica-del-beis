import { useState } from "react";
import "./Photo.css";

// Muestra la foto; si el archivo aún no existe, muestra un bloque de color de
// la liga (así el sitio se ve bien mientras subes las fotos).
export default function Photo({ src, alt, liga = "mlb", className = "", ...rest }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <div className={`photo-fallback photo-fallback--${liga} ${className}`} role="img" aria-label={alt} />;
  }
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} {...rest} />;
}
