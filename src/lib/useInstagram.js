import { useEffect, useState } from "react";

// Pide una sola vez las últimas publicaciones a /api/instagram y las comparte
// con todos los componentes. Si la API no responde (sin token, sin conexión),
// el sitio sigue funcionando con los degradados de respaldo.
let cache = null;
let pending = null;

function load() {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = fetch("/api/instagram")
      .then((r) => (r.ok ? r.json() : { posts: [] }))
      .then((d) => {
        const map = {};
        for (const p of d.posts || []) {
          const m = /instagram\.com\/(?:p|reel|tv)\/([^/?#]+)/.exec(p.url || "");
          if (m) map[m[1]] = p;
        }
        cache = map;
        return map;
      })
      .catch(() => (cache = {}));
  }
  return pending;
}

// Devuelve { CODIGO: {cover, url, caption, ...} }
export function useInstagram() {
  const [map, setMap] = useState(cache || {});
  useEffect(() => {
    let alive = true;
    load().then((m) => alive && setMap(m));
    return () => { alive = false; };
  }, []);
  return map;
}

// "p/Dfh2GIOhvsV" -> "Dfh2GIOhvsV"
export const igCode = (ig = "") => ig.split("/")[1] || "";
