// Flash de cámara: se usa SOLO en foto y video (abrir un clip, el botón de
// "Escríbeme"). No se dispara en los saltos de menú.
export function triggerFlash() {
  window.dispatchEvent(new CustomEvent("lcb:flash"));
}
