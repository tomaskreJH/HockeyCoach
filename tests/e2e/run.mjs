// Automatický průchod aplikací ve skutečném prohlížeči (Edge/Chrome) nad emulátorem Firebase – náhrada ručního testu.
// Spuštění: npm run e2e (spustí emulátor s firestore.rules, naplní data, projde scénáře, emulátor ukončí).
// Kontroluje i pravidla databáze: každá role se musí načíst bez „permission-denied“.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright-core";
import {seed, E2E} from "./seed.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PORT = 5179, HEADED = process.argv.includes("--headed");
const TYPES = {".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2"};

// ===== Místní web (jen soubory repozitáře) =====
// jen web aplikace (index.html, src, styles, obrázky); ne .git, functions, node_modules, tests ani nic mimo repozitář
const PUB = /^\/(index\.html|sw\.js|manifest\.webmanifest|[^/]+\.png|src\/.+|styles\/.+)$/;
const server = http.createServer((q, r) => {
  let u; try { u = decodeURIComponent(new URL(q.url, "http://x").pathname); } catch { u = ""; }
  if (u === "/") u = "/index.html";
  const f = path.resolve(ROOT, "." + u);
  if (u.includes("\\") || !PUB.test(u) || !f.startsWith(ROOT + path.sep) || !TYPES[path.extname(f)] || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, {"Content-Type": TYPES[path.extname(f)]}); fs.createReadStream(f).pipe(r);
});

// ===== Pomůcky =====
let fails = 0, step = "start";
const ok = (c, t) => { console.log((c ? "ok   " : "CHYBA") + " " + t); if (!c) fails++; };
// Edge, jinak Chrome (E2E_CHANNEL přepíše volbu)
const launch = ch => chromium.launch({channel: ch, headless: !HEADED});
const browser = await (process.env.E2E_CHANNEL ? launch(process.env.E2E_CHANNEL) : launch("msedge").catch(() => launch("chrome")))
  .catch(e => { console.error("CHYBA prostředí: nenalezen Edge ani Chrome (" + e.message.split("\n")[0] + ")"); process.exit(2); });
// Přihlášení role v samostatném profilu prohlížeče (jako jiný telefon); vrací stránku a seznam chyb z konzole
async function login(role) {
  const ctx = await browser.newContext({serviceWorkers: "block", locale: "cs-CZ"}), page = await ctx.newPage(), errs = [];
  page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", e => errs.push(String(e)));
  page.on("response", r => { if (r.status() === 404) errs.push("404 " + new URL(r.url()).pathname); });
  await page.goto(`http://localhost:${PORT}/?emu=${encodeURIComponent(E2E[role].email)}`);
  await page.getByText("Přihlásit přes Google").click();
  // zobrazení aplikace (záložky v horní liště nebo ve vzhledu Čistý v dolní); při selhání vypíše, co je na obrazovce
  await page.waitForSelector("#nav button, #tabbar button", {timeout: 20000}).catch(async e => {
    throw new Error(role + ": aplikace se nenačetla. Obrazovka: " + (await page.locator("body").innerText()).slice(0, 300) + " | konzole: " + errs.slice(0, 3).join(" | "));
  });
  await page.waitForTimeout(1500);
  return {page, errs};
}
const denied = errs => errs.filter(e => /permission|insufficient/i.test(e));
const text = p => p.locator("#app").innerText();
// Klepnutí v DOM na první zobrazený prvek (selektor + volitelně text); chybí-li, vyhodí chybu s popisem
async function tap(page, sel, txt) {
  const hit = await page.evaluate(([sel, txt]) => { const el = [...document.querySelectorAll(sel)].find(x => x.offsetParent !== null && (!txt || x.textContent.includes(txt))); if (el) el.click(); return !!el; }, [sel, txt || ""]);
  if (!hit) throw new Error("na obrazovce není " + sel + (txt ? " s textem " + txt : ""));
}
// Záložka Domů (vzhled Čistý: dolní lišta #tabbar, jinak #nav) – klik přímo v DOM, ikona bez textu
const home = page => page.evaluate(() => { const b = document.querySelector("#tabbar [data-t=home]") || document.querySelector("#nav [data-t=home]"); if (b) b.click(); });
// Otevře detail zápasu se Sokolem (karta v 🏠 Domů → Příštích 7 dní)
async function openMatch(page) {
  step = "otevření zápasu";
  await home(page);
  await tap(page, "[data-eo]", "Sokol");
  await page.waitForTimeout(500);
  await tap(page, "#evo");
  await page.waitForTimeout(500);
  await tap(page, "[data-st=\"2\"]");   // krok 2 Sestava: tam je upozornění a nominace
  await page.waitForTimeout(800);
}
// Hráčka změní odpověď na zápas m1 rychlým tlačítkem na Domů (❌ / ❓ otevře okno s důvodem → „Nemoc“)
async function answer(page, st) {
  step = "odpověď " + st;
  await home(page);
  await tap(page, `[data-qa="m1|${st}"]`);
  if (st !== "yes") { await page.waitForTimeout(500); await tap(page, "button", "Nemoc"); }
  await page.waitForTimeout(1500);
}

