// MOTOR ÚNICO DE SCROLL
// Un solo ciclo (requestAnimationFrame) controla todas las animaciones de la
// página. Cada "escena" registra su elemento y el motor escribe el progreso
// directo en variables CSS (--p exacto, --ps suavizado) sin pasar por React,
// así que no hay re-renders por cuadro. Las escenas lejanas se "duermen"
// (IntersectionObserver) y no se miden hasta que te acercas.
//
//  mode "pin":  la escena es un contenedor alto con un escenario sticky
//               adentro; --p va de 0 a 1 mientras el escenario está fijo.
//  mode "pass": --p va de 0 a 1 mientras la escena cruza la pantalla.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const scenes = new Map();
const frameSubs = new Set();
let raf = 0;
let bound = false;
let io = null;
let vh = 0;
let hdr = 56;

function readMetrics() {
  vh = window.innerHeight;
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr"));
  hdr = Number.isFinite(v) ? v : 56;
  scenes.forEach((s) => { s.snap = true; });
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(frame);
}

function frame() {
  raf = 0;
  let again = false;

  // 1) Leer (todas las medidas juntas) …
  const live = [];
  scenes.forEach((s) => {
    if (s.awake) live.push([s, s.el.getBoundingClientRect()]);
  });

  // 2) … y después escribir.
  for (const [s, r] of live) {
    let p;
    if (s.mode === "pin") {
      const d = r.height - (vh - hdr);
      p = d > 0 ? clamp((hdr - r.top) / d) : 0;
    } else {
      p = clamp((vh - r.top) / (vh + r.height));
    }

    if (s.snap) {
      s.ps = p;
      s.snap = false;
    } else {
      s.ps += (p - s.ps) * 0.12; // solo --ps va suavizado
      if (Math.abs(p - s.ps) < 0.0006) s.ps = p;
      else again = true;
    }

    if (p !== s.p || s.ps !== s.psWritten) {
      s.p = p;
      s.psWritten = s.ps;
      s.el.style.setProperty("--p", p.toFixed(4));
      s.el.style.setProperty("--ps", s.ps.toFixed(4));
      if (s.cb) s.cb(p);
    }
  }

  if (frameSubs.size) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const doc = max > 0 ? clamp(window.scrollY / max) : 0;
    frameSubs.forEach((f) => f({ y: window.scrollY, doc }));
  }

  if (again) schedule();
}

function bind() {
  if (bound) return;
  bound = true;
  readMetrics();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", () => { readMetrics(); schedule(); });
  window.addEventListener("orientationchange", () => { readMetrics(); schedule(); });
}

function getObserver() {
  if (io || typeof IntersectionObserver === "undefined") return io;
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const s = scenes.get(e.target);
        if (!s) return;
        s.awake = e.isIntersecting;
        if (s.awake) { s.snap = true; schedule(); }
      });
    },
    { rootMargin: "60% 0px 60% 0px" }
  );
  return io;
}

export function registerScene(el, { mode = "pass", cb } = {}) {
  bind();
  const scene = { el, mode, cb, awake: true, p: -1, ps: 0, psWritten: -1, snap: true };
  scenes.set(el, scene);
  const obs = getObserver();
  if (obs) obs.observe(el);
  schedule();
  return () => {
    scenes.delete(el);
    if (obs) obs.unobserve(el);
  };
}

// Para cosas globales (barra de XP) que necesitan el scroll de toda la página
// sin abrir un segundo ciclo.
export function subscribeFrame(fn) {
  bind();
  frameSubs.add(fn);
  schedule();
  return () => frameSubs.delete(fn);
}
