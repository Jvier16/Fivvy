import { useState, useEffect, useCallback, useMemo, useRef } from "react";

const CHECKOUT_URL = "https://fivvyapp.gumroad.com/l/fivvy-pro";

// ── IDIOMA (ES/EN) ────────────────────────────────────────────────
// El texto en español es la clave; si falta la traducción al inglés se muestra el español.
// LANG se actualiza en cada render de App para que todos los componentes usen el idioma activo.
let LANG = "es";
let DEMO = false;   // los nombres de los datos de ejemplo se traducen solo en modo demostración
const EN = {
"$9.99/mes": "$9.99/mo",
"$95.88/año": "$95.88/yr",
"/mes": "/mo",
"/mes, facturado anual": "/mo, billed annually",
"/siempre": "/forever",
"+ Agregar": "+ Add",
"+ Ahorrar": "+ Save",
"+ Nueva cuenta": "+ New account",
"+ Nueva deuda": "+ New debt",
"+ Nueva meta": "+ New goal",
"+ Nuevo": "+ New",
"Acreedor (ej: Banco, familiar)": "Creditor (e.g. Bank, family)",
"Activar Pro": "Activate Pro",
"Agregar movimiento": "Add transaction",
"Ahorras $24.00/año": "You save $24.00/yr",
"Al guardar se actualizan el saldo, los presupuestos, la meta y la deuda asociados. Para pasar de gasto a ingreso, elimina el movimiento y créalo de nuevo.": "Saving updates the balance, budgets, goal and debt linked to this transaction. To change an expense into income, delete it and create it again.",
"Anual": "Annual",
"Anual — 20% off": "Annual — 20% off",
"Balance": "Balance",
"Balance total": "Total balance",
"Cancelar": "Cancel",
"Categoría": "Category",
"Cerrar": "Close",
"Cerrar sesión": "Sign out",
"Comparativa mes a mes": "Month-over-month comparison",
"Completada": "Completed",
"Con el Plan Pro puedes asignar tus ahorros a una meta.": "With the Pro plan you can assign your savings to a goal.",
"Con el Plan Pro puedes asignar tus pagos a una deuda.": "With the Pro plan you can assign your payments to a debt.",
"Confirmar suscripción": "Confirm subscription",
"Continuar": "Continue",
"Continuar gratis": "Continue for free",
"Continuar →": "Continue →",
"Contraseña (mínimo 6 caracteres)": "Password (at least 6 characters)",
"Contraseña nueva (mínimo 6 caracteres)": "New password (at least 6 characters)",
"Correo": "Email",
"Correo o contraseña incorrectos.": "Incorrect email or password.",
"Crea una cuenta o inicia sesión para ver tus datos en el celular y en la computadora. Con la sincronización activa, tus datos se guardan en nuestros servidores seguros.": "Create an account or sign in to see your data on your phone and computer. With sync on, your data is stored on our secure servers.",
"Crea una meta en la pestaña Metas para asignarle tus ahorros.": "Create a goal in the Goals tab to assign your savings to it.",
"Crear cuenta": "Create account",
"Cuenta": "Account",
"Cuentas múltiples": "Multiple accounts",
"Cuota": "Payment",
"Cuota mensual ($)": "Monthly payment ($)",
"Cuotas mensuales": "Monthly payments",
"Dashboard": "Dashboard",
"Descargar un respaldo de tus datos (JSON)": "Download a backup of your data (JSON)",
"Descripción": "Description",
"Descuento": "Discount",
"Deuda": "Debt",
"Deuda total ($)": "Total debt ($)",
"Deuda total pendiente": "Total outstanding debt",
"Deudas y préstamos": "Debts and loans",
"Editar": "Edit",
"Editar deuda": "Edit debt",
"Editar meta": "Edit goal",
"Editar movimiento": "Edit transaction",
"El enlace venció. Pide uno nuevo desde ☁ Nube.": "The link has expired. Request a new one from ☁ Cloud.",
"El monto debe ser mayor que cero.": "The amount must be greater than zero.",
"Elige una contraseña distinta a la anterior.": "Choose a password different from the previous one.",
"Eliminar presupuesto": "Delete budget",
"Empezar con mis datos": "Start with my data",
"En metas": "In goals",
"Enviando…": "Sending…",
"Enviar enlace": "Send link",
"Escribe el correo de tu cuenta y te enviaremos un enlace para crear una contraseña nueva.": "Enter your account email and we'll send you a link to create a new password.",
"Escribe tu clave de licencia completa.": "Enter your full license key.",
"Escribe tu correo.": "Enter your email.",
"Escribe un correo válido y una contraseña de al menos 6 caracteres.": "Enter a valid email and a password of at least 6 characters.",
"Escribe un correo válido.": "Enter a valid email.",
"Escribe una descripción.": "Enter a description.",
"Ese correo ya tiene cuenta. Inicia sesión.": "That email already has an account. Sign in.",
"Estás viendo datos de ejemplo. Prueba agregando un gasto ficticio": "You're viewing sample data. Try adding a fictional expense",
"Exportar Excel": "Export Excel",
"Exportar PDF": "Export PDF",
"Exportar a PDF": "Export to PDF",
"Faltan {a}": "{a} to go",
"Fecha": "Date",
"Filtros y búsqueda": "Filters and search",
"Gasto": "Expense",
"Gastos": "Expenses",
"Gastos por categoría": "Expenses by category",
"Gastos vs mes ant.": "Expenses vs prev. month",
"Generado el": "Generated on",
"General": "General",
"Guardando…": "Saving…",
"Guardar": "Save",
"Guardar cambios": "Save changes",
"Guardar contraseña": "Save password",
"Guardar deuda": "Save debt",
"Guardar meta": "Save goal",
"Hazte Pro": "Go Pro",
"Ingreso": "Income",
"Ingresos": "Income",
"Iniciar sesión": "Sign in",
"La contraseña debe tener al menos 6 caracteres.": "The password must be at least 6 characters.",
"Las contraseñas no coinciden.": "Passwords do not match.",
"Limpiar filtros ✕": "Clear filters ✕",
"Listo, tu contraseña se cambió. Ahora inicia sesión con ella desde el botón ☁ Nube.": "Done, your password was changed. Now sign in with it from the ☁ Cloud button.",
"Límite mensual (USD)": "Monthly limit (USD)",
"Mejorar": "Upgrade",
"Mensual": "Monthly",
"Mes": "Month",
"Meta": "Goal",
"Meta total ($)": "Target amount ($)",
"Metas": "Goals",
"Metas de ahorro": "Savings goals",
"Mis cuentas": "My accounts",
"Monto": "Amount",
"Movimientos": "Transactions",
"Movimientos por cuenta": "Transactions by account",
"No pudimos conectar. Intenta de nuevo.": "We couldn't connect. Try again.",
"No pudimos conectar. Revisa tu internet e intenta de nuevo.": "We couldn't connect. Check your internet and try again.",
"No se pudo completar. Intenta de nuevo.": "Couldn't complete the request. Try again.",
"No se pudo conectar con la nube.": "Couldn't connect to the cloud.",
"No se pudo sincronizar. Se reintentará con el próximo cambio.": "Couldn't sync. It will retry with the next change.",
"Nombre (ej: Tarjeta Visa)": "Name (e.g. Visa card)",
"Nombre de la cuenta": "Account name",
"Nombre de la meta": "Goal name",
"Nueva contraseña": "New password",
"Nueva cuenta": "New account",
"Nueva deuda / préstamo": "New debt / loan",
"Nueva meta de ahorro": "New savings goal",
"Pagada": "Paid off",
"Pagado": "Paid",
"Patrimonio neto": "Net worth",
"Pega la clave de licencia que te llegó por correo después de pagar.": "Paste the license key you received by email after paying.",
"Plan": "Plan",
"Precio": "Price",
"Precios": "Pricing",
"Privacidad": "Privacy",
"Recientes": "Recent",
"Reembolsos": "Refunds",
"Reemplaza lo que hay en este dispositivo.": "Replaces what is on this device.",
"Reemplaza lo que hay en la nube.": "Replaces what is in the cloud.",
"Registra una deuda en la pestaña Deudas para asignarle tus pagos.": "Add a debt in the Debts tab to assign your payments to it.",
"Registrar pago": "Record payment",
"Repite la contraseña": "Repeat the password",
"Reporte generado a partir de los datos que registraste en fivvy. No constituye asesoría financiera.": "Report generated from the data you recorded in fivvy. It is not financial advice.",
"Reportes con gráficas": "Reports with charts",
"Reportes y PDF": "Reports and PDF",
"Resumen": "Summary",
"Revisa tu correo para confirmar la cuenta y luego inicia sesión.": "Check your email to confirm your account, then sign in.",
"Saldo disponible + ahorrado en metas − deudas pendientes": "Available balance + saved in goals − outstanding debts",
"Sesión iniciada como": "Signed in as",
"Sin contratos · cancela cuando quieras": "No contracts · cancel anytime",
"Sin gastos en este mes": "No expenses this month",
"Sincronizado": "Synced",
"Sincronizando…": "Syncing…",
"Sincronizar ahora": "Sync now",
"Soporte": "Support",
"Subir los datos de este dispositivo": "Upload this device's data",
"Superada por {a}": "Exceeded by {a}",
"Tasa anual (%)": "Annual rate (%)",
"Te enviamos un enlace a tu correo. Ábrelo desde este mismo dispositivo para crear una contraseña nueva. Revisa también spam.": "We sent a link to your email. Open it on this same device to create a new password. Check spam too.",
"Todas": "All",
"Todo Free": "Everything in Free",
"Todos": "All",
"Total gastado": "Total spent",
"Total hoy": "Total today",
"Tu cuenta ya tiene datos guardados en la nube. ¿Cuáles quieres conservar?": "Your account already has data saved in the cloud. Which do you want to keep?",
"Tu navegador bloqueó la ventana. Permite las ventanas emergentes e intenta de nuevo.": "Your browser blocked the window. Allow pop-ups and try again.",
"Tu sesión venció. Inicia sesión de nuevo.": "Your session expired. Sign in again.",
"Tu suscripción está activa.": "Your subscription is active.",
"Tus movimientos, cuentas, metas, deudas y presupuestos se guardan en tu cuenta y se actualizan en todos tus dispositivos donde inicies sesión.": "Your transactions, accounts, goals, debts and budgets are saved to your account and updated on every device where you sign in.",
"Términos": "Terms",
"Un momento…": "One moment…",
"Usar los datos de mi cuenta": "Use my account's data",
"Ver planes →": "See plans →",
"Verificando…": "Verifying…",
"Ya ahorrado ($)": "Already saved ($)",
"Ya pagado ($)": "Already paid ($)",
"Ya pagué, ingresar mi clave": "I already paid, enter my key",
"Ya tengo una clave de licencia": "I already have a license key",
"anual": "annual",
"aún no tienes presupuestos": "you have no budgets yet",
"cerca del límite": "close to the limit",
"clave de licencia": "license key",
"fivvy-movimientos": "fivvy-transactions",
"fivvy-reporte": "fivvy-report",
"fivvy-respaldo": "fivvy-backup",
"fivvy. · Movimientos": "fivvy. · Transactions",
"fivvy. · Reporte": "fivvy. · Report",
"fivvy. · Reporte de movimientos": "fivvy. · Transactions report",
"mensual": "monthly",
"movimientos": "transactions",
"registra movimientos para ver tus reportes": "record transactions to see your reports",
"registros": "records",
"saldo + metas − deudas": "balance + goals − debts",
"sin deudas registradas": "no debts recorded",
"sin gastos en este mes": "no expenses this month",
"sin metas aún": "no goals yet",
"sin movimientos": "no transactions",
"sin resultados": "no results",
"te pasaste del límite": "over the limit",
"toca “+ Nuevo” para crear el primero": "tap “+ New” to create the first one",
"{a} ahorrado de {b}": "{a} saved of {b}",
"{a} de más": "{a} extra",
"¡Bienvenido a Pro!": "Welcome to Pro!",
"© 2026 fivvy · Todos los derechos reservados": "© 2026 fivvy · All rights reserved",
"¿Cuánto agregar al ahorro?": "How much to add to savings?",
"¿Cuánto pagaste?": "How much did you pay?",
"¿Eliminar la deuda \"{n}\"?": "Delete the debt \"{n}\"?",
"¿Eliminar la meta \"{n}\"? Los movimientos ya registrados no se borran.": "Delete the goal \"{n}\"? Transactions already recorded are not deleted.",
"¿No te llegó? Revisa spam o escríbenos a soporte@fivvy.it.com.": "Didn't get it? Check spam or write to us at soporte@fivvy.it.com.",
"¿Olvidaste tu contraseña?": "Forgot your password?",
"← Volver": "← Back",
"☁ Nube": "☁ Cloud",
"☁ Sincronización": "☁ Sync",
"⬇ Excel": "⬇ Excel",
"⬇ Reporte en Excel": "⬇ Excel report",
"⬇ Reporte en PDF": "⬇ PDF report",
"⬇ Respaldo": "⬇ Backup",
"🎯 Sin meta asignada": "🎯 No goal assigned",
"🎯 ¿A qué meta va este ahorro? (opcional)": "🎯 Which goal is this saving for? (optional)",
"💳 Sin deuda asignada": "💳 No debt assigned",
"💳 ¿A qué deuda va este pago? (opcional)": "💳 Which debt is this payment for? (optional)",
"🔍 Buscar movimientos...": "🔍 Search transactions...",
"Inicio": "Home",
"Tipo": "Type",
"% del total": "% of total",
"Gastos vs mes anterior": "Expenses vs previous month",
"Cuentas": "Accounts",
"Presupuesto": "Budget",
"Deudas": "Debts",
"Reportes": "Reports",
"Presupuesto · este mes": "Budget · this month",
"Presupuestado": "Budgeted",
"Gastado": "Spent",
"Nuevo presupuesto": "New budget",
"Presupuesto: {c}": "Budget: {c}",
"Pagarás en una página segura de Gumroad. Elige allí el plan {p}.": "You'll pay on a secure Gumroad page. Choose the {p} plan there.",
"Al terminar recibirás por correo tu": "When you finish you'll receive your",
"; vuelve aquí y pégala para activar Pro.": "by email; come back here and paste it to activate Pro.",
"Ir a pagar": "Go pay",
"Sin contratos": "No contracts",
"Presupuestos": "Budgets",
"Idioma": "Language",
"Dashboard ": "Dashboard",
"Movimientos ": "Transactions",
"Filtros y búsqueda ": "Filters and search",
"Comida": "Food",
"Transporte": "Transport",
"Ocio": "Leisure",
"Salud": "Health",
"Servicios": "Utilities",
"Ropa": "Clothing",
"Ahorro": "Goal",
"Otro": "Other",
"Salario": "Salary",
"Freelance": "Freelance",
"Ventas": "Sales",
"Bono": "Bonus",
"Regalo": "Gift",
"Efectivo": "Cash",
"Banco": "Bank",
"Tarjeta": "Card",
"Mercado": "Groceries",
"Bus": "Bus",
"Restaurante": "Restaurant",
"Spotify": "Spotify",
"Fondo emergencia": "Emergency fund",
"Vacaciones": "Vacation",
"Tarjeta Banco": "Bank card",
"Préstamo auto": "Car loan",
"Familiar": "Family member",
"Método no permitido.": "Method not allowed.",
"Clave de licencia no válida.": "Invalid license key.",
"No encontramos esa clave. Revisa que esté completa.": "We couldn't find that key. Check that it is complete.",
"No pudimos validar la clave en este momento. Intenta de nuevo.": "We couldn't validate the key right now. Try again.",
"Esta suscripción ya no está activa.": "This subscription is no longer active.",
"No pudimos conectar con el servicio de pagos. Intenta de nuevo.": "We couldn't connect to the payment service. Try again.",
"No pudimos validar esa clave.": "We couldn't validate that key."
};
const tr = (k,v) => {
  let s = (LANG==="en" && EN[k]!==undefined) ? EN[k] : k;
  if(v) s = s.replace(/\{(\w+)\}/g,(m,n)=>v[n]!==undefined?v[n]:m);
  return s;
};
const pg = f => (LANG==="en" ? "/en/" : "/") + f + ".html";
const dn = s => (LANG==="en" && DEMO) ? tr(s) : s;
const an = a => (LANG==="en" && ["a1","a2","a3"].includes(a.id) && ["Efectivo","Banco","Tarjeta"].includes(a.name)) ? tr(a.name) : a.name;
const detectLang = () => { const v = (()=>{try{return JSON.parse(localStorage.getItem("fivvy_lang"));}catch(e){return null;}})();
  if(v==="en"||v==="es") return v;
  return String((typeof navigator!=="undefined"&&navigator.language)||"es").toLowerCase().startsWith("en") ? "en" : "es"; };


const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');`;

