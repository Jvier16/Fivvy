import { CURRENCIES, CURRENCY_NAMES_EN, parseAmount, errorText, formatMoney, formatPercent } from "/tools/shared/money.js";
import { track, fivvyUrl } from "/tools/shared/track.js";
import * as S from "/tools/shared/share.js";
import { calculate, monthsToGoal, monthsLabel, FREQ_LABEL, FREQ_LABEL_EN, MAX_ROWS } from "/tools/money-leak/calc.js";

const $ = id => document.getElementById(id);
// Idioma de la página (<html lang>): "es" por defecto, "en" en /tools/money-leak/en/
const EN = document.documentElement.lang === "en", LG = EN ? "en" : "es";
const T = (es, en) => (EN ? en : es);
const FL = EN ? FREQ_LABEL_EN : FREQ_LABEL;
const SHARE = EN ? S.SHARE_URL_EN : S.SHARE_URL;
const DEFAULTS = EN
  ? ["Coffee and snacks", "Food delivery", "Restaurants", "Digital subscriptions", "Impulse purchases", "Unplanned transport", "Entertainment", "Other expenses"]
  : ["Cafés y snacks", "Comida a domicilio", "Restaurantes", "Suscripciones digitales", "Compras impulsivas", "Transporte no planificado", "Entretenimiento", "Otros gastos"];
const COLORS = ["#1a7a4a", "#b8860b", "#c0392b", "#0f0f0f", "#5b8f74", "#d9a441", "#d9776b", "#6b6862", "#8fb7a2", "#e8c98a"];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Estado solo en memoria: nada se guarda en localStorage, cookies, URL ni servidor.
let uid = 0;
const mk = (name, freq = "monthly") => ({ id: ++uid, name, amount: "", freq });
const st = { currency: "USD", rows: DEFAULTS.map(n => mk(n)), pct: 30, calculated: false, started: false, smode: "none", sfmt: "square", goalAmt: "", goalName: "" };

const cur = $("currency");
Object.entries(CURRENCIES).forEach(([k, v]) => cur.add(new Option(EN ? CURRENCY_NAMES_EN[k] : v.name, k)));
cur.value = "USD";

function renderRows() {
  const box = $("rows"); box.textContent = "";
  st.rows.forEach(r => {
    const el = document.createElement("div"); el.className = "row"; el.setAttribute("role", "listitem"); el.dataset.id = r.id;
    el.innerHTML = `<div class="name"><input type="text" maxlength="40" aria-label="${T("Nombre de la categoría","Category name")}"><button type="button" class="del" aria-label="${T("Eliminar categoría","Delete category")}">×</button></div>
      <div class="amt"><span aria-hidden="true"></span><input type="text" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="${T("Monto","Amount")}"></div>
      <select aria-label="${T("Frecuencia","Frequency")}">${Object.entries(FL).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
      <p class="err" role="alert"></p>`;
    const [nameI, amtI] = el.querySelectorAll("input"), sel = el.querySelector("select");
    nameI.value = r.name; amtI.value = r.amount; sel.value = r.freq;
    nameI.setAttribute("aria-label", T("Nombre de la categoría ", "Category name ") + (st.rows.indexOf(r) + 1));
    amtI.setAttribute("aria-label", T("Monto de ", "Amount for ") + (r.name || T("categoría", "category")));
    nameI.addEventListener("input", () => { r.name = nameI.value; amtI.setAttribute("aria-label", T("Monto de ", "Amount for ") + (r.name || T("categoría", "category"))); changed(); });
    amtI.addEventListener("input", () => { r.amount = amtI.value; if (!st.started && amtI.value) { st.started = true; track("money_leak_calculator_started"); } changed(); });
    sel.addEventListener("change", () => { r.freq = sel.value; changed(); });
    el.querySelector(".del").addEventListener("click", () => { st.rows = st.rows.filter(x => x !== r); renderRows(); changed(); const n = $("rows").querySelector("input"); if (n) n.focus(); });
    box.appendChild(el);
  });
  symbols();
}
function symbols() {
  const sym = CURRENCIES[st.currency].sym;
  document.querySelectorAll(".row .amt").forEach(a => { a.firstChild.textContent = sym; a.style.setProperty("--symw", sym.length + "ch"); });
}
const fmt = c => formatMoney(c, st.currency, LG);
const pc = n => formatPercent(n, LG);

