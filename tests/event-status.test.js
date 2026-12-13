// Testy stavu tréninku (src/domain/event-status.js, v22.63.1): běžící hodiny („probíhá“) jen v den události, jinak „neukončen“.
import test from "node:test";
import assert from "node:assert/strict";
import {trainState} from "../src/domain/event-status.js";

const PLAN = {blocks: [{}, {}]};
const T = "2026-12-13", Y = "2026-12-12";

test("trainState: běžící hodiny v den události zůstanou run / pause", () => {
  assert.equal(trainState(PLAN, {st: "run"}, null, T, T).live, "run");
  assert.equal(trainState(PLAN, {st: "pause"}, null, T, T).live, "pause");
});

test("trainState (v22.63.1): běžící hodiny ze včerejška nejsou „probíhá“, ale „stale“ (⏱ neukončen)", () => {
  assert.equal(trainState(PLAN, {st: "run"}, null, Y, T).live, "stale");
  assert.equal(trainState(PLAN, {st: "pause"}, null, Y, T).live, "stale");
});

test("trainState: ukončený trénink zůstane „end“ i z jiného dne; bez hodin prázdné", () => {
  assert.equal(trainState(PLAN, {st: "end"}, null, Y, T).live, "end");
  assert.equal(trainState(PLAN, null, null, Y, T).live, "");
  assert.equal(trainState(PLAN, {st: "neznámý"}, null, Y, T).live, "");
});

test("trainState: bez data (stará volání) se stav nemění; počty bloků a hodnocení", () => {
  assert.equal(trainState(PLAN, {st: "run"}, null).live, "run");
  const ev = {r: {a: {pl: {p1: {r: 4}, p2: {}}}, b: {pl: {p1: {r: 2}}}}};
  assert.deepEqual(trainState(PLAN, {st: "run"}, ev, Y, T), {plan: 2, live: "stale", rated: 1});
});
