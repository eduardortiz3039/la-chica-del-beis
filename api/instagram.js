// Función de Vercel: lee las últimas publicaciones de la cuenta de Instagram.
// El token vive SOLO en Vercel (Settings → Environment Variables → INSTAGRAM_TOKEN);
// nunca se escribe en el código ni se sube a GitHub.
export default async function handler(req, res) {
  const token = process.env.INSTAGRAM_TOKEN;
  if (!token) {
    res.status(503).json({ error: "Falta INSTAGRAM_TOKEN en Vercel" });
    return;
  }

  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=12&access_token=${token}`;

  try {
    const r = await fetch(url);
    const data = await r.json();
    if (!r.ok) {
      // No se devuelve el detalle del error para no filtrar nada del token.
      res.status(502).json({ error: "Instagram rechazó la petición", code: data?.error?.code });
      return;
    }
    // Se guarda en caché 30 min en el borde de Vercel (las URLs de las portadas caducan).
    res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");
    res.status(200).json({
      posts: (data.data || []).map((p) => ({
        id: p.id,
        type: p.media_type,
        caption: p.caption || "",
        cover: p.thumbnail_url || p.media_url || null,
        url: p.permalink,
        date: p.timestamp,
      })),
    });
  } catch {
    res.status(500).json({ error: "No se pudo consultar Instagram" });
  }
}
