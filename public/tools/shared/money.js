// Utilidades monetarias compartidas por las herramientas gratuitas de Fivvy.
// Todo se calcula en CENTAVOS ENTEROS para evitar errores de coma flotante.
// La moneda es solo una unidad de presentación: nunca se convierte entre monedas.

export const CURRENCIES = {
  USD: { sym: "$",    name: "USD · Dólar estadounidense", dec: 2 },
  EUR: { sym: "€",    name: "EUR · Euro",                 dec: 2 },
  MXN: { sym: "MX$",  name: "MXN · Peso mexicano",        dec: 2 },
  COP: { sym: "COL$", name: "COP · Peso colombiano",      dec: 2 },
  PEN: { sym: "S/",   name: "PEN · Sol peruano",          dec: 2 },
  CLP: { sym: "CLP$", name: "CLP · Peso chileno",         dec: 0 },
  ARS: { sym: "AR$",  name: "ARS · Peso argentino",       dec: 2 },
  BRL: { sym: "R$",   name: "BRL · Real brasileño",       dec: 2 },
  GBP: { sym: "£",    name: "GBP · Libra esterlina",      dec: 2 },
};

export const MAX_UNITS = 10_000_000; // tope por categoría (cantidades excesivas)

/** Convierte texto del usuario a centavos. Devuelve {cents} | {cents:0, empty:true} | {error}. */
export function parseAmount(input) {
  const s = String(input ?? "").trim();
  if (s === "") return { cents: 0, empty: true };
  if (/^[-−–]/.test(s)) return { error: "neg" };
  if (!/^(\d+([.,]\d*)?|[.,]\d+)$/.test(s)) return { error: "chars" };
  const [i, f = ""] = s.replace(",", ".").split(".");
  if (f.length > 2) return { error: "dec" };
  const cents = parseInt(i || "0", 10) * 100 + parseInt((f + "00").slice(0, 2), 10);
  if (!Number.isSafeInteger(cents) || cents > MAX_UNITS * 100) return { error: "max" };
  return { cents };
}

export const ERROR_TEXT = {
  neg:   "No uses valores negativos.",
  chars: "Escribe solo números (un único separador decimal).",
  dec:   "Usa como máximo 2 decimales y sin separador de miles.",
  max:   "La cantidad es demasiado grande. El máximo por categoría es 10.000.000.",
};

/** Formato es-EC (miles con punto, decimales con coma). Muestra decimales solo si hacen falta. */
export function formatMoney(cents, currency = "USD") {
  const c = CURRENCIES[currency] || CURRENCIES.USD;
  const neg = cents < 0;
  const abs = Math.abs(cents);
  const group = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  let out;
  if (c.dec === 0) out = group(Math.floor((abs + 50) / 100));
  else {
    const units = Math.floor(abs / 100), frac = abs % 100;
    out = group(units) + (frac ? "," + String(frac).padStart(2, "0") : "");
  }
  return (neg ? "-" : "") + c.sym + out;
}

export function formatPercent(n) {
  return (Math.round(n * 10) / 10).toString().replace(".", ",") + "%";
}
