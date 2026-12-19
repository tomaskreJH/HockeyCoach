// Úvodní přehled 🏠 Domů: čisté výpočty bez DOM – příští zápas, nadcházející události příštích 7 dní s mojí odpovědí,
// stav mých plateb, souhrn pokladny týmu pro správce, varování cashflow a běžící zápas.
// Nic nezapisuje; vstupem jsou data ze stavu aplikace (events, matches, attendance, charges, requests) a dnešní datum / čas.
// Struktura: Importy -> Konstanty -> Pomocné funkce -> Události -> Platby -> Živý zápas -> Exporty (u funkcí).

// ===== Importy =====
import {isG, score} from "../core/selectors.js";
import {norm} from "../core/utils.js";
import {seasonKeyOf} from "./budget.js";
import {debtOf, r2, restOf} from "./cash.js";
import {clockText, DAY_MS} from "./countdown.js";
import {debtorState} from "./debtors.js";
import {openReqs} from "./requests.js";

// ===== Konstanty =====
export const PER_LABEL = ["", "1. třetina", "2. třetina", "3. třetina", "Prodloužení"];   // název třetiny podle live.per

// ===== Pomocné funkce =====
const p2 = n => String(n).padStart(2, "0");
const iso = d => d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
// Okamžik začátku události v ms (bez času = začátek dne)
const startMs = e => new Date(e.date + "T" + (/^\d{1,2}:\d{2}$/.test(e.time || "") ? e.time.padStart(5, "0") : "00:00")).getTime();
// Konec akce v ms (v22.63.2): zadaný konec; konec před začátkem = přes půlnoc; konec = začátek nebo bez konce začátek + obvyklá délka (trénink 60, zápas 90 min)
export const endMs = e => {
  const s = startMs(e), dflt = s + (e.type === "match" ? 90 : 60) * 60000;
  if (!/^\d{1,2}:\d{2}$/.test(e.end || "")) return dflt;
  const t = new Date(e.date + "T" + e.end.padStart(5, "0")).getTime();
  return t === s ? dflt : t > s ? t : t + DAY_MS;
};
const byStart = (a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || ""));