const S = {};
await new Promise((r, j) => server.once("error", e => j(new Error("CHYBA prostředí: port " + PORT + " je obsazený (" + e.code + ")"))).listen(PORT, "127.0.0.1", r));
try {
  await seed();
  // ===== 1. Všechny role se načtou (pravidla databáze) =====
  for (const role of Object.keys(E2E)) {
    S[role] = await login(role);
    ok(!denied(S[role].errs).length, `${role}: načteno bez odmítnutí databází ${denied(S[role].errs).slice(0, 1).join("")}`);
  }
  const tr = S.trener.page;
  await openMatch(tr);
  ok(!/Odhlásila se po nominaci/.test(await text(tr)), "trenér: před odhlášením žádné upozornění");
  // ===== 2.–3. Anna (1. pětka) ❌ Nejdu =====
  await answer(S.hrackaA.page, "no");
  await tr.waitForTimeout(1500);
  const t3 = await text(tr);
  ok(/Odhlásila se po nominaci: [^–]*Anna/.test(t3), "trenér: upozornění „Odhlásila se po nominaci: Anna“");
  ok(/Nominace \(5\)/.test(t3), "trenér: nominace klesla ze 6 na 5");
  if (!/Odhlásila se po nominaci: [^–]*Anna/.test(t3)) console.log("    trenér vidí:", t3.replace(/\s+/g, " ").slice(0, 300), "\n    Anna vidí:", (await text(S.hrackaA.page)).replace(/\s+/g, " ").slice(0, 300));
  // ===== 4. Bára (náhradnice) ❓ =====
  await answer(S.hrackaB.page, "maybe");
  await tr.waitForTimeout(1500);
  ok(/Odhlásila se po nominaci: .*Bára/.test(await text(tr)), "trenér: upozornění obsahuje i Báru");
  // ===== 5. Anna znovu ✅ Jdu → vrátí se =====
  await answer(S.hrackaA.page, "yes");
  await tr.waitForTimeout(1500);
  const t5 = await text(tr);
  ok(!/Odhlásila se po nominaci: [^–]*Anna/.test(t5), "trenér: Anna po ✅ Jdu zpět (není v upozornění)");
  // ===== 6. Trenér zpětně zapíše textem, co se na včerejším tréninku bez plánu dělalo (v22.63) =====
  step = "zpětný zápis tréninku";
  await home(tr);
  await tap(tr, "[data-t=ev]");
  await tr.waitForTimeout(600);
  await tap(tr, "button", "Minulé");
  await tr.waitForTimeout(600);
  await tap(tr, "[data-eo][data-ety=\"other\"]", "Trénink");
  await tr.waitForTimeout(800);
  ok(/Plán zatím není/.test(await text(tr)), "trenér: včerejší trénink nemá plán");
  await tap(tr, "#tprt");
  await tr.waitForTimeout(500);
  await tr.fill("#rtt", "rozbruslení 10, přihrávky 15, pití 3");
  await tap(tr, "[data-r=\"prev\"]");
  await tr.waitForTimeout(500);
  // okno 📝 Co jsme dělali se vkládá do body (mimo #app), proto čteme #rtr
  ok(/Náhled: .*3 činnost/.test(await tr.locator("#rtr").innerText()), "trenér: náhled ukáže 3 činnosti");
  await tap(tr, "[data-r=\"save\"]");
  await tr.waitForTimeout(1500);
  const t6 = await text(tr);
  ok(/skutečně 28 min/.test(t6), "trenér: po uložení karta ukáže skutečný průběh 28 min");
  ok(/rozbruslení/i.test(t6) && /pití/i.test(t6), "trenér: plán obsahuje zapsané činnosti");
  await tap(tr, "[data-t=st]");
  await tr.waitForTimeout(600);
  await tap(tr, "[data-stv=\"t\"]");
  await tr.waitForTimeout(1200);
  // v22.63.2: seed přidal dnešní trénink tr1 (kvůli kroku 7), statistika počítá oba: včerejší zpětně zapsaný a dnešní
  ok(/Tréninků v období: 2\b/.test(await text(tr)), "statistika Tréninku vidí zpětně zapsaný trénink");
  // ===== 7. Trénink, který začal před 30 minutami a nemá konec, je pořád na Domů (v22.63.2) =====
  step = "běžící trénink na Domů";
  await home(tr);
  await tr.waitForTimeout(800);
  ok(/Trénink běží/.test(await text(tr)), "trenér: trénink začal před 30 minutami je pořád na Domů");
  ok(!denied([...S.manager.errs, ...S.trener.errs, ...S.hrackaA.errs, ...S.hrackaB.errs, ...S.host.errs]).length, "během testu žádné odmítnutí databází");
  const other = Object.values(S).flatMap(s => s.errs).filter(e => !/permission|insufficient|favicon/i.test(e));
  ok(!other.length, `chyby v konzoli: ${other.length} ${other.slice(0, 3).join(" | ")}`);
} catch (e) {
  ok(false, "výjimka v kroku „" + step + "“: " + String(e.message || e).split("\n").slice(0, 3).join(" "));
  // pro rozbor: co vidí jednotlivé role (začátek obrazovky)
  for (const [k, v] of Object.entries(S)) console.log("--- " + k + ":", (await v.page.locator("body").innerText()).replace(/\s+/g, " ").slice(0, 250));
}
await browser.close(); server.close();
console.log(fails ? `\n${fails} kontrol selhalo` : "\nVšechny kontroly prošly");
process.exit(fails ? 1 : 0);
