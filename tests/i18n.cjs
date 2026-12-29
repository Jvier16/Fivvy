// Pruebas de idioma ES/EN de Fivvy. Uso: npx vite preview --port 4173 & ; NODE_PATH=$(npm root -g) node tests/i18n.cjs
const { chromium } = require("playwright");
const fs=require("fs");
const BASE = process.env.BASE || "http://localhost:4173/";
let fails=0; const ok=(c,m)=>{console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++;};
const seed=(over={})=>({fivvy_mode:"real",fivvy_txs:[],fivvy_nextid:1,
  fivvy_accounts:[{id:"a1",name:"Efectivo",icon:"💵",color:"#27ae60"}],
  fivvy_goals:[{id:"g1",name:"Viaje",target:1000,saved:400,icon:"✈️",color:"#1a7a4a"}],
  fivvy_debts:[{id:"d1",name:"Tarjeta",creditor:"Banco",total:3000,paid:800,rate:18,monthly:150,color:"#c0392b"}],
  fivvy_pro:true,fivvy_license:{key:"TEST",checkedAt:Date.now()},...over});
async function open(browser,locale,data,extra={}){
  const ctx=await browser.newContext({locale,viewport:{width:390,height:844},acceptDownloads:true,...extra});
  await ctx.addInitScript(d=>{ if(!localStorage.getItem("__s")){ for(const k in d) localStorage.setItem(k,JSON.stringify(d[k])); localStorage.setItem("__s","1"); } },data);
  const page=await ctx.newPage(); const errs=[]; page.on("pageerror",e=>errs.push(e.message));
  await page.goto(BASE); await page.waitForTimeout(500); return {ctx,page,errs};
}
const body=p=>p.evaluate(()=>document.body.innerText);
const SPANISH=/\b(Movimientos|Cuentas|Presupuesto|Ingresos|Gastos|Agregar|Descripción|Deudas|Reportes|Recientes|Todas|Guardar|Cancelar|Mejorar|Sincroniz\w*|Eliminar|Nueva|Nuevo)\b/;
(async()=>{
  const browser=await chromium.launch();
  { const {page}=await open(browser,"es-EC",seed());
    ok((await page.evaluate(()=>document.documentElement.lang))==="es","navegador es-EC → html lang es");
    ok(/Movimientos/.test(await page.textContent(".nav")),"español por defecto en navegador es");
    ok((await page.textContent(".hero-amt")).trim()==="$0,00","formato de números español"); }
  { const {page,errs}=await open(browser,"en-US",seed());
    ok((await page.evaluate(()=>document.documentElement.lang))==="en","navegador en-US → html lang en");
    const nav=await page.textContent(".nav");
    ok(/Home/.test(nav)&&/Transactions/.test(nav)&&/Accounts/.test(nav)&&/Budget/.test(nav)&&/Goals/.test(nav)&&/Debts/.test(nav)&&/Reports/.test(nav),"pestañas en inglés: "+nav);
    ok(!SPANISH.test(await body(page)),"dashboard sin palabras en español");
    ok((await page.textContent(".hero-amt")).trim()==="$0.00","formato de números inglés");
    // agregar movimientos y categorías
    const f=page.locator(".form-card").first();
    ok((await f.locator("select").first().innerText()).includes("Food"),"categorías en inglés (Food)");
    ok((await f.locator("select").first().innerText()).includes("Goal")&&!(await f.locator("select").first().innerText()).includes("Ahorro"),"Ahorro se muestra como Goal");
    await f.getByRole("button",{name:/Income/}).first().click();
    await f.locator("input.inp").nth(0).fill("Pay"); await f.locator("input.inp").nth(1).fill("1234.5"); await f.locator("input.inp").nth(1).press("Enter");
    await page.waitForTimeout(300);
    ok((await page.textContent(".hero-amt")).trim()==="$1,234.50","saldo en formato inglés: "+(await page.textContent(".hero-amt")));
    const tx=await page.evaluate(()=>JSON.parse(localStorage.getItem("fivvy_txs")));
    ok(tx[0].cat==="Salario","el dato interno de categoría sigue en español (compatibilidad): "+tx[0].cat);
    ok(/\b20\d\d\b/.test(await page.textContent(".tx-meta")),"fecha mostrada");
    for(const [re,txt] of [[/transactions/i,/Search|records|Clear|Export|All/],[/accounts/i,/My accounts|New account/],[/budget/i,/Budget|budgets|New/],[/goals/i,/Savings goals|New goal|saved of|to go/],[/debts/i,/Debts and loans|Total outstanding debt|Monthly payments|Record payment/],[/reports/i,/Expenses by category|Month-over-month|PDF report/]]){
      await page.locator(".nav-btn",{hasText:re}).first().click(); await page.waitForTimeout(300);
      const b=await body(page); ok(txt.test(b)&&!SPANISH.test(b),"pestaña "+re+" en inglés");
    }
    // diálogos
    await page.locator(".nav-btn",{hasText:/goals/i}).first().click();
    let msg=""; page.once("dialog",d=>{msg=d.message();d.dismiss();});
    await page.locator(".goal-card .del-btn").first().click(); ok(/^Delete the goal "Viaje"/.test(msg),"confirmación en inglés: "+msg.slice(0,40));
    // modales
    await page.locator("button",{hasText:"+ New goal"}).click(); ok(/Save goal/.test(await body(page))&&!SPANISH.test(await body(page)),"modal de meta en inglés"); await page.getByText("Cancel").last().click();
    // Excel
    await page.locator(".nav-btn",{hasText:/transactions/i}).first().click();
    const [dl]=await Promise.all([page.waitForEvent("download"),page.locator("button",{hasText:"⬇ Excel"}).click()]);
    ok(dl.suggestedFilename()==="fivvy-transactions.xlsx","Excel con nombre en inglés: "+dl.suggestedFilename());
    await dl.saveAs("/tmp/claude-0/proj/en.xlsx");
    // alternar idioma y persistencia
    await page.locator(".lang-toggle button",{hasText:"ES"}).click();
    ok(/Movimientos/.test(await page.textContent(".nav")),"botón ES cambia a español");
    await page.locator(".nav-btn",{hasText:/Inicio/}).first().click();ok((await page.textContent(".hero-amt")).includes("1.234,50"),"formato vuelve a español");
    await page.reload(); await page.waitForTimeout(400);
    ok(/Movimientos/.test(await page.textContent(".nav")),"idioma elegido persiste tras recargar (aunque el navegador sea en-US)");
    ok(await page.evaluate(()=>JSON.parse(localStorage.getItem("fivvy_lang")))==="es","fivvy_lang guardado");
    // modales de plan y nube
    await page.locator(".nav-btn",{hasText:/Inicio|Home/}).first().click(); await page.locator(".lang-toggle button",{hasText:"EN"}).click();
    await page.locator("button",{hasText:"☁ Cloud"}).click(); { const b=await body(page); ok(/Sign in/.test(b)&&/Create account/.test(b)&&!SPANISH.test(b)&&!/Iniciar|Crear cuenta/.test(b),"modal de nube en inglés"); }
    await page.locator("button",{hasText:"Close"}).click();
    ok(errs.length===0,"sin errores de JS"); }
  { const {page}=await open(browser,"en-US",seed({fivvy_pro:false,fivvy_license:null}));
    await page.locator("button",{hasText:"Upgrade"}).click(); const b=await body(page);
    ok(/Go Pro/.test(b)&&/Monthly/.test(b)&&/Savings goals/.test(b)&&!/Hazte|Mensual|Metas de ahorro|Sin contratos/.test(b),"modal de planes en inglés");
    await page.getByText("I already have a license key").click(); ok(/Paste the license key/.test(await body(page)),"modal de licencia en inglés"); }
  { // demo en inglés
    const {page}=await open(browser,"en-US",{});
    const b=await body(page);
    ok(/sample data/i.test(b)&&/Salary/.test(b)&&/Groceries/.test(b),"demo traducida (datos de ejemplo)");
    ok(!/Salario|Mercado|Estás viendo/.test(b),"demo sin español");
    await page.locator(".nav-btn",{hasText:/Accounts/}).first().click(); ok(/Cash/.test(await body(page)),"cuentas por defecto traducidas en demo");
  }
  { // usuario real en inglés: datos propios no se traducen
    const {page}=await open(browser,"en-US",seed({fivvy_txs:[{id:1,name:"Salario",cat:"Salario",amount:100,date:"01 Mar",iso:"2026-03-01",type:"i",accountId:"a1"}],fivvy_nextid:2}));
    ok(/Salario/.test(await page.textContent(".tx-name")),"el nombre escrito por el usuario no se traduce");
    ok(/Salary/.test(await page.textContent(".tx-meta")),"la categoría sí se muestra en inglés");
  }
  await browser.close(); console.log(fails?`\n${fails} FALLOS`:"\nTODO OK"); process.exit(fails?1:0);
})();
