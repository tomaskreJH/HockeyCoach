// Testy úvodního přehledu 🏠 Domů (domain/home-summary.js): období příštích 7 dní, příští zápas, nadcházející události s odpovědí,
// stav mých plateb, souhrn pokladny týmu, varování cashflow a běžící zápas. Čisté funkce – nic se nezapisuje.

// ===== Importy =====
import {test} from "node:test";
import assert from "node:assert/strict";
import {flowWarn, goingSplit, homeItems, isOpenLive, liveMatch, matchCountdown, myAnswer, myPay, nextMatch, regClosed, seriesVs, teamPay, unanswered, upcomingEvents, daysRange} from "../src/domain/home-summary.js";

// ===== Konstanty =====
const TODAY = "2026-10-21";                                      // středa
const NOW = new Date("2026-10-21T12:00:00").getTime();
const EV = [
  {id: "t1", title: "Trénink", date: "2026-10-19", time: "18:00"},   // pondělí (uplynulý)
  {id: "t2", title: "Trénink", date: "2026-10-23", time: "18:00", dl: "2026-10-22T18:00"},
  {id: "t3", title: "Trénink", date: "2026-10-27", time: "18:00"}    // příští týden
];
const MA = [
  {id: "m0", opp: "Dnešní ráno", date: "2026-10-21", time: "09:00", home: true},
  {id: "m1", opp: "Lvice", date: "2026-10-25", time: "17:30", home: false, dl: "2026-10-24T18:00"},
  {id: "m2", opp: "Kočky", date: "2026-11-02", time: "10:00", home: true},
  {id: "m3", opp: "Staré", date: "2026-10-10", closed: true}
];
const AT = [{eid: "t2", pid: "p1", st: "yes"}, {eid: "t2", pid: "p2", st: "yes"}, {eid: "m1", pid: "p2", st: "no"}];

// ===== Události =====
test("daysRange: dnes a dalších 6 dní (i přes konec měsíce)", () => {
  assert.deepEqual(daysRange(TODAY), {from: "2026-10-21", to: "2026-10-27"});
  assert.deepEqual(daysRange("2026-10-28"), {from: "2026-10-28", to: "2026-11-03"});
  assert.deepEqual(daysRange("2026-12-30", 3), {from: "2026-12-30", to: "2027-01-01"});
});

test("nextMatch: nejbližší neuzavřený zápas, dnešní jen do svého začátku, běžící se přeskočí", () => {
  const items = homeItems(EV, MA);
  assert.equal(nextMatch(items, NOW, TODAY).id, "m1", "dnešní zápas v 9:00 už začal");
  assert.equal(nextMatch(items, new Date("2026-10-21T08:00:00").getTime(), TODAY).id, "m0");
  assert.equal(nextMatch(homeItems([], [{...MA[1], live: {per: 1}}, MA[2]]), NOW, TODAY).id, "m2", "zahájený zápas není „příští“");
  assert.equal(nextMatch(homeItems(EV, [MA[3]]), NOW, TODAY), null);
});

test("matchCountdown: pod 24 hodin živé hodiny HH:MM:SS, jinak Dnes / Zítra / Za N dny (dní) podle kalendářních dnů", () => {
  const at = (date, time) => matchCountdown({date, time}, TODAY, NOW);
  assert.deepEqual(at("2026-10-21", "18:00"), {days: 0, text: "06:00:00", at: new Date("2026-10-21T18:00:00").getTime(), live: true});
  assert.equal(at("2026-10-22", "08:00").text, "20:00:00", "zítra ráno je od teď méně než 24 hodin");
  assert.equal(at("2026-10-22", "9:00").live, true, "čas bez úvodní nuly");
  assert.deepEqual(at("2026-10-22", "18:00"), {days: 1, text: "Zítra", at: 0, live: false}, "30 hodin = ještě „Zítra“");
  assert.deepEqual(at("2026-10-21", ""), {days: 0, text: "Dnes", at: 0, live: false}, "dnešní zápas bez času");
  assert.equal(at("2026-10-24", "17:30").text, "Za 3 dny");
  assert.equal(at("2026-10-26", "17:30").text, "Za 5 dní");
  assert.deepEqual(at("2026-11-02", "10:00"), {days: 12, text: "Za 12 dní", at: 0, live: false});
  assert.equal(at("2026-10-21", "09:00").live, false, "začátek v minulosti odpočet nespustí");
});

