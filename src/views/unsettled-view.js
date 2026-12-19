// 🧾 Čeká na vyúčtování (správce pokladny): seznam proběhlých nevyúčtovaných událostí (karta v Team → 💰 Platby, počet na 🏠 Domů)
// a nabídka ➡ Další nevyúčtovaná po uzavření vyúčtování. Výběr počítá domain/unsettled.js z už načtených dat, nic se nečte navíc.
// Struktura: Importy -> Pomocné funkce -> Karta seznamu -> Detail události -> Eventy.

// ===== Importy =====
import {S} from "../core/state.js";
import {esc, fd, td} from "../core/utils.js";
import {HK} from "../data/storage.js";
import {cashCfg, kc} from "../domain/cash.js";
import {nextUnsettled, unsettled} from "../domain/unsettled.js";
import {allEvents} from "./event-core.js";
import {players} from "./payments.js";
import {render} from "./shell.js";

// ===== Pomocné funkce =====
// Seznam od nejstarší (jen správce pokladny s načtenou pokladnou, jinak prázdný)
export function unsList() {
  if (!HK.can("money") || !HK.money.ok()) return [];
  return unsettled(allEvents(), cashCfg(S.cc), players, Date.now(), td());
}
// Otevře detail události rovnou u karty 💰 Pokladna (pokladna se případně načte)
function openAt(id, back) {
  if (!HK.money.ok()) HK.money.load();
  S.tab = "ev"; S.mid = null; S.evf = null; S.evid = id; S.evBack = back; S.unq = true; S.scew = true;
  render();
  scrollCew();
}
// Posun na kartu pokladny; když ještě není (načítá se), zůstane příznak S.scew do dalšího vykreslení
export function scrollCew(a) {
  if (!S.scew) return;
  const c = (a || document).querySelector("#cew");
  if (c) { S.scew = null; c.scrollIntoView(); } else window.scrollTo(0, 0);
}
// Posun na seznam 🧾 po návratu do Platby (nebo z 🏠 Domů)
export function scrollUns(a) {
  if (!S.scul) return;
  S.scul = null;
  const c = (a || document).querySelector("#unsl");
  if (c) c.scrollIntoView();
}

// ===== Karta seznamu =====
// Karta v Team → 💰 Platby; bez nevyúčtovaných událostí nic
export function unsCardHtml() {
  const L = unsList();
  if (!L.length) return "";
  const row = o => `<div class="it" data-fu="${esc(o.ev.id)}"><div><b>${o.ev.type === "match" ? "🆚" : "🏒"} ${esc(o.ev.title)}</b><div class="mu">${fd(o.ev.date)} · ${esc(o.tplName)} · náklady ${kc(o.total)} · přihlášeno ${o.N}</div></div><span class="tag sh">vyúčtovat</span></div>`;
  return `<div class="cd" id="unsl"><h2>🧾 Čeká na vyúčtování (${L.length})</h2><div class="mu" style="margin-bottom:6px">Proběhlé události, které nejsou zrušené ani uzavřené a něco se u nich vybírá nebo mají náklady. Od nejstarší. Klepnutím otevřeš událost rovnou u pokladny.</div>${L.map(row).join("")}</div>`;
}

// ===== Detail události =====
// Po uzavření vyúčtování události otevřené ze seznamu: ➡ Další nevyúčtovaná (zbývá N) a ← Zpět na seznam
export function unsNavHtml(ev) {
  if (!S.unq || !HK.can("money") || !(ev.raw.ss || (ev.cx || {}).settle)) return "";
  const n = nextUnsettled(unsList(), ev.id);
  return `<div class="cd" id="unsn"><div class="row">${n.id ? `<button class="p" data-unx="${esc(n.id)}" style="min-height:52px">➡ Další nevyúčtovaná (zbývá ${n.left})</button>` : '<div class="mu" style="align-self:center">✅ Žádná další nevyúčtovaná událost.</div>'}<button class="s" data-unb style="min-height:52px">← Zpět na seznam</button></div></div>`;
}

// ===== Eventy =====
// Klepnutí na řádek seznamu (Platby)
export function bindUns(a) {
  a.querySelectorAll("[data-fu]").forEach(b => b.onclick = () => openAt(b.dataset.fu, "fo"));
  scrollUns(a);
}
// Tlačítka v detailu události; zpět na seznam = totéž co tlačítko ← Team (posune na seznam, ne na začátek)
export function bindUnsNav(a) {
  a.querySelectorAll("[data-unx]").forEach(b => b.onclick = () => openAt(b.dataset.unx, "fo"));
  a.querySelectorAll("[data-unb]").forEach(b => b.onclick = () => { const e = a.querySelector("#evb"); if (e) e.click(); });
  scrollCew(a);
}
