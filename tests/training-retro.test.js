// Testy 📝 Co jsme dělali (src/domain/training-retro.js, v22.63): parser textu (čísla, „min“, čárky, řádky, „pak“, diakritika, pauza),
// párování s bankou, sestavení plánu a průběhu a rychlá paleta (paletteDrills z training-impro.js).
import test from "node:test";
import assert from "node:assert/strict";
import {parseRetro, retroBuild, retroNew, retroRows, retroSum} from "../src/domain/training-retro.js";
import {paletteDrills, PALETTE_N} from "../src/domain/training-impro.js";
import {PLAN_MAX} from "../src/domain/training-plan.js";

// ===== Pomocná data =====
const BANK = [
  {id: "a", name: "Rozbruslení kolečka", dur: 8},
  {id: "b", name: "Přihrávky ve dvojicích", dur: 10},
  {id: "c", name: "Stará střelba", dur: 5, arch: true},
  {id: "d", name: "Hra 3 na 3", dur: 15},
];
const names = rs => rs.map(r => [r.name, r.min]);

// ===== Parser =====
test("parser: text z diktování rozdělí na činnosti a minuty", () => {
  assert.deepEqual(names(parseRetro("rozbruslení 10, přihrávky ve dvojicích 15, hra 3 na 3 20, pití 3")), [
    ["rozbruslení", 10], ["přihrávky ve dvojicích", 15], ["hra 3 na 3", 20], ["pití", 3]]);
});
test("parser: „min“ uvnitř slova (minihra) není jednotka", () => {
  assert.deepEqual(names(parseRetro("5 minihra")), [["minihra", 5]]);
  assert.deepEqual(names(parseRetro("minihra 5")), [["minihra", 5]]);
});
test("parser: „min“ a „minut“ jsou jednotka, i když je číslo před názvem", () => {
  assert.deepEqual(names(parseRetro("10 min rozbruslení\nstřelba z kruhu 12 minut")), [["rozbruslení", 10], ["střelba z kruhu", 12]]);
  assert.deepEqual(names(parseRetro("nájezdy 5' ")), [["nájezdy", 5]]);
});
test("parser: „pak“ a středník oddělují činnosti stejně jako čárka", () => {
  assert.deepEqual(names(parseRetro("rozcvička 8 pak střelba 6; hra 4")), [["rozcvička", 8], ["střelba", 6], ["hra", 4]]);
  assert.deepEqual(names(parseRetro("rozcvička 8 a pak střelba 6")), [["rozcvička", 8], ["střelba", 6]]);
});
test("parser: pauza se pozná i bez diakritiky a bez minut se nevymyslí číslo", () => {
  const p = parseRetro("piti 3, pauza, rozbruslení");
  assert.equal(p[0].brk, true);
  assert.equal(p[1].brk, true);
  assert.equal(p[1].min, null);
  assert.equal(p[2].min, null);
  assert.equal(p[2].brk, false);
});
test("parser: minuty mimo rozsah 1–90 se označí a prázdné úseky se zahodí", () => {
  const p = parseRetro(" , 0 ,\n  hra 120 ,, ");
  assert.equal(p.length, 1);
  assert.equal(p[0].name, "hra");
  assert.equal(p[0].warn, true);
  assert.deepEqual(parseRetro(""), []);
  assert.deepEqual(parseRetro(null), []);
});
test("parser: názvy se zbaví mezer a oddělovačů, nejdelší název se ořízne", () => {
  const p = parseRetro("  -  rozbruslení   :  10 min  ");
  assert.equal(p[0].name, "rozbruslení");
  assert.equal(parseRetro("x".repeat(200) + " 5")[0].name.length, PLAN_MAX.dn);
});