test("seriesVs: výhry / remízy / prohry se soupeřem jen v sezóně dne a jen z uzavřených zápasů (název bez rozlišení velikosti písmen)", () => {
  const g = (us, them) => [...Array(us).fill({k: "G", team: "us"}), ...Array(them).fill({k: "G", team: "opp"})];
  const ma = [
    {id: "a", opp: "Lvice", date: "2026-09-12", closed: true, events: g(3, 1)},       // výhra
    {id: "b", opp: " lvice ", date: "2026-10-03", closed: true, events: g(2, 2)},     // remíza
    {id: "c", opp: "Lvice", date: "2026-10-17", closed: true, events: g(0, 4)},       // prohra
    {id: "d", opp: "Lvice", date: "2026-05-01", closed: true, events: g(5, 0)},       // minulá sezóna 2025-26
    {id: "e", opp: "Lvice", date: "2026-10-30", events: g(9, 0)},                     // neuzavřený
    {id: "f", opp: "Kočky", date: "2026-10-10", closed: true, events: g(4, 0)}        // jiný soupeř
  ];
  assert.deepEqual(seriesVs(ma, "Lvice", "2026-11-14"), {w: 1, d: 1, l: 1, n: 3});
  assert.deepEqual(seriesVs(ma, "Lvice", "2026-05-20"), {w: 1, d: 0, l: 0, n: 1}, "sezóna 2025-26");
  assert.deepEqual(seriesVs(ma, "Nikdo", "2026-11-14"), {w: 0, d: 0, l: 0, n: 0});
  assert.deepEqual(seriesVs(null, "Lvice", "2026-11-14"), {w: 0, d: 0, l: 0, n: 0});
});

test("upcomingEvents: příštích 7 dní bez uplynulých, s mojí odpovědí, počtem Jdu a uzávěrkou; ❓ jen otevřené bez odpovědi", () => {
  const w = upcomingEvents(homeItems(EV, MA), AT, "p1", NOW, TODAY);
  assert.deepEqual(w.map(e => e.id), ["t2", "m1", "t3"], "t1 (pondělí) a m0 (dnes 9:00) už proběhly, m2 je za 12 dní");
  const t2 = w.find(e => e.id === "t2"), m1 = w.find(e => e.id === "m1");
  assert.equal(t2.ans, "yes"); assert.equal(t2.going, 2); assert.equal(t2.locked, false);
  assert.equal(m1.ans, null); assert.equal(m1.type, "match"); assert.equal(m1.home, false);
  assert.ok(w.every(e => !e.past));
  assert.equal(unanswered(w), 2, "m1 a t3 bez odpovědi, t2 má odpověď");
  const early = upcomingEvents(homeItems(EV, MA), AT, "p1", new Date("2026-10-21T08:00:00").getTime(), TODAY);
  assert.equal(early[0].id, "m0", "dnešní zápas do svého začátku zůstává");
  const nt = upcomingEvents(homeItems([{id: "x", date: TODAY}], []), AT, "p1", NOW, TODAY);
  assert.deepEqual(nt.map(e => e.id), ["x"], "dnešní událost bez času zůstává celý den");
  const wl = upcomingEvents(homeItems([], [{...MA[1], live: {per: 1}}, {...MA[1], id: "mc", closed: true}]), AT, "p1", NOW, TODAY);
  assert.deepEqual(wl, [], "běžící (karta 🔴) a uzavřený zápas se v seznamu nezobrazí");
  assert.equal(myAnswer(AT, "m1", "p2"), "no");
  assert.equal(myAnswer(AT, "m1", null), null, "trenér bez propojení nemá vlastní odpověď");
  assert.equal(regClosed({date: "2026-10-23", dl: "2026-10-21T10:00"}, NOW, TODAY), true, "po termínu přihlašování");
});

// ===== Platby =====
test("myPay: žádný předpis / vše zaplaceno / k úhradě / po splatnosti (výjimka neblokuje)", () => {
  const now = Date.now(), fut = new Date(now + 5 * 864e5).toISOString(), past = new Date(now - 5 * 864e5).toISOString();
  assert.equal(myPay([], ["p1"], now).state, "none");
  assert.equal(myPay([{mid: "p1", amt: 200, paid: 200, due: past}], ["p1"], now).state, "ok");
  const due = myPay([{mid: "p1", amt: 200, paid: 50, due: fut}, {mid: "p2", amt: 999, paid: 0, due: past}], ["p1"], now);
  assert.deepEqual([due.state, due.debt, due.over, due.blocked, due.next], ["due", 150, 0, false, fut]);
  const over = myPay([{mid: "p1", amt: 300, paid: 0, due: past}, {mid: "p1", amt: 100, paid: 0, due: fut}], ["p1"], now);
  assert.deepEqual([over.state, over.debt, over.over, over.blocked, over.next, over.n], ["over", 400, 300, true, fut, 2]);
  assert.equal(myPay([{mid: "p1", amt: 300, paid: 0, due: past, exc: true}], ["p1"], now).blocked, false, "výjimka od pokladníka");
});

