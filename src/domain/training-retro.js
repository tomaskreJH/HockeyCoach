// Doména: 📝 Co jsme dělali (v22.63) – trenér napíše nebo nadiktuje, co se na tréninku dělalo (např. „rozbruslení 10, přihrávky 15, pití 3“),
// aplikace rozdělí text na činnosti a minuty, spáruje je s 📚 bankou cvičení a z náhledu uloží plán trplan/{eid} i skutečný průběh tract/{eid}.
// Parser parseRetro je čistá funkce bez DOM (tests/training-retro.test.js); retroBuild sestaví plán přes planDoc a průběh přes tractDoc.
// ===== Importy =====
import {BRK_DEF, BRK_DUR, PLAN_MAX, PLAN_VER, planDoc} from "./training-plan.js";
import {tractDoc} from "./training-actual.js";
import {fold} from "./drills.js";
import {quickBlock, quickHits, QUICK_DEF} from "./training-impro.js";
import {clamp} from "../core/utils.js";

// ===== Konstanty =====
export const RETRO_MAX_ROWS = PLAN_MAX.blocks;             // nejvýš tolik činností (jako bloků plánu)
export const RETRO_SUGG = 3;                                // nejvýš tolik návrhů z banky u jedné činnosti
const MIN_LO = 1, MIN_HI = 90;                              // rozsah minut bloku (jako plán)
const SPLIT = /\n|[,;]|\s+(?:a\s+)?pak\s+/i;                // oddělovače činností: řádek, čárka, středník, „pak“, „a pak“
const MIN_RE = /(\d+)\s*(min(?:ut[ay]?|\.)?(?![a-záčďéěíňóřšťúůýž])|')?/gi;   // číslo minut, volitelně s jednotkou (min, minut, ') – ne uvnitř slova („minihra“)

// ===== Parser =====
// Rozdělí text na činnosti: [{name, min (null = nenalezeno), brk (☕ pauza), warn (minuty mimo rozsah)}].
// Minuty = číslo s jednotkou „min“ (nebo ‘), jinak poslední číslo v úseku (aby „hra 3 na 3 20“ dalo 20 min a název „hra 3 na 3“).
// Úseky bez názvu (samé číslo) se zahodí; název se zbaví oddělovačů a dvojitých mezer.
export function parseRetro(text) {
  const out = [];
  String(text == null ? "" : text).split(SPLIT).forEach(seg => {
    const t = seg.trim();
    if (!t) return;
    const ms = [...t.matchAll(MIN_RE)];
    const unit = ms.filter(m => m[2]), pick = unit.length ? unit[unit.length - 1] : ms[ms.length - 1] || null;
    let name = pick ? t.slice(0, pick.index) + " " + t.slice(pick.index + pick[0].length) : t;
    name = name.replace(/\s+/g, " ").replace(/^[\s\-–:.]+|[\s\-–:.]+$/g, "").slice(0, PLAN_MAX.dn);
    if (!name) return;
    const min = pick ? parseInt(pick[1], 10) : null;
    out.push({name, min, brk: /piti|pauza|odpocin/i.test(fold(name)), warn: min != null && (min < MIN_LO || min > MIN_HI)});
  });
  return out;
}

// ===== Párování s bankou =====
// Výchozí volba činnosti: jen přesná shoda názvu → ✅ (pick drill); jinak 📝 jen text a nejbližší cvičení z banky se nabídnou jako návrhy (sugg), nikdy se nevyberou za trenéra.
// Pauza → ☕ pauza. Bez práva zakládat cvičení se „➕ nové“ nenabízí. Řádek: {name, min, brk, warn, pick, drill, sugg, cat, did}.
export function retroRows(items, drills, canBank) {
  const list = drills || [];
  return (items || []).slice(0, RETRO_MAX_ROWS).map((it, i) => {
    const min = it.min != null ? clamp(it.min, MIN_LO, MIN_HI) : it.brk ? BRK_DUR : QUICK_DEF;
    const row = {id: "r" + i, name: it.name, min, guess: it.min == null, brk: !!it.brk, warn: !!it.warn, pick: "text", drill: "", did: "", sugg: [], cat: "skill"};
    if (row.brk) return {...row, pick: "brk", name: it.name || BRK_DEF};
    const hits = quickHits(list, it.name, "").slice(0, RETRO_SUGG), exact = hits.find(d => fold(d.name) === fold(it.name));
    row.sugg = hits.map(d => d.id);
    if (exact) Object.assign(row, {pick: "drill", drill: exact.id, did: exact.id});
    else if (canBank && !hits.length) row.pick = "new";
    return row;
  });
}

// ===== Sestavení plánu a průběhu =====
// Z řádků (po potvrzení) plán trplan (planDoc) a průběh tract (tractDoc, src „edit“). Nové cvičení (pick new) musí mít did (nové id z banky).
// drills = mapa id → cvičení z banky (kopie názvu a obrázků do plánu). Vrací {plan, tract} nebo {err} (prázdno / víc než 30 činností).
export function retroBuild(rows, drills) {
  const R = (rows || []).filter(r => r && r.name);
  if (!R.length) return {err: "Napiš aspoň jednu činnost"};
  if (R.length > RETRO_MAX_ROWS) return {err: "Nejvýš " + RETRO_MAX_ROWS + " činností – zkrať text"};
  const blocks = R.map(r => r.brk || r.pick === "brk"
    ? quickBlock({brk: true, dn: r.name, dur: r.min}, [])
    : quickBlock({drill: r.pick === "text" ? "" : r.did || "", dn: r.name, dur: r.min}, []));
  const plan = planDoc({v: PLAN_VER, goal: "", blocks}, drills || {});
  const tract = tractDoc(plan, plan.blocks.map(b => ({id: b.id, dur: b.dur})), "edit");
  return {plan, tract};
}

// ===== Nové cvičení z řádku =====
// Řádky, které se mají založit do banky (pick new), s vybraným did – volá se před retroBuild
export const retroNew = rows => (rows || []).filter(r => r.pick === "new");

// ===== Souhrn náhledu =====
// Počet činností, minuty a kolik je spárováno s bankou (✅ / 🔀)
export function retroSum(rows) {
  const R = rows || [];
  return {n: R.length, min: R.reduce((s, r) => s + (+r.min || 0), 0), bank: R.filter(r => r.pick === "drill").length};
}
