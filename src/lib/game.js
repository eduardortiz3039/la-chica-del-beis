// Gamificación: nivel y XP. El XP sube al recorrer la página, visitar las
// secciones del menú y abrir clips. Se guarda en localStorage (con try/catch
// porque puede estar bloqueado) y es solo cosmético.
const KEY = "lcb-game-v1";
const base = { maxScroll: 0, pages: [], clips: [] };

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { ...base, ...raw };
  } catch {
    return { ...base };
  }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* sin storage */ }
}

let state = load();
const subs = new Set();
function emit() {
  state = { ...state };
  save();
  subs.forEach((f) => f());
}

export const getState = () => state;
export const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };

export function noteScroll(doc) {
  const v = Math.round(Math.min(1, Math.max(0, doc)) * 60);
  if (v > state.maxScroll) { state.maxScroll = v; emit(); }
}
export function notePage(path) {
  if (!state.pages.includes(path)) { state.pages = [...state.pages, path]; emit(); }
}
export function noteClip(id) {
  if (!state.clips.includes(id)) { state.clips = [...state.clips, id]; emit(); }
}

export const xpOf = (s) => s.maxScroll + s.pages.length * 10 + s.clips.length * 6;

export const LEVELS = [
  { at: 0, name: "Novato" },
  { at: 20, name: "Ligas menores" },
  { at: 45, name: "Doble A" },
  { at: 70, name: "Triple A" },
  { at: 95, name: "Grandes Ligas" },
  { at: 120, name: "Salón de la Fama" },
];

export function levelOf(xp) {
  let idx = 0;
  LEVELS.forEach((l, i) => { if (xp >= l.at) idx = i; });
  const cur = LEVELS[idx];
  const next = LEVELS[idx + 1];
  const pct = next ? (xp - cur.at) / (next.at - cur.at) : 1;
  return { idx, name: cur.name, next: next ? next.name : null, pct: Math.min(1, pct) };
}
