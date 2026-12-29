// Fórmulas de Money Leak. Funciones puras, sin DOM, todo en centavos enteros.
// Proyecciones LINEALES: sin intereses, inflación ni rendimientos.

export const FREQ = { daily: 365, weekly: 52, monthly: 12, yearly: 1 };
export const FREQ_LABEL = { daily: "Diario", weekly: "Semanal", monthly: "Mensual", yearly: "Anual" };
export const FREQ_LABEL_EN = { daily: "Daily", weekly: "Weekly", monthly: "Monthly", yearly: "Yearly" };
export const MAX_ROWS = 30;

/** División entera redondeada (mitad hacia arriba) para enteros no negativos. */
export const roundDiv = (a, b) => Math.floor((2 * a + b) / (2 * b));

export function annualize(cents, freq) {
  const m = FREQ[freq];
  if (!m) throw new Error("Frecuencia no válida: " + freq);
  return cents * m;
}

export function clampPct(p) {
  const n = Number(p);
  return Number.isFinite(n) ? Math.min(100, Math.max(0, Math.round(n))) : 0;
}

/** items: [{ name, cents, freq }] · pct: reducción entera 0–100 */
export function calculate(items, pct) {
  const p = clampPct(pct);
  const rows = items.slice(0, MAX_ROWS).map(it => ({ ...it, annual: annualize(it.cents, it.freq) }));
  const annual = rows.reduce((s, r) => s + r.annual, 0);
  const savingsAnnual = roundDiv(annual * p, 100);
  let top = null;
  rows.forEach(r => { if (r.annual > 0 && (!top || r.annual > top.annual)) top = r; });
  return {
    pct: p,
    rows: rows.map(r => ({ ...r, share: annual ? r.annual / annual : 0 })),
    annual,
    monthly: roundDiv(annual, 12),
    daily: roundDiv(annual, 365),
    savingsAnnual,
    savingsMonthly: roundDiv(savingsAnnual, 12),
    remaining: annual - savingsAnnual,
    savings3y: savingsAnnual * 3,
    savings5y: savingsAnnual * 5,
    top: top ? { ...top, share: annual ? top.annual / annual : 0 } : null,
  };
}

/** Meses = ceil(meta / ahorro mensual potencial), con enteros exactos. null si no hay ahorro. */
export function monthsToGoal(goalCents, savingsAnnual) {
  if (!(goalCents > 0)) return { months: 0, empty: true };
  if (!(savingsAnnual > 0)) return null;
  const g = BigInt(goalCents) * 12n, s = BigInt(savingsAnnual);
  return { months: Number((g + s - 1n) / s) };
}

export function monthsLabel(m, lang = "es") {
  const y = Math.floor(m / 12), r = m % 12;
  if (lang === "en") {
    const a = y ? `${y} ${y === 1 ? "year" : "years"}` : "", b = r ? `${r} ${r === 1 ? "month" : "months"}` : "";
    return [a, b].filter(Boolean).join(" and ") || "0 months";
  }
  const a = y ? `${y} ${y === 1 ? "año" : "años"}` : "";
  const b = r ? `${r} ${r === 1 ? "mes" : "meses"}` : "";
  return [a, b].filter(Boolean).join(" y ") || "0 meses";
}
