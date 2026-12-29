// Tarjeta para compartir generada 100% en el navegador (canvas). Nada se sube a ningún servidor.
export const SIZES = { square: [1080, 1080], story: [1080, 1920] };
export const SHARE_URL = "https://fivvy.it.com/tools/money-leak";
export const DISPLAY_URL = "fivvy.it.com/tools/money-leak";
export const SHARE_URL_EN = "https://fivvy.it.com/tools/money-leak/en/";
export const DISPLAY_URL_EN = "fivvy.it.com/tools/money-leak/en";

export async function ensureFonts() {
  try {
    await Promise.all(["700 40px Outfit", "600 40px Outfit", "400 40px Outfit", "500 40px 'IBM Plex Mono'"].map(f => document.fonts.load(f)));
  } catch (e) {}
}

function fitText(ctx, text, maxW, start, weight, family) {
  let s = start;
  do { ctx.font = `${weight} ${s}px ${family}`; s -= 4; } while (ctx.measureText(text).width > maxW && s > 24);
}

/** mode: "none" | "savings" | "annual". amount: texto ya formateado (solo se usa si mode != none). */
export function drawCard(canvas, { format = "square", mode = "none", amount = "", lang = "es" } = {}) {
  const en = lang === "en";
  const [W, H] = SIZES[format] || SIZES.square;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const P = 90, story = format === "story";
  ctx.fillStyle = "#f7f6f2"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#e0ddd8"; ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
  // logo
  const top = story ? 190 : 120;
  ctx.fillStyle = "#0f0f0f"; ctx.textBaseline = "alphabetic"; ctx.font = "700 56px Outfit, sans-serif";
  ctx.fillText("fivvy", P, top + 12); const lw = ctx.measureText("fivvy").width; ctx.fillStyle = "#6b6862"; ctx.fillText(".", P + lw, top + 12);
  ctx.fillStyle = "#1a7a4a"; ctx.font = "500 30px 'IBM Plex Mono', monospace";
  ctx.fillText("MONEY LEAK", P, top + 80);

  const cy = story ? H * 0.46 : H * 0.5;
  ctx.fillStyle = "#0f0f0f";
  if (mode === "none") {
    ctx.font = "700 74px Outfit, sans-serif";
    (en ? ["How much money is slipping", "away without you noticing?"] : ["¿Cuánto dinero se te", "escapa sin darte cuenta?"]).forEach((l, i) => ctx.fillText(l, P, cy - 20 + i * 90));
    ctx.fillStyle = "#6b6862"; ctx.font = "400 40px Outfit, sans-serif";
    (en ? ["Find out what your small", "expenses add up to in a year. Free."] : ["Calcula cuánto representan tus", "pequeños gastos al año. Gratis."]).forEach((l, i) => ctx.fillText(l, P, cy + 190 + i * 56));
  } else {
    ctx.fillStyle = "#6b6862"; ctx.font = "400 44px Outfit, sans-serif";
    ctx.fillText(mode === "savings" ? (en ? "I could save per year" : "Podría ahorrar al año") : (en ? "My small expenses add up to, per year" : "Mis pequeños gastos suman al año"), P, cy - 60);
    ctx.fillStyle = mode === "savings" ? "#1a7a4a" : "#c0392b";
    fitText(ctx, amount, W - P * 2, 170, 500, "'IBM Plex Mono', monospace");
    ctx.fillText(amount, P, cy + 100);
    ctx.fillStyle = "#0f0f0f"; ctx.font = "600 50px Outfit, sans-serif";
    ctx.fillText(en ? "And you, how much are you letting slip?" : "¿Y tú, cuánto te dejas escapar?", P, cy + 240);
  }
  // pie
  ctx.fillStyle = "#0f0f0f"; ctx.font = "600 40px Outfit, sans-serif";
  ctx.fillText(en ? "Calculate yours for free" : "Calcula los tuyos gratis", P, H - (story ? 230 : 150));
  ctx.fillStyle = "#1a7a4a"; ctx.font = "500 36px 'IBM Plex Mono', monospace";
  ctx.fillText(en ? DISPLAY_URL_EN : DISPLAY_URL, P, H - (story ? 170 : 92));
  return canvas;
}

export function shareText(mode, amount, lang = "es") {
  if (lang === "en") {
    if (mode === "annual" && amount) return `My small expenses add up to ${amount} a year. Calculate yours for free with Money Leak by Fivvy.`;
    if (mode === "savings" && amount) return `I could save ${amount} a year by adjusting my small expenses. Calculate yours for free with Money Leak by Fivvy.`;
    return "I just found out what my small expenses add up to in a year. Calculate yours for free with Money Leak by Fivvy.";
  }
  if (mode === "annual" && amount) return `Mis pequeños gastos suman ${amount} al año. Calcula los tuyos gratis con Money Leak by Fivvy.`;
  if (mode === "savings" && amount) return `Podría ahorrar ${amount} al año ajustando mis pequeños gastos. Calcula los tuyos gratis con Money Leak by Fivvy.`;
  return "Acabo de descubrir cuánto representan mis pequeños gastos al año. Calcula los tuyos gratis con Money Leak by Fivvy.";
}
export const xUrl = (t, url = SHARE_URL) => "https://twitter.com/intent/tweet?text=" + encodeURIComponent(t) + "&url=" + encodeURIComponent(url);
export const waUrl = (t, url = SHARE_URL) => "https://wa.me/?text=" + encodeURIComponent(t + " " + url);

export const toBlob = canvas => new Promise(res => canvas.toBlob(res, "image/png"));
export function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
export async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
  const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
  ta.remove(); return ok;
}
