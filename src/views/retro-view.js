// 📝 Co jsme dělali (v22.63): okno přes celou obrazovku z karty plánu proběhlého tréninku (s plánem i bez něj). Trenér napíše nebo nadiktuje
// činnosti a minuty, náhled je spáruje s 📚 bankou (✅ z banky, 🔀 k potvrzení, ➕ nové cvičení, 📝 jen text, ☕ pauza), opravy jedním klepnutím.
// 💾 uloží plán trplan/{eid} (planDoc) a skutečný průběh tract/{eid} (tractDoc „edit“) v jedné dávce. Existující plán se nahradí jen po druhém klepnutí.
// Výpočty domain/training-retro.js; jen realizační tým s právem upravovat plán (trplan e).
// ===== Importy =====
import {armed, confirm2} from "../core/actions.js";
import {S} from "../core/state.js";
import {clamp, esc, MSG, toast} from "../core/utils.js";
import {HK} from "../data/storage.js";
import {TRACT_COLL} from "../domain/training-actual.js";
import {DRILL_COLL, drillDoc, drillError} from "../domain/drills.js";
import {quickDrill} from "../domain/training-impro.js";
import {TRPLAN_COLL} from "../domain/training-plan.js";
import {parseRetro, retroBuild, retroNew, retroRows, retroSum, RETRO_MAX_ROWS} from "../domain/training-retro.js";
import {render} from "./shell.js";
import {tractKnown} from "./tract-view.js";

// ===== Konstanty a stav =====
// R = {eid, hasPlan (plán už existuje), txt (text z pole), rows (náhled | null), err (hláška)} | null (okno zavřené)
let R = null;
const CSS = `<style>
#rtr{position:fixed;inset:0;z-index:75;background:var(--bg);color:var(--tx);overflow:auto;padding:12px 12px calc(16px + env(safe-area-inset-bottom,0px))}
#rtr h2{margin:0;font-size:20px}
#rtr textarea{width:100%;min-height:96px;font-size:17px;margin:8px 0 4px;box-sizing:border-box}
#rtr .rtrr{border-top:1px solid var(--bd);padding:8px 0}
#rtr .rtrh{display:flex;align-items:center;gap:8px}
#rtr .rtrh>div{flex:1;min-width:0}
#rtr .rtrm{display:flex;align-items:center;gap:8px;margin-top:4px}
#rtr .rtrm button{min-height:44px;min-width:52px}
#rtr .rtrc{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
#rtr .rtrc button{min-height:44px;padding:4px 10px}
</style>`;

// ===== Pomocné funkce =====
const canE = () => HK.perm("trplan", "e");
const canBank = () => HK.perm("drills", "e");
const stamp = () => { const u = HK.user(); return {by: ((u && u.email) || "").toLowerCase(), at: new Date().toISOString()}; };
const drillsAll = () => S.dr || [];
const drillName = id => { const d = drillsAll().find(x => x.id === id); return d ? d.name : "?"; };
// Štítek volby řádku (co se s činností stane při 💾 Uložit)
function tagOf(r) {
  if (r.pick === "brk") return "☕ pauza";
  if (r.pick === "drill") return (r.fix ? "🔀 zkontroluj: " : "✅ z banky: ") + esc(drillName(r.drill));
  if (r.pick === "new") return "➕ nové cvičení do banky";
  return "📝 jen text";
}

// ===== Vykreslení =====
// Jeden řádek náhledu: název, volba (návrhy z banky, ➕ nové, 📝 jen text), minuty −/+
function rowHtml(r) {
  const opts = r.pick === "brk" ? "" : `<div class="rtrc">${r.sugg.filter(id => id !== r.drill).map(id => `<button class="s" data-r="pick|${r.id}|${esc(id)}">📚 ${esc(drillName(id))}</button>`).join("")}${r.pick !== "text" ? `<button class="s" data-r="text|${r.id}">📝 jen text</button>` : ""}${r.pick !== "new" && canBank() ? `<button class="s" data-r="new|${r.id}">➕ nové cvičení</button>` : ""}</div>`;
  return `<div class="rtrr"><div class="rtrh"><div><b>${esc(r.name)}</b>${r.guess ? ' <span class="mu">(bez minut – doplň)</span>' : ""}${r.warn ? ' <span class="mu">(minuty mimo 1–90)</span>' : ""}<div class="mu" style="font-size:13px">${tagOf(r)}</div></div></div>
<div class="rtrm"><button class="s" data-r="min|${r.id}|-1">−</button><b>${r.min} min</b><button class="s" data-r="min|${r.id}|1">+</button></div>${opts}</div>`;
}
function rowsHtml(rows) {
  const s = retroSum(rows);
  return `<div class="mu" style="margin:8px 0">Náhled: <b>${s.n}</b> ${s.n === 1 ? "činnost" : s.n < 5 ? "činnosti" : "činností"} · <b>${s.min} min</b> · z banky ${s.bank}. Opravy klepnutím, nic se neuloží bez 💾.</div>
${rows.map(rowHtml).join("")}
${R.hasPlan ? '<div class="msg" style="margin:8px 0">⚠️ Trénink už má plán. Uložením přepíšu plán a skutečný průběh. Hodnocení a měření vázané na staré bloky se k novým blokům nepřiřadí.</div>' : ""}
<button class="p w" data-r="save" style="min-height:56px;margin-top:8px">💾 ${armed("rtsave" + R.eid) ? MSG.armed : R.hasPlan ? "Uložit a nahradit plán" : "Uložit plán a průběh"}</button>`;
}
function html() {
  return `${CSS}<div class="rtrh"><h2 style="flex:1">📝 Co jsme dělali</h2><button class="s" data-r="close" style="flex:none;min-height:48px">✕</button></div>
<div class="mu" style="margin-top:6px">Napiš nebo nadiktuj činnosti s minutami, třeba: <b>rozbruslení 10, přihrávky ve dvojicích 15, hra 3 na 3 20, pití 3</b>. Čárka, nový řádek nebo „pak“ oddělí činnost.</div>
<textarea id="rtt" maxlength="2000" placeholder="rozbruslení 10, přihrávky 15, …">${esc(R.txt)}</textarea>
<button class="p w" data-r="prev" style="min-height:52px">🔍 Náhled</button>
${R.err ? `<div class="msg" style="margin-top:8px">${esc(R.err)}</div>` : ""}
${R.rows ? rowsHtml(R.rows) : ""}`;
}
function paint() {
  const el = document.getElementById("rtr");
  if (!el || !R) return;
  const t = document.getElementById("rtt");
  if (t) R.txt = t.value;                                     // rozepsaný text se nesmí ztratit při překreslení
  el.innerHTML = html();
}

