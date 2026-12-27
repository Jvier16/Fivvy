// Capa de eventos SIN proveedor. Fivvy aún no tiene analítica: por defecto no envía nada a ningún sitio.
// Cuando haya un proveedor, basta con definir window.fivvyAnalytics = { track(event, props) {} }
// o escuchar el evento "fivvy:track" en window. Solo se admiten propiedades en lista blanca
// (canal, formato, escenario, origen): NUNCA montos, nombres de categorías ni datos personales.

const ALLOWED = { channel: /^[a-z_]{1,20}$/, format: /^(square|story)$/, scenario: /^\d{1,3}$/, source: /^[\w.-]{1,40}$/, target: /^[a-z_]{1,20}$/ };

export function track(event, props = {}) {
  const clean = {};
  for (const k of Object.keys(props)) {
    const re = ALLOWED[k];
    if (re && re.test(String(props[k]))) clean[k] = String(props[k]);
  }
  try {
    window.dispatchEvent(new CustomEvent("fivvy:track", { detail: { event, props: clean } }));
    if (window.fivvyAnalytics && typeof window.fivvyAnalytics.track === "function") window.fivvyAnalytics.track(event, clean);
  } catch (e) { /* la analítica nunca debe romper la herramienta */ }
}

/** Parámetros UTM de la visita (lista blanca, saneados) para propagarlos hacia Fivvy. */
export function incomingSource() {
  try {
    const v = new URLSearchParams(location.search).get("utm_source");
    return v && /^[\w.-]{1,40}$/.test(v) ? v : "";
  } catch (e) { return ""; }
}

export function fivvyUrl(path, campaign) {
  const u = new URL(path, "https://fivvy.it.com");
  u.searchParams.set("utm_source", "money_leak");
  u.searchParams.set("utm_medium", "tool");
  u.searchParams.set("utm_campaign", campaign);
  const src = incomingSource();
  if (src) u.searchParams.set("utm_content", src);
  return u.pathname + u.search;
}