test("teamPay: nezaplaceno, po splatnosti (částka a počet dlužníků), otevřené žádosti", () => {
  const ch = [{mid: "a", amt: 200, paid: 0, due: "2026-10-01T23:59"}, {mid: "a", amt: 100, paid: 0, due: "2026-10-05T23:59"},
    {mid: "b", amt: 150, paid: 50, due: "2026-11-30T23:59"}, {mid: "c", amt: 80, paid: 80, due: "2026-10-01T23:59"}];
  const rq = [{st: "open", at: "1"}, {st: "ok", at: "2"}, {st: "open", at: "3"}];
  assert.deepEqual(teamPay(ch, rq, NOW), {unpaid: 400, over: 300, debtors: 1, reqs: 2});
  assert.deepEqual(teamPay([], [], NOW), {unpaid: 0, over: 0, debtors: 0, reqs: 0});
});

test("flowWarn: první měsíc pod rezervou / pod nulou z cashflow, jinak null", () => {
  assert.equal(flowWarn(null), null);
  assert.equal(flowWarn({first: null, res: 5000}), null);
  assert.deepEqual(flowWarn({first: {ym: "2027-01", bal: 3000}, res: 5000}), {ym: "2027-01", bal: 3000, neg: false, res: 5000});
  assert.equal(flowWarn({first: {ym: "2027-02", bal: -200}, res: 0}).neg, true);
});

// ===== Živý zápis =====
test("liveMatch (v22.63.1): běží jen zahájený neuzavřený zápas bez ⏹ Konec, dnes nebo včera; uzavřený, ukončený a starší ne", () => {
  const ev = [{k: "G", team: "us"}, {k: "G", team: "us"}, {k: "G", team: "opp"}, {k: "S", team: "us"}];
  const T = "2026-10-21", Y = "2026-10-20", OLD = "2026-10-10";
  assert.equal(liveMatch([{id: "x", date: T, live: {per: 2}, closed: true}, {id: "y", date: T}], T), null);
  assert.deepEqual(liveMatch([{id: "x", date: T, opp: "Lvice", home: true, events: ev, live: {per: 2, running: true}}], T),
    {id: "x", opp: "Lvice", home: true, us: 2, them: 1, per: 2, perText: "2. třetina", running: true});
  assert.equal(liveMatch([{id: "x", date: Y, events: [], live: {per: 1}}], T).id, "x", "zápas přes půlnoc (včera) pořád běží");
  assert.equal(liveMatch([{id: "x", date: OLD, events: [], live: {per: 1}}], T), null, "starší neuzavřený zápas už neběží");
  assert.equal(liveMatch([{id: "x", date: T, events: [], live: {per: 3}, end: {per: 3}}], T), null, "po ⏹ Konec neběží");
  assert.equal(liveMatch([{id: "x", date: T, events: [], live: {per: 4}}], T).perText, "Prodloužení");
  // Po ⏹ Konec zápas nebeží (banner), ale jde otevřít živý zápis a zrušit konec (isOpenLive)
  assert.equal(isOpenLive({date: T, live: {per: 3}, end: {per: 3}}, T), true);
  assert.equal(isOpenLive({date: OLD, live: {per: 3}}, T), false);
});

test("upcomingEvents (v22.63.2): akce, která začala před 30 minutami a ještě neskončila, zůstane nahoře; skončená zmizí", () => {
  const T = "2026-10-21", now = new Date(T + "T10:30:00").getTime();
  const items = homeItems([{id: "bezk", date: T, time: "10:00", title: "Trénink"}, {id: "skonc", date: T, time: "09:00", end: "10:15"}], []);
  assert.deepEqual(upcomingEvents(items, [], "", now, T).map(e => e.id), ["bezk"]);
  // konec ve stejný čas jako začátek (překlep) = obvyklá délka, ne celý den
  const same = homeItems([{id: "stejny", date: T, time: "10:00", end: "10:00"}], []);
  assert.deepEqual(upcomingEvents(same, [], "", new Date(T + "T11:30:00").getTime(), T).map(e => e.id), []);
  assert.deepEqual(upcomingEvents(same, [], "", new Date(T + "T10:30:00").getTime(), T).map(e => e.id), ["stejny"]);
});

test("goingSplit (v22.13): přihlášené hráčky v poli a brankářky; realizační tým, jiná událost a jiné odpovědi se nepočítají", () => {
  const P = [{id: "p1", pos: "Útočnice"}, {id: "p2", pos: "Obránkyně"}, {id: "g1", pos: "Brankářka"}, {id: "p3"}];
  const at = [{eid: "e", pid: "p1", st: "yes"}, {eid: "e", pid: "p2", st: "yes"}, {eid: "e", pid: "g1", st: "yes"}, {eid: "e", pid: "p3", st: "no"},
    {eid: "e", pid: "t1", st: "yes"}, {eid: "x", pid: "p3", st: "yes"}];
  assert.deepEqual(goingSplit(at, "e", P), {pl: 2, g: 1});
  assert.deepEqual(goingSplit([], "e", P), {pl: 0, g: 0});
  assert.deepEqual(goingSplit(null, "e", null), {pl: 0, g: 0});
});