// ===== Náhled a uložení =====
// Text → řádky: prázdný nebo příliš dlouhý text se nevkládá (hláška), jinak párování s bankou
function preview() {
  const t = document.getElementById("rtt");
  R.txt = t ? t.value : R.txt;
  const items = parseRetro(R.txt);
  R.rows = null; R.err = "";
  if (!items.length) R.err = "Nic jsem nenašel. Napiš aspoň jednu činnost, třeba: rozbruslení 10.";
  else if (items.length > RETRO_MAX_ROWS) R.err = "Je to víc než " + RETRO_MAX_ROWS + " činností. Rozděl text na dva tréninky nebo zkrať.";
  else R.rows = retroRows(items, drillsAll(), canBank());
  paint();
}
// Zápis: nová cvičení do banky, plán a průběh v jedné dávce; při existujícím plánu až po druhém klepnutí
function save() {
  if (!R || !R.rows || !canE()) return;
  if (R.hasPlan) return confirm2("rtsave" + R.eid, doSave, paint);
  doSave();
}
function doSave() {
  if (!R || !R.rows) return;                                  // okno mezitím zavřeno
  const rows = R.rows, bank = [];
  for (const r of retroNew(rows)) {
    const d = drillDoc(quickDrill(r.name, r.cat, r.min)), err = drillError(d);
    if (err) return toast(err);
    r.did = S.db.collection(DRILL_COLL).newId();
    bank.push({id: r.did, doc: {...d, ...stamp(), arch: false}});
  }
  const D = Object.fromEntries(drillsAll().map(d => [d.id, d]));
  const {plan, tract, err} = retroBuild(rows, D);
  if (err) return toast(err);
  const pdoc = {...plan, ...stamp()}, tdoc = {...tract, ...stamp()}, eid = R.eid;
  const b = S.db.batch();
  bank.forEach(x => b.set(DRILL_COLL + "/" + x.id, x.doc));
  b.set(TRPLAN_COLL + "/" + eid, pdoc);
  b.set(TRACT_COLL + "/" + eid, tdoc);
  b.commit();
  S.tp = S.tp || {};
  S.tp[eid] = pdoc;
  tractKnown(eid, tdoc);
  if (S.tst) S.tst.at = 0;                                    // 📈 přehled Tréninku se příště načte znovu
  close();
  toast(MSG.saved + (bank.length ? " · " + bank.length + " nové cvičení v bance" : ""));
  render();
}

// ===== Okno =====
function close() {
  const el = document.getElementById("rtr");
  if (el) el.remove();
  R = null;
}
function onClick(e) {
  const b = e.target && e.target.closest ? e.target.closest("[data-r]") : null;
  if (!b || !R) return;
  const [k, id, v] = b.dataset.r.split("|");
  if (k === "close") return close();
  if (k === "prev") return preview();
  if (k === "save") return save();
  const r = R.rows && R.rows.find(x => x.id === id);
  if (!r) return;
  if (k === "min") r.min = clamp(r.min + (+v || 0), 1, 90);
  if (k === "pick") Object.assign(r, {pick: "drill", drill: v, did: v, fix: undefined});
  if (k === "text") Object.assign(r, {pick: "text", drill: "", did: ""});
  if (k === "new") Object.assign(r, {pick: "new", drill: "", did: ""});
  paint();
}

// ===== Exporty =====
// Otevře okno pro trénink eid; hasPlan = trénink už má uložený plán (uložení ho nahradí)
export function openRetro(eid, hasPlan) {
  if (!canE()) return toast("Plán může upravovat jen realizační tým");
  R = {eid, hasPlan: !!hasPlan, txt: "", rows: null, err: ""};
  let el = document.getElementById("rtr");
  if (!el) { el = document.createElement("div"); el.id = "rtr"; document.body.appendChild(el); }
  el.onclick = onClick;
  el.innerHTML = html();
}
