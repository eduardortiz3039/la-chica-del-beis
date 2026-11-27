# La Chica del Beis — sitio en React

Proyecto hecho con **Vite + React + React Router + Framer Motion**.

## Requisitos
- Node.js 18 o superior

## Cómo correrlo en tu computadora

```bash
npm install
npm run dev
```

Abre la URL que te muestre la terminal (normalmente http://localhost:5173).

## Cómo generar la versión final para publicar

```bash
npm run build
```

Esto crea la carpeta `dist/` con el sitio ya listo. Esa carpeta es la que subes a
tu hosting (Netlify, Vercel, GitHub Pages, cPanel, etc.) — solo arrastra o sube
el contenido de `dist/`.

El sitio usa rutas tipo `#/noticias` (HashRouter) para que funcione en
cualquier hosting estático sin configuración extra de servidor.

## Estructura
- `src/data/content.js` — aquí editas las noticias, las tarjetas de panorama de
  ligas, los clips, las colaboraciones y las redes sociales. Es el lugar más
  fácil para actualizar contenido sin tocar el diseño.
- `src/components/` — piezas reutilizables (header, footer, carrusel, etc.)
- `src/pages/` — las 4 páginas: Inicio, Noticias, Quién es, Contacto.

## Pendientes para cuando la publiques
- Conectar el formulario de contacto y el de newsletter a un servicio real
  (Formspree, Mailchimp, tu backend, etc.) — hoy solo muestran un mensaje de
  confirmación en pantalla.
- Cambiar los bloques de color por fotos/videos reales en el video destacado,
  los clips y la sección "Quién es".
- Actualizar `src/data/content.js` conforme salgan noticias nuevas.

## Sobre la marca
- El manual de identidad gráfica original está en `docs/lcb_manualGrafico.pdf`.
- Colores, logotipos y tipografía de texto (Roboto Slab) siguen el manual al pie de la letra.
- La tipografía de títulos oficial "Intro Rust" es una fuente de pago que no está
  disponible en Google Fonts, así que se sustituyó por **Fredoka** (trazo
  redondeado similar). Todo el sitio referencia una sola variable CSS
  (`--fuente-titular` en `src/index.css`), así que si consiguen la licencia de
  Intro Rust basta con agregarla vía `@font-face` y cambiar esa variable —
  no hay que tocar ningún componente.
- El header, el footer y la sección de colaboraciones usan el color de tinta
  (`#231F20`) como fondo en vez del rojo cereza puro: con texto blanco encima,
  el rojo cereza oficial (`#F05959`) no pasa el contraste mínimo de
  accesibilidad (WCAG AA) para texto normal. El rojo cereza se usa como color
  de acento (botones, etiquetas, bordes, subrayados) y en su variante más
  oscura (`--cereza-osc`) cuando lleva texto blanco encima.

## Efectos de scroll (motor único)

- `src/lib/scrollEngine.js`: un solo ciclo rAF escribe `--p` (progreso exacto) y `--ps` (suavizado, solo el hero) en cada escena; el CSS (`calc/clamp`) hace el resto. Las escenas lejanas se duermen con IntersectionObserver.
- Escenas: `HeroTunnel` (hero → polaroid → túnel 3D, 12 tarjetas / 8 en Android), `ClipsDeck` (baraja con pin + visor), `CollabSection` (mano de cartas con flip; brillo holográfico solo en PC), `QuienEs` (plano secuencia con flash de cámara).
- Saltos de menú: barrido con la marca (`RouteSweep`); el flash solo se usa en foto/video.
- Gamificación: `GameHud` + `lib/game.js` (nivel y XP en localStorage).
- Calidad: Android / poca memoria / ahorro de datos usan modo ligero. Forzar con `?calidad=alta` o `?calidad=baja` (antes del `#`).
- Título: se usa Fredoka como sustituto de "Intro Rust" (licencia no disponible como fuente web).
