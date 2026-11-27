// Función de Vercel: junta titulares recientes de béisbol (MLB, LMB y LMP) desde
// Google Noticias (RSS público) y los devuelve ordenados por fecha. Así la
// sección "Al momento" se actualiza sola, sin que nadie suba nada.
// Solo se muestran título, fuente y enlace a la nota original (no se copia el texto).
const QUERIES = {
  mlb: "Grandes Ligas MLB when:7d",
  lmb: "Liga Mexicana de Béisbol LMB when:7d",
  lmp: "Liga Mexicana del Pacífico LMP béisbol when:7d",
};
const LABEL = { mlb: "Grandes Ligas", lmb: "LMB", lmp: "LMP" };

const decode = (s) =>
  s.replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").trim();
const tag = (block, name) => {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : "";
};

function parse(xml, liga) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 8).map((m) => {
    const b = m[1];
    const full = tag(b, "title");
    const source = tag(b, "source");
    const title = source && full.endsWith(` - ${source}`) ? full.slice(0, -(source.length + 3)) : full;
    return { title, source, url: tag(b, "link"), date: new Date(tag(b, "pubDate")).toISOString(), liga, ligaLabel: LABEL[liga] };
  });
}

export default async function handler(req, res) {
  try {
    const lists = await Promise.all(
      Object.entries(QUERIES).map(async ([liga, q]) => {
        const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=es-419&gl=MX&ceid=MX:es-419`;
        const r = await fetch(url, { headers: { "User-Agent": "LaChicaDelBeis-Web/1.0" } });
        if (!r.ok) return [];
        return parse(await r.text(), liga);
      })
    );
    const seen = new Set();
    const items = lists.flat()
      .filter((x) => x.title && x.url && !isNaN(new Date(x.date)) && !seen.has(x.title) && seen.add(x.title))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 15);
    res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");
    res.status(200).json({ items });
  } catch {
    res.status(500).json({ error: "No se pudieron cargar las noticias" });
  }
}
