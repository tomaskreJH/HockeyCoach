// Nevyúčtované události (pokladník): proběhlé, nezrušené, neuzavřené události, kde se něco vybírá nebo jsou náklady. Čisté funkce bez DOM.
// Vstup: sjednocené události (id, type, date, time, end, title, raw, cx), nastavení pokladny, přihlášené hráčky podle události.
// Struktura: Importy -> Pomocné funkce -> Výběr -> Další v pořadí.

// ===== Importy =====
import {calcCash, costTotal, evCash, grpKey} from "./cash.js";
import {isCancelled} from "./event-cancel.js";
import {endMs} from "./home-summary.js";

// ===== Pomocné funkce =====
const okTime = s => /^\d{1,2}:\d{2}$/.test(s || "");
// Událost už proběhla: den před dneškem, nebo dnes s časem a konec (zadaný, jinak začátek + obvyklá délka) už minul
export function isOver(e, now, today) {
  if (!e || !e.date) return false;
  if (e.date < today) return true;
  return e.date === today && okTime(e.time) && endMs(e) <= now;
}
// Uzavřené vyúčtování: příznak ss v události, nebo snapshot settle v evcash
const isSettled = e => !!(e.raw && e.raw.ss) || !!(e.cx && e.cx.settle);

// ===== Výběr =====
// Seznam „Čeká na vyúčtování“ od nejstarší: [{ev, tpl, tplName, total, N, payN}]
// Zobrazí se událost s náklady > 0, nebo s aspoň jednou platící skupinou, v níž je přihlášená hráčka (venkovní zápas bez nákladů a bez platících ne)
// playersOf(eid) = přihlášené hráčky bez brankářek se skupinou platnou v den události
export function unsettled(evs, cfg, playersOf, now, today) {
  const out = [];
  (evs || []).forEach(e => {
    if (e.type === "contrib" || isCancelled(e) || isSettled(e) || !isOver(e, now, today)) return;
    const c = evCash(e, cfg), P = playersOf(e.id) || [], total = costTotal(c);
    const payN = P.filter(p => (c.who[grpKey(p)] || {}).pays).length;
    if (!(total > 0) && !payN) return;
    const t = cfg.tpls[c.tpl];
    out.push({ev: e, tpl: c.tpl, tplName: (t && t.name) || c.tpl, total, N: calcCash(c, P).N, payN});
  });
  return out.sort((a, b) => (a.ev.date + (a.ev.time || "")).localeCompare(b.ev.date + (b.ev.time || "")) || String(a.ev.id).localeCompare(String(b.ev.id)));
}

// ===== Další v pořadí =====
// Id další nevyúčtované události po uzavření (nejstarší ze zbývajících kromě právě uzavřené) a počet zbývajících
export function nextUnsettled(list, curId) {
  const rest = (list || []).filter(o => o.ev.id !== curId);
  return {id: rest.length ? rest[0].ev.id : null, left: rest.length};
}
