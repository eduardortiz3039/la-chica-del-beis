// Calidad adaptable: decide cuántos efectos pesados se activan según el
// dispositivo. Android entra en calidad "baja" (menos tarjetas en el túnel,
// sin anillos ni brillo holográfico). Con ?calidad=alta al final de la
// dirección (antes del #) se fuerza la versión completa; ?calidad=baja la
// versión ligera. Ej: https://tusitio.com/?calidad=alta
const w = typeof window !== "undefined" ? window : null;

const qs = w ? new URLSearchParams(w.location.search) : new URLSearchParams();
const forced = qs.get("calidad");
const ua = w ? w.navigator.userAgent : "";
const lowMem = w && w.navigator.deviceMemory && w.navigator.deviceMemory <= 4;
const saveData = w && w.navigator.connection && w.navigator.connection.saveData;

export const REDUCED = !!(w && w.matchMedia("(prefers-reduced-motion: reduce)").matches);
export const FINE_POINTER = !!(w && w.matchMedia("(hover: hover) and (pointer: fine)").matches);
export const TIER =
  forced === "alta" ? "high"
  : forced === "baja" ? "low"
  : /Android/i.test(ua) || lowMem || saveData ? "low"
  : "high";