// ===== Párování s bankou =====
test("párování: přesná shoda bez diakritiky → ✅ drill; částečná → 📝 text s návrhy; nic → 📝 text", () => {
  const rows = retroRows(parseRetro("rozbruslení kolečka 10, přihrávky 15, zcela nová věc 7"), BANK, false);
  assert.equal(rows[0].pick, "drill");
  assert.equal(rows[0].drill, "a");
  assert.equal(rows[1].pick, "text");              // nepřesná shoda: za trenéra nic nevybírat
  assert.equal(rows[1].drill, "");
  assert.ok(rows[1].sugg.includes("b"));           // jen jako návrh k volbě
  assert.equal(rows[2].pick, "text");
});
test("párování: bez práva do banky se „➕ nové“ nenabízí, s právem ano", () => {
  assert.equal(retroRows(parseRetro("zcela nová věc 7"), BANK, false)[0].pick, "text");
  const r = retroRows(parseRetro("zcela nová věc 7"), BANK, true)[0];
  assert.equal(r.pick, "new");
  assert.equal(retroNew([r]).length, 1);
});
test("párování: pauza je vždy ☕, bez minut dostane výchozí délku, návrhy z banky nejvýš 3", () => {
  const rows = retroRows(parseRetro("pití 3, hra"), BANK, true);
  assert.equal(rows[0].pick, "brk");
  assert.equal(rows[0].min, 3);
  assert.equal(rows[1].min, 10);
  assert.equal(rows[1].guess, true);
  assert.equal(retroRows(parseRetro("a"), [...BANK, ...BANK], true)[0].sugg.length <= 3, true);
});
test("souhrn náhledu: počet činností, minuty a spárované", () => {
  const s = retroSum(retroRows(parseRetro("rozbruslení kolečka 10, přihrávky 15, nové 5"), BANK, false));
  assert.deepEqual(s, {n: 3, min: 30, bank: 1});   // jen přesná shoda je z banky
});

// ===== Sestavení plánu a průběhu =====
test("sestavení: plán má bloky v pořadí textu, průběh stejné minuty a ☕ pauzu bez cvičení", () => {
  const rows = retroRows(parseRetro("rozbruslení kolečka 10, přihrávky 15, pití 3"), BANK, false);
  const D = Object.fromEntries(BANK.map(d => [d.id, d]));
  const {plan, tract, err} = retroBuild(rows, D);
  assert.equal(err, undefined);
  assert.equal(plan.blocks.length, 3);
  assert.deepEqual(plan.blocks.map(b => b.dur), [10, 15, 3]);
  assert.equal(plan.blocks[0].lanes[0].drill, "a");
  assert.equal(plan.blocks[0].lanes[0].dn, "Rozbruslení kolečka");   // název z banky
  assert.equal(plan.blocks[2].brk, "pití");
  assert.equal(tract.src, "edit");
  assert.deepEqual(tract.blocks.map(b => b.dur), [10, 15, 3]);
  assert.deepEqual(tract.blocks.map(b => b.id), plan.blocks.map(b => b.id));
});
test("sestavení: „jen text“ nemá cvičení z banky, nové cvičení nese své did", () => {
  const rows = retroRows(parseRetro("zcela nová věc 7"), BANK, true);
  rows[0].did = "novy-1";
  const {plan} = retroBuild(rows, {});
  assert.equal(plan.blocks[0].lanes[0].drill, "novy-1");
  rows[0].pick = "text";
  assert.equal(retroBuild(rows, {}).plan.blocks[0].lanes[0].drill, "");
});
test("sestavení: prázdný text a víc než 30 činností se neuloží", () => {
  assert.ok(retroBuild([], {}).err);
  const many = Array.from({length: PLAN_MAX.blocks + 1}, (_, i) => ({id: "r" + i, name: "c" + i, min: 5, pick: "text", brk: false}));
  assert.ok(retroBuild(many, {}).err);
});

// ===== Rychlá paleta =====
test("paleta: nejčastější cvičení z plánů jako první, archivovaná se nenabízí, doplní se z banky", () => {
  const plans = [{blocks: [{lanes: [{drill: "b"}, {drill: "d"}]}]}, {blocks: [{lanes: [{drill: "b"}]}]}];
  const P = paletteDrills(plans, [...BANK, {id: "e", name: "Abeceda", dur: 4}], 3);
  assert.deepEqual(P.map(d => d.id), ["b", "d", "e"]);   // e = „Abeceda“ bez použití, abecedně před „Rozbruslení“
  assert.ok(!paletteDrills(plans, BANK, 10).some(d => d.arch));
  assert.equal(paletteDrills([], BANK).length, 3);
  assert.equal(PALETTE_N, 8);
});
