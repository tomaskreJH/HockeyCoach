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
const TYPES = {".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml"};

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
let fails = 0;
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
  await page.goto(`http://localhost:${PORT}/?emu=${encodeURIComponent(E2E[role].email)}`);
  await page.getByText("Přihlásit přes Google").click();
  await page.waitForSelector("#nav button", {timeout: 20000});
  await page.waitForTimeout(1500);
  return {page, errs};
}
const denied = errs => errs.filter(e => /permission|insufficient/i.test(e));
const text = p => p.locator("#app").innerText();
// Otevře detail zápasu se Sokolem (záložka Zápasy)
async function openMatch(page) {
  await page.locator("#nav button, #tabbar button").filter({hasText: /Zápasy/}).first().click();
  await page.getByText("Sokol").first().click();
  await page.waitForTimeout(800);
}
// Hráčka změní odpověď na zápas m1 rychlým tlačítkem na Domů (❌ / ❓ otevře okno s důvodem → „Nemoc“)
async function answer(page, st) {
  await page.locator("#nav button, #tabbar button").filter({hasText: /Domů/}).first().click();
  await page.locator(`[data-qa="m1|${st}"]`).first().click();
  if (st !== "yes") await page.getByRole("button", {name: "Nemoc"}).first().click();
  await page.waitForTimeout(1500);
}

await new Promise((r, j) => server.once("error", e => j(new Error("CHYBA prostředí: port " + PORT + " je obsazený (" + e.code + ")"))).listen(PORT, "127.0.0.1", r));
try {
  await seed();
  // ===== 1. Všechny role se načtou (pravidla databáze) =====
  const S = {};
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
  ok(/Odhlásila se po nominaci: Anna/.test(await text(tr)), "trenér: upozornění „Odhlásila se po nominaci: Anna“");
  // ===== 4. Bára (náhradnice) ❓ =====
  await answer(S.hrackaB.page, "maybe");
  await tr.waitForTimeout(1500);
  ok(/Odhlásila se po nominaci: .*Bára/.test(await text(tr)), "trenér: upozornění obsahuje i Báru");
  // ===== 5. Anna znovu ✅ Jdu → vrátí se =====
  await answer(S.hrackaA.page, "yes");
  await tr.waitForTimeout(1500);
  const t5 = await text(tr);
  ok(!/Odhlásila se po nominaci: [^–]*Anna/.test(t5), "trenér: Anna po ✅ Jdu zpět (není v upozornění)");
  ok(!denied([...S.manager.errs, ...S.trener.errs, ...S.hrackaA.errs, ...S.hrackaB.errs, ...S.host.errs]).length, "během testu žádné odmítnutí databází");
  const other = Object.values(S).flatMap(s => s.errs).filter(e => !/permission|insufficient|favicon/i.test(e));
  ok(!other.length, `chyby v konzoli: ${other.length} ${other.slice(0, 3).join(" | ")}`);
} catch (e) { ok(false, "výjimka: " + (e.stack || e)); }
await browser.close(); server.close();
console.log(fails ? `\n${fails} kontrol selhalo` : "\nVšechny kontroly prošly");
process.exit(fails ? 1 : 0);
