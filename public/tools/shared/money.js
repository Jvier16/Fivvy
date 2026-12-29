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
export function parseAmount(input, lang = "es") {
  let s = String(input ?? "").trim();
  // En inglés la coma puede ser separador de miles ("1,000" o "1,234.50").
  if (lang === "en" && /^\d{1,3}(,\d{3})+(\.\d*)?$/.test(s)) s = s.replace(/,/g, "");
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

export const CURRENCY_NAMES_EN = {
  USD: "USD · US dollar", EUR: "EUR · Euro", MXN: "MXN · Mexican peso", COP: "COP · Colombian peso", PEN: "PEN · Peruvian sol",
  CLP: "CLP · Chilean peso", ARS: "ARS · Argentine peso", BRL: "BRL · Brazilian real", GBP: "GBP · British pound",
};
export const ERROR_TEXT_EN = {
  neg:   "Do not use negative values.",
  chars: "Enter numbers only (a single decimal separator).",
  dec:   "Use at most 2 decimals.",
  max:   "The amount is too large. The maximum per category is 10,000,000.",
};
export const errorText = (code, lang = "es") => (lang === "en" ? ERROR_TEXT_EN : ERROR_TEXT)[code];

/** Formato es-EC (miles con punto, decimales con coma). Muestra decimales solo si hacen falta. */
export function formatMoney(cents, currency = "USD", lang = "es") {
  const c = CURRENCIES[currency] || CURRENCIES.USD;
  const neg = cents < 0;
  const abs = Math.abs(cents);
  const en = lang === "en", gs = en ? "," : ".", ds = en ? "." : ",";
  const group = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, gs);
  let out;
  if (c.dec === 0) out = group(Math.floor((abs + 50) / 100));
  else {
    const units = Math.floor(abs / 100), frac = abs % 100;
    out = group(units) + (frac ? ds + String(frac).padStart(2, "0") : "");
  }
  return (neg ? "-" : "") + c.sym + out;
}

export function formatPercent(n, lang = "es") {
  const t = (Math.round(n * 10) / 10).toString();
  return (lang === "en" ? t : t.replace(".", ",")) + "%";
}