const CSS = `
${FONTS}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --ink:#0f0f0f;--paper:#f7f6f2;--cream:#eeecea;--line:#e0ddd8;
  --green:#1a7a4a;--red:#c0392b;--gold:#b8860b;--muted:#8a8680;--card:#ffffff;
  --font:'Outfit',sans-serif;--mono:'IBM Plex Mono',monospace;
}
html{font-size:16px}
body{background:var(--paper);color:var(--ink);font-family:var(--font);min-height:100vh;-webkit-font-smoothing:antialiased}
.wrap{max-width:720px;margin:0 auto;padding:0 1.25rem 2rem}
.header{display:flex;align-items:center;justify-content:space-between;padding:1.75rem 0 1.5rem;border-bottom:2px solid var(--ink)}
.logo{font-size:1.7rem;font-weight:700;letter-spacing:-0.5px}
.logo em{font-style:normal;font-weight:300;color:var(--muted)}
.badge{font-family:var(--mono);font-size:.65rem;letter-spacing:1.5px;text-transform:uppercase;padding:.3rem .65rem;border:1px solid var(--line);border-radius:2px;color:var(--muted)}
.badge.pro{border-color:var(--gold);color:var(--gold);background:rgba(184,134,11,.06)}
.lang-toggle{display:flex;border:1px solid var(--line);border-radius:4px;overflow:hidden}.lang-toggle button{background:none;border:none;padding:.3rem .5rem;font-family:var(--mono);font-size:.65rem;cursor:pointer;color:var(--muted)}.lang-toggle button.on{background:var(--ink);color:var(--paper)}
.demo-note{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.35rem .75rem;background:#f4efdf;border:1px solid #e6dcb8;border-left:3px solid var(--gold);border-radius:3px;padding:.55rem .8rem;margin-bottom:.75rem;font-size:.78rem;line-height:1.45;color:#5c4a12}
.demo-note button{background:none;border:none;padding:0;font-family:var(--font);font-size:.74rem;font-weight:600;color:#5c4a12;text-decoration:underline;cursor:pointer;white-space:nowrap}
.btn-upgrade{background:var(--ink);color:var(--paper);border:none;border-radius:3px;padding:.4rem .85rem;font-family:var(--font);font-size:.8rem;font-weight:600;cursor:pointer}
.nav{display:flex;border-bottom:1px solid var(--line);margin-bottom:1.75rem;overflow-x:auto}
.nav-btn{flex-shrink:0;padding:.9rem .75rem;background:none;border:none;border-bottom:2px solid transparent;font-family:var(--font);font-size:.82rem;font-weight:500;color:var(--muted);cursor:pointer;transition:all .15s;margin-bottom:-1px;white-space:nowrap}
.nav-btn:hover{color:var(--ink)}
.nav-btn.on{color:var(--ink);border-bottom-color:var(--ink)}
.hero{padding:2rem 0 1.75rem;text-align:center;border-bottom:1px solid var(--line);margin-bottom:1.75rem}
.hero-label{font-family:var(--mono);font-size:.7rem;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:.75rem}
.hero-amt{font-weight:700;font-size:clamp(2.5rem,8vw,4rem);letter-spacing:-2px;line-height:1}
.pos{color:var(--green)}.neg{color:var(--red)}
.hero-net{margin-top:1rem;font-size:.8rem;color:var(--muted)}.hero-net b{margin-left:.35rem;font-family:var(--mono);font-size:.95rem}.hero-net span{display:block;font-size:.65rem;margin-top:.15rem}
.hero-sub{display:flex;justify-content:center;gap:2rem;margin-top:1.1rem;flex-wrap:wrap}
.stat-label{font-family:var(--mono);font-size:.6rem;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:.2rem}
.stat-val{font-weight:600;font-size:1.2rem;letter-spacing:-.5px}
.form-card{background:var(--card);border:1px solid var(--line);border-radius:4px;padding:1.25rem;margin-bottom:1.75rem}
.form-lbl{font-family:var(--mono);font-size:.68rem;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:.75rem}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-bottom:.6rem}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.6rem;margin-bottom:.6rem}
.inp{width:100%;background:var(--paper);border:1px solid var(--line);border-radius:3px;padding:.6rem .75rem;font-family:var(--font);font-size:.875rem;color:var(--ink);outline:none;transition:border-color .15s}
.inp:focus{border-color:var(--ink)}
.inp::placeholder{color:var(--muted)}
.inp option{background:var(--paper)}
.seg{display:flex;border:1px solid var(--line);border-radius:3px;overflow:hidden;margin-bottom:.6rem}
.seg button{flex:1;padding:.6rem;border:none;background:none;font-family:var(--font);font-size:.8rem;font-weight:500;color:var(--muted);cursor:pointer;transition:all .15s}
.seg button.exp{background:var(--red);color:#fff}
.seg button.inc{background:var(--green);color:#fff}
.add-btn{background:var(--ink);color:var(--paper);border:none;border-radius:3px;padding:.6rem 1.1rem;font-family:var(--font);font-size:.875rem;font-weight:600;cursor:pointer;width:100%;margin-top:.4rem}
.sec-lbl{font-family:var(--mono);font-size:.68rem;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:.75rem;display:flex;justify-content:space-between;align-items:center}
.tx-list{display:flex;flex-direction:column}
.tx{display:flex;align-items:center;gap:.9rem;padding:.9rem 0;border-bottom:1px solid var(--line)}
.tx:last-child{border-bottom:none}
.dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.tx-body{flex:1;min-width:0}
.tx-name{font-size:.875rem;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-meta{font-family:var(--mono);font-size:.68rem;color:var(--muted);margin-top:.1rem}
.tx-amt{font-weight:600;font-size:1rem;flex-shrink:0}
.del-btn{background:none;border:none;color:var(--muted);cursor:pointer;font-size:.9rem;opacity:.35;transition:opacity .15s;flex-shrink:0}
.del-btn:hover{opacity:1;color:var(--red)}
.empty{text-align:center;padding:3rem 0;color:var(--muted);font-family:var(--mono);font-size:.78rem;letter-spacing:1px}

/* SEARCH & FILTERS */
.search-bar{display:flex;gap:.6rem;margin-bottom:1rem;align-items:center}
.search-inp{flex:1;background:var(--card);border:1px solid var(--line);border-radius:3px;padding:.6rem .85rem;font-family:var(--font);font-size:.875rem;color:var(--ink);outline:none;transition:border-color .15s}
.search-inp:focus{border-color:var(--ink)}
.search-inp::placeholder{color:var(--muted)}
.filter-row{display:flex;gap:.5rem;margin-bottom:1.25rem;flex-wrap:wrap}
.filter-btn{background:none;border:1px solid var(--line);border-radius:999px;padding:.3rem .75rem;font-family:var(--font);font-size:.75rem;color:var(--muted);cursor:pointer;transition:all .15s;white-space:nowrap}
.filter-btn:hover{border-color:var(--ink);color:var(--ink)}
.filter-btn.on{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.date-filters{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-bottom:1rem}

/* ACCOUNTS */
.accounts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:.75rem;margin-bottom:1.75rem}
.account-card{background:var(--card);border:1px solid var(--line);border-radius:6px;padding:1rem;cursor:pointer;transition:all .15s;position:relative}
.account-card:hover{border-color:var(--ink)}
.account-card.selected{border-color:var(--ink);background:var(--cream)}
.account-card.all{border-style:dashed}
.acc-icon{font-size:1.3rem;margin-bottom:.4rem}
.acc-name{font-size:.8rem;font-weight:600;margin-bottom:.2rem}
.acc-bal{font-family:var(--mono);font-size:.75rem}
.acc-del{position:absolute;top:.5rem;right:.5rem;background:none;border:none;color:var(--muted);cursor:pointer;font-size:.75rem;opacity:.4;transition:opacity .15s}
.acc-del:hover{opacity:1;color:var(--red)}

/* BUDGET */
.bud-list{display:flex;flex-direction:column;gap:.85rem}
.bud{background:var(--card);border:1px solid var(--line);border-radius:4px;padding:1rem 1.1rem}
.bud-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.55rem}
.bud-cat{font-size:.875rem;font-weight:600}
.bud-nums{font-family:var(--mono);font-size:.68rem;color:var(--muted)}
.track{height:4px;background:var(--line);border-radius:2px;overflow:hidden}
.fill{height:100%;border-radius:2px;transition:width .4s ease}
.bud-pct{font-family:var(--mono);font-size:.62rem;color:var(--muted);margin-top:.3rem;text-align:right}

/* GOALS */
.goal-card{background:var(--card);border:1px solid var(--line);border-radius:6px;padding:1.1rem;margin-bottom:.85rem}
.goal-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:.75rem}
.goal-info{flex:1}
.goal-name{font-size:.9rem;font-weight:600;margin-bottom:.15rem}
.goal-detail{font-family:var(--mono);font-size:.68rem;color:var(--muted)}
.goal-pct{font-family:var(--mono);font-size:.7rem;margin-top:.35rem;text-align:right}
.goal-add-btn{background:none;border:1px solid var(--line);border-radius:3px;padding:.3rem .65rem;font-family:var(--font);font-size:.75rem;font-weight:500;color:var(--ink);cursor:pointer;margin-left:.75rem;white-space:nowrap}
.goal-add-btn:hover{background:var(--cream)}

/* DEBTS */
.debt-card{background:var(--card);border:1px solid var(--line);border-radius:6px;padding:1.1rem;margin-bottom:.85rem}
.debt-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:.5rem}
.debt-name{font-size:.9rem;font-weight:600}
.debt-amt{font-family:var(--mono);font-size:.9rem;color:var(--red);font-weight:600}
.debt-meta{font-family:var(--mono);font-size:.68rem;color:var(--muted);margin-bottom:.5rem}
.debt-progress{display:flex;justify-content:space-between;font-family:var(--mono);font-size:.65rem;color:var(--muted);margin-top:.35rem}

/* PAYWALL */
.paywall{border:1.5px dashed var(--line);border-radius:4px;padding:2.5rem 1.5rem;text-align:center;margin-top:1.5rem}
.paywall h2{font-weight:700;font-size:1.45rem;margin-bottom:.4rem}
.paywall p{font-size:.83rem;color:var(--muted);max-width:300px;margin:0 auto 1.25rem;line-height:1.6}
.paywall ul{list-style:none;max-width:220px;margin:0 auto 1.25rem;text-align:left;display:flex;flex-direction:column;gap:.35rem}
.paywall ul li{font-size:.8rem;color:var(--muted)}
.paywall ul li::before{content:'→ '}
.btn-pay{background:var(--ink);color:var(--paper);border:none;border-radius:3px;padding:.7rem 1.4rem;font-family:var(--font);font-size:.875rem;font-weight:600;cursor:pointer}

/* MODAL */
.overlay{position:fixed;inset:0;background:rgba(15,15,15,.6);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:100;animation:fi .2s ease}
.modal{background:var(--paper);border:1.5px solid var(--ink);border-radius:4px;padding:2rem;max-width:440px;width:93%;animation:su .2s ease;max-height:92vh;overflow-y:auto}
.btoggle{display:flex;border:1px solid var(--line);border-radius:3px;overflow:hidden;margin-bottom:1.1rem}
.btoggle button{flex:1;padding:.52rem;border:none;background:none;font-family:var(--font);font-size:.8rem;font-weight:500;color:var(--muted);cursor:pointer;transition:all .15s}
.btoggle button.on{background:var(--ink);color:var(--paper)}
.plans{display:grid;grid-template-columns:1fr 1fr;gap:.65rem;margin-bottom:1.1rem}
.plan{border:1.5px solid var(--line);border-radius:3px;padding:1rem;cursor:pointer;transition:all .15s}
.plan:hover{border-color:var(--ink)}
.plan.sel{border-color:var(--ink);background:var(--cream)}
.plan-name{font-family:var(--mono);font-size:.6rem;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:.35rem}
.plan-price{font-weight:700;font-size:1.5rem;letter-spacing:-.5px}
.plan-price span{font-size:.72rem;color:var(--muted);font-weight:400}
.plan-save{font-family:var(--mono);font-size:.6rem;color:var(--green);margin-top:.15rem}
.plan-feats{list-style:none;margin-top:.65rem;display:flex;flex-direction:column;gap:.28rem}
.plan-feats li{font-size:.72rem;display:flex;gap:.3rem}
.plan-feats li.y{color:var(--ink)}.plan-feats li.y::before{content:'✓';font-weight:700}
.plan-feats li.n{color:var(--muted)}.plan-feats li.n::before{content:'–'}
.order{background:var(--cream);border:1px solid var(--line);border-radius:3px;padding:.85rem 1rem;margin-bottom:.9rem}
.order-row{display:flex;justify-content:space-between;font-size:.8rem;margin-bottom:.22rem}
.order-row .ol{color:var(--muted)}
.order-div{border:none;border-top:1px solid var(--line);margin:.45rem 0}
.order-total{display:flex;justify-content:space-between;font-weight:700;font-size:1.05rem}
.methods{display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:.9rem}
.method{font-family:var(--mono);font-size:.65rem;background:var(--cream);border:1px solid var(--line);border-radius:2px;padding:.18rem .45rem;color:var(--muted)}
.btn-main{width:100%;padding:.82rem;background:var(--ink);color:var(--paper);border:none;border-radius:3px;font-family:var(--font);font-size:.9rem;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.4rem}
.btn-main:hover{opacity:.85}
.btn-main:disabled{opacity:.35;cursor:not-allowed}
.btn-ghost{width:100%;padding:.72rem;background:none;color:var(--ink);border:1px solid var(--line);border-radius:3px;font-family:var(--font);font-size:.875rem;font-weight:500;cursor:pointer;margin-top:.45rem}
.btn-demo{background:none;border:none;color:var(--muted);font-family:var(--mono);font-size:.65rem;cursor:pointer;text-decoration:underline;display:block;margin:.65rem auto 0}
.back-btn{background:none;border:1px solid var(--line);border-radius:3px;padding:.33rem .65rem;font-family:var(--font);font-size:.78rem;cursor:pointer;margin-right:.65rem}
.spin{width:34px;height:34px;border:2px solid var(--line);border-top-color:var(--ink);border-radius:50%;animation:rot .8s linear infinite;margin:0 auto 1rem}
.check-icon{font-size:2.8rem;display:block;margin-bottom:.85rem;animation:po .35s ease}

/* FOOTER */
.footer{border-top:1px solid var(--line);padding:2rem 0 5rem;margin-top:3rem}
.footer-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;flex-wrap:wrap;gap:.75rem}
.footer-logo{font-size:1.1rem;font-weight:700}
.footer-logo em{font-style:normal;font-weight:300;color:var(--muted)}
.footer-links{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem}
.footer-links a{font-family:var(--mono);font-size:.65rem;color:var(--muted);text-decoration:none;letter-spacing:.5px;transition:color .15s}
.footer-links a:hover{color:var(--ink)}
.footer-copy{font-family:var(--mono);font-size:.62rem;color:var(--muted)}
.support-btn{position:fixed;bottom:1.5rem;right:1.5rem;background:var(--ink);color:var(--paper);width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.4rem;text-decoration:none;z-index:50;transition:transform .2s}
.support-btn:hover{transform:scale(1.08)}

@keyframes fi{from{opacity:0}to{opacity:1}}
@keyframes su{from{transform:translateY(10px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes rot{to{transform:rotate(360deg)}}
@keyframes po{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}
@media(max-width:480px){
  .plans{grid-template-columns:1fr}
  .hero-sub{gap:1.25rem}
  .g3{grid-template-columns:1fr 1fr}
  .accounts-grid{grid-template-columns:1fr 1fr}
}
`;

const CATS = {
  Comida:"#c0392b", Transporte:"#2980b9", Ocio:"#8e44ad",
  Salud:"#27ae60", Servicios:"#d35400", Ropa:"#16a085",
  Ahorro:"#b8860b", Deudas:"#6c3483", Otro:"#7f8c8d"
};
const INCOME_CATS = {
  Salario:"#1a7a4a", Freelance:"#2e9e6b", Ventas:"#17a589",
  Bono:"#b8860b", Regalo:"#af7ac5", Otro:"#7f8c8d"
};
const catsFor = type => Object.keys(type==="i"?INCOME_CATS:CATS);
const BUDGETS = [
  {cat:"Comida",limit:500},{cat:"Transporte",limit:200},
  {cat:"Ocio",limit:150},{cat:"Servicios",limit:300}
];
const DEFAULT_ACCOUNTS = [
  {id:"a1", name:"Efectivo",  icon:"💵", color:"#27ae60"},
  {id:"a2", name:"Banco",     icon:"🏦", color:"#2980b9"},
  {id:"a3", name:"Tarjeta",   icon:"💳", color:"#8e44ad"},
];
const SEED_TXS = [
  {id:1,name:"Salario",    cat:"Otro",      amount:2800,  date:"01 Mar",type:"i",accountId:"a2"},
  {id:2,name:"Mercado",    cat:"Comida",    amount:-95,   date:"03 Mar",type:"e",accountId:"a1"},
  {id:3,name:"Bus",        cat:"Transporte",amount:-30,   date:"05 Mar",type:"e",accountId:"a1"},
  {id:4,name:"Freelance",  cat:"Otro",      amount:350,   date:"08 Mar",type:"i",accountId:"a2"},
  {id:5,name:"Restaurante",cat:"Comida",    amount:-42,   date:"10 Mar",type:"e",accountId:"a3"},
  {id:6,name:"Spotify",    cat:"Ocio",      amount:-9.99, date:"12 Mar",type:"e",accountId:"a3"},
];
const SEED_GOALS = [
  {id:"g1",name:"Fondo emergencia",icon:"🛡️",target:5000,saved:1200,color:"#2980b9"},
  {id:"g2",name:"Vacaciones",      icon:"✈️",target:2000,saved:650, color:"#d35400"},
];
const SEED_DEBTS = [
  {id:"d1",name:"Tarjeta Banco",creditor:"Banco",total:3000,paid:800,  rate:18,monthly:150,color:"#c0392b"},
  {id:"d2",name:"Préstamo auto", creditor:"Familiar",total:5000,paid:2000,rate:0, monthly:250,color:"#8e44ad"},
];

