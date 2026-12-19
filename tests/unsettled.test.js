// Testy seznamu „Čeká na vyúčtování“ (domain/unsettled.js): minulé vs. budoucí, zrušené, uzavřené, bez nákladů a bez platících,
// s evcash i bez něj, řazení od nejstarší, další v pořadí. Čisté funkce – nic se nezapisuje.

// ===== Importy =====
import {test} from "node:test";
import assert from "node:assert/strict";
import {cashCfg} from "../src/domain/cash.js";
import {isOver, nextUnsettled, unsettled} from "../src/domain/unsettled.js";

// ===== Konstanty =====
const TODAY = "2026-12-19";
const NOW = new Date("2026-12-19T12:00:00").getTime();
const CFG = cashCfg({tpls: {train: {name: "Pravidelný trénink", cost: [{cat: "Led", payee: "Zimák", amt: 1200}], who: {single: {pays: true, mode: "calc", flat: 0}}}}});
const tr = (id, date, extra) => ({id, type: "training", title: "Trénink", date, time: "18:00", end: "", raw: {id, date}, cx: {}, ...extra});
const ma = (id, date, home, extra) => ({id, type: "match", title: "Zápas – " + id, date, time: "10:00", raw: {id, date, home}, cx: {}, ...extra});
// Přihlášené hráčky: dvě platící za událost (single), jedna s příspěvkem (monthly)
const PL = [{id: "a", grp: "single"}, {id: "b", grp: "single"}, {id: "c", grp: "monthly"}];
const playersOf = () => PL;

// ===== Proběhlé události =====
test("isOver: minulý den ano, budoucí ne, dnes podle konce (zadaný, jinak začátek + 60 / 90 min)", () => {
  assert.equal(isOver(tr("t", "2026-12-18"), NOW, TODAY), true);
  assert.equal(isOver(tr("t", "2026-12-20"), NOW, TODAY), false);
  assert.equal(isOver(tr("t", "2026-12-19", {time: "10:30"}), NOW, TODAY), true, "10:30 + 60 min = 11:30 < 12:00");
  assert.equal(isOver(tr("t", "2026-12-19", {time: "11:30"}), NOW, TODAY), false, "11:30 + 60 min = 12:30");
  assert.equal(isOver(tr("t", "2026-12-19", {time: "11:00", end: "11:45"}), NOW, TODAY), true, "zadaný konec 11:45");
  assert.equal(isOver(ma("m", "2026-12-19", true, {time: "10:45"}), NOW, TODAY), false, "zápas 10:45 + 90 min = 12:15");
  assert.equal(isOver(tr("t", "2026-12-19", {time: ""}), NOW, TODAY), false, "dnes bez času se nepočítá");
});
test("unsettled: budoucí a dnes neskončená událost se nezobrazí, minulá ano", () => {
  const r = unsettled([tr("t1", "2026-12-16"), tr("t2", "2026-12-20"), tr("t3", "2026-12-19", {time: "11:30"})], CFG, playersOf, NOW, TODAY);
  assert.deepEqual(r.map(o => o.ev.id), ["t1"]);
});

// ===== Vyřazené =====
test("unsettled: zrušená a uzavřená (ss, settle) se nezobrazí", () => {
  const evs = [
    tr("c", "2026-12-02", {raw: {id: "c", date: "2026-12-02", cancelled: {by: "x", at: "", reason: ""}}}),
    tr("s", "2026-12-09", {raw: {id: "s", date: "2026-12-09", ss: true}}),
    tr("k", "2026-12-10", {cx: {settle: {at: "2026-12-11"}}}),
    tr("ok", "2026-12-16")];
  assert.deepEqual(unsettled(evs, CFG, playersOf, NOW, TODAY).map(o => o.ev.id), ["ok"]);
});
test("unsettled: venkovní zápas bez nákladů a bez platících se nezobrazí, s uloženými náklady ano", () => {
  const away = ma("v1", "2026-12-12", false);
  assert.deepEqual(unsettled([away], CFG, playersOf, NOW, TODAY), []);
  const paid = ma("v2", "2026-12-13", false, {cx: {tpl: "away", cost: [{cat: "Doprava", payee: "", amt: 800}]}});
  const r = unsettled([paid], CFG, playersOf, NOW, TODAY);
  assert.equal(r.length, 1);
  assert.equal(r[0].total, 800);
});
test("unsettled: událost bez nákladů se zobrazí jen s platící skupinou, v níž je přihlášená hráčka", () => {
  const cfg0 = cashCfg({});                                        // výchozí šablony bez nákladů, platí skupina Za událost
  assert.equal(unsettled([tr("t", "2026-12-16")], cfg0, playersOf, NOW, TODAY).length, 1, "platí single a hráčky jsou přihlášené");
  assert.equal(unsettled([tr("t", "2026-12-16")], cfg0, () => [PL[2]], NOW, TODAY).length, 0, "přihlášená jen hráčka s příspěvkem – nikdo neplatí");
  assert.equal(unsettled([tr("t", "2026-12-16")], cfg0, () => [], NOW, TODAY).length, 0, "nikdo přihlášený");
});

// ===== evcash a šablona =====
test("unsettled: bez evcash náklady ze šablony, s evcash uložené náklady a šablona", () => {
  const bez = unsettled([tr("t1", "2026-12-16")], CFG, playersOf, NOW, TODAY)[0];
  assert.deepEqual([bez.tpl, bez.tplName, bez.total, bez.N, bez.payN], ["train", "Pravidelný trénink", 1200, 3, 2]);
  const s = unsettled([tr("t2", "2026-12-16", {cx: {tpl: "extra", cost: [{cat: "Led", payee: "", amt: 500}, {cat: "Šatna", payee: "", amt: 100}]}})], CFG, playersOf, NOW, TODAY)[0];
  assert.deepEqual([s.tpl, s.tplName, s.total], ["extra", "Mimořádný trénink", 600]);
});

// ===== Řazení a další v pořadí =====
test("unsettled: řazení od nejstarší (datum, čas), shoda podle id", () => {
  const r = unsettled([tr("c", "2026-12-16"), tr("a", "2026-12-02"), tr("b", "2026-12-09"), tr("x", "2026-12-09", {time: "07:00"})], CFG, playersOf, NOW, TODAY);
  assert.deepEqual(r.map(o => o.ev.id), ["a", "x", "b", "c"]);
});
test("nextUnsettled: první ze zbývajících kromě právě uzavřené a jejich počet", () => {
  const list = [{ev: {id: "a"}}, {ev: {id: "b"}}, {ev: {id: "c"}}];
  assert.deepEqual(nextUnsettled(list, "a"), {id: "b", left: 2});
  assert.deepEqual(nextUnsettled(list.slice(2), "c"), {id: null, left: 0});
  assert.deepEqual(nextUnsettled([], "x"), {id: null, left: 0});
});
