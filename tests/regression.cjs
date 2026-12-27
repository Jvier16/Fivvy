// Pruebas de regresión de Fivvy (Playwright). Uso:
//   npm run build && npx vite preview --port 4173 &   (en otra terminal)
//   NODE_PATH=$(npm root -g) node tests/regression.cjs
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:4173/";
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

const seed = (over = {}) => ({
  fivvy_mode: "real", fivvy_txs: [], fivvy_nextid: 1,
  fivvy_accounts: [{ id: "a1", name: "Efectivo", icon: "💵", balance: 0 }],
  fivvy_goals: [{ id: "g1", name: "Viaje", target: 100000, saved: 400, icon: "✈️", color: "#1a7a4a" }],
  fivvy_debts: [{ id: "d1", name: "Tarjeta", creditor: "Banco", total: 3000, paid: 800, rate: 18, monthly: 150, color: "#c0392b" }],
  fivvy_pro: true, fivvy_license: { key: "TEST", checkedAt: Date.now() }, ...over,
});

async function open(browser, data) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
  await ctx.addInitScript(d => { if (!localStorage.getItem("__seeded")) { for (const k in d) localStorage.setItem(k, JSON.stringify(d[k])); localStorage.setItem("__seeded", "1"); } }, data);
  const page = await ctx.newPage();
  const errs = []; page.on("pageerror", e => errs.push(e.message));
  await page.goto(BASE); await page.waitForTimeout(500);
  return { ctx, page, errs };
}
const add = async (page, name, amount, type = "e") => {
  const f = page.locator(".form-card").first();
  await f.getByRole("button", { name: type === "e" ? /Gasto/ : /Ingreso/ }).first().click();
  await f.locator("input.inp").nth(0).fill(name);
  await f.locator("input.inp").nth(1).fill(String(amount));
  await f.locator("input.inp").nth(1).press("Enter");
  await page.waitForTimeout(250);
};
const tab = async (page, re) => { await page.locator(".nav-btn", { hasText: re }).first().click(); await page.waitForTimeout(300); };
const ls = (page, k) => page.evaluate(k => JSON.parse(localStorage.getItem(k) || "null"), k);

(async () => {
  const browser = await chromium.launch();
  { // 1. Balance negativo con signo
    const { page, errs } = await open(browser, seed());
    await add(page, "Ingreso prueba", 100, "i"); await add(page, "Gasto grande", 150, "e");
    const hero = (await page.textContent(".hero-amt")).trim();
    ok(hero === "-$50,00", "balance negativo muestra signo: " + hero);
    ok((await page.getAttribute(".hero-amt", "class")).includes("neg"), "balance negativo sigue en rojo");
    await add(page, "Ingreso 2", 500, "i");
    ok((await page.textContent(".hero-amt")).trim() === "$450,00", "balance positivo sin signo");
    ok(errs.length === 0, "sin errores de JS (balance)");
  }
  { // 2. Antiduplicado
    const { page } = await open(browser, seed());
    const f = page.locator(".form-card").first();
    await f.locator("input.inp").nth(0).fill("Café"); await f.locator("input.inp").nth(1).fill("2");
    await f.locator("input.inp").nth(1).press("Enter"); await f.locator("input.inp").nth(1).press("Enter");
    await page.waitForTimeout(300);
    ok((await ls(page, "fivvy_txs")).length === 1, "doble Enter registra un solo movimiento");
  }
  { // 3. Meta y deuda: porcentajes y confirmaciones
    const { page } = await open(browser, seed());
    await tab(page, /metas/i);
    ok((await page.textContent(".goal-pct")).includes("0,4%"), "meta de 0,4 % no se ve como 0 %: " + (await page.textContent(".goal-pct")).slice(0, 20));
    page.once("dialog", d => d.dismiss()); await page.locator(".goal-card .del-btn").first().click();
    ok((await ls(page, "fivvy_goals")).length === 1, "cancelar conserva la meta");
    page.once("dialog", d => d.accept()); await page.locator(".goal-card .del-btn").first().click(); await page.waitForTimeout(200);
    ok((await ls(page, "fivvy_goals")).length === 0, "aceptar elimina la meta");
  }
  { // 4. Ahorro a meta y reversión al eliminar el movimiento
    const { page } = await open(browser, seed());
    const f = page.locator(".form-card").first();
    await f.getByRole("button", { name: /Gasto/ }).first().click();
    await f.locator("select.inp").first().selectOption("Ahorro");
    await f.locator("input.inp").nth(0).fill("Ahorro viaje"); await f.locator("input.inp").nth(1).fill("100");
    await f.locator("select.inp").nth(2).selectOption("g1").catch(() => {});
    await f.locator("input.inp").nth(1).press("Enter"); await page.waitForTimeout(250);
    let g = (await ls(page, "fivvy_goals"))[0]; ok(g.saved === 500, "aporte suma a la meta (500): " + g.saved);
    await tab(page, /movimientos/i); await page.locator(".tx .del-btn").first().click(); await page.waitForTimeout(250);
    g = (await ls(page, "fivvy_goals"))[0]; ok(g.saved === 400, "eliminar el movimiento revierte la meta (400): " + g.saved);
  }
  { // 5. Pago a deuda y reversión
    const { page } = await open(browser, seed());
    const f = page.locator(".form-card").first();
    await f.getByRole("button", { name: /Gasto/ }).first().click();
    await f.locator("select.inp").first().selectOption("Deudas");
    await f.locator("input.inp").nth(0).fill("Pago tarjeta"); await f.locator("input.inp").nth(1).fill("200");
    await f.locator("select.inp").nth(2).selectOption("d1").catch(() => {});
    await f.locator("input.inp").nth(1).press("Enter"); await page.waitForTimeout(250);
    let d = (await ls(page, "fivvy_debts"))[0]; ok(d.paid === 1000, "pago suma a la deuda (1000): " + d.paid);
    await tab(page, /movimientos/i); await page.locator(".tx .del-btn").first().click(); await page.waitForTimeout(250);
    d = (await ls(page, "fivvy_debts"))[0]; ok(d.paid === 800, "eliminar el pago revierte la deuda (800): " + d.paid);
  }
  { // 6. Presupuestos usan solo el mes actual
    const { page } = await open(browser, seed());
    await add(page, "Super", 40, "e");
    await tab(page, /presupuesto/i);
    ok((await page.textContent("body")).includes("$40,00"), "presupuesto refleja el gasto del mes");
  }
  { // 7. Respaldo JSON: sin licencia ni sesión
    const { page } = await open(browser, seed());
    await add(page, "Algo", 5, "e"); await tab(page, /movimientos/i);
    const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /Respaldo/ }).first().click()]);
    const j = JSON.parse(require("fs").readFileSync(await dl.path(), "utf8"));
    ok(j.app === "fivvy" && Array.isArray(j.data.fivvy_txs) && j.data.fivvy_txs.length === 1, "respaldo contiene los movimientos");
    ok(!JSON.stringify(j).includes("TEST") && !("fivvy_license" in j.data) && !("fivvy_session" in j.data), "respaldo sin licencia ni sesión");
  }
  { // 8. Exportar Excel: se descarga un .xlsx
    const { page } = await open(browser, seed());
    await add(page, "Algo", 5, "e"); await tab(page, /movimientos/i);
    const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /Excel/ }).first().click()]);
    ok(/\.xlsx$/.test(dl.suggestedFilename()), "Excel se descarga como .xlsx: " + dl.suggestedFilename());
  }
  await browser.close(); console.log(fails ? `\n${fails} FALLOS` : "\nTODO OK"); process.exit(fails ? 1 : 0);
})();
