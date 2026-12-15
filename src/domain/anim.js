// Doména: pohyblivý nákres cvičení (pole anim v drills a v kopii dx v plánu) – kontrola dat a poloha hráčky v čase. Čisté funkce bez DOM.
// Formát (řetězec JSON): {a: [{k: "A" | "O" | "G" | "P", p: [[x, y], …]}]}; hřiště 200 × 85 (branka vpravo), body dráhy po ANIM_STEP s.
// Struktura: Konstanty -> Kontrola -> Čas.

// ===== Konstanty =====
export const ANIM_MAX = 8000;                      // nejdelší uložený řetězec (znaků; hlídá i firestore.rules)
export const ANIM_ACT = 12, ANIM_PTS = 24;         // nejvíc hráček / puků a bodů jedné dráhy
export const ANIM_STEP = 1.2;                      // s mezi dvěma body dráhy
export const ANIM_W = 200, ANIM_H = 85;            // rozměr hřiště v nákresu
export const ANIM_KIND = {A: ["Útočnice", "#d33"], O: ["Obránkyně", "#2a6ad8"], G: ["Brankářka", "#1a9a4a"], P: ["Puk", "#111"]};

// ===== Kontrola =====
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// Řetězec nebo objekt → {a: [...]} jen s platnými hráčkami a body; null = žádný nákres
export function animParse(s) {
  let o = s;
  if (typeof s === "string") { try { o = JSON.parse(s); } catch { return null; } }
  const a = (o && Array.isArray(o.a) ? o.a : []).filter(h => h && ANIM_KIND[h.k] && Array.isArray(h.p)).slice(0, ANIM_ACT)
    .map(h => ({k: h.k, p: h.p.filter(q => Array.isArray(q) && Number.isFinite(+q[0]) && Number.isFinite(+q[1])).slice(0, ANIM_PTS)
      .map(([x, y]) => [clamp(Math.round(+x), 0, ANIM_W), clamp(Math.round(+y), 0, ANIM_H)])}))
    .filter(h => h.p.length);
  return a.length ? {a} : null;
}
// Řetězec k uložení ("" = bez nákresu nebo příliš velký)
export function animStr(s) {
  const o = animParse(s), t = o ? JSON.stringify(o) : "";
  return t.length <= ANIM_MAX ? t : "";
}

// ===== Čas =====
// Délka přehrávání (s) = nejdelší dráha
export const animEnd = o => Math.max(0, ...((o && o.a) || []).map(h => (h.p.length - 1) * ANIM_STEP));
// Poloha na dráze p v čase t (lineárně mezi body; před startem první bod, po konci poslední)
export function animAt(p, t) {
  const f = Math.max(0, t) / ANIM_STEP, i = Math.floor(f);
  if (i >= p.length - 1) return p[p.length - 1];
  const k = f - i, [a, b] = [p[i], p[i + 1]];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}