// ── MODO DEMOSTRACIÓN ─────────────────────────────────────────────
// Quien aún no ha registrado datos propios ve datos de ejemplo EN MEMORIA:
// nunca se guardan en el dispositivo ni se sincronizan. Al pasar a "mis datos"
// el ejemplo se descarta por completo, así que nunca se mezcla con datos reales.
const sameJSON = (a,b) => JSON.stringify(a)===JSON.stringify(b);
function initData() {
  const sTxs=load("fivvy_txs",null), sGoals=load("fivvy_goals",null), sDebts=load("fivvy_debts",null);
  const onlySeeds = (sTxs===null||sameJSON(sTxs,SEED_TXS)) && (sGoals===null||sameJSON(sGoals,SEED_GOALS)) && (sDebts===null||sameJSON(sDebts,SEED_DEBTS));
  if(!load("fivvy_license",null) && load("fivvy_mode",null)!=="real" && onlySeeds)
    return {demo:true, txs:SEED_TXS, goals:SEED_GOALS, debts:SEED_DEBTS, nextId:7};
  // Datos reales. Si el usuario guardó antes de esta versión, se quitan los ejemplos intactos que se habían guardado.
  const strip = (arr,seed) => Array.isArray(arr) ? arr.filter(x=>!seed.some(sd=>sameJSON(sd,x))) : [];
  const txs = strip(sTxs,SEED_TXS);
  const nextId = Math.max(load("fivvy_nextid",1), ...txs.map(t=>(+t.id||0)+1), 1);
  return {demo:false, txs, goals:strip(sGoals,SEED_GOALS), debts:strip(sDebts,SEED_DEBTS), nextId};
}

const LOC = () => LANG==="en" ? "en-US" : "es-EC";
const fmt    = n => "$" + Math.abs(n).toLocaleString(LOC(),{minimumFractionDigits:2,maximumFractionDigits:2});
// Saldos: muestra el signo "-" explícitamente (además del color rojo). Redondea a centavos para no mostrar "-$0,00".
const fmtS   = n => (Math.round(n*100)<0?"-":"") + fmt(n);
// Porcentajes: con un decimal cuando el avance es menor a 1 % (0,4 % no debe verse como 0 %).
const pctTxt = p => (p>0&&p<1) ? (Math.round(p*10)/10 || 0.1).toString().replace(".",",") : p.toFixed(0);
// El valor interno de la categoría sigue siendo "Ahorro" (compatibilidad con datos y sincronización); solo cambia lo que se muestra.
const catLabel = c => c==="Ahorro" ? tr("Meta") : tr(c);
const catColor = c => CATS[c] ?? INCOME_CATS[c] ?? "#7f8c8d";
const MESES = {ene:0,jan:0,feb:1,mar:2,abr:3,apr:3,may:4,jun:5,jul:6,ago:7,aug:7,sep:8,set:8,oct:9,nov:10,dic:11,dec:11};
// Fecha ISO (AAAA-MM-DD) de un movimiento; los antiguos solo tienen "05 dic" y se asume el año actual
const txISO = t => {
  if(t.iso) return t.iso;
  const m = String(t.date||"").trim().toLowerCase().match(/^(\d{1,2})[\s\-.\/]*([a-záéíóú]{3})/);
  if(!m || MESES[m[2]]===undefined) return "";
  const y = new Date().getFullYear();
  return `${y}-${String(MESES[m[2]]+1).padStart(2,"0")}-${m[1].padStart(2,"0")}`;
};
// Fecha para mostrar, con año: "05 dic 2026"
const showDate = t => {
  const iso = txISO(t);
  if(!iso) return t.date;
  return new Date(iso+"T12:00:00").toLocaleDateString(LOC(),{day:"2-digit",month:"short",year:"numeric"}).replace(/[.,]/g,"").replace(/\s+de\s+/g," ");
};
const todayISO = () => new Date().toISOString().split("T")[0];
const fmtDate  = iso => new Date(iso+"T12:00:00").toLocaleDateString(LOC(),{day:"2-digit",month:"short"});

const save = (k,v) => { try{localStorage.setItem(k,JSON.stringify(v));}catch(e){} };
const load = (k,d) => { try{const v=localStorage.getItem(k);return v!==null?JSON.parse(v):d;}catch(e){return d;} };

// ── XLSX (sin librerías): genera un .xlsx real con colores y formato ──
const _crcT = (()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
const _crc = b => {let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=_crcT[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;};
const _xe = v => String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function _zip(files){
  const enc=new TextEncoder(); const parts=[]; const central=[]; let offset=0;
  const u16=n=>[n&255,(n>>8)&255], u32=n=>[n&255,(n>>8)&255,(n>>16)&255,(n>>>24)&255];
  const d=new Date(); const dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1))&0xFFFF;
  const dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate())&0xFFFF;
  files.forEach(([name,text])=>{
    const nb=enc.encode(name), data=enc.encode(text), crc=_crc(data);
    const local=[0x50,0x4b,3,4,...u16(20),...u16(0x0800),...u16(0),...u16(dt),...u16(dd),...u32(crc),...u32(data.length),...u32(data.length),...u16(nb.length),...u16(0)];
    parts.push(new Uint8Array(local),nb,data);
    central.push([new Uint8Array([0x50,0x4b,1,2,...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(dt),...u16(dd),...u32(crc),...u32(data.length),...u32(data.length),...u16(nb.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(offset)]),nb]);
    offset+=local.length+nb.length+data.length;
  });
  let csize=0; central.forEach(([h,n])=>{parts.push(h,n);csize+=h.length+n.length;});
  parts.push(new Uint8Array([0x50,0x4b,5,6,...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(csize),...u32(offset),...u16(0)]));
  return new Blob(parts,{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
function _colName(i){let s="";i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26);}return s;}
// sheets: [{name, widths:[..], rows:[[cell|null,...]], merges:["A1:F1"]}], cell: {v, s:{b,color,fill,fmt,al,sz,border}}
function buildXlsx(sheets){
  const fonts=['<font><sz val="11"/><name val="Calibri"/></font>'], fills=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'];
  const borders=['<border><left/><right/><top/><bottom/><diagonal/></border>','<border><left style="thin"><color rgb="FFD9D6D0"/></left><right style="thin"><color rgb="FFD9D6D0"/></right><top style="thin"><color rgb="FFD9D6D0"/></top><bottom style="thin"><color rgb="FFD9D6D0"/></bottom><diagonal/></border>'];
  const numFmts={money:[164,'"$"#,##0.00;[Red]-"$"#,##0.00'],date:[165,'dd/mm/yyyy'],pct:[9,null]};
  const xfs=['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'], cache={};
  const idx=(arr,x)=>{let i=arr.indexOf(x);if(i<0){arr.push(x);i=arr.length-1;}return i;};
  const style=s=>{
    if(!s) return 0; const key=JSON.stringify(s); if(cache[key]!==undefined) return cache[key];
    const f=idx(fonts,`<font>${s.b?"<b/>":""}<sz val="${s.sz||11}"/>${s.color?`<color rgb="FF${s.color}"/>`:""}<name val="Calibri"/></font>`);
    const fl=s.fill?idx(fills,`<fill><patternFill patternType="solid"><fgColor rgb="FF${s.fill}"/><bgColor indexed="64"/></patternFill></fill>`):0;
    const b=s.border?1:0; const nf=s.fmt?numFmts[s.fmt][0]:0;
    const al=`<alignment horizontal="${s.al||(s.fmt==="money"||s.fmt==="pct"?"right":"left")}" vertical="center"/>`;
    xfs.push(`<xf numFmtId="${nf}" fontId="${f}" fillId="${fl}" borderId="${b}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">${al}</xf>`);
    cache[key]=xfs.length-1; return cache[key];
  };
  const sheetXml=sh=>{
    const rows=sh.rows.map((r,ri)=>{
      const cells=r.map((c,ci)=>{
        if(c===null||c===undefined) return "";
        const ref=_colName(ci)+(ri+1), st=style(c.s), v=c.v;
        if(typeof v==="number") return `<c r="${ref}" s="${st}"><v>${v}</v></c>`;
        if(c.date){ const serial=Math.round((Date.UTC(+v.slice(0,4),+v.slice(5,7)-1,+v.slice(8,10))-Date.UTC(1899,11,30))/86400000); return `<c r="${ref}" s="${st}"><v>${serial}</v></c>`; }
        return `<c r="${ref}" s="${st}" t="inlineStr"><is><t xml:space="preserve">${_xe(v)}</t></is></c>`;
      }).join("");
      const h=sh.heights&&sh.heights[ri]?` ht="${sh.heights[ri]}" customHeight="1"`:"";
      return `<row r="${ri+1}"${h}>${cells}</row>`;
    }).join("");
    const cols=sh.widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("");
    const merges=sh.merges&&sh.merges.length?`<mergeCells count="${sh.merges.length}">${sh.merges.map(m=>`<mergeCell ref="${m}"/>`).join("")}</mergeCells>`:"";
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols>${cols}</cols><sheetData>${rows}</sheetData>${merges}</worksheet>`;
  };
  const sheetXmls=sheets.map(sheetXml); // registra estilos antes de armar styles.xml
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="${_xe(numFmts.money[1])}"/><numFmt numFmtId="165" formatCode="${numFmts.date[1]}"/></numFmts><fonts count="${fonts.length}">${fonts.join("")}</fonts><fills count="${fills.length}">${fills.join("")}</fills><borders count="${borders.length}">${borders.join("")}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const files=[
    ["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`],
    ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ["xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${_xe(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets></workbook>`],
    ["xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ["xl/styles.xml",styles],
    ...sheetXmls.map((x,i)=>[`xl/worksheets/sheet${i+1}.xml`,x]),
  ];
  return _zip(files);
}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

// ── Hojas de Excel ────────────────────────────────────────────────
const tint = (hex,p=.82) => { const n=parseInt(hex.replace("#",""),16); const m=c=>Math.round(c+(255-c)*p).toString(16).padStart(2,"0"); return (m(n>>16)+m((n>>8)&255)+m(n&255)).toUpperCase(); };
const X_HEAD = {b:1,color:"FFFFFF",fill:"0F0F0F",al:"center",border:1};
const X_GREEN = "1A7A4A", X_RED = "C0392B";
const genDate = () => new Date().toLocaleDateString(LOC(),{day:"2-digit",month:"long",year:"numeric"});

function movimientosSheet(txs, accounts) {
  const inc = txs.filter(t=>t.type==="i").reduce((s,t)=>s+Math.abs(t.amount),0);
  const exp = txs.filter(t=>t.type==="e"&&t.cat!=="Ahorro").reduce((s,t)=>s+Math.abs(t.amount),0);
  const sav = txs.filter(t=>t.type==="e"&&t.cat==="Ahorro").reduce((s,t)=>s+Math.abs(t.amount),0);
  const rows = [
    [{v:tr("fivvy. · Movimientos"),s:{b:1,sz:16}}],
    [{v:tr("Generado el")+" "+genDate(),s:{color:"8A8680"}}],
    [],
    [{v:tr("Ingresos"),s:{b:1,fill:tint(X_GREEN,.85),border:1}},{v:inc,s:{b:1,color:X_GREEN,fill:tint(X_GREEN,.85),fmt:"money",border:1}}],
    [{v:tr("Gastos"),s:{b:1,fill:tint(X_RED,.85),border:1}},{v:-exp,s:{b:1,color:X_RED,fill:tint(X_RED,.85),fmt:"money",border:1}}],
    [{v:tr("Metas"),s:{b:1,fill:tint("B8860B",.85),border:1}},{v:-sav,s:{b:1,color:"B8860B",fill:tint("B8860B",.85),fmt:"money",border:1}}],
    [{v:tr("Balance"),s:{b:1,fill:"EEECEA",border:1}},{v:inc-exp-sav,s:{b:1,color:inc-exp-sav<0?X_RED:X_GREEN,fill:"EEECEA",fmt:"money",border:1}}],
    [],
    ["Fecha","Descripción","Categoría","Cuenta","Tipo","Monto"].map(h=>({v:tr(h),s:X_HEAD})),
  ];
  [...txs].sort((a,b)=>txISO(b).localeCompare(txISO(a))).forEach(t=>{
    const isInc = t.type==="i", iso = txISO(t), c = catColor(t.cat);
    rows.push([
      iso?{v:iso,date:1,s:{fmt:"date",border:1,al:"center"}}:{v:t.date||"",s:{border:1,al:"center"}},
      {v:t.name,s:{border:1}},
      {v:catLabel(t.cat),s:{border:1,b:1,color:c.replace("#",""),fill:tint(c)}},
      {v:accounts.find(a=>a.id===t.accountId)?.name ?? tr("General"),s:{border:1}},
      {v:isInc?tr("Ingreso"):tr("Gasto"),s:{border:1,al:"center",b:1,color:isInc?X_GREEN:X_RED,fill:tint(isInc?X_GREEN:X_RED,.88)}},
      {v:isInc?Math.abs(t.amount):-Math.abs(t.amount),s:{border:1,fmt:"money",color:isInc?X_GREEN:X_RED}},
    ]);
  });
  return {name:tr("Movimientos"),widths:[14,32,16,16,12,16],rows,merges:["A1:F1"],heights:{0:28}};
}

function exportExcel(txs, accounts) {
  downloadBlob(buildXlsx([movimientosSheet(txs,accounts)]),tr("fivvy-movimientos")+".xlsx");
}

function exportReportXLSX(byMonth, cur, monthLongFn, txs, accounts) {
  const months = Object.keys(byMonth).sort();
  const tot = byMonth[cur].e || 1;
  const cap = t => t.charAt(0).toUpperCase()+t.slice(1);
  const rows = [
    [{v:tr("fivvy. · Reporte"),s:{b:1,sz:16}}],
    [{v:tr("Generado el")+" "+genDate(),s:{color:"8A8680"}}],
    [],
    [{v:tr("Gastos por categoría")+" · "+cap(monthLongFn(cur)),s:{b:1,sz:13}}],
    ["Categoría","Monto","% del total"].map(h=>({v:tr(h),s:X_HEAD})),
  ];
  Object.entries(byMonth[cur].cats).sort((a,b)=>b[1]-a[1]).forEach(([c,v])=>{
    const col = catColor(c);
    rows.push([
      {v:catLabel(c),s:{border:1,b:1,color:col.replace("#",""),fill:tint(col)}},
      {v:v,s:{border:1,fmt:"money"}},
      {v:v/tot,s:{border:1,fmt:"pct"}},
    ]);
  });
  rows.push([
    {v:tr("Total gastado"),s:{b:1,fill:"EEECEA",border:1}},
    {v:byMonth[cur].e,s:{b:1,fill:"EEECEA",border:1,fmt:"money"}},
    {v:1,s:{b:1,fill:"EEECEA",border:1,fmt:"pct"}},
  ]);
  rows.push([]);
  rows.push([{v:tr("Comparativa mes a mes"),s:{b:1,sz:13}}]);
  rows.push(["Mes","Ingresos","Gastos","Metas","Balance","Gastos vs mes anterior"].map(h=>({v:tr(h),s:X_HEAD})));
  months.forEach((k,i)=>{
    const prev = i>0?byMonth[months[i-1]].e:null;
    const ch = prev&&prev>0 ? (byMonth[k].e-prev)/prev : null;
    const bal = byMonth[k].i-byMonth[k].e-byMonth[k].s;
    rows.push([
      {v:cap(monthLongFn(k)),s:{border:1,b:1}},
      {v:byMonth[k].i,s:{border:1,fmt:"money",color:X_GREEN,fill:tint(X_GREEN,.88)}},
      {v:byMonth[k].e,s:{border:1,fmt:"money",color:X_RED,fill:tint(X_RED,.88)}},
      {v:byMonth[k].s,s:{border:1,fmt:"money",color:"B8860B"}},
      {v:bal,s:{border:1,fmt:"money",b:1,color:bal<0?X_RED:X_GREEN}},
      ch===null?{v:"—",s:{border:1,al:"center",color:"8A8680"}}:{v:ch,s:{border:1,fmt:"pct",color:ch>0?X_RED:X_GREEN}},
    ]);
  });
  const resumen = {name:tr("Resumen"),widths:[28,18,18,18,18,24],rows,merges:["A1:F1"],heights:{0:28}};
  downloadBlob(buildXlsx([resumen,movimientosSheet(txs,accounts)]),tr("fivvy-reporte")+".xlsx");
}

// ── ADD FORM ──────────────────────────────────────────────────────
function AddForm({ form, setForm, onAdd, accounts, goals=[], debts=[], isPro=false }) {
  return (
    <div className="form-card">
      <div className="form-lbl">{tr("Agregar movimiento")}</div>
      <div className="g2">
        <input className="inp" placeholder={tr("Descripción")}
          value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}
          onKeyDown={e=>e.key==="Enter"&&onAdd()}/>
        <input className="inp" type="number" placeholder="0.00"
          value={form.amount} onChange={e=>setForm(f=>({...f,amount:e.target.value}))}
          onKeyDown={e=>e.key==="Enter"&&onAdd()}/>
      </div>
      <div className="g3">
        <select className="inp" value={form.cat} onChange={e=>setForm(f=>({...f,cat:e.target.value}))}>
          {catsFor(form.type).map(c=><option key={c} value={c}>{catLabel(c)}</option>)}
        </select>
        <input className="inp" type="date" value={form.date}
          onChange={e=>setForm(f=>({...f,date:e.target.value}))}/>
        <select className="inp" value={form.accountId} onChange={e=>setForm(f=>({...f,accountId:e.target.value}))}>
          {accounts.map(a=><option key={a.id} value={a.id}>{a.icon} {an(a)}</option>)}
        </select>
      </div>
      {form.type==="e"&&form.cat==="Ahorro"&&(
        goals.length>0
          ? <select className="inp" style={{marginBottom:".6rem"}} value={form.goalId||""} onChange={e=>setForm(f=>({...f,goalId:e.target.value}))}>
              <option value="">{tr("🎯 ¿A qué meta va este ahorro? (opcional)")}</option>
              {goals.map(g=><option key={g.id} value={g.id}>{g.icon} {dn(g.name)}</option>)}
            </select>
          : <div style={{fontSize:".72rem",color:"var(--muted)",marginBottom:".6rem",lineHeight:1.5}}>
              {isPro?tr("Crea una meta en la pestaña Metas para asignarle tus ahorros."):tr("Con el Plan Pro puedes asignar tus ahorros a una meta.")}
            </div>
      )}
      {form.type==="e"&&form.cat==="Deudas"&&(
        debts.length>0
          ? <select className="inp" style={{marginBottom:".6rem"}} value={form.debtId||""} onChange={e=>setForm(f=>({...f,debtId:e.target.value}))}>
              <option value="">{tr("💳 ¿A qué deuda va este pago? (opcional)")}</option>
              {debts.map(d=><option key={d.id} value={d.id}>{dn(d.name)}</option>)}
            </select>
          : <div style={{fontSize:".72rem",color:"var(--muted)",marginBottom:".6rem",lineHeight:1.5}}>
              {isPro?tr("Registra una deuda en la pestaña Deudas para asignarle tus pagos."):tr("Con el Plan Pro puedes asignar tus pagos a una deuda.")}
            </div>
      )}
      <div className="seg">
        <button className={form.type==="e"?"exp":""} onClick={()=>setForm(f=>({...f,type:"e",cat:catsFor("e").includes(f.cat)?f.cat:"Comida"}))}>{tr("Gasto")}</button>
        <button className={form.type==="i"?"inc":""} onClick={()=>setForm(f=>({...f,type:"i",cat:catsFor("i").includes(f.cat)?f.cat:"Salario"}))}>{tr("Ingreso")}</button>
      </div>
      <button className="add-btn" onClick={onAdd}>{tr("+ Agregar")}</button>
    </div>
  );
}

// ── TX ROW ────────────────────────────────────────────────────────
function TxRow({ t, showDel, onDel, onEdit, accName }) {
  return (
    <div className="tx">
      <div className="dot" style={{background:catColor(t.cat)}}/>
      <div className="tx-body">
        <div className="tx-name">{dn(t.name)}</div>
        <div className="tx-meta">{catLabel(t.cat)} · {showDate(t)}{accName ? ` · ${accName}` : ""}{t.goalName ? ` · 🎯 ${t.goalName}` : ""}{t.debtName ? ` · 💳 ${t.debtName}` : ""}</div>
      </div>
      <div className="tx-amt" style={{color:t.type==="i"?"var(--green)":"var(--red)"}}>
        {t.type==="i"?"+":"-"}{fmt(t.amount)}
      </div>
      {showDel && onEdit && <button className="del-btn" style={{opacity:.55}} title={tr("Editar")} aria-label={tr("Editar movimiento")} onClick={()=>onEdit(t)}>✎</button>}
      {showDel && <button className="del-btn" onClick={()=>onDel(t.id)}>✕</button>}
    </div>
  );
}

// ── EDITAR MOVIMIENTO ─────────────────────────────────────────────
function TxEditModal({ t, accounts, goals, debts, isPro, onClose, onSave }) {
  const [name,setName]   = useState(t.name);
  const [amount,setAmount] = useState(String(Math.abs(t.amount)));
  const [cat,setCat]     = useState(t.cat);
  const [date,setDate]   = useState(txISO(t) || todayISO());
  const [accountId,setAccountId] = useState(t.accountId);
  const [goalId,setGoalId] = useState(t.goalId||"");
  const [debtId,setDebtId] = useState(t.debtId||"");
  const [err,setErr] = useState("");
  const save = () => {
    const n = parseFloat(amount);
    if(!name.trim()){ setErr(tr("Escribe una descripción.")); return; }
    if(!(n>0)){ setErr(tr("El monto debe ser mayor que cero.")); return; }
    onSave(t.id,{name:name.trim(),amount:n,cat,iso:date,accountId,goalId,debtId});
    onClose();
  };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{fontWeight:700,fontSize:"1.3rem",marginBottom:"1rem"}}>{tr("Editar movimiento")}</div>
        <div style={{display:"flex",flexDirection:"column",gap:".6rem",marginBottom:"1rem"}}>
          <input className="inp" placeholder={tr("Descripción")} aria-label={tr("Descripción")} value={name} onChange={e=>setName(e.target.value)}/>
          <input className="inp" type="number" placeholder="0.00" aria-label={tr("Monto")} value={amount} onChange={e=>setAmount(e.target.value)}/>
          <select className="inp" aria-label={tr("Categoría")} value={cat} onChange={e=>setCat(e.target.value)}>
            {catsFor(t.type).map(c=><option key={c} value={c}>{catLabel(c)}</option>)}
          </select>
          <input className="inp" type="date" aria-label={tr("Fecha")} value={date} onChange={e=>setDate(e.target.value)}/>
          <select className="inp" aria-label={tr("Cuenta")} value={accountId} onChange={e=>setAccountId(e.target.value)}>
            {accounts.map(a=><option key={a.id} value={a.id}>{a.icon} {an(a)}</option>)}
          </select>
          {isPro && t.type==="e" && cat==="Ahorro" && goals.length>0 && (
            <select className="inp" aria-label={tr("Meta")} value={goalId} onChange={e=>setGoalId(e.target.value)}>
              <option value="">{tr("🎯 Sin meta asignada")}</option>
              {goals.map(g=><option key={g.id} value={g.id}>{g.icon} {dn(g.name)}</option>)}
            </select>
          )}
          {isPro && t.type==="e" && cat==="Deudas" && debts.length>0 && (
            <select className="inp" aria-label={tr("Deuda")} value={debtId} onChange={e=>setDebtId(e.target.value)}>
              <option value="">{tr("💳 Sin deuda asignada")}</option>
              {debts.map(d=><option key={d.id} value={d.id}>{dn(d.name)}</option>)}
            </select>
          )}
        </div>
        <div style={{fontSize:".72rem",color:"var(--muted)",lineHeight:1.5,marginBottom:".9rem"}}>
          {tr("Al guardar se actualizan el saldo, los presupuestos, la meta y la deuda asociados. Para pasar de gasto a ingreso, elimina el movimiento y créalo de nuevo.")}
        </div>
        {err && <div role="alert" style={{color:"var(--red)",fontSize:".8rem",marginBottom:".6rem"}}>{err}</div>}
        <button className="btn-main" onClick={save}>{tr("Guardar cambios")}</button>
        <button className="btn-ghost" onClick={onClose}>{tr("Cancelar")}</button>
      </div>
    </div>
  );
}

