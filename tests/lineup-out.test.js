// Testy odhlášení po nominaci (v22.61): domain/lineup.js – outOfMatch, pruneOut.
// Hlídají: hráčka, která po nominaci změní odpověď z „Jdu“, zmizí z nominace i sestavy (a sestava se odemkne);
// po zahájení a v uzavřeném zápase se nic nemění; hráčka bez záznamu nebo s „Jdu“ zůstává.
// Struktura: Importy -> Data -> Testy.

// ===== Importy =====
import {test} from "node:test";
import assert from "node:assert/strict";
import {S} from "../src/core/state.js";
import {outOfMatch, pruneOut, readiness} from "../src/domain/lineup.js";

// ===== Data =====
S.pl = [{id: "g1", name: "Gita", pos: "Brankářka"}, {id: "a1", name: "Alena", pos: "Útočnice"}, {id: "b1", name: "Bára", pos: "Obránkyně"}, {id: "n1", name: "Nela", pos: "Útočnice"}];
const match = (x = {}) => ({id: "m1", nom: ["g1", "a1", "b1", "n1"], lineup: {G1: "g1", "1C": "a1", "1C+": "n1", "1LO": "b1"}, gk: "g1", bn: ["n1"], luOk: true, ...x});
const at = (pid, st, eid = "m1") => ({eid, pid, st});
const going = ["g1", "a1", "b1", "n1"].map(id => at(id, "yes"));

// ===== Testy =====
test("outOfMatch: odhlášená (❌ i ❓) po nominaci, jen u tohoto zápasu", () => {
  assert.deepEqual(outOfMatch(match(), going), []);
  const A = [...going.filter(a => a.pid !== "a1" && a.pid !== "n1"), at("a1", "no"), at("n1", "maybe"), at("b1", "no", "jiny")];
  assert.deepEqual(outOfMatch(match(), A).sort(), ["a1", "n1"]);
  assert.deepEqual(outOfMatch(match(), [at("a1", "no")]), ["a1"], "hráčka bez záznamu zůstává");
});

test("pruneOut: odhlášená zmizí z nominace, sestavy, brankářky a náhradnic; sestava se odemkne", () => {
  const m = match(), A = going.map(a => a.pid === "n1" || a.pid === "g1" ? at(a.pid, "no") : a);
  const n = pruneOut(m, A);
  assert.deepEqual(n.nom, ["a1", "b1"]);
  assert.deepEqual(n.lineup, {"1C": "a1", "1LO": "b1"});
  assert.equal(n.gk, undefined);
  assert.deepEqual(n.bn, []);
  assert.equal(n.luOk, false);
  assert.equal(readiness(n).lu.ok, false, "trenér musí sestavu znovu zkontrolovat");
  assert.deepEqual(m.nom, ["g1", "a1", "b1", "n1"], "původní data se nemění");
});

test("pruneOut: náhradnice mimo sestavu – sestava zůstane uzavřená; rotace se posune", () => {
  const n = pruneOut(match({lineup: {G1: "g1", "1C": "a1", "1LO": "b1"}}), going.map(a => a.pid === "n1" ? at("n1", "no") : a));
  assert.deepEqual(n.nom, ["g1", "a1", "b1"]);
  assert.equal(n.luOk, true);
  const r = pruneOut(match(), going.map(a => a.pid === "a1" ? at("a1", "no") : a));
  assert.equal(r.lineup["1C"], "n1", "druhá hráčka rotace se posune na místo");
});

test("pruneOut: starší zápas bez pole nom (nominace = sestava); znovu ✅ Jdu = hráčka zůstává", () => {
  const n = pruneOut(match({nom: undefined}), [at("b1", "no")]);
  assert.deepEqual(n.nom, ["g1", "a1", "n1"]);
  assert.equal(n.lineup["1LO"], undefined);
  const m = match();
  assert.equal(pruneOut(m, [at("a1", "yes")]), m, "odpověď změněná zpět na Jdu");
});

test("pruneOut: po zahájení, v uzavřeném zápase a bez odhlášených beze změny", () => {
  const A = [at("a1", "no")];
  for (const m of [match({live: {running: false}}), match({closed: true})]) assert.equal(pruneOut(m, A), m);
  const m = match();
  assert.equal(pruneOut(m, going), m);
});
