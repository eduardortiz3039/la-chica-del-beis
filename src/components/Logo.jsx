import logoColor from "../assets/brand/logo-color.png";
import logoReverse from "../assets/brand/logo-reverse.png";

/**
 * variant "reverse" (blanco con sombra) — para fondos de color (rojo cereza) o fondos oscuros.
 * variant "color" (rojo cereza) — para fondos claros/crema.
 * Ver manual de marca: /docs/lcb_manualGrafico.pdf, sección "Logo Color" y "Logo Escala de grises".
 */
export default function Logo({ variant = "reverse", className = "" }) {
  const src = variant === "color" ? logoColor : logoReverse;
  return (
    <img
      src={src}
      alt="La Chica del Beis"
      className={`logo-mark ${className}`}
      draggable="false"
    />
  );
}