// ── UPGRADE MODAL ─────────────────────────────────────────────────
function UpgradeModal({ onClose, onSuccess }) {
  const [billing,setBilling] = useState("monthly");
  const [plan,setPlan]       = useState("pro");
  const [step,setStep]       = useState("pick");
  const [key,setKey]         = useState("");
  const [busy,setBusy]       = useState(false);
  const [err,setErr]         = useState("");
  const price  = billing==="annual"?7.99:9.99;
  const total  = billing==="annual"?"95.88":"9.99";
  const period = billing==="annual"?tr("/mes, facturado anual"):tr("/mes");

  const activate = async () => {
    const k = key.trim();
    if(k.length<8){setErr(tr("Escribe tu clave de licencia completa."));return;}
    setBusy(true);setErr("");
    try{
      const r = await fetch("/api/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({license_key:k})});
      const d = await r.json();
      if(d.valid){ save("fivvy_license",{key:k,checkedAt:Date.now()}); setStep("success"); }
      else setErr(d.message?tr(d.message):tr("No pudimos validar esa clave."));
    }catch(e){ setErr(tr("No pudimos conectar. Revisa tu internet e intenta de nuevo.")); }
    setBusy(false);
  };

  return (
    <div className="overlay" onClick={()=>!busy&&onClose()}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        {step==="pick"&&<>
          <div style={{fontWeight:700,fontSize:"1.45rem",marginBottom:".3rem"}}>{tr("Hazte Pro")}</div>
          <div style={{fontSize:".82rem",color:"var(--muted)",marginBottom:"1.25rem",lineHeight:1.5}}>{tr("Sin contratos · cancela cuando quieras")}</div>
          <div className="btoggle">
            <button className={billing==="monthly"?"on":""} onClick={()=>setBilling("monthly")}>{tr("Mensual")}</button>
            <button className={billing==="annual"?"on":""} onClick={()=>setBilling("annual")}>{tr("Anual — 20% off")}</button>
          </div>
          <div className="plans">
            <div className={`plan ${plan==="free"?"sel":""}`} onClick={()=>setPlan("free")}>
              <div className="plan-name">Free</div>
              <div className="plan-price">$0<span>{tr("/siempre")}</span></div>
              <ul className="plan-feats">
                <li className="y">{tr("Dashboard")}</li><li className="y">{tr("Movimientos")}</li>
                <li className="y">{tr("Cuentas múltiples")}</li><li className="y">{tr("Filtros y búsqueda")}</li>
                <li className="y">{tr("Exportar Excel")}</li><li className="n">{tr("Metas de ahorro")}</li>
                <li className="n">{tr("Deudas y préstamos")}</li><li className="n">{tr("Reportes y PDF")}</li>
              </ul>
            </div>
            <div className={`plan ${plan==="pro"?"sel":""}`} onClick={()=>setPlan("pro")}>
              <div className="plan-name">Pro ★</div>
              <div className="plan-price" style={{color:"var(--gold)"}}>
                ${price.toFixed(2)}<span>{period}</span>
              </div>
              {billing==="annual"&&<div className="plan-save">{tr("Ahorras $24.00/año")}</div>}
              <ul className="plan-feats">
                <li className="y">{tr("Todo Free")}</li><li className="y">{tr("Metas de ahorro")}</li>
                <li className="y">{tr("Deudas y préstamos")}</li><li className="y">{tr("Reportes con gráficas")}</li>
                <li className="y">{tr("Exportar a PDF")}</li>
              </ul>
            </div>
          </div>
          {plan==="free"
            ?<button className="btn-main" onClick={onClose}>{tr("Continuar gratis")}</button>
            :<button className="btn-main" onClick={()=>setStep("confirm")}>{tr("Continuar →")}</button>
          }
          <button className="btn-ghost" onClick={()=>setStep("license")}>{tr("Ya tengo una clave de licencia")}</button>
          <button className="btn-ghost" onClick={onClose}>{tr("Cancelar")}</button>
        </>}
        {step==="confirm"&&<>
          <div style={{display:"flex",alignItems:"center",marginBottom:"1.25rem"}}>
            <button className="back-btn" onClick={()=>setStep("pick")}>{tr("← Volver")}</button>
            <div style={{fontWeight:700,fontSize:"1.3rem"}}>{tr("Confirmar suscripción")}</div>
          </div>
          <div className="order">
            <div className="order-row"><span className="ol">{tr("Plan")}</span><span>Pro {billing==="annual"?tr("Anual"):tr("Mensual")}</span></div>
            <div className="order-row"><span className="ol">{tr("Precio")}</span><span>{billing==="annual"?tr("$95.88/año"):tr("$9.99/mes")}</span></div>
            {billing==="annual"&&<div className="order-row"><span className="ol">{tr("Descuento")}</span><span style={{color:"var(--green)"}}>-$24.00</span></div>}
            <hr className="order-div"/>
            <div className="order-total"><span>{tr("Total hoy")}</span><span>${total} USD</span></div>
          </div>
          <div style={{fontSize:".76rem",color:"var(--muted)",lineHeight:1.6,marginBottom:".85rem"}}>
            {tr("Pagarás en una página segura de Gumroad. Elige allí el plan {p}.",{p:billing==="annual"?tr("anual"):tr("mensual")})}
            {" "}{tr("Al terminar recibirás por correo tu")} <strong>{tr("clave de licencia")}</strong>{tr("; vuelve aquí y pégala para activar Pro.")}
          </div>
          <button className="btn-main" onClick={()=>{window.open(CHECKOUT_URL,"_blank");setStep("license");}}>
            {tr("Ir a pagar")} ${total} USD
          </button>
          <button className="btn-ghost" onClick={()=>setStep("license")}>{tr("Ya pagué, ingresar mi clave")}</button>
        </>}
        {step==="license"&&<>
          <div style={{display:"flex",alignItems:"center",marginBottom:"1.25rem"}}>
            <button className="back-btn" onClick={()=>setStep("pick")}>{tr("← Volver")}</button>
            <div style={{fontWeight:700,fontSize:"1.3rem"}}>{tr("Activar Pro")}</div>
          </div>
          <div style={{fontSize:".82rem",color:"var(--muted)",lineHeight:1.6,marginBottom:".85rem"}}>
            {tr("Pega la clave de licencia que te llegó por correo después de pagar.")}
          </div>
          <input className="inp" placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX" value={key}
            onChange={e=>setKey(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!busy&&activate()}
            autoCapitalize="off" autoCorrect="off" spellCheck={false}/>
          {err&&<div style={{color:"var(--red)",fontSize:".78rem",margin:".6rem 0",lineHeight:1.5}}>{err}</div>}
          <button className="btn-main" style={{marginTop:".85rem"}} onClick={activate} disabled={busy}>
            {busy?tr("Verificando…"):tr("Activar Pro")}
          </button>
          <div style={{fontSize:".7rem",color:"var(--muted)",marginTop:".85rem",lineHeight:1.5}}>
            {tr("¿No te llegó? Revisa spam o escríbenos a soporte@fivvy.it.com.")}
          </div>
        </>}
        {step==="success"&&<div style={{textAlign:"center"}}>
          <span className="check-icon">✓</span>
          <div style={{fontWeight:700,fontSize:"1.5rem",marginBottom:".5rem"}}>{tr("¡Bienvenido a Pro!")}</div>
          <div style={{fontSize:".85rem",color:"var(--muted)",marginBottom:"1.5rem",lineHeight:1.6}}>{tr("Tu suscripción está activa.")}</div>
          <button className="btn-main" style={{maxWidth:"200px",margin:"0 auto"}} onClick={onSuccess}>{tr("Continuar →")}</button>
        </div>}
      </div>
    </div>
  );
}

// ── GOAL MODAL ────────────────────────────────────────────────────
function GoalModal({ goal, onClose, onSave }) {
  const [name,  setName]   = useState(goal?.name  ?? "");
  const [target,setTarget] = useState(goal?.target ?? "");
  const [saved, setSaved]  = useState(goal?.saved  ?? "");
  const [icon,  setIcon]   = useState(goal?.icon   ?? "🎯");
  const icons = ["🎯","🛡️","✈️","💻","🏠","🚗","📚","💍","🎓","💊"];

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{fontWeight:700,fontSize:"1.3rem",marginBottom:"1.25rem"}}>
          {goal ? tr("Editar meta") : tr("Nueva meta de ahorro")}
        </div>
        <div style={{display:"flex",gap:".5rem",flexWrap:"wrap",marginBottom:"1rem"}}>
          {icons.map(ic=>(
            <button key={ic} onClick={()=>setIcon(ic)}
              style={{fontSize:"1.3rem",padding:".3rem .4rem",border:`1.5px solid ${ic===icon?"var(--ink)":"var(--line)"}`,borderRadius:"4px",background:"none",cursor:"pointer"}}>
              {ic}
            </button>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:".6rem",marginBottom:"1.25rem"}}>
          <input className="inp" placeholder={tr("Nombre de la meta")} value={name} onChange={e=>setName(e.target.value)}/>
          <input className="inp" type="number" placeholder={tr("Meta total ($)")} value={target} onChange={e=>setTarget(e.target.value)}/>
          <input className="inp" type="number" placeholder={tr("Ya ahorrado ($)")} value={saved} onChange={e=>setSaved(e.target.value)}/>
        </div>
        <button className="btn-main" onClick={()=>{
          if(!name||!target) return;
          onSave({
            id: goal?.id ?? "g"+Date.now(),
            name, icon,
            target:parseFloat(target),
            saved:parseFloat(saved)||0,
            color: goal?.color ?? ["#2980b9","#d35400","#27ae60","#8e44ad"][Math.floor(Math.random()*4)]
          });
          onClose();
        }}>{tr("Guardar meta")}</button>
        <button className="btn-ghost" onClick={onClose}>{tr("Cancelar")}</button>
      </div>
    </div>
  );
}

// ── DEBT MODAL ────────────────────────────────────────────────────
function DebtModal({ debt, onClose, onSave }) {
  const [name,    setName]    = useState(debt?.name     ?? "");
  const [creditor,setCreditor]= useState(debt?.creditor ?? "");
  const [total,   setTotal]   = useState(debt?.total    ?? "");
  const [paid,    setPaid]    = useState(debt?.paid     ?? "");
  const [rate,    setRate]    = useState(debt?.rate     ?? "");
  const [monthly, setMonthly] = useState(debt?.monthly  ?? "");

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{fontWeight:700,fontSize:"1.3rem",marginBottom:"1.25rem"}}>
          {debt ? tr("Editar deuda") : tr("Nueva deuda / préstamo")}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:".6rem",marginBottom:"1.25rem"}}>
          <input className="inp" placeholder={tr("Nombre (ej: Tarjeta Visa)")} value={name} onChange={e=>setName(e.target.value)}/>
          <input className="inp" placeholder={tr("Acreedor (ej: Banco, familiar)")} value={creditor} onChange={e=>setCreditor(e.target.value)}/>
          <div className="g2">
            <input className="inp" type="number" placeholder={tr("Deuda total ($)")} value={total} onChange={e=>setTotal(e.target.value)}/>
            <input className="inp" type="number" placeholder={tr("Ya pagado ($)")} value={paid} onChange={e=>setPaid(e.target.value)}/>
          </div>
          <div className="g2">
            <input className="inp" type="number" placeholder={tr("Tasa anual (%)")} value={rate} onChange={e=>setRate(e.target.value)}/>
            <input className="inp" type="number" placeholder={tr("Cuota mensual ($)")} value={monthly} onChange={e=>setMonthly(e.target.value)}/>
          </div>
        </div>
        <button className="btn-main" onClick={()=>{
          if(!name||!total) return;
          onSave({
            id: debt?.id ?? "d"+Date.now(),
            name, creditor,
            total:parseFloat(total),
            paid:parseFloat(paid)||0,
            rate:parseFloat(rate)||0,
            monthly:parseFloat(monthly)||0,
            color: debt?.color ?? "#c0392b"
          });
          onClose();
        }}>{tr("Guardar deuda")}</button>
        <button className="btn-ghost" onClick={onClose}>{tr("Cancelar")}</button>
      </div>
    </div>
  );
}