// ===== Události =====
// Počet dní nadcházejícího období v přehledu (dnes + 6 dalších dní)
export const DAYS_AHEAD = 7;
// První a poslední den období „příštích n dní“ od dneška today ("RRRR-MM-DD"), dnešek se počítá
export function daysRange(today, n = DAYS_AHEAD) {
  const d = new Date(today + "T12:00:00"), end = new Date(d); end.setDate(d.getDate() + n - 1);
  return {from: iso(d), to: iso(end)};
}
// Sjednocený seznam tréninků (events) a zápasů (matches) pro přehled; zápas nese soupeře a doma / venku.
// end (konec tréninku) a meet (sraz v minutách) se přenesou beze změny – zobrazení dopočítá domain/event-time.js;
// cancelled = zrušená událost (zůstává v přehledu se značkou ❌, přihlašování je zamčené)
const canc = x => !!(x.cancelled && typeof x.cancelled === "object");
export function homeItems(ev, ma) {
  const t = (ev || []).map(e => ({id: e.id, type: "training", title: e.title || "Trénink", date: e.date || "", time: e.time || "", end: e.end || "", meet: e.meet, place: e.place || "", dl: e.dl || "", cancelled: canc(e)}));
  const m = (ma || []).map(x => ({id: x.id, type: "match", title: "Zápas – " + (x.opp || "?"), opp: x.opp || "", home: !!x.home, date: x.date || "", time: x.time || "", meet: x.meet, place: x.place || "", dl: x.dl || "", closed: !!x.closed, live: !!x.live, cancelled: canc(x)}));
  return [...t, ...m].filter(e => e.date);
}
// Přihlašování uzavřeno: po termínu dl nebo po dni události (stejné pravidlo jako v Událostech); zrušená událost je uzavřená vždy
export function regClosed(e, now, today) {
  const t = e.dl ? new Date(e.dl).getTime() : NaN;
  return (!isNaN(t) && now > t) || e.date < today || !!e.cancelled;
}
// Odpověď člena mid na událost eid ("yes" | "no" | "maybe" | null); bez člena null
export const myAnswer = (at, eid, mid) => { if (!mid) return null; const a = (at || []).find(x => x.eid === eid && x.pid === mid); return a ? a.st || null : null; };
// Počet odpovědí „Jdu“ u události
export const goingCount = (at, eid) => (at || []).filter(x => x.eid === eid && x.st === "yes").length;
// Přihlášené („Jdu“) hráčky události rozdělené na hráčky v poli a brankářky: {pl, g}; počítají se jen osoby ze soupisky players
// (realizační tým a neznámá id se vynechají)
export function goingSplit(at, eid, players) {
  const byId = new Map((players || []).map(p => [p.id, p])), r = {pl: 0, g: 0};
  (at || []).forEach(x => { const p = x.eid === eid && x.st === "yes" ? byId.get(x.pid) : null; if (p) r[isG(p) ? "g" : "pl"]++; });
  return r;
}
// Příští zápas: nejbližší neuzavřený, nezahájený a nezrušený zápas, který ještě nezačal (dnešní zápas do svého začátku); null = žádný
export function nextMatch(items, now, today) {
  const list = (items || []).filter(e => e.type === "match" && !e.closed && !e.live && !e.cancelled && e.date >= today && (e.date > today || !e.time || startMs(e) >= now));
  return list.sort(byStart)[0] || null;
}
// Odpočet do zápasu pro připomínku na Domů: {days, text, at, live}. Do začátku méně než 24 hodin = živé hodiny HH:MM:SS
// (live = true, at = začátek v ms); jinak text „Dnes“ / „Zítra“ / „Za 3 dny“ / „Za 9 dní“ podle kalendářních dnů od dneška.
export function matchCountdown(m, today, now = Date.now()) {
  const days = Math.max(0, Math.round((new Date(m.date + "T12:00:00") - new Date(today + "T12:00:00")) / DAY_MS));
  const left = /^\d{1,2}:\d{2}$/.test(m.time || "") ? startMs(m) - now : null;
  if (left != null && left > 0 && left < DAY_MS) return {days, text: clockText(left), at: startMs(m), live: true};
  return {days, text: days === 0 ? "Dnes" : days === 1 ? "Zítra" : "Za " + days + (days < 5 ? " dny" : " dní"), at: 0, live: false};
}
// Série se soupeřem v sezóně dne day: odehrané (uzavřené) zápasy proti soupeři (název bez rozlišení velikosti písmen)
// → {w, d, l, n} = výhry, remízy, prohry a počet zápasů; skóre se bere z gólů zápisu (score)
export function seriesVs(ma, opp, day) {
  const key = seasonKeyOf(day), o = norm(opp), r = {w: 0, d: 0, l: 0, n: 0};
  (ma || []).forEach(x => {
    if (!x || !x.closed || !x.date || norm(x.opp) !== o || seasonKeyOf(x.date) !== key) return;
    const [us, them] = score(x);
    r.n++;
    if (us > them) r.w++; else if (us < them) r.l++; else r.d++;
  });
  return r;
}
// Nadcházející události příštích 7 dní (dnes až dnes + 6, tréninky i zápasy) seřazené od nejbližší. Uplynulé se vynechají: dřívější dny,
// dnešní událost po svém začátku (bez času až zítra) a uzavřený zápas; běžící zápas ukazuje karta 🔴 nahoře.
// Každá s mojí odpovědí, počtem „Jdu“ a uzavřením přihlašování (po termínu nebo zahájený zápas).
export function upcomingEvents(items, at, mid, now, today, n = DAYS_AHEAD) {
  const {from, to} = daysRange(today, n);
  const ahead = e => e.date > today || !e.time || endMs(e) > now;
  return (items || []).filter(e => e.date >= from && e.date <= to && ahead(e) && !e.closed && !e.live).sort(byStart).map(e => ({
    ...e, ans: myAnswer(at, e.id, mid), going: goingCount(at, e.id), locked: regClosed(e, now, today), past: false
  }));
}
// Počet událostí, na které člen ještě neodpověděl a přihlašování je otevřené (❓ v přehledu); zrušené se nepočítají
export const unanswered = list => (list || []).filter(e => !e.ans && !e.locked && !e.past && !e.cancelled).length;

