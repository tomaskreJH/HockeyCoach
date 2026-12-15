// Testy: pohyblivý nákres cvičení (domain/anim.js) – kontrola dat a poloha v čase.
import test from "node:test";
import assert from "node:assert/strict";
import {ANIM_MAX, ANIM_STEP, animAt, animEnd, animParse, animStr} from "../src/domain/anim.js";

test("animParse / animStr: jen známé druhy a platné body, ořez na hřiště, prázdné = null / \"\"", () => {
  assert.deepEqual(animParse('{"a":[{"k":"A","p":[[10.4,20],[300,-5]]},{"k":"X","p":[[1,1]]},{"k":"P","p":[]}]}'), {a: [{k: "A", p: [[10, 20], [200, 0]]}]});
  assert.equal(animParse("nesmysl"), null);
  assert.equal(animParse({a: []}), null);
  assert.equal(animStr(null), "");
  assert.equal(animStr({a: [{k: "G", p: [[186, 42]]}]}), '{"a":[{"k":"G","p":[[186,42]]}]}');
  const big = {a: Array.from({length: 12}, () => ({k: "A", p: Array.from({length: 24}, (_, i) => [100 + i, 42])}))};
  assert.ok(animStr(big).length <= ANIM_MAX, "největší povolený nákres se vejde");
});
test("animAt / animEnd: lineárně mezi body, před startem první, po konci poslední bod", () => {
  const p = [[0, 0], [10, 20], [10, 40]];
  assert.deepEqual(animAt(p, 0), [0, 0]);
  assert.deepEqual(animAt(p, ANIM_STEP / 2), [5, 10]);
  assert.deepEqual(animAt(p, 99), [10, 40]);
  assert.equal(animEnd({a: [{p}, {p: [[1, 1]]}]}), 2 * ANIM_STEP);
});
