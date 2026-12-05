// Vercel Serverless Function: valida una clave de licencia de Gumroad.
// Variable opcional en Vercel: GUMROAD_PRODUCT_ID (ID del producto, si Gumroad lo exige).
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ valid: false, message: "Método no permitido." });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const key = String((body && body.license_key) || "").trim();
  if (key.length < 8 || key.length > 100) {
    return res.status(200).json({ valid: false, definitive: false, message: "Clave de licencia no válida." });
  }

  const params = new URLSearchParams();
  const pid = process.env.GUMROAD_PRODUCT_ID;
  if (pid) params.set("product_id", pid);
  else params.set("product_permalink", "fivvy-pro");
  params.set("license_key", key);
  params.set("increment_uses_count", "false");

  try {
    const r = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    const d = await r.json().catch(() => ({}));

    if (!d.success) {
      // Gumroad respondió que la clave no existe / no es de este producto
      return res.status(200).json({
        valid: false,
        definitive: r.status === 404,
        message: r.status === 404 ? "No encontramos esa clave. Revisa que esté completa." : "No pudimos validar la clave en este momento. Intenta de nuevo.",
      });
    }

    const p = d.purchase || {};
    const inactive = p.refunded || p.chargebacked || p.disputed || p.subscription_ended_at || p.subscription_failed_at;
    if (inactive) {
      return res.status(200).json({ valid: false, definitive: true, message: "Esta suscripción ya no está activa." });
    }
    return res.status(200).json({ valid: true });
  } catch (e) {
    return res.status(200).json({ valid: false, definitive: false, message: "No pudimos conectar con el servicio de pagos. Intenta de nuevo." });
  }
}
