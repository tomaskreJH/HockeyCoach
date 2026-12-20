// Automatický test v emulátoru: naplní místní emulátor Firestore testovacím týmem (zkušební projekt demo-hockeycoach).
// Ostrý projekt nikdy: bez FIRESTORE_EMULATOR_HOST skript skončí.
import {createRequire} from "node:module";
import {teamData} from "../smoke/smoke-data.mjs";

// pojistka: jen místní emulátor, nikdy ostrý projekt ani servisní klíč
if (!/^(127\.0\.0\.1|localhost):\d+$/.test(process.env.FIRESTORE_EMULATOR_HOST || "") || process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  console.error("Spouštěj jen přes npm run e2e (místní emulátor, bez servisního klíče)"); process.exit(1);
}
// firebase-admin z functions/node_modules (modulární zápis, od verze 14 jediný)
const require = createRequire(new URL("../../functions/package.json", import.meta.url));
let app, afs;
try { app = require("firebase-admin/app"); afs = require("firebase-admin/firestore"); }
catch { console.error("CHYBA prostředí: chybí functions/node_modules – spusť jednou: cd functions && npm ci"); process.exit(2); }
app.initializeApp({projectId: "demo-hockeycoach"});
const db = afs.getFirestore();

// Testovací účty (e-mail = id dokumentu members)
export const E2E = {
  manager: {email: "manager@e2e.cz", m: {role: "manager", rv: 2, tid: "t0"}},
  trener: {email: "trener@e2e.cz", m: {role: "trener", rv: 2, tid: "t1"}},
  hrackaA: {email: "anna@e2e.cz", m: {role: "hracka", rv: 2, pid: "p1"}},
  hrackaB: {email: "bara@e2e.cz", m: {role: "hracka", rv: 2, pid: "p2"}},
  host: {email: "host@e2e.cz", m: {role: "host", rv: 2, pid: "p9"}}
};

// Datum za n dní (místní čas) ve tvaru RRRR-MM-DD
const day = n => { const d = new Date(Date.now() + n * 864e5); return d.toLocaleDateString("sv-SE"); };

export async function seed() {
  const t = teamData();
  // zápas za 2 dny, uzávěrka zítra: hráčky smějí měnit odpověď; Anna v 1. pětce, Bára jen náhradnice
  const m1 = {opp: "Sokol", date: day(2), time: "18:00", home: true, place: "Zimní stadion", dl: day(1) + "T18:00", ev: [], ln: {},
    nom: ["p1", "p2", "p4", "p5", "p6", "p7"], bn: ["p2"],
    lineup: {"1C": "p1", "1LK": "p3", "1PK": "p6", "1LO": "p4", "1PO": "p5", G1: "p7"}, luOk: true};
  t.matches = {m1, m0: t.matches.m0};
  // v22.63: včerejší trénink bez plánu – trenér k němu zpětně napíše, co se dělalo (📝 Co jsme dělali)
  // v22.63.2: dnešní trénink začal před 30 minutami a nemá konec – musí zůstat na Domů nahoře
  const hm = min => new Date(Date.now() - min * 6e4).toTimeString().slice(0, 5);
  t.events = {tr0: {title: "Trénink", date: day(-1), time: "17:00", end: "18:30", place: "Zimní stadion", dl: day(-2) + "T18:00"},
    tr1: {title: "Trénink běží", date: day(0), time: hm(30), place: "Zimní stadion", dl: day(-1) + "T18:00"}};
  t.trplan = {}; t.tract = {};
  t.attendance = {};
  ["p1", "p2", "p3", "p4", "p5", "p6", "p7"].forEach(p => { t.attendance["m1_" + p] = {eid: "m1", pid: p, st: "yes", d: m1.date}; });
  t.charges = {}; t.debtors = {}; t.trlive = {}; t.attlog = {};
  const w = [];
  for (const [c, docs] of Object.entries(t)) for (const [id, d] of Object.entries(docs || {})) w.push(db.doc(`${c}/${id}`).set(d));
  for (const r of Object.values(E2E)) w.push(db.doc(`members/${r.email}`).set(r.m));
  await Promise.all(w);
  return {m1};
}

if (process.argv[1] && process.argv[1].endsWith("seed.mjs")) seed().then(() => { console.log("Emulátor naplněn"); process.exit(0); });
