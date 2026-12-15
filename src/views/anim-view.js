// 🎬 Pohyblivý nákres cvičení: tlačítko a přehrávač (animBtn, bindAnim – volá ho bindMedia) a editor na celou obrazovku (openAnimEditor).
// Editor: ➕ hráčka → klepnout, kde začíná → klepat, kudy jede. Klepnutí na začátek dráhy hráčku vybere. Data: domain/anim.js.
// Struktura: Importy -> Hřiště -> Přehrávač -> Editor.

// ===== Importy =====
import {esc} from "../core/utils.js";
import {ANIM_ACT, ANIM_STEP, ANIM_H, ANIM_KIND, ANIM_PTS, ANIM_W, animAt, animEnd, animParse, animStr} from "../domain/anim.js";

// ===== Hřiště =====
const RINK = `<rect x="1" y="1" width="198" height="83" rx="26" fill="#fff" stroke="#456" stroke-width=".8"/>`
  + [[11, "#c33", .5], [189, "#c33", .5], [100, "#c33", 1.2], [75, "#2a5bd7", 1.6], [125, "#2a5bd7", 1.6]].map(([x, c, w]) => `<line x1="${x}" y1="2" x2="${x}" y2="83" stroke="${c}" stroke-width="${w}"/>`).join("")
  + [[31, 20.5], [31, 64.5], [169, 20.5], [169, 64.5], [100, 42.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${x === 100 ? "#2a5bd7" : "#c33"}" stroke-width=".4"/>`).join("")
  + `<rect x="189" y="39.5" width="3.5" height="6" fill="none" stroke="#c33" stroke-width=".6"/><rect x="7.5" y="39.5" width="3.5" height="6" fill="none" stroke="#c33" stroke-width=".6"/>`;
const LBL = {A: "A", O: "O", G: "G", P: ""};
const dot = (h, x, y, attr = "") => h.k === "P" ? `<circle cx="${x}" cy="${y}" r="1.6" fill="#111" ${attr}/>`
  : `<g ${attr}><circle cx="${x}" cy="${y}" r="3.6" fill="${ANIM_KIND[h.k][1]}"/><text x="${x}" y="${y + 1.1}" font-size="3.2" fill="#fff" text-anchor="middle">${LBL[h.k]}</text></g>`;
const trail = (h, op) => `<polyline points="${h.p.map(q => q.join(",")).join(" ")}" fill="none" stroke="${ANIM_KIND[h.k][1]}" stroke-width=".6" ${h.k === "P" ? 'stroke-dasharray="1.5 1.5"' : ""} opacity="${op}"/>`;
const svg = (inner, id) => `<svg ${id ? `id="${id}"` : ""} viewBox="0 0 ${ANIM_W} ${ANIM_H}" style="width:100%;display:block;background:#f4f8fb;border-radius:10px;touch-action:manipulation">${RINK}${inner}</svg>`;

// ===== Přehrávač =====
// Tlačítko v okně cvičení (prázdné, když nákres chybí)
export const animBtn = s => animParse(s) ? `<div style="margin:6px 0"><button class="s w" data-dan="${esc(animStr(s))}" style="min-height:46px">🎬 Přehrát pohyb</button></div>` : "";
// Přehrávání v prvku box (běží, dokud je box v dokumentu); vrací ovládání {stop}
function play(box, o) {
  const end = animEnd(o) + 1.5;
  let t = 0, run = true, spd = 1, last = 0;
  box.innerHTML = svg(o.a.map(h => trail(h, .3)).join("") + o.a.map((h, i) => `<g data-ai="${i}">${dot(h, 0, 0)}</g>`).join(""))
    + `<div class="row" style="margin-top:6px"><button class="s" data-ap="1">⏸ Pauza</button><button class="s" data-ar="1">↺ Znovu</button><button class="s" data-as="1">🐢 Pomalu</button></div>`;
  const G = [...box.querySelectorAll("[data-ai]")];
  box.querySelector("[data-ap]").onclick = e => { run = !run; e.target.textContent = run ? "⏸ Pauza" : "▶ Přehrát"; };
  box.querySelector("[data-ar]").onclick = () => { t = 0; };
  box.querySelector("[data-as]").onclick = e => { spd = spd === 1 ? .5 : 1; e.target.textContent = spd === 1 ? "🐢 Pomalu" : "🐇 Normálně"; };
  const frame = ms => {
    if (!box.isConnected) return;                                  // okno zavřené → konec smyčky
    if (run && last) { t += (ms - last) / 1000 * spd; if (t > end) t = 0; }
    last = ms;
    o.a.forEach((h, i) => { const [x, y] = animAt(h.p, t); G[i].setAttribute("transform", `translate(${x},${y})`); });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
// Tlačítka 🎬 v root nahradí přehrávačem po klepnutí
export function bindAnim(root) {
  if (!root) return;
  root.querySelectorAll("[data-dan]").forEach(b => b.onclick = () => {
    const o = animParse(b.dataset.dan), box = document.createElement("div");
    if (!o) return;
    b.parentNode.replaceWith(box);
    play(box, o);
  });
}

// ===== Editor =====
// Otevře editor nad stránkou; onSave(řetězec | "") po 💾 Hotovo, zavření bez uložení nic nemění.
export function openAnimEditor(s, onSave) {
  const E = {a: (animParse(s) || {a: []}).a, sel: -1, add: null, prev: false};
  const ov = document.createElement("div");
  ov.className = "md"; ov.style.zIndex = 60;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  const hint = () => E.add ? "Klepni na hřiště, kde " + ANIM_KIND[E.add][0].toLowerCase() + " začíná."
    : E.sel >= 0 ? "Klepej, kudy " + ANIM_KIND[E.a[E.sel].k][0].toLowerCase() + " jede (bod = " + String(ANIM_STEP).replace(".", ",") + " s). Jinou vybereš klepnutím na její začátek."
    : E.a.length ? "Vyber hráčku klepnutím na její začátek, nebo přidej další." : "Přidej hráčku nebo puk.";
  const draw = () => {
    E.prev = false;
    const pts = E.a.map((h, i) => trail(h, i === E.sel ? .9 : .45) + h.p.slice(1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="${ANIM_KIND[h.k][1]}"/>`).join("")
      + dot(h, h.p[0][0], h.p[0][1], `data-es="${i}" style="cursor:pointer"${i === E.sel ? ' stroke="#fc0" stroke-width="1"' : ""}`)).join("");
    ov.innerHTML = `<div class="mb" style="max-width:900px"><h2>🎬 Pohyb cvičení</h2>
<div class="chips">${Object.entries(ANIM_KIND).map(([k, [t]]) => `<button class="chip ${E.add === k ? "on" : ""}" data-ek="${k}">➕ ${esc(t)}</button>`).join("")}</div>
<div id="ebox">${svg(pts, "esv")}</div>
<div class="mu" style="margin:6px 0">${esc(hint())}</div>
<div class="row"><button class="s" data-eu="1">↶ Zpět</button><button class="s" data-ed="1">🗑 Smazat hráčku</button><button class="s" data-ep="1">${E.prev ? "✏️ Kreslit" : "▶ Zkusit"}</button></div>
<div class="row" style="margin-top:8px"><button class="p" data-eok="1">💾 Hotovo</button><button class="s" data-ex="1">✕ Zrušit</button></div></div>`;
    bind();
  };
  const bind = () => {
    const sv = ov.querySelector("#esv");
    ov.querySelectorAll("[data-ek]").forEach(b => b.onclick = () => { E.add = E.a.length < ANIM_ACT ? b.dataset.ek : null; draw(); });
    ov.querySelectorAll("[data-es]").forEach(g => g.onclick = e => { if (E.add || +g.dataset.es === E.sel) return;   // přidávání / bod na začátku vybrané → klepnutí na hřiště
      e.stopPropagation(); E.sel = +g.dataset.es; E.add = null; draw(); });
    sv.onclick = e => {                                            // klepnutí → bod v souřadnicích hřiště
      const m = sv.getScreenCTM(); if (!m) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()), q = [Math.round(p.x), Math.round(p.y)];
      if (E.add) { E.a.push({k: E.add, p: [q]}); E.sel = E.a.length - 1; E.add = null; }
      else if (E.sel >= 0 && E.a[E.sel].p.length < ANIM_PTS) E.a[E.sel].p.push(q);
      draw();
    };
    ov.querySelector("[data-eu]").onclick = () => { const h = E.a[E.sel]; if (!h) return; h.p.pop(); if (!h.p.length) { E.a.splice(E.sel, 1); E.sel = -1; } draw(); };
    ov.querySelector("[data-ed]").onclick = () => { if (E.sel >= 0) { E.a.splice(E.sel, 1); E.sel = -1; draw(); } };
    ov.querySelector("[data-ep]").onclick = e => {                  // ▶ Zkusit ↔ ✏️ Kreslit (draw zastaví přehrávání)
      const o = animParse({a: E.a});
      if (E.prev || !o) { E.prev = false; draw(); return; }
      E.prev = true; play(ov.querySelector("#ebox"), o); e.target.textContent = "✏️ Kreslit";
    };
    ov.querySelector("[data-eok]").onclick = () => { close(); onSave(animStr({a: E.a})); };
    ov.querySelector("[data-ex]").onclick = close;
  };
  draw();
}