// ── ACCOUNT MODAL ─────────────────────────────────────────────────
function AccountModal({ onClose, onSave }) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("💰");
  const icons = ["💰","🏦","💳","💵","📱","🏧","💼","🐷"];

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{fontWeight:700,fontSize:"1.3rem",marginBottom:"1.25rem"}}>{tr("Nueva cuenta")}</div>
        <div style={{display:"flex",gap:".5rem",flexWrap:"wrap",marginBottom:"1rem"}}>
          {icons.map(ic=>(
            <button key={ic} onClick={()=>setIcon(ic)}
              style={{fontSize:"1.3rem",padding:".3rem .4rem",border:`1.5px solid ${ic===icon?"var(--ink)":"var(--line)"}`,borderRadius:"4px",background:"none",cursor:"pointer"}}>
              {ic}
            </button>
          ))}
        </div>
        <input className="inp" placeholder={tr("Nombre de la cuenta")} value={name} onChange={e=>setName(e.target.value)} style={{marginBottom:"1.25rem"}}/>
        <button className="btn-main" onClick={()=>{
          if(!name) return;
          onSave({id:"a"+Date.now(),name,icon,color:"#7f8c8d"});
          onClose();
        }}>{tr("Crear cuenta")}</button>
        <button className="btn-ghost" onClick={onClose}>{tr("Cancelar")}</button>
      </div>
    </div>
  );
}

// ── BUDGET MODAL ──────────────────────────────────────────────────
function BudgetModal({ cats, editCat, initial, onClose, onSave, onDelete }) {
  const [cat,   setCat]   = useState(editCat || cats[0] || "");
  const [limit, setLimit] = useState(initial ? String(initial) : "");
  const n = parseFloat(limit);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{fontWeight:700,fontSize:"1.3rem",marginBottom:"1.25rem"}}>{editCat?tr("Presupuesto: {c}",{c:catLabel(editCat)}):tr("Nuevo presupuesto")}</div>
        {!editCat&&<select className="inp" value={cat} onChange={e=>setCat(e.target.value)} style={{marginBottom:".75rem"}}>
          {cats.map(c=><option key={c} value={c}>{catLabel(c)}</option>)}
        </select>}
        <input className="inp" type="number" inputMode="decimal" placeholder={tr("Límite mensual (USD)")} value={limit}
          onChange={e=>setLimit(e.target.value)} style={{marginBottom:"1.25rem"}}/>
        <button className="btn-main" disabled={!cat||isNaN(n)||n<=0} onClick={()=>{onSave(cat,n);onClose();}}>{tr("Guardar")}</button>
        {editCat&&<button className="btn-ghost" style={{color:"var(--red)"}} onClick={()=>{onDelete(editCat);onClose();}}>{tr("Eliminar presupuesto")}</button>}
        <button className="btn-ghost" onClick={onClose}>{tr("Cancelar")}</button>
      </div>
    </div>
  );
}