// ===== Platby =====
// Moje platby: state "none" (žádný předpis), "ok" (vše zaplaceno), "due" (k úhradě), "over" (po splatnosti);
// debt = nezaplaceno celkem, over = z toho po splatnosti, blocked = přihlášení „Jdu“ blokováno (bez výjimky), next = nejbližší splatnost nezaplaceného
export function myPay(ch, ids, now) {
  const d = debtOf(ch, ids || []);
  const open = d.items.filter(x => restOf(x) > 0 && x.due).map(x => x.due).sort();
  const nextDue = open.find(s => new Date(s).getTime() >= now) || open[0] || "";
  const state = !d.items.length ? "none" : !d.debt ? "ok" : d.over ? "over" : "due";
  return {state, debt: d.debt, over: d.over, blocked: d.blocked, next: nextDue, n: d.items.filter(x => restOf(x) > 0).length};
}
// Souhrn pokladny týmu pro správce: nezaplaceno celkem, po splatnosti (částka a počet dlužníků), otevřené žádosti o změnu placení
export function teamPay(ch, rq, now) {
  let unpaid = 0, over = 0;
  const who = new Set();
  (ch || []).forEach(x => {
    const r = restOf(x);
    if (r <= 0) return;
    unpaid += r;
    if (x.due && new Date(x.due).getTime() < now) { over += r; who.add(x.mid); }
  });
  return {unpaid: r2(unpaid), over: r2(over), debtors: who.size, reqs: openReqs(rq).filter(r => r.kind !== "att").length};
}
// 📉 Přehled pokladny bez předpisů (pokladna ještě nenačtená): dlužníci po splatnosti z veřejného souhrnu debtors (bez částek)
// a otevřené žádosti o změnu placení → {debtors, blocked, reqs}
export function teamPayLite(dt, rq, now) {
  const st = (dt || []).map(d => debtorState(d, now)).filter(Boolean);
  return {debtors: st.length, blocked: st.filter(x => x.blocked).length, reqs: openReqs(rq).filter(r => r.kind !== "att").length};
}
// Varování cashflow z výsledku cashflow() (domain/budget-track.js): první měsíc pod rezervou / pod nulou, jinak null
export function flowWarn(flow) {
  const f = flow && flow.first;
  return f ? {ym: f.ym, bal: f.bal, neg: f.bal < 0, res: flow.res || 0} : null;
}

// ===== Živý zápis =====
// Zahájený neuzavřený zápas s datem dnes nebo včera (zápas přes půlnoc), i po ⏹ Konec: živý zápis se dá otevřít a zrušit konec.
// Starší neuzavřený zápas nepatří mezi otevřené (v Zápasech je označen ⚠️ neuzavřen).
export function isOpenLive(m, today) {
  if (!m || !m.live || m.closed) return false;
  const yest = iso(new Date(new Date(today + "T12:00:00").getTime() - DAY_MS));
  return m.date === today || m.date === yest;
}
// Běží zápas právě teď (banner, náhled): otevřený zápas bez ⏹ Konec (end)
export function isLive(m, today) { return isOpenLive(m, today) && !m.end; }
// Běžící zápas (viz isLive): {id, opp, home, us, them, per, perText, running}; null = žádný
export function liveMatch(ma, today) {
  const m = (ma || []).filter(x => isLive(x, today)).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))[0];
  if (!m) return null;
  const [us, them] = score(m), per = +m.live.per || 1;
  return {id: m.id, opp: m.opp || "", home: !!m.home, us, them, per, perText: PER_LABEL[per] || per + ". třetina", running: !!m.live.running};
}
