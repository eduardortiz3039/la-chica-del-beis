export default async function handler(req, res) {
  const token = process.env.META_ACCESS_TOKEN;
  const account = process.env.INSTAGRAM_ACCOUNT_ID;
  const version = process.env.META_API_VERSION || "v27.0";
  if (!token || !account) return res.status(503).json({ error: "Instagram no configurado" });
  const fields = "id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp";
  const url = new URL(`https://graph.facebook.com/${version}/${account}/media`);
  url.searchParams.set("fields", fields);
  url.searchParams.set("limit", "50");
  try {
    const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(10000) });
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ error: "Instagram rechazó la petición", code: data?.error?.code });
    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=900");
    return res.status(200).json({ posts: (data.data || []).map(p => ({
      id: p.id, type: p.media_type, product: p.media_product_type, caption: p.caption || "",
      cover: p.thumbnail_url || (p.media_type !== "VIDEO" ? p.media_url : null) || null,
      video: p.media_type === "VIDEO" ? p.media_url || null : null, url: p.permalink, date: p.timestamp,
    })) });
  } catch { return res.status(502).json({ error: "No se pudo consultar Instagram" }); }
}