// ── SINCRONIZACIÓN EN LA NUBE (Supabase, sin librerías) ───────────
const SB_URL = "https://lpfljgvscfhxiripcspv.supabase.co";
const SB_KEY = "sb_publishable_dPt4Quko6lsBlkhVD_BjPw_YFHJ4F31";
const sbErr = d => {
  const m = String((d&&(d.msg||d.message||d.error_description||d.error))||"").toLowerCase();
  if(m.includes("invalid login")) return tr("Correo o contraseña incorrectos.");
  if(m.includes("already")&&m.includes("regist")) return tr("Ese correo ya tiene cuenta. Inicia sesión.");
  if(m.includes("password")) return tr("La contraseña debe tener al menos 6 caracteres.");
  if(m.includes("email")) return tr("Escribe un correo válido.");
  if(m.includes("rate")) return "Demasiados intentos. Espera unos minutos.";
  return tr("No se pudo completar. Intenta de nuevo.");
};
async function sbAuth(path, body) {
  const r = await fetch(`${SB_URL}/auth/v1/${path}`,{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY},body:JSON.stringify(body)});
  const d = await r.json().catch(()=>({}));
  if(!r.ok) throw new Error(sbErr(d));
  return d;
}
const toSession = d => d && d.access_token && d.user ? ({
  access_token:d.access_token, refresh_token:d.refresh_token,
  expires_at:d.expires_at || Math.floor(Date.now()/1000)+(d.expires_in||3600),
  user:{id:d.user.id,email:d.user.email}
}) : null;
async function sbGet(sess) {
  const r = await fetch(`${SB_URL}/rest/v1/user_data?select=data&user_id=eq.${sess.user.id}`,{headers:{apikey:SB_KEY,Authorization:"Bearer "+sess.access_token}});
  if(!r.ok) throw new Error("get");
  const rows = await r.json();
  return rows[0] ? rows[0].data : null;
}
async function sbPut(sess, data) {
  const r = await fetch(`${SB_URL}/rest/v1/user_data?on_conflict=user_id`,{method:"POST",
    headers:{apikey:SB_KEY,Authorization:"Bearer "+sess.access_token,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates,return=minimal"},
    body:JSON.stringify({user_id:sess.user.id,data,updated_at:new Date().toISOString()})});
  if(!r.ok) throw new Error("put");
}

// ── SYNC MODAL ────────────────────────────────────────────────────
function SyncModal({ session, msg, choice, onAuth, onRecover, onLogout, onSyncNow, onChoose, onClose }) {
  const [mode,setMode]   = useState("login");
  const [email,setEmail] = useState("");
  const [pw,setPw]       = useState("");
  const [err,setErr]     = useState("");
  const [busy,setBusy]   = useState(false);
  const [info,setInfo]   = useState("");
  const sendRecover = async () => {
    if(!email.includes("@")){setErr(tr("Escribe tu correo."));return;}
    setBusy(true);setErr("");setInfo("");
    const e = await onRecover(email.trim());
    if(e) setErr(e); else setInfo(tr("Te enviamos un enlace a tu correo. Ábrelo desde este mismo dispositivo para crear una contraseña nueva. Revisa también spam."));
    setBusy(false);
  };
  const submit = async () => {
    if(!email.includes("@")||pw.length<6){setErr(tr("Escribe un correo válido y una contraseña de al menos 6 caracteres."));return;}
    setBusy(true);setErr("");
    const e = await onAuth(mode,email.trim(),pw);
    if(e) setErr(e);
    setBusy(false);
  };
  return (
    <div className="overlay" onClick={()=>!busy&&onClose()}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{fontWeight:700,fontSize:"1.3rem",marginBottom:".4rem"}}>{tr("☁ Sincronización")}</div>
        {choice ? <>
          <div style={{fontSize:".85rem",lineHeight:1.6,marginBottom:"1rem"}}>
            {tr("Tu cuenta ya tiene datos guardados en la nube. ¿Cuáles quieres conservar?")}
          </div>
          <button className="btn-main" onClick={()=>onChoose("remote")}>{tr("Usar los datos de mi cuenta")}</button>
          <div style={{fontSize:".7rem",color:"var(--muted)",margin:".4rem 0 .9rem"}}>{tr("Reemplaza lo que hay en este dispositivo.")}</div>
          <button className="btn-ghost" onClick={()=>onChoose("local")}>{tr("Subir los datos de este dispositivo")}</button>
          <div style={{fontSize:".7rem",color:"var(--muted)",marginTop:".4rem"}}>{tr("Reemplaza lo que hay en la nube.")}</div>
        </> : session ? <>
          <div style={{fontSize:".85rem",lineHeight:1.6,marginBottom:".6rem"}}>{tr("Sesión iniciada como")} <strong>{session.user.email}</strong>.</div>
          <div style={{fontSize:".78rem",color:"var(--muted)",lineHeight:1.6,marginBottom:"1rem"}}>
            {tr("Tus movimientos, cuentas, metas, deudas y presupuestos se guardan en tu cuenta y se actualizan en todos tus dispositivos donde inicies sesión.")}
          </div>
          {msg&&<div style={{fontFamily:"var(--mono)",fontSize:".7rem",color:"var(--muted)",marginBottom:"1rem"}}>{msg}</div>}
          <button className="btn-main" onClick={onSyncNow}>{tr("Sincronizar ahora")}</button>
          <button className="btn-ghost" onClick={onLogout}>{tr("Cerrar sesión")}</button>
        </> : mode==="forgot" ? <>
          <div style={{fontSize:".82rem",color:"var(--muted)",lineHeight:1.6,marginBottom:"1rem"}}>
            {tr("Escribe el correo de tu cuenta y te enviaremos un enlace para crear una contraseña nueva.")}
          </div>
          <input className="inp" type="email" placeholder={tr("Correo")} value={email} onChange={e=>setEmail(e.target.value)} style={{marginBottom:".6rem"}} autoCapitalize="off"/>
          {err&&<div style={{color:"var(--red)",fontSize:".78rem",margin:".4rem 0",lineHeight:1.5}}>{err}</div>}
          {info&&<div style={{color:"var(--green)",fontSize:".78rem",margin:".4rem 0",lineHeight:1.5}}>{info}</div>}
          <button className="btn-main" style={{marginTop:".6rem"}} onClick={sendRecover} disabled={busy}>{busy?tr("Enviando…"):tr("Enviar enlace")}</button>
          <button className="btn-ghost" onClick={()=>{setMode("login");setErr("");setInfo("");}}>{tr("← Volver")}</button>
        </> : <>
          <div style={{fontSize:".82rem",color:"var(--muted)",lineHeight:1.6,marginBottom:"1rem"}}>
            {tr("Crea una cuenta o inicia sesión para ver tus datos en el celular y en la computadora. Con la sincronización activa, tus datos se guardan en nuestros servidores seguros.")}
          </div>
          <div className="btoggle" style={{marginBottom:"1rem"}}>
            <button className={mode==="login"?"on":""} onClick={()=>{setMode("login");setErr("");}}>{tr("Iniciar sesión")}</button>
            <button className={mode==="signup"?"on":""} onClick={()=>{setMode("signup");setErr("");}}>{tr("Crear cuenta")}</button>
          </div>
          <input className="inp" type="email" placeholder={tr("Correo")} value={email} onChange={e=>setEmail(e.target.value)} style={{marginBottom:".6rem"}} autoCapitalize="off"/>
          <input className="inp" type="password" placeholder={tr("Contraseña (mínimo 6 caracteres)")} value={pw} onChange={e=>setPw(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&!busy&&submit()} style={{marginBottom:".6rem"}}/>
          {err&&<div style={{color:"var(--red)",fontSize:".78rem",margin:".4rem 0",lineHeight:1.5}}>{err}</div>}
          <button className="btn-main" style={{marginTop:".6rem"}} onClick={submit} disabled={busy}>{busy?tr("Un momento…"):mode==="login"?tr("Iniciar sesión"):tr("Crear cuenta")}</button>
          {mode==="login"&&<button className="btn-demo" onClick={()=>{setMode("forgot");setErr("");}}>{tr("¿Olvidaste tu contraseña?")}</button>}
        </>}
        <button className="btn-ghost" onClick={onClose}>{tr("Cerrar")}</button>
      </div>
    </div>
  );
}

// ── NUEVA CONTRASEÑA (llega desde el enlace del correo) ──────────
function RecoverModal({ token, onClose }) {
  const [pw,setPw]     = useState("");
  const [pw2,setPw2]   = useState("");
  const [err,setErr]   = useState("");
  const [done,setDone] = useState(false);
  const [busy,setBusy] = useState(false);
  const save_ = async () => {
    if(pw.length<6){setErr(tr("La contraseña debe tener al menos 6 caracteres."));return;}
    if(pw!==pw2){setErr(tr("Las contraseñas no coinciden."));return;}
    setBusy(true);setErr("");
    try{
      const r = await fetch(`${SB_URL}/auth/v1/user`,{method:"PUT",headers:{"Content-Type":"application/json",apikey:SB_KEY,Authorization:"Bearer "+token},body:JSON.stringify({password:pw})});
      const d = await r.json().catch(()=>({}));
      if(!r.ok){
        const m=String(d.msg||d.message||"").toLowerCase();
        setErr(m.includes("same")?tr("Elige una contraseña distinta a la anterior."):m.includes("expired")||r.status===401?tr("El enlace venció. Pide uno nuevo desde ☁ Nube."):sbErr(d));
      } else setDone(true);
    }catch(e){ setErr(tr("No pudimos conectar. Intenta de nuevo.")); }
    setBusy(false);
  };
  return (
    <div className="overlay" onClick={()=>!busy&&onClose()}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{fontWeight:700,fontSize:"1.3rem",marginBottom:"1rem"}}>{tr("Nueva contraseña")}</div>
        {done ? <>
          <div style={{fontSize:".85rem",lineHeight:1.6,marginBottom:"1.25rem"}}>{tr("Listo, tu contraseña se cambió. Ahora inicia sesión con ella desde el botón ☁ Nube.")}</div>
          <button className="btn-main" onClick={onClose}>{tr("Continuar")}</button>
        </> : <>
          <input className="inp" type="password" placeholder={tr("Contraseña nueva (mínimo 6 caracteres)")} value={pw} onChange={e=>setPw(e.target.value)} style={{marginBottom:".6rem"}}/>
          <input className="inp" type="password" placeholder={tr("Repite la contraseña")} value={pw2} onChange={e=>setPw2(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&!busy&&save_()} style={{marginBottom:".6rem"}}/>
          {err&&<div style={{color:"var(--red)",fontSize:".78rem",margin:".4rem 0",lineHeight:1.5}}>{err}</div>}
          <button className="btn-main" style={{marginTop:".6rem"}} onClick={save_} disabled={busy}>{busy?tr("Guardando…"):tr("Guardar contraseña")}</button>
          <button className="btn-ghost" onClick={onClose}>{tr("Cancelar")}</button>
        </>}
      </div>
    </div>
  );
}

// ── PDF (ventana de impresión → "Guardar como PDF") ──────────────
// Respaldo local en JSON: solo datos financieros del usuario. No incluye licencia ni sesión de sincronización.
function exportBackup() {
  const keys=["fivvy_txs","fivvy_accounts","fivvy_goals","fivvy_debts","fivvy_budgets","fivvy_nextid"];
  const data={};
  keys.forEach(k=>{ try{ const v=localStorage.getItem(k); if(v!==null) data[k]=JSON.parse(v); }catch(e){} });
  const blob=new Blob([JSON.stringify({app:"fivvy",version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=tr("fivvy-respaldo")+"-"+todayISO()+".json";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}

function exportPDF(txs, accounts) {
  const esc = v => String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const inc = txs.filter(t=>t.type==="i").reduce((s,t)=>s+Math.abs(t.amount),0);
  const exp = txs.filter(t=>t.type==="e"&&t.cat!=="Ahorro").reduce((s,t)=>s+Math.abs(t.amount),0);
  const sav = txs.filter(t=>t.type==="e"&&t.cat==="Ahorro").reduce((s,t)=>s+Math.abs(t.amount),0);
  const rows = [...txs].sort((a,b)=>txISO(b).localeCompare(txISO(a))).map(t=>`
    <tr><td>${esc(showDate(t))}</td><td>${esc(t.name)}</td><td>${esc(catLabel(t.cat))}</td>
    <td>${esc(accounts.find(a=>a.id===t.accountId)?.name ?? tr("General"))}</td>
    <td style="text-align:right;color:${t.type==="i"?"#1a7a4a":"#c0392b"}">${t.type==="i"?"+":"-"}${fmt(t.amount)}</td></tr>`).join("");
  const w = window.open("","_blank");
  if(!w){ alert(tr("Tu navegador bloqueó la ventana. Permite las ventanas emergentes e intenta de nuevo.")); return; }
  w.document.write(`<!DOCTYPE html><html lang="${LANG}"><head><meta charset="UTF-8"/><title>${tr("fivvy-movimientos")}</title>
  <style>
  body{font-family:Arial,Helvetica,sans-serif;color:#0f0f0f;margin:32px}
  h1{font-size:22px;margin:0 0 4px} .sub{color:#8a8680;font-size:12px;margin-bottom:20px}
  .sum{display:flex;gap:24px;margin-bottom:20px;font-size:14px}
  table{width:100%;border-collapse:collapse;font-size:12px}
  th{text-align:left;border-bottom:2px solid #0f0f0f;padding:6px 4px}
  td{border-bottom:1px solid #e0ddd8;padding:6px 4px}
  th:last-child{text-align:right}
  .note{margin-top:24px;font-size:10px;color:#8a8680}
  </style></head><body>
  <h1>${tr("fivvy. · Reporte de movimientos")}</h1>
  <div class="sub">${tr("Generado el")} ${new Date().toLocaleDateString(LOC())} · ${txs.length} ${tr("movimientos")}</div>
  <div class="sum"><div><b>${tr("Ingresos")}:</b> ${fmt(inc)}</div><div><b>${tr("Gastos")}:</b> ${fmt(exp)}</div><div><b>${tr("Metas")}:</b> ${fmt(sav)}</div><div><b>${tr("Balance")}:</b> ${inc-exp-sav<0?"-":""}${fmt(inc-exp-sav)}</div></div>
  <table><thead><tr>${["Fecha","Descripción","Categoría","Cuenta","Monto"].map(h=>`<th>${tr(h)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>
  <div class="note">${tr("Reporte generado a partir de los datos que registraste en fivvy. No constituye asesoría financiera.")}</div>
  <script>window.onload=function(){setTimeout(function(){window.print();},300);};<\/script>
  </body></html>`);
  w.document.close();
}

// ── PDF DEL REPORTE (Reportes → "Guardar como PDF") ──────────────
function exportReportPDF(byMonth, cur, last6, monthLongFn) {
  const esc = v => String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const cats = Object.entries(byMonth[cur].cats).sort((a,b)=>b[1]-a[1]);
  const tot = byMonth[cur].e || 1;
  const catRows = cats.map(([c,v])=>`<tr><td>${esc(catLabel(c))}</td><td style="text-align:right">${fmt(v)}</td><td style="text-align:right">${((v/tot)*100).toFixed(0)}%</td>
    <td style="width:40%"><div style="height:8px;background:${catColor(c)};width:${(v/tot)*100}%"></div></td></tr>`).join("");
  const months = Object.keys(byMonth).sort();
  const mRows = [...last6].reverse().map(k=>{
    const idx = months.indexOf(k); const prev = idx>0?byMonth[months[idx-1]].e:null;
    const ch = prev&&prev>0 ? ((byMonth[k].e-prev)/prev)*100 : null;
    const bal = byMonth[k].i-byMonth[k].e-byMonth[k].s;
    return `<tr><td style="text-transform:capitalize">${esc(monthLongFn(k))}</td><td style="text-align:right;color:#1a7a4a">${fmt(byMonth[k].i)}</td>
      <td style="text-align:right;color:#c0392b">${fmt(byMonth[k].e)}</td><td style="text-align:right;color:#b8860b">${fmt(byMonth[k].s)}</td><td style="text-align:right">${bal<0?"-":""}${fmt(bal)}</td>
      <td style="text-align:right">${ch===null?"—":(ch>0?"+":"")+ch.toFixed(0)+"%"}</td></tr>`;
  }).join("");
  const w = window.open("","_blank");
  if(!w){ alert(tr("Tu navegador bloqueó la ventana. Permite las ventanas emergentes e intenta de nuevo.")); return; }
  w.document.write(`<!DOCTYPE html><html lang="${LANG}"><head><meta charset="UTF-8"/><title>${tr("fivvy-reporte")}</title>
  <style>
  body{font-family:Arial,Helvetica,sans-serif;color:#0f0f0f;margin:32px}
  h1{font-size:22px;margin:0 0 4px} h2{font-size:15px;margin:26px 0 8px;text-transform:capitalize}
  .sub{color:#8a8680;font-size:12px}
  table{width:100%;border-collapse:collapse;font-size:12px}
  th{text-align:left;border-bottom:2px solid #0f0f0f;padding:6px 4px} th:not(:first-child){text-align:right}
  td{border-bottom:1px solid #e0ddd8;padding:6px 4px}
  .note{margin-top:24px;font-size:10px;color:#8a8680}
  </style></head><body>
  <h1>${tr("fivvy. · Reporte")}</h1>
  <div class="sub">${tr("Generado el")} ${new Date().toLocaleDateString(LOC())}</div>
  <h2>${tr("Gastos por categoría")} · ${esc(monthLongFn(cur))}</h2>
  <table><thead><tr><th>${tr("Categoría")}</th><th>${tr("Monto")}</th><th>%</th><th></th></tr></thead><tbody>${catRows||`<tr><td colspan="4">${tr("Sin gastos en este mes")}</td></tr>`}</tbody>
  <tfoot><tr><td><b>${tr("Total gastado")}</b></td><td style="text-align:right"><b>${fmt(byMonth[cur].e)}</b></td><td></td><td></td></tr></tfoot></table>
  <h2>${tr("Comparativa mes a mes")}</h2>
  <table><thead><tr>${["Mes","Ingresos","Gastos","Metas","Balance","Gastos vs mes ant."].map(h=>`<th>${tr(h)}</th>`).join("")}</tr></thead><tbody>${mRows}</tbody></table>
  <div class="note">${tr("Reporte generado a partir de los datos que registraste en fivvy. No constituye asesoría financiera.")}</div>
  <script>window.onload=function(){setTimeout(function(){window.print();},300);};<\/script>
  </body></html>`);
  w.document.close();
}

// ── REPORTES (Pro) ────────────────────────────────────────────────
const monthLabel = k => { const [y,m]=k.split("-"); return new Date(+y,+m-1,1).toLocaleDateString(LOC(),{month:"short",year:"2-digit"}); };
const monthLong  = k => { const [y,m]=k.split("-"); return new Date(+y,+m-1,1).toLocaleDateString(LOC(),{month:"long",year:"numeric"}); };

function ReportsView({ txs, accounts }) {
  const byMonth = useMemo(()=>{
    const m = {};
    txs.forEach(t=>{
      const k = txISO(t).slice(0,7); if(k.length!==7) return;
      m[k] = m[k] || {i:0,e:0,s:0,cats:{}};
      const v = Math.abs(t.amount);
      if(t.type==="i") m[k].i += v;
      else if(t.cat==="Ahorro") { m[k].s += v; }
      else { m[k].e += v; m[k].cats[t.cat] = (m[k].cats[t.cat]||0)+v; }
    });
    return m;
  },[txs]);
  const months = Object.keys(byMonth).sort();
  const [sel,setSel] = useState("");
  const cur = sel && byMonth[sel] ? sel : months[months.length-1];

  if(months.length===0) return <div className="empty">{tr("registra movimientos para ver tus reportes")}</div>;

  const catRows = Object.entries(byMonth[cur].cats).sort((a,b)=>b[1]-a[1]);
  const totalExp = byMonth[cur].e || 1;
  const last6 = months.slice(-6);
  const maxVal = Math.max(1,...last6.map(k=>Math.max(byMonth[k].i,byMonth[k].e)));

  return (<>
    <div style={{display:"flex",gap:".6rem",marginBottom:"1.25rem"}}>
      <button className="btn-main" onClick={()=>exportReportPDF(byMonth,cur,last6,monthLong)}>{tr("⬇ Reporte en PDF")}</button>
      <button className="btn-main" style={{background:"var(--green)"}} onClick={()=>exportReportXLSX(byMonth,cur,monthLong,txs,accounts)}>{tr("⬇ Reporte en Excel")}</button>
    </div>
    <div className="sec-lbl" style={{marginBottom:"1rem"}}>
      {tr("Gastos por categoría")}
      <select className="inp" style={{width:"auto",padding:".35rem .6rem",fontSize:".75rem"}} value={cur} onChange={e=>setSel(e.target.value)}>
        {[...months].reverse().map(k=><option key={k} value={k}>{monthLong(k)}</option>)}
      </select>
    </div>
    <div className="form-card">
      {catRows.length===0&&<div className="empty" style={{padding:"1rem 0"}}>{tr("sin gastos en este mes")}</div>}
      {catRows.map(([c,v])=>{
        const pct=(v/totalExp)*100;
        return(
          <div key={c} style={{marginBottom:".85rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".85rem",marginBottom:".3rem"}}>
              <span>{catLabel(c)}</span><span style={{fontFamily:"var(--mono)"}}>{fmt(v)} · {pct.toFixed(0)}%</span>
            </div>
            <div className="track"><div className="fill" style={{width:`${pct}%`,background:catColor(c)}}/></div>
          </div>
        );
      })}
      <div style={{display:"flex",justifyContent:"space-between",fontSize:".8rem",color:"var(--muted)",borderTop:"1px solid var(--line)",paddingTop:".7rem",marginTop:".4rem"}}>
        <span>{tr("Total gastado")}</span><span style={{fontFamily:"var(--mono)"}}>{fmt(byMonth[cur].e)}</span>
      </div>
    </div>

    <div className="sec-lbl" style={{marginBottom:"1rem"}}>{tr("Comparativa mes a mes")}</div>
    <div className="form-card">
      <div style={{display:"flex",alignItems:"flex-end",gap:".6rem",height:140,marginBottom:".5rem"}}>
        {last6.map(k=>(
          <div key={k} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",height:"100%",justifyContent:"flex-end"}}>
            <div style={{display:"flex",alignItems:"flex-end",gap:3,height:"100%"}}>
              <div title={tr("Ingresos")+" "+fmt(byMonth[k].i)} style={{width:14,height:`${(byMonth[k].i/maxVal)*100}%`,background:"var(--green)",borderRadius:"2px 2px 0 0",minHeight:byMonth[k].i?2:0}}/>
              <div title={tr("Gastos")+" "+fmt(byMonth[k].e)} style={{width:14,height:`${(byMonth[k].e/maxVal)*100}%`,background:"var(--red)",borderRadius:"2px 2px 0 0",minHeight:byMonth[k].e?2:0}}/>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:".6rem",marginBottom:"1rem"}}>
        {last6.map(k=><div key={k} style={{flex:1,textAlign:"center",fontFamily:"var(--mono)",fontSize:".62rem",color:"var(--muted)"}}>{monthLabel(k)}</div>)}
      </div>
      <div style={{display:"flex",gap:"1rem",fontSize:".7rem",color:"var(--muted)",marginBottom:"1rem"}}>
        <span><span style={{display:"inline-block",width:8,height:8,background:"var(--green)",marginRight:4}}/>{tr("Ingresos")}</span>
        <span><span style={{display:"inline-block",width:8,height:8,background:"var(--red)",marginRight:4}}/>{tr("Gastos")}</span>
      </div>
      <div style={{overflowX:"auto"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:".78rem"}}>
        <thead><tr style={{textAlign:"right",color:"var(--muted)",fontFamily:"var(--mono)",fontSize:".62rem",textTransform:"uppercase"}}>
          <th style={{textAlign:"left",padding:".3rem 0"}}>{tr("Mes")}</th><th>{tr("Ingresos")}</th><th>{tr("Gastos")}</th><th>{tr("Metas")}</th><th>{tr("Balance")}</th><th>{tr("Gastos vs mes ant.")}</th></tr></thead>
        <tbody>
          {[...last6].reverse().map(k=>{
            const idx=months.indexOf(k); const prev=idx>0?byMonth[months[idx-1]].e:null;
            const ch = prev&&prev>0 ? ((byMonth[k].e-prev)/prev)*100 : null;
            const bal = byMonth[k].i-byMonth[k].e-byMonth[k].s;
            return(
              <tr key={k} style={{textAlign:"right",borderTop:"1px solid var(--line)"}}>
                <td style={{textAlign:"left",padding:".5rem 0",textTransform:"capitalize"}}>{monthLong(k)}</td>
                <td style={{color:"var(--green)"}}>{fmt(byMonth[k].i)}</td>
                <td style={{color:"var(--red)"}}>{fmt(byMonth[k].e)}</td>
                <td style={{color:"var(--gold)"}}>{fmt(byMonth[k].s)}</td>
                <td>{bal<0?"-":""}{fmt(bal)}</td>
                <td style={{color:"var(--muted)"}}>{ch===null?"—":`${ch>0?"+":""}${ch.toFixed(0)}%`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  </>);
}

// ── MAIN APP ──────────────────────────────────────────────────────
export default function App() {
  const [init] = useState(initData);
  const [lang, setLang] = useState(detectLang);
  LANG = lang;
  useEffect(()=>{ try{document.documentElement.lang=lang;}catch(e){} },[lang]);
  const switchLang = l => { setLang(l); save("fivvy_lang",l); };
  const [demoMode, setDemoMode] = useState(init.demo);
  DEMO = demoMode;
  const [tab,      setTab]      = useState("dashboard");
  const [isPro,    setIsPro]    = useState(()=>!!load("fivvy_license",null) && load("fivvy_pro",false));
  const [txs,      setTxs]      = useState(()=>init.txs);
  const [accounts, setAccounts] = useState(()=>load("fivvy_accounts",DEFAULT_ACCOUNTS));
  const [goals,    setGoals]    = useState(()=>init.goals);
  const [budgetLimits,setBudgetLimits] = useState(()=>load("fivvy_budgets",Object.fromEntries(BUDGETS.map(b=>[b.cat,b.limit]))));
  const [budgetEdit,setBudgetEdit] = useState("");
  // ── sincronización ──
  const [session,    setSession]    = useState(()=>load("fivvy_session",null));
  const [syncMsg,    setSyncMsg]    = useState("");
  const [syncChoice, setSyncChoice] = useState(null);
  const [syncReady,  setSyncReady]  = useState(false);
  const [recoverToken,setRecoverToken] = useState("");
  const skipRef=useRef(false), firstRef=useRef(true), pushT=useRef(null);
  const updatedRef=useRef(load("fivvy_updated",0));
  const sessRef=useRef(session);
  const dataRef=useRef({});
  const [debts,    setDebts]    = useState(()=>init.debts);
  const [nextId,   setNextId]   = useState(()=>init.nextId);
  const [modal,    setModal]    = useState(null);
  const [selAcc,   setSelAcc]   = useState("all");
  const [search,   setSearch]   = useState("");
  const [filterCat,setFilterCat]= useState("todas");
  const [filterType,setFilterType]=useState("todos");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo,   setDateTo]   = useState("");
  const [form, setForm] = useState({name:"",amount:"",cat:"Comida",type:"e",date:todayISO(),accountId:accounts[0]?.id??"a1",goalId:"",debtId:""});

  useEffect(()=>{if(!demoMode)save("fivvy_txs",txs);},[txs,demoMode]);
  useEffect(()=>{save("fivvy_pro",isPro);},[isPro]);
  useEffect(()=>{ if(!demoMode) save("fivvy_mode","real"); },[demoMode]);
  // Revalida la licencia cada 24 h; solo se quita Pro si Gumroad confirma que ya no es válida
  useEffect(()=>{
    const lic = load("fivvy_license",null);
    if(!lic) return;
    if(Date.now()-(lic.checkedAt||0) < 24*3600*1000) return;
    fetch("/api/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({license_key:lic.key})})
      .then(r=>r.json())
      .then(d=>{
        if(d.valid){ save("fivvy_license",{key:lic.key,checkedAt:Date.now()}); setIsPro(true); }
        else if(d.definitive){ try{localStorage.removeItem("fivvy_license");}catch(e){} setIsPro(false); }
      }).catch(()=>{});
  },[]);
  useEffect(()=>{if(!demoMode)save("fivvy_nextid",nextId);},[nextId,demoMode]);
  useEffect(()=>{if(!demoMode)save("fivvy_accounts",accounts);},[accounts,demoMode]);
  useEffect(()=>{if(!demoMode)save("fivvy_goals",goals);},[goals,demoMode]);
  useEffect(()=>{if(!demoMode)save("fivvy_budgets",budgetLimits);},[budgetLimits,demoMode]);

  dataRef.current = {txs,accounts,goals,debts,budgetLimits,nextId};
  sessRef.current = session;
  const hora = () => new Date().toLocaleTimeString(LOC(),{hour:"2-digit",minute:"2-digit"});

  const doLogout = () => {
    try{localStorage.removeItem("fivvy_session");localStorage.removeItem("fivvy_sync_user");}catch(e){}
    sessRef.current=null; setSession(null); setSyncReady(false); setSyncChoice(null); setSyncMsg("");
  };
  const freshSession = async () => {
    const s = sessRef.current; if(!s) return null;
    if(s.expires_at*1000-Date.now()>60000) return s;
    try{
      const n = toSession(await sbAuth("token?grant_type=refresh_token",{refresh_token:s.refresh_token}));
      if(!n) throw new Error("x");
      sessRef.current=n; setSession(n); save("fivvy_session",n); return n;
    }catch(e){ doLogout(); setSyncMsg(tr("Tu sesión venció. Inicia sesión de nuevo.")); return null; }
  };
  const pushNow = async () => {
    const s = await freshSession(); if(!s) return;
    try{ await sbPut(s,{...dataRef.current,updatedAt:updatedRef.current}); setSyncMsg(tr("Sincronizado")+" · "+hora()); }
    catch(e){ setSyncMsg(tr("No se pudo sincronizar. Se reintentará con el próximo cambio.")); }
  };
  const applyRemote = d => {
    skipRef.current=true; setTimeout(()=>{skipRef.current=false;},1500);
    if(d.txs) setTxs(d.txs);
    if(d.accounts) setAccounts(d.accounts);
    if(d.goals) setGoals(d.goals);
    if(d.debts) setDebts(d.debts);
    if(d.budgetLimits) setBudgetLimits(d.budgetLimits);
    if(d.nextId) setNextId(d.nextId);
    updatedRef.current = d.updatedAt || Date.now(); save("fivvy_updated",updatedRef.current);
  };
  const runSync = async () => {
    const s = await freshSession(); if(!s) return;
    try{
      setSyncMsg(tr("Sincronizando…"));
      const remote = await sbGet(s);
      const linked = load("fivvy_sync_user",null)===s.user.id;
      if(!remote){
        if(!updatedRef.current){ updatedRef.current=Date.now(); save("fivvy_updated",updatedRef.current); }
        await sbPut(s,{...dataRef.current,updatedAt:updatedRef.current});
        save("fivvy_sync_user",s.user.id); setSyncReady(true); setSyncMsg(tr("Sincronizado")+" · "+hora()); return;
      }
      if(!linked){ setSyncChoice(remote); setSyncMsg(""); return; }
      if((remote.updatedAt||0)>updatedRef.current) applyRemote(remote);
      else if(updatedRef.current>(remote.updatedAt||0)) await sbPut(s,{...dataRef.current,updatedAt:updatedRef.current});
      setSyncReady(true); setSyncMsg(tr("Sincronizado")+" · "+hora());
    }catch(e){ setSyncMsg(tr("No se pudo conectar con la nube.")); }
  };
  const onRecover = async email => {
    try{ await sbAuth("recover",{email}); return null; }catch(e){ return e.message; }
  };
  // si llegamos desde el enlace "recuperar contraseña" del correo
  useEffect(()=>{
    try{
      const h = new URLSearchParams((window.location.hash||"").replace(/^#/,""));
      if(h.get("type")==="recovery" && h.get("access_token")){
        setRecoverToken(h.get("access_token"));
        window.history.replaceState(null,"",window.location.pathname);
      }
    }catch(e){}
  },[]);
  const onAuth = async (mode,email,password) => {
    try{
      const d = await sbAuth(mode==="signup"?"signup":"token?grant_type=password",{email,password});
      const n = toSession(d);
      if(!n) return tr("Revisa tu correo para confirmar la cuenta y luego inicia sesión.");
      save("fivvy_session",n); sessRef.current=n; setSession(n); return null;
    }catch(e){ return e.message; }
  };
  const chooseSync = async which => {
    const s = await freshSession(); if(!s) return;
    if(which==="remote") applyRemote(syncChoice);
    else { updatedRef.current=Date.now(); save("fivvy_updated",updatedRef.current); try{await sbPut(s,{...dataRef.current,updatedAt:updatedRef.current});}catch(e){} }
    save("fivvy_sync_user",s.user.id); setSyncChoice(null); setSyncReady(true); setSyncMsg(tr("Sincronizado")+" · "+hora());
  };
  // al abrir la app o iniciar sesión (solo Pro)
  useEffect(()=>{ if(isPro&&session&&!demoMode) runSync(); /* eslint-disable-next-line */ },[isPro,demoMode,session&&session.user.id]);
  // al volver a la app desde otra pestaña/app
  useEffect(()=>{
    const f=()=>{ if(document.visibilityState==="visible"&&isPro&&!demoMode&&sessRef.current&&syncReady) runSync(); };
    document.addEventListener("visibilitychange",f); return ()=>document.removeEventListener("visibilitychange",f);
    // eslint-disable-next-line
  },[isPro,syncReady]);
  // cada cambio local marca la hora y se sube
  useEffect(()=>{
    if(firstRef.current){firstRef.current=false;return;}
    if(skipRef.current){skipRef.current=false;return;}
    if(demoMode) return;
    updatedRef.current=Date.now(); save("fivvy_updated",updatedRef.current);
    if(isPro&&sessRef.current&&syncReady){ clearTimeout(pushT.current); pushT.current=setTimeout(pushNow,1500); }
    // eslint-disable-next-line
  },[txs,accounts,goals,debts,budgetLimits,nextId]);
  useEffect(()=>{if(!demoMode)save("fivvy_debts",debts);},[debts,demoMode]);

  const accName = id => { const a=accounts.find(a=>a.id===id); return a?an(a):""; };

  // Sale del modo demostración: descarta TODO el ejemplo (y lo que se haya probado) y empieza vacío
  const exitDemo = () => {
    setTxs([]); setGoals([]); setDebts([]); setNextId(1);
    setAccounts(load("fivvy_accounts",DEFAULT_ACCOUNTS));
    setBudgetLimits(load("fivvy_budgets",Object.fromEntries(BUDGETS.map(b=>[b.cat,b.limit]))));
    setSelAcc("all"); setSearch(""); setFilterCat("todas"); setFilterType("todos"); setTab("dashboard");
    setForm(f=>({...f,name:"",amount:"",goalId:"",debtId:""}));
    setDemoMode(false);
  };

  const filteredTxs = useMemo(()=>{
    let r = [...txs];
    if(selAcc!=="all") r=r.filter(t=>t.accountId===selAcc);
    if(search) r=r.filter(t=>t.name.toLowerCase().includes(search.toLowerCase())||t.cat.toLowerCase().includes(search.toLowerCase())||catLabel(t.cat).toLowerCase().includes(search.toLowerCase()));
    if(filterCat!=="todas") r=r.filter(t=>t.cat===filterCat);
    if(filterType!=="todos") r=r.filter(t=>t.type===filterType);
    return r;
  },[txs,selAcc,search,filterCat,filterType]);

  const income   = filteredTxs.filter(t=>t.type==="i").reduce((s,t)=>s+t.amount,0);
  // "Gastos" = consumo. Lo que se aparta para metas (categoría "Ahorro", mostrada como "Meta") se cuenta aparte.
  const expenses = filteredTxs.filter(t=>t.type==="e"&&t.cat!=="Ahorro").reduce((s,t)=>s+Math.abs(t.amount),0);
  const toGoals  = filteredTxs.filter(t=>t.type==="e"&&t.cat==="Ahorro").reduce((s,t)=>s+Math.abs(t.amount),0);
  const balance  = income - expenses - toGoals;   // saldo disponible

  const lastAddRef = useRef({sig:"",t:0});
  const addTx = useCallback(()=>{
    if(!form.name.trim()||!form.amount) return;
    // Antiduplicado: ignora un segundo toque/Enter idéntico (mismo texto y monto) dentro de 1,5 s.
    const nowMs = Date.now(), sig = form.name+"|"+form.amount+"|"+form.type+"|"+form.cat;
    if(lastAddRef.current.sig===sig && nowMs-lastAddRef.current.t<1500) return;
    lastAddRef.current = {sig,t:nowMs};
    const amount = form.type==="e"?-Math.abs(parseFloat(form.amount)):Math.abs(parseFloat(form.amount));
    const date   = form.date?fmtDate(form.date):fmtDate(todayISO());
    const iso = form.date||todayISO();
    let goalId, goalName, goalAmt;
    if(isPro && form.type==="e" && form.cat==="Ahorro" && form.goalId){
      const g = goals.find(x=>x.id===form.goalId);
      if(g){
        goalAmt = Math.abs(amount);
        goalId = g.id; goalName = g.name;
        setGoals(p=>p.map(x=>x.id===g.id?{...x,saved:x.saved+goalAmt}:x));
      }
    }
    let debtId, debtName, debtAmt;
    if(isPro && form.type==="e" && form.cat==="Deudas" && form.debtId){
      const d = debts.find(x=>x.id===form.debtId);
      if(d){
        debtAmt = Math.abs(amount);
        debtId = d.id; debtName = d.name;
        setDebts(p=>p.map(x=>x.id===d.id?{...x,paid:x.paid+debtAmt}:x));
      }
    }
    setTxs(p=>[{id:nextId,name:form.name,cat:form.cat,amount,date,iso,type:form.type,accountId:form.accountId,...(goalId?{goalId,goalName,goalAmt}:{}),...(debtId?{debtId,debtName,debtAmt}:{})},...p]);
    setNextId(n=>n+1);
    setForm(f=>({...f,name:"",amount:"",date:todayISO(),goalId:"",debtId:""}));
  },[form,nextId,goals,debts,isPro]);

  const [editTx,setEditTx] = useState(null);
  // Editar un movimiento: primero se revierte el efecto anterior en meta/deuda y luego se aplica el nuevo.
  const updTx = (id,p) => {
    const old = txs.find(x=>x.id===id); if(!old) return;
    const amt = Math.abs(p.amount);
    if(old.goalId && old.goalAmt) setGoals(gs=>gs.map(g=>g.id===old.goalId?{...g,saved:Math.max(0,g.saved-old.goalAmt)}:g));
    if(old.debtId && old.debtAmt) setDebts(ds=>ds.map(d=>d.id===old.debtId?{...d,paid:Math.max(0,d.paid-old.debtAmt)}:d));
    let goalId,goalName,goalAmt,debtId,debtName,debtAmt;
    if(isPro && old.type==="e" && p.cat==="Ahorro" && p.goalId){
      const g = goals.find(x=>x.id===p.goalId);
      if(g){ goalId=g.id; goalName=g.name; goalAmt=amt; setGoals(gs=>gs.map(x=>x.id===g.id?{...x,saved:x.saved+goalAmt}:x)); }
    }
    if(isPro && old.type==="e" && p.cat==="Deudas" && p.debtId){
      const d = debts.find(x=>x.id===p.debtId);
      if(d){ debtId=d.id; debtName=d.name; debtAmt=amt; setDebts(ds=>ds.map(x=>x.id===d.id?{...x,paid:x.paid+debtAmt}:x)); }
    }
    const {goalId:_g1,goalName:_g2,goalAmt:_g3,debtId:_d1,debtName:_d2,debtAmt:_d3,...rest} = old;
    const next = {...rest,name:p.name,cat:p.cat,amount:old.type==="e"?-amt:amt,iso:p.iso,date:fmtDate(p.iso),accountId:p.accountId,
      ...(goalId?{goalId,goalName,goalAmt}:{}),...(debtId?{debtId,debtName,debtAmt}:{})};
    setTxs(ps=>ps.map(x=>x.id===id?next:x));
  };

  const delTx = id => {
    const t = txs.find(x=>x.id===id);
    if(t && t.goalId && t.goalAmt) setGoals(p=>p.map(g=>g.id===t.goalId?{...g,saved:Math.max(0,g.saved-t.goalAmt)}:g));
    if(t && t.debtId && t.debtAmt) setDebts(p=>p.map(d=>d.id===t.debtId?{...d,paid:Math.max(0,d.paid-t.debtAmt)}:d));
    setTxs(p=>p.filter(x=>x.id!==id));
  };

  const monthNow = todayISO().slice(0,7);
  const budgets = Object.entries(budgetLimits).map(([cat,limit])=>({
    cat, limit,
    spent:txs.filter(t=>t.cat===cat&&t.type==="e"&&txISO(t).slice(0,7)===monthNow).reduce((s,t)=>s+Math.abs(t.amount),0)
  }));
  const budgetCatsFree = Object.keys(CATS).filter(c=>c!=="Ahorro"&&budgetLimits[c]===undefined);

  const totalDebt = debts.reduce((s,d)=>s+Math.max(0,d.total-d.paid),0);
  // Patrimonio neto = saldo disponible (todas las cuentas) + ahorrado en metas − deudas pendientes.
  const allBalance = txs.reduce((s,t)=>s+(t.type==="i"?t.amount:-Math.abs(t.amount)),0);
  const goalsSaved = goals.reduce((s,g)=>s+(g.saved||0),0);
  const netWorth   = allBalance + goalsSaved - totalDebt;
  const monthlyDebt = debts.reduce((s,d)=>s+d.monthly,0);

  const Paywall = ({title,desc,features}) => (
    <div className="paywall">
      <h2>{title}</h2>
      <p>{desc}</p>
      <ul>{features.map(f=><li key={f}>{f}</li>)}</ul>
      <button className="btn-pay" onClick={()=>setModal("upgrade")}>{tr("Ver planes →")}</button>
    </div>
  );

  const TABS = [
    {id:"dashboard",   label:tr("Inicio")},
    {id:"movements",   label:tr("Movimientos")},
    {id:"accounts",    label:tr("Cuentas")},
    {id:"budget",      label:tr("Presupuesto")},
    {id:"goals",       label:tr("Metas"),   pro:true},
    {id:"debts",       label:tr("Deudas"),  pro:true},
    {id:"reports",     label:tr("Reportes"), pro:true},
  ];

  return (
    <>
      <style>{CSS}</style>
      <div className="wrap">

        {/* HEADER */}
        <header className="header">
          <div className="logo">fivvy<em>.</em></div>
          <div style={{display:"flex",gap:".6rem",alignItems:"center"}}>
            <div className="lang-toggle" role="group" aria-label={tr("Idioma")}>
              <button type="button" className={lang==="es"?"on":""} aria-pressed={lang==="es"} onClick={()=>switchLang("es")}>ES</button>
              <button type="button" className={lang==="en"?"on":""} aria-pressed={lang==="en"} onClick={()=>switchLang("en")}>EN</button>
            </div>
            <span className={`badge ${isPro?"pro":""}`}>{isPro?"Pro ★":"Free"}</span>
            {!isPro&&<button className="btn-upgrade" onClick={()=>setModal("upgrade")}>{tr("Mejorar")}</button>}
            {isPro&&<button className="btn-upgrade" style={{background:"none",color:"var(--ink)",border:"1px solid var(--line)"}} onClick={()=>setModal("sync")}>{session&&syncReady?"☁ ✓":tr("☁ Nube")}</button>}
          </div>
        </header>

        {/* NAV */}
        <nav className="nav">
          {TABS.map(t=>(
            <button key={t.id} className={`nav-btn ${tab===t.id?"on":""}`}
              onClick={()=>{if(t.pro&&!isPro){setModal("upgrade");}else{setTab(t.id);}}}>
              {t.label}{t.pro&&!isPro?" 🔒":""}
            </button>
          ))}
        </nav>

        {/* ── DASHBOARD ── */}
        {tab==="dashboard"&&<>
          {/* Account selector */}
          <div className="accounts-grid" style={{marginBottom:"1rem"}}>
            <div className={`account-card all ${selAcc==="all"?"selected":""}`} onClick={()=>setSelAcc("all")}>
              <div className="acc-icon">📊</div>
              <div className="acc-name">{tr("Todas")}</div>
              <div className="acc-bal" style={{color:"var(--muted)"}}>
                {fmtS(txs.reduce((s,t)=>s+(t.type==="i"?t.amount:-Math.abs(t.amount)),0))}
              </div>
            </div>
            {accounts.map(a=>{
              const bal = txs.filter(t=>t.accountId===a.id).reduce((s,t)=>s+(t.type==="i"?t.amount:-Math.abs(t.amount)),0);
              return (
                <div key={a.id} className={`account-card ${selAcc===a.id?"selected":""}`} onClick={()=>setSelAcc(a.id)}>
                  <div className="acc-icon">{a.icon}</div>
                  <div className="acc-name">{an(a)}</div>
                  <div className="acc-bal" style={{color:bal>=0?"var(--green)":"var(--red)"}}>{fmtS(bal)}</div>
                </div>
              );
            })}
          </div>

          {demoMode&&(
            <div className="demo-note" role="status">
              <span>{tr("Estás viendo datos de ejemplo. Prueba agregando un gasto ficticio")}</span>
              <button type="button" onClick={exitDemo}>{tr("Empezar con mis datos")}</button>
            </div>
          )}

          <div className="hero">
            <div className="hero-label">{selAcc==="all"?tr("Balance total"):tr("Balance")+" · "+accName(selAcc)}</div>
            <div className={`hero-amt ${balance>=0?"pos":"neg"}`}>{fmtS(balance)}</div>
            <div className="hero-sub">
              <div><div className="stat-label">{tr("Ingresos")}</div><div className="stat-val pos">{fmt(income)}</div></div>
              <div><div className="stat-label">{tr("Gastos")}</div><div className="stat-val neg">{fmt(expenses)}</div></div>
              <div><div className="stat-label">{tr("En metas")}</div><div className="stat-val" style={{color:"var(--gold)"}}>{fmt(toGoals)}</div></div>
            </div>
            {isPro && selAcc==="all" && (goals.length>0||debts.length>0) && (
              <div className="hero-net" title={tr("Saldo disponible + ahorrado en metas − deudas pendientes")}>
                {tr("Patrimonio neto")} <b className={netWorth>=0?"pos":"neg"}>{fmtS(netWorth)}</b>
                <span>{tr("saldo + metas − deudas")}</span>
              </div>
            )}
          </div>

          <AddForm form={form} setForm={setForm} onAdd={addTx} accounts={accounts} goals={isPro?goals:[]} debts={isPro?debts:[]} isPro={isPro}/>

          <div className="sec-lbl">{tr("Recientes")}</div>
          <div className="tx-list">
            {filteredTxs.length===0
              ?<div className="empty">{tr("sin movimientos")}</div>
              :filteredTxs.slice(0,5).map(t=><TxRow key={t.id} t={t} showDel={false} onDel={delTx} accName={accounts.length>1?accName(t.accountId):""}/>)
            }
          </div>
        </>}

        {/* ── MOVIMIENTOS ── */}
        {tab==="movements"&&<>
          <AddForm form={form} setForm={setForm} onAdd={addTx} accounts={accounts} goals={isPro?goals:[]} debts={isPro?debts:[]} isPro={isPro}/>

          {/* Search */}
          <div className="search-bar">
            <input className="search-inp" placeholder={tr("🔍 Buscar movimientos...")} value={search} onChange={e=>setSearch(e.target.value)}/>
            <button className="filter-btn" onClick={()=>exportExcel(filteredTxs,accounts)} title={tr("Exportar Excel")}>
              {tr("⬇ Excel")}
            </button>
            <button className="filter-btn" onClick={()=>isPro?exportPDF(filteredTxs,accounts):setModal("upgrade")} title={tr("Exportar PDF")}>
              ⬇ PDF{!isPro?" 🔒":""}
            </button>
            <button className="filter-btn" onClick={exportBackup} title={tr("Descargar un respaldo de tus datos (JSON)")}>
              {tr("⬇ Respaldo")}
            </button>
          </div>

          {/* Filters */}
          <div className="filter-row">
            {["todos","i","e"].map(f=>(
              <button key={f} className={`filter-btn ${filterType===f?"on":""}`}
                onClick={()=>{setFilterType(f);setFilterCat("todas");}}>
                {f==="todos"?tr("Todos"):f==="i"?tr("Ingresos"):tr("Gastos")}
              </button>
            ))}
            <div style={{width:"1px",background:"var(--line)",margin:"0 .25rem"}}/>
            {["todas",...(filterType==="i"?Object.keys(INCOME_CATS):filterType==="e"?Object.keys(CATS):[...new Set([...Object.keys(CATS),...Object.keys(INCOME_CATS)])])].map(c=>(
              <button key={c} className={`filter-btn ${filterCat===c?"on":""}`}
                onClick={()=>setFilterCat(c)}>
                {c==="todas"?tr("Todas"):catLabel(c)}
              </button>
            ))}
          </div>

          <div className="sec-lbl">
            <span>{filteredTxs.length} {tr("registros")}</span>
            {(search||filterCat!=="todas"||filterType!=="todos")&&
              <button className="filter-btn" onClick={()=>{setSearch("");setFilterCat("todas");setFilterType("todos");}}>
                {tr("Limpiar filtros ✕")}
              </button>
            }
          </div>
          <div className="tx-list">
            {filteredTxs.length===0
              ?<div className="empty">{tr("sin resultados")}</div>
              :filteredTxs.map(t=><TxRow key={t.id} t={t} showDel={true} onDel={delTx} onEdit={setEditTx} accName={accounts.length>1?accName(t.accountId):""}/>)
            }
          </div>
        </>}

        {/* ── CUENTAS ── */}
        {tab==="accounts"&&<>
          <div className="sec-lbl" style={{marginBottom:"1.25rem"}}>
            {tr("Mis cuentas")}
            <button className="filter-btn" onClick={()=>setModal("addAccount")}>{tr("+ Nueva cuenta")}</button>
          </div>
          <div className="accounts-grid" style={{marginBottom:"2rem"}}>
            {accounts.map(a=>{
              const bal  = txs.filter(t=>t.accountId===a.id).reduce((s,t)=>s+(t.type==="i"?t.amount:-Math.abs(t.amount)),0);
              const inc  = txs.filter(t=>t.accountId===a.id&&t.type==="i").reduce((s,t)=>s+t.amount,0);
              const exp  = txs.filter(t=>t.accountId===a.id&&t.type==="e").reduce((s,t)=>s+Math.abs(t.amount),0);
              return (
                <div key={a.id} className="account-card" style={{cursor:"default"}}>
                  {accounts.length>1&&
                    <button className="acc-del" onClick={()=>setAccounts(p=>p.filter(x=>x.id!==a.id))}>✕</button>
                  }
                  <div className="acc-icon" style={{fontSize:"1.6rem"}}>{a.icon}</div>
                  <div className="acc-name" style={{fontSize:".9rem",marginBottom:".4rem"}}>{an(a)}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:".78rem",color:bal>=0?"var(--green)":"var(--red)",fontWeight:600,marginBottom:".5rem"}}>{fmtS(bal)}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:".65rem",color:"var(--muted)"}}>
                    ↑ {fmt(inc)} &nbsp; ↓ {fmt(exp)}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="sec-lbl">{tr("Movimientos por cuenta")}</div>
          <div className="filter-row">
            <button className={`filter-btn ${selAcc==="all"?"on":""}`} onClick={()=>setSelAcc("all")}>{tr("Todas")}</button>
            {accounts.map(a=>(
              <button key={a.id} className={`filter-btn ${selAcc===a.id?"on":""}`} onClick={()=>setSelAcc(a.id)}>
                {a.icon} {an(a)}
              </button>
            ))}
          </div>
          <div className="tx-list">
            {(selAcc==="all"?txs:txs.filter(t=>t.accountId===selAcc)).slice(0,10).map(t=>(
              <TxRow key={t.id} t={t} showDel={true} onDel={delTx} onEdit={setEditTx} accName={accName(t.accountId)}/>
            ))}
          </div>
        </>}

        {/* ── PRESUPUESTO ── */}
        {tab==="budget"&&<>
          <div className="sec-lbl" style={{marginBottom:"1.25rem"}}>
            {tr("Presupuesto · este mes")}
            {budgetCatsFree.length>0&&<button className="filter-btn" onClick={()=>{setBudgetEdit("");setModal("budget");}}>{tr("+ Nuevo")}</button>}
          </div>
          {budgets.length===0&&<div className="empty">{tr("aún no tienes presupuestos")}<br/>{tr("toca “+ Nuevo” para crear el primero")}</div>}
          {budgets.length>0&&<div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--mono)",fontSize:".72rem",color:"var(--muted)",marginBottom:"1rem"}}>
            <span>{tr("Presupuestado")} {fmt(budgets.reduce((s,b)=>s+b.limit,0))}</span>
            <span>{tr("Gastado")} {fmt(budgets.reduce((s,b)=>s+b.spent,0))}</span>
          </div>}
          <div className="bud-list">
            {budgets.map(b=>{
              const pct=Math.min((b.spent/b.limit)*100,100);
              const color=pct>90?"var(--red)":pct>70?"var(--gold)":catColor(b.cat);
              return(
                <div key={b.cat} className="bud">
                  <div className="bud-head">
                    <div className="bud-cat">{catLabel(b.cat)}</div>
                    <div className="bud-nums">{fmt(b.spent)} / {fmt(b.limit)}
                      <button className="del-btn" style={{opacity:.6,marginLeft:".4rem"}} title={tr("Editar")} onClick={()=>{setBudgetEdit(b.cat);setModal("budget");}}>✎</button>
                    </div>
                  </div>
                  <div className="track"><div className="fill" style={{width:`${pct}%`,background:color}}/></div>
                  <div className="bud-pct" style={{color}}>{pctTxt((b.spent/b.limit)*100)}%{b.spent>b.limit?" · "+tr("te pasaste del límite"):pct>90?" · "+tr("cerca del límite"):""}</div>
                </div>
              );
            })}
          </div>
        </>}

        {/* ── METAS ── */}
        {tab==="goals"&&isPro&&<>
          <div className="sec-lbl" style={{marginBottom:"1.25rem"}}>
            {tr("Metas de ahorro")}
            <button className="filter-btn" onClick={()=>setModal("addGoal")}>{tr("+ Nueva meta")}</button>
          </div>
          {goals.length===0&&<div className="empty">{tr("sin metas aún")}</div>}
          {goals.map(g=>{
            const pct=Math.min((g.saved/g.target)*100,100);
            const remaining=g.target-g.saved;
            return(
              <div key={g.id} className="goal-card">
                <div className="goal-head">
                  <div style={{fontSize:"1.5rem",marginRight:".75rem"}}>{g.icon}</div>
                  <div className="goal-info">
                    <div className="goal-name">{dn(g.name)}</div>
                    <div className="goal-detail">{tr("{a} ahorrado de {b}",{a:fmt(g.saved),b:fmt(g.target)})}</div>
                  </div>
                  <div style={{display:"flex",gap:".4rem"}}>
                    <button className="goal-add-btn" onClick={()=>{
                      const n=parseFloat(prompt(tr("¿Cuánto agregar al ahorro?")));
                      if(!isNaN(n)&&n>0) setGoals(p=>p.map(x=>x.id===g.id?{...x,saved:x.saved+n}:x));
                    }}>{tr("+ Ahorrar")}</button>
                    <button className="del-btn" style={{opacity:.4}} onClick={()=>{ if(window.confirm(tr("¿Eliminar la meta \"{n}\"? Los movimientos ya registrados no se borran.",{n:g.name}))) setGoals(p=>p.filter(x=>x.id!==g.id)); }}>✕</button>
                  </div>
                </div>
                <div className="track"><div className="fill" style={{width:`${pct}%`,background:g.color}}/></div>
                <div className="goal-pct" style={{color:g.color}}>
                  {pctTxt((g.saved/g.target)*100)}%{g.saved>g.target?` · ✅ ${tr("Superada por {a}",{a:fmt(g.saved-g.target)})}`:pct>=100?" · ✅ "+tr("Completada"):" · "+tr("Faltan {a}",{a:fmt(remaining)})}
                </div>
              </div>
            );
          })}
        </>}

        {/* ── REPORTES ── */}
        {tab==="reports"&&isPro&&<ReportsView txs={txs} accounts={accounts}/>}

        {/* ── DEUDAS ── */}
        {tab==="debts"&&isPro&&<>
          <div className="sec-lbl" style={{marginBottom:"1.25rem"}}>
            {tr("Deudas y préstamos")}
            <button className="filter-btn" onClick={()=>setModal("addDebt")}>{tr("+ Nueva deuda")}</button>
          </div>

          {/* Resumen */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".75rem",marginBottom:"1.75rem"}}>
            <div className="form-card" style={{marginBottom:0}}>
              <div className="stat-label">{tr("Deuda total pendiente")}</div>
              <div className="stat-val neg" style={{fontSize:"1.5rem"}}>{fmt(totalDebt)}</div>
            </div>
            <div className="form-card" style={{marginBottom:0}}>
              <div className="stat-label">{tr("Cuotas mensuales")}</div>
              <div className="stat-val" style={{fontSize:"1.5rem",color:"var(--gold)"}}>{fmt(monthlyDebt)}</div>
            </div>
          </div>

          {debts.length===0&&<div className="empty">{tr("sin deudas registradas")}</div>}
          {debts.map(d=>{
            const pending=d.total-d.paid;
            const over=d.paid>d.total;
            const pct=Math.min((d.paid/d.total)*100,100);
            return(
              <div key={d.id} className="debt-card">
                <div className="debt-head">
                  <div>
                    <div className="debt-name">{dn(d.name)}</div>
                    <div className="debt-meta">{dn(d.creditor)}{d.rate>0?` · ${d.rate}% ${tr("anual")}`:""}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:".5rem"}}>
                    <div className="debt-amt" style={over?{color:"var(--green)"}:undefined}>{over?tr("Pagada")+" ✅":fmt(pending)}</div>
                    <button className="del-btn" style={{opacity:.4}} onClick={()=>{ if(window.confirm(tr("¿Eliminar la deuda \"{n}\"?",{n:d.name}))) setDebts(p=>p.filter(x=>x.id!==d.id)); }}>✕</button>
                  </div>
                </div>
                <div className="track"><div className="fill" style={{width:`${pct}%`,background:d.color}}/></div>
                <div className="debt-progress">
                  <span>{tr("Pagado")}: {fmt(d.paid)} ({pctTxt((d.paid/d.total)*100)}%){over?` · ${tr("{a} de más",{a:fmt(d.paid-d.total)})}`:""}</span>
                  <span>{tr("Cuota")}: {fmt(d.monthly)}{tr("/mes")}</span>
                </div>
                <button className="goal-add-btn" style={{marginTop:".75rem"}} onClick={()=>{
                  const n=parseFloat(prompt(tr("¿Cuánto pagaste?")));
                  if(!isNaN(n)&&n>0) setDebts(p=>p.map(x=>x.id===d.id?{...x,paid:x.paid+n}:x));
                }}>{tr("Registrar pago")}</button>
              </div>
            );
          })}
        </>}

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-top">
            <div className="footer-logo">fivvy<em>.</em></div>
            <div className="footer-links">
              <a href={pg("pricing")}>{tr("Precios")}</a>
              <a href={pg("support")}>{tr("Soporte")}</a>
              <a href={pg("terms")}>{tr("Términos")}</a>
              <a href={pg("privacy")}>{tr("Privacidad")}</a>
              <a href={pg("refund")}>{tr("Reembolsos")}</a>
            </div>
          </div>
          <div className="footer-copy">{tr("© 2026 fivvy · Todos los derechos reservados")}</div>
        </footer>
      </div>

      {/* Botón soporte */}
      <a href={pg("support")} className="support-btn" title={tr("Soporte")}>💬</a>

      {/* MODALS */}
      {modal==="upgrade"&&<UpgradeModal onClose={()=>setModal(null)} onSuccess={()=>{setIsPro(true);setModal(null);if(demoMode)exitDemo();}}/>}
      {recoverToken&&<RecoverModal token={recoverToken} onClose={()=>setRecoverToken("")}/>}
      {modal==="sync"&&<SyncModal session={session} msg={syncMsg} choice={syncChoice} onAuth={onAuth} onRecover={onRecover} onLogout={doLogout} onSyncNow={runSync} onChoose={chooseSync} onClose={()=>setModal(null)}/>}
      {modal==="budget"&&<BudgetModal cats={budgetEdit?[budgetEdit]:budgetCatsFree} editCat={budgetEdit} initial={budgetEdit?budgetLimits[budgetEdit]:0}
        onClose={()=>setModal(null)}
        onSave={(c,l)=>setBudgetLimits(p=>({...p,[c]:l}))}
        onDelete={c=>setBudgetLimits(p=>{const n={...p};delete n[c];return n;})}/>}
      {editTx&&<TxEditModal t={editTx} accounts={accounts} goals={goals} debts={debts} isPro={isPro} onClose={()=>setEditTx(null)} onSave={updTx}/>}
      {modal==="addGoal"&&<GoalModal onClose={()=>setModal(null)} onSave={g=>setGoals(p=>[...p,g])}/>}
      {modal==="addDebt"&&<DebtModal onClose={()=>setModal(null)} onSave={d=>setDebts(p=>[...p,d])}/>}
      {modal==="addAccount"&&<AccountModal onClose={()=>setModal(null)} onSave={a=>setAccounts(p=>[...p,a])}/>}
    </>
  );
}