/** Valida filas y muestra errores. Devuelve items válidos. */
function collect() {
  const items = [];
  st.rows.forEach(r => {
    const el = document.querySelector(`.row[data-id="${r.id}"]`);
    const inp = el.querySelectorAll("input")[1], err = el.querySelector(".err");
    const p = parseAmount(r.amount, LG);
    if (p.error) { inp.setAttribute("aria-invalid", "true"); err.textContent = errorText(p.error, LG); return; }
    inp.removeAttribute("aria-invalid"); err.textContent = "";
    if (p.cents > 0) items.push({ name: (r.name || "").trim() || T("Sin nombre", "Unnamed"), cents: p.cents, freq: r.freq });
  });
  return items;
}

let last = null, shown = {};
function changed() { if (st.calculated) update(); }

function countTo(el, key, value) {
  const prev = shown[key] ?? 0; shown[key] = value;
  if (reduceMotion || prev === value) { el.textContent = fmt(value); return; }
  const t0 = performance.now(), dur = 450;
  const tick = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(prev + (value - prev) * e)); if (k < 1) requestAnimationFrame(tick); else el.textContent = fmt(value); };
  requestAnimationFrame(tick);
}

function update() {
  const items = collect();
  const r = last = calculate(items, st.pct);
  $("calcMsg").textContent = "";
  if (!r.annual) { $("results").hidden = true; $("calcMsg").textContent = T("Agrega al menos un gasto con un monto mayor que cero para ver tus resultados.", "Add at least one expense with an amount greater than zero to see your results."); return; }
  $("results").hidden = false;
  $("headline").innerHTML = EN
    ? `Your small expenses add up to <em>${fmt(r.annual)}</em> a year.<br>` + (r.pct > 0 ? `By cutting them by ${r.pct}%, you could have <em>${fmt(r.savingsAnnual)}</em> extra each year.` : "Move the reduction slider to simulate savings.")
    : `Tus pequeños gastos representan <em>${fmt(r.annual)}</em> al año.<br>` +
    (r.pct > 0 ? `Reduciéndolos un ${r.pct}%, podrías disponer de <em>${fmt(r.savingsAnnual)}</em> adicionales cada año.` : "Mueve el control de reducción para simular un ahorro.");
  countTo($("kAnnual"), "a", r.annual); countTo($("kMonthly"), "m", r.monthly); countTo($("kDaily"), "d", r.daily);
  $("kTop").textContent = r.top ? `${r.top.name} · ${fmt(r.top.annual)} ${T("al año", "a year")} (${pc(r.top.share * 100)})` : "—";
  donut(r);
  $("pctOut").textContent = r.pct + "%"; $("slider").value = r.pct;
  document.querySelectorAll("#scen button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.p === r.pct)));
  $("bCur").textContent = fmt(r.annual); $("bRed").textContent = fmt(r.remaining);
  $("fRed").style.width = (r.annual ? (r.remaining / r.annual) * 100 : 0) + "%";
  $("sMonthly").textContent = fmt(r.savingsMonthly); $("sAnnual").textContent = fmt(r.savingsAnnual);
  $("s3").textContent = fmt(r.savings3y); $("s5").textContent = fmt(r.savings5y); $("sRem").textContent = fmt(r.remaining);
  goal(); preview();
}

function donut(r) {
  const svg = $("donut"), leg = $("legend"); svg.textContent = ""; leg.textContent = "";
  const NS = "http://www.w3.org/2000/svg", C = 2 * Math.PI * 42;
  const rows = [...r.rows].filter(x => x.annual > 0).sort((a, b) => b.annual - a.annual);
  let off = 0;
  rows.forEach((x, i) => {
    const col = COLORS[i % COLORS.length], len = x.share * C;
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", 60); c.setAttribute("cy", 60); c.setAttribute("r", 42); c.setAttribute("fill", "none");
    c.setAttribute("stroke", col); c.setAttribute("stroke-width", 22);
    c.setAttribute("stroke-dasharray", `${len} ${C - len}`); c.setAttribute("stroke-dashoffset", -off);
    c.setAttribute("transform", "rotate(-90 60 60)"); svg.appendChild(c); off += len;
    const li = document.createElement("li");
    li.innerHTML = `<i style="background:${col}"></i><span></span><span class="v"></span>`;
    li.children[1].textContent = x.name; li.children[2].textContent = `${pc(x.share * 100)} · ${fmt(x.annual)}`;
    leg.appendChild(li);
  });
}

function goal() {
  const out = $("goalOut"), err = $("goalErr");
  const p = parseAmount(st.goalAmt, LG); err.textContent = p.error ? errorText(p.error, LG) : "";
  $("goalAmt").toggleAttribute("aria-invalid", !!p.error);
  if (p.error) { out.textContent = T("Revisa el monto de tu meta.", "Check your goal amount."); return; }
  if (p.empty || !p.cents) { out.textContent = T("Escribe el costo de tu meta para ver en cuánto tiempo podrías alcanzarla.", "Enter the cost of your goal to see how long it could take to reach it."); return; }
  const name = st.goalName.trim() || T("tu meta", "your goal");
  const m = monthsToGoal(p.cents, last.savingsAnnual);
  if (!m) { out.textContent = T("Con una reducción de 0% no se genera ahorro. Aumenta el porcentaje para estimar cuánto tardarías.", "With a 0% reduction there are no savings. Increase the percentage to estimate how long it would take."); return; }
  out.textContent = EN
    ? `Saving ${fmt(last.savingsMonthly)} a month, you would reach ${name} (${fmt(p.cents)}) in about ${monthsLabel(m.months, "en")} (${m.months} ${m.months === 1 ? "month" : "months"}).`
    : `Ahorrando ${fmt(last.savingsMonthly)} al mes, alcanzarías ${name} (${fmt(p.cents)}) en aproximadamente ${monthsLabel(m.months)} (${m.months} ${m.months === 1 ? "mes" : "meses"}).`;
}

// ── compartir ──
const canvas = $("preview");
function shareAmount() { if (!last) return ""; return st.smode === "savings" ? fmt(last.savingsAnnual) : st.smode === "annual" ? fmt(last.annual) : ""; }
function preview() { if (!last) return; S.drawCard(canvas, { format: st.sfmt, mode: st.smode, amount: shareAmount(), lang: LG }); canvas.style.aspectRatio = st.sfmt === "story" ? "9/16" : "1/1"; }
function say(t) { $("toast").textContent = t; }
const text = () => S.shareText(st.smode, shareAmount(), LG);

document.querySelectorAll("input[name=smode]").forEach(i => i.addEventListener("change", () => {
  st.smode = i.value; $("shareHint").textContent = st.smode === "none" ? T("Por defecto no se incluye ninguna cifra tuya. La imagen se genera en tu dispositivo.", "By default none of your figures are included. The image is generated on your device.") : T("Esta imagen y el texto incluirán tu cifra. Revisa la vista previa antes de compartir.", "This image and text will include your figure. Check the preview before sharing.");
  preview();
}));
document.querySelectorAll("input[name=sfmt]").forEach(i => i.addEventListener("change", () => { st.sfmt = i.value; preview(); }));
$("shX").onclick = () => { track("money_leak_share_clicked", { channel: "x" }); window.open(S.xUrl(text(), SHARE), "_blank", "noopener"); };
$("shWA").onclick = () => { track("money_leak_share_clicked", { channel: "whatsapp" }); window.open(S.waUrl(text(), SHARE), "_blank", "noopener"); };
$("shCopy").onclick = async () => { track("money_leak_share_clicked", { channel: "copy" }); say(await S.copyText(SHARE) ? T("Enlace copiado.", "Link copied.") : T("No se pudo copiar. Copia: ", "Couldn't copy. Copy: ") + SHARE); };
$("shPng").onclick = async () => {
  await S.ensureFonts(); preview();
  S.download(await S.toBlob(canvas), `money-leak-${st.sfmt}.png`);
  track("money_leak_image_downloaded", { format: st.sfmt }); say(T("Imagen descargada.", "Image downloaded."));
};
if (navigator.share) {
  $("shNative").hidden = false;
  $("shNative").onclick = async () => {
    track("money_leak_share_clicked", { channel: "native" });
    await S.ensureFonts(); preview();
    const data = { text: text(), url: SHARE };
    try {
      const file = new File([await S.toBlob(canvas)], `money-leak-${st.sfmt}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) data.files = [file];
    } catch (e) {}
    try { await navigator.share(data); } catch (e) { /* cancelado */ }
  };
}

// ── eventos de UI ──
$("currency").addEventListener("change", e => { st.currency = e.target.value; symbols(); shown = {}; changed(); });
$("add").onclick = () => {
  if (st.rows.length >= MAX_ROWS) { $("calcMsg").textContent = T(`Puedes tener hasta ${MAX_ROWS} categorías.`, `You can have up to ${MAX_ROWS} categories.`); return; }
  st.rows.push(mk("")); renderRows(); const ins = document.querySelectorAll(".row .name input"); ins[ins.length - 1].focus();
};
$("reset").onclick = () => {
  st.rows = DEFAULTS.map(n => mk(n)); st.pct = 30; st.calculated = false; st.started = false; st.goalAmt = ""; st.goalName = ""; shown = {}; last = null;
  $("goalAmt").value = ""; $("goalName").value = ""; $("results").hidden = true; $("calcMsg").textContent = T("Calculadora reiniciada.", "Calculator reset.");
  renderRows();
};
$("calc").onclick = () => {
  st.calculated = true; update();
  if (last && last.annual) { track("money_leak_calculation_completed"); $("results").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); $("h-res").setAttribute("tabindex", "-1"); $("h-res").focus({ preventScroll: true }); }
};
function setPct(p) { st.pct = p; if (st.calculated) { update(); track("money_leak_scenario_changed", { scenario: String(p) }); } }
document.querySelectorAll("#scen button").forEach(b => b.addEventListener("click", () => setPct(+b.dataset.p)));
let sliderT; $("slider").addEventListener("input", e => { st.pct = +e.target.value; update(); clearTimeout(sliderT); sliderT = setTimeout(() => track("money_leak_scenario_changed", { scenario: String(st.pct) }), 600); });
$("goalAmt").addEventListener("input", e => { st.goalAmt = e.target.value; if (last) goal(); });
$("goalName").addEventListener("input", e => { st.goalName = e.target.value; if (last) goal(); });
document.querySelectorAll(".chips button").forEach(b => b.addEventListener("click", () => { st.goalName = b.dataset.g; $("goalName").value = b.dataset.g; if (last) goal(); }));

// CTAs hacia Fivvy (solo UTM, nunca valores financieros)
$("ctaPrimary").href = fivvyUrl("/", "cta_primary");
$("ctaSecondary").href = fivvyUrl(EN ? "/en/pricing.html" : "/pricing.html", "cta_learn");
document.querySelectorAll("[data-cta]").forEach(a => a.addEventListener("click", () => track("money_leak_fivvy_cta_clicked", { target: a.dataset.cta })));
$("start").addEventListener("click", () => { setTimeout(() => { const f = document.querySelector(".row input[inputmode]"); if (f) f.focus({ preventScroll: true }); }, 400); });

// capturas reales de la app (si existen)
const shots = ["dashboard", "movements", "budgets"];
const box = $("shots");
shots.forEach(n => { const im = new Image(); im.alt = T("Pantalla real de Fivvy: ", "Real Fivvy screen: ") + (EN ? { dashboard: "summary", movements: "transactions", budgets: "budgets" } : { dashboard: "resumen", movements: "movimientos", budgets: "presupuestos" })[n]; im.decoding = "async";
  im.onload = () => { box.appendChild(im); box.hidden = false; }; im.src = `/tools/money-leak/img/app-${n}.webp`; });

renderRows();
track("money_leak_page_view");
