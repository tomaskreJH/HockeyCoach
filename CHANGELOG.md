# Changelog – HockeyCoach

Nejnovější nahoře, od v21.0. Starší záznamy: `docs/archiv/CHANGELOG-do-v20.md`. Postup vydání: `docs/KONVENCE.md`, kap. 4.

## v22.71 (27. 12. 2026) – 🔒 Bezpečnostní oprava: testovací knihovny
> **Nasazení – kanál 🧪 BETA:** commit „v22.71“ do větve **`beta`**. Aplikace, Cloud Functions, pravidla a data beze změny; změněny jen knihovny pro testy (`package.json`, `package-lock.json`). Funkce není třeba nasazovat. Cache `hokej-beta-v185`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- Beze změny ovládání; bezpečnostní oprava.

**Technické**
- jsdom 26 → 31.3 (jen kouřový test, do webu se nenahrává; vyžaduje Node 22.22.2+ v řadě 22, 24.15+ v řadě 24, nebo 26+).

**Ověřeno:** `npm test` 721 / 721, `npm run smoke` všechny role bez chyb, `npm run e2e` všechny kontroly prošly, `npm audit` bez nálezu.

## v22.70 (20. 12. 2026) – 🔒 Bezpečnostní oprava: nové hlavní verze knihoven Cloud Functions
> **Nasazení – kanál 🧪 BETA:** commit „v22.70“ do větve **`beta`**. Aplikace, pravidla a data beze změny; kód Cloud Functions beze změny, změněny jen závislosti funkcí (`functions/package.json`, `functions/package-lock.json`). ⚠️ Funkce nasadit ručně (`firebase deploy --only functions`) až po vydání. Cache `hokej-beta-v184`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- Beze změny ovládání; bezpečnostní oprava.

**Technické**
- Cloud Functions: firebase-admin 13 → 14.7, firebase-functions 6 → 7.4 (vyžaduje Node 22, ten už používáme).
- `tests/e2e/seed.mjs`: firebase-admin přes modulární zápis (`firebase-admin/app`, `firebase-admin/firestore`), starý souhrnný zápis verze 14 už nemá.

**Ověřeno:** `npm test` 721 / 721, `npm run smoke` všechny role bez chyb, `npm run e2e` všechny kontroly prošly, ve functions `npm ci --dry-run`, `npm audit` bez nálezu a načtení modulu funkcí (6 funkcí).

## v22.69 (19. 12. 2026) – 🧾 Čeká na vyúčtování
> **Nasazení – kanál 🧪 BETA:** commit „v22.69“ do větve **`beta`**. Pravidla, funkce a data beze změny, čtení databáze beze změny (jen už načtené události, docházka, evcash a nastavení). Cache `hokej-beta-v183`. 🔒 Vyžadovat verzi: ne. ⚠️ SAHÁ NA PLATBY (jen zobrazení a navigace, výpočty plateb a zápisy beze změny).

**Pro správce pokladny**
- Team → 💰 Platby: karta „⚠️ Neuzavřená vyúčtování“ (jen události s uloženým vyúčtováním) nahrazena seznamem **🧾 Čeká na vyúčtování**: všechny proběhlé, nezrušené a neuzavřené události (tréninky i zápasy), kde jsou náklady (z uloženého vyúčtování, jinak ze šablony) nebo platící přihlášené hráčky. Od nejstarší, v záhlaví počet, v řádku datum, šablona, náklady a počet přihlášených. Venkovní zápas bez nákladů a bez platících se nezobrazí.
- Klepnutí na řádek otevře událost rovnou u karty 💰 Pokladna (pokladna se případně načte).
- Po uzavření vyúčtování události otevřené ze seznamu: **➡ Další nevyúčtovaná (zbývá N)** a **← Zpět na seznam**. Návrat do Plateb posune na seznam, ne na začátek stránky.
- 🏠 Domů → 💰 Pokladna týmu: řádek „🧾 Čeká na vyúčtování: N“ (jen když N > 0), klepnutím se otevře seznam.

**Technické**
- Nový `domain/unsettled.js` (`unsettled`, `isOver`, `nextUnsettled`), `endMs` z `domain/home-summary.js` exportováno; nový `views/unsettled-view.js`; `payments.js` exportuje `players`, uzavřená karta pokladny má `id="cew"`. Stav `S.unq`, `S.scew`, `S.scul`.
- Testy: `tests/unsettled.test.js` (8 testů), nápověda (část Pokladna) a `docs/testy-rucni.md` kap. 66.

**Ověřeno:** `npm test` 721 / 721, `npm run smoke` všechny role bez chyb.

## v22.68 (18. 12. 2026) – 🔁 Čitelné převody mezi účty
> **Nasazení – kanál 🧪 BETA:** commit „v22.68“ do větve **`beta`**. Pravidla, funkce a data beze změny. Cache `hokej-beta-v182`.

**Pro správce pokladny**
- 🏦 Pokladna: částka u převodu mezi účty (bez vybraného účtu) byla napsaná barvou pozadí a nebyla vidět. Nově má barvu zvýraznění, čitelnou ve světlém i tmavém vzhledu.

**Technické**
- `views/cashbook.js` (`rowHtml`): `var(--a2)` → `var(--ac)`.

## v22.67 (18. 12. 2026) – ⬇️ Export docházky do CSV
> **Nasazení – kanál 🧪 BETA:** commit „v22.67“ do větve **`beta`**. Pravidla, funkce a data beze změny, čtení databáze beze změny (export bere docházku už načtenou v zařízení). Cache `hokej-beta-v181`. 🔒 Vyžadovat verzi: ne. ⚠️ SAHÁ NA PLATBY (jen soubor `views/money.js`, výpočty plateb beze změny).

**Pro správce pokladny**
- Team → 📅 Měsíce → ⬇️ Export (CSV pro Excel) → **Docházka**: jeden řádek = jedna odpověď (datum, událost, osoba, Jde / Nejde / Možná, nedorazila bez omluvy, důvod, kdo zapsal), řazeno podle data.

**Technické**
- `views/money.js` (`csvHtml`, `exportCsv` druh `att`), `isNos` z `domain/attendance.js`.

**Ověřeno:** `npm test` 711 / 713 (2 selhání testů pravidel jsou stejná i bez této změny – porovnání textu `firestore.rules` při převodu konců řádků ve Windows), `npm run smoke` všechny role bez chyb.

## v22.66 (16. 12. 2026) – 📚 Přehlednější banka cvičení
> **Nasazení – kanál 🧪 BETA:** commit „v22.66“ do větve **`beta`**. Pravidla, funkce a data beze změny, čtení databáze beze změny. Cache `hokej-beta-v180`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- Banka je rozdělená pod nadpisy částí tréninku (🔥 Rozbruslení, 🎯 Dovednosti, …) s počtem cvičení.
- V řádku cvičení značky: 🎬 pohyb, 📷 obrázek, ▶ video, 🧤 pro brankářky.

**Technické**
- `views/drills-view.js` (listHtml, itemHtml), `views/drill-picker.js` (🎬 i pro pole anim). Počet použití v plánech záměrně ne: vyžadoval by čtení všech plánů při otevření banky.

## v22.65.1 (16. 12. 2026) – 🔧 Editor pohybu: opravy z kontroly
> **Nasazení – kanál 🧪 BETA:** commit „v22.65.1“ do větve **`beta`**. Pravidla, funkce a data beze změny. Cache `hokej-beta-v179`. 🔒 Vyžadovat verzi: ne.

**Opraveno**
- Nová hráčka jde přidat i klepnutím na začátek jiné; bod dráhy jde dát na začátek vybrané.
- ▶ Zkusit se přepne na ✏️ Kreslit (návrat k editaci, jedno přehrávání).
- Nápověda bere délku kroku z `ANIM_STEP`.

## v22.65 (16. 12. 2026) – 🎬 Editor pohybu cvičení, 🥅 brankářky samy
> **Nasazení – kanál 🧪 BETA:** commit „v22.65“ do větve **`beta`**. **firestore.rules: nové nepovinné pole `drills.anim` (řetězec do 8000 znaků) – zveřejnit (AI přes firebase deploy).** Cloud Functions a data beze změny. Cache `hokej-beta-v178`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- **🎬 Nakreslit pohyb:** v úpravě cvičení ➕ hráčka (útočnice, obránkyně, brankářka, puk) → klepnout, kde začíná → klepat, kudy jede. ▶ Zkusit, 💾 Hotovo. V okně cvičení 🎬 Přehrát pohyb (pauza, zpomalení).
- Hráčky nákres vidí v plánu tréninku a v 📚 Cvičení (kopie v plánu).
- **🥅 Brankářky samy:** v bloku Společně bez linky pro brankářky se jim čas počítá jako chytání (při rozbruslení bruslení). Linku pro brankářky stačí zadat, jen když dělají něco vlastního.

**Technické**
- Nové: `domain/anim.js`, `views/anim-view.js`, `tests/anim.test.js`.
- `domain/drills.js` pole `anim`; `domain/training-plan.js` `drillDx` kopíruje `anim`; `domain/skill-coverage.js` `skillsOf`, `domain/training-stats.js`; `views/drill-media.js` (bindAnim), `drills-view.js`, `trplan-view.js`, `drill-prep-view.js`, `trlive-view.js`; `firestore.rules` `drillOk`.

## v22.64.1 (15. 12. 2026) – 🔧 Opravy z kontroly v22.64
> **Nasazení – kanál 🧪 BETA:** commit „v22.64.1“ do větve **`beta`**. firestore.rules, Cloud Functions a data beze změny. Cache `hokej-beta-v177`. 🔒 Vyžadovat verzi: ne.

**Opraveno**
- 🥅 Brankářce se cvičení hráček nepočítá ani v pokrytí dovedností (`domain/skill-coverage.js`).
- Rámeček animace s `sandbox="allow-scripts"`, odkaz animace jen `cviceni/<název>.html#…` (bez `..`).
- `cviceni/animace.html`: neznámá adresa za # nespadne.
- Živý trénink: brankářka bez své linky vidí „🥅 pro brankářky tu není linka“.

## v22.64 (15. 12. 2026) – 🎬 Animace cvičení, 🥅 brankářky ve statistice, filtr banky
> **Nasazení – kanál 🧪 BETA:** commit „v22.64“ do větve **`beta`**. firestore.rules, Cloud Functions a data beze změny. Cache `hokej-beta-v176`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- **🎬 Pohyblivý nákres cvičení:** odkaz na `cviceni/animace.html#…` se přehraje přímo v okně cvičení (pauza, zpomalení, titulky). Ve výběru cvičení značka 🎬.
- **🥅 Brankářky:** v bloku Společně bez linky pro brankářky se brankářce už nepočítají cvičení hráček (bruslení, přihrávky, střelba). Platí i zpětně, počítá se při zobrazení.
- **Banka → Filtry → Vhodné pro** (Celý tým / Stanoviště / Brankářky).

**Technické**
- `domain/training-plan.js` `laneOf`: brankářka (GK) nedostane otevřenou linku bloku Společně.
- `domain/drills.js`: `mediaOf` druh `anim`, `drillFilter` pole `grp`; `views/drill-media.js` výška rámečku animace; `views/drills-view.js`, `views/drill-picker.js`.
- Nové: `cviceni/animace.html` (statická stránka, bez knihoven).
- Ověřeno: `npm test`.

## v22.63.3 (13. 12. 2026) – 🔒 Bezpečnostní oprava závislostí Cloud Functions
> **Nasazení – kanál 🧪 BETA:** commit „v22.63.3“ do větve **`beta`**. firestore.rules a data beze změny; kód Cloud Functions beze změny, změněn jen zámek závislostí `functions/package-lock.json`. Cache `hokej-beta-v175`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- Beze změny ovládání; bezpečnostní oprava.

**Technické**
- `functions/package-lock.json`: aktualizace závislostí funkcí bez změny hlavních verzí.
- Ověřeno: `npm test`, `npm run smoke`, `npm run e2e`, načtení modulu funkcí.

## v22.63.2 (13. 12. 2026) – 🔧 Trénink, který začal a ještě neskončil, zůstane nahoře
> **Nasazení – kanál 🧪 BETA:** commit „v22.63.2“ do větve **`beta`**. firestore.rules a Cloud Functions beze změny. Cache `hokej-beta-v174`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- **Nadcházející akce, která ještě neskončila**, zůstane na 🏠 Domů nahoře, i když začala před chvílí. Konec bere z vyplněného času konce, jinak začátek + obvyklá délka (trénink 60 min, zápas 90 min).
- **🔴 Právě běží** u živého tréninku se ukáže jen v den tréninku. Starší běžící trénink má ⏱ neukončen.

**Technické**
- `domain/home-summary.js`: `endMs` a filtr `upcomingEvents` podle konce místo začátku.
- `views/trlive-view.js`: karta živého tréninku dostává datum akce (`liveCardHtml(eid, date)`).
- Testy: `tests/home-summary.test.js` (upcomingEvents), e2e `tests/e2e/seed.mjs` a `run.mjs` (krok 7: trénink začal před 30 minutami je na Domů).

## v22.63.1 (13. 12. 2026) – 🔧 Oprava: starý „běžící“ zápas a trénink bez konce
> **Nasazení – kanál 🧪 BETA:** commit „v22.63.1“ do větve **`beta`**. firestore.rules, data i Cloud Functions beze změny (data se nemění, uzavření zápasu se nespouští). Cache `hokej-beta-v173`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- **🔴 Zápas právě běží** (🏠 Domů) a náhled zápasu ukážou jen zápas dnes nebo včera, který je zahájený, neuzavřený a bez ⏹ Konec. Starý zápas, který zůstal otevřený, už banner nezabírá.
- **⚠️ neuzavřen** u zápasu v seznamu Zápasů: zápas byl zahájen, ale není uzavřen a neběží. Uzavřeš ho v detailu (Uzavření zápasu); data se nemění.
- **⏱ probíhá** u tréninku jen v den události; starší běžící trénink ukáže **⏱ neukončen**.

**Technické**
- `domain/home-summary.js`: `isLive(m, today)`, `liveMatch(ma, today)` (bez pole `ended`); `watchable` a `live-view.js` používají `isLive`.
- `domain/event-status.js`: `trainState(plan, live, ev, evDate, today)` vrací `live: "stale"` pro běžící hodiny mimo den události.
- Testy: `tests/home-summary.test.js` (liveMatch), nový `tests/event-status.test.js` (trainState).

## v22.63 (13. 12. 2026) – 📝 Trénink bez přípravy: zpětný zápis textem a rychlá paleta
> **Nasazení – kanál 🧪 BETA:** commit „v22.63“ do větve **`beta`**. firestore.rules, data i Cloud Functions beze změny. Cache `hokej-beta-v172`. 🔒 Vyžadovat verzi: ne.

**Pro trenéra**
- **📝 Co jsme dělali** (karta Plán tréninku u proběhlého tréninku, s plánem i bez něj): napíšeš nebo nadiktuješ do telefonu, např. *rozbruslení 10, přihrávky ve dvojicích 15, hra 3 na 3 20, pití 3*. 🔍 Náhled spáruje činnosti s 📚 bankou (✅ z banky, 🔀 k potvrzení, ➕ nové cvičení, 📝 jen text, ☕ pauza); opravy jedním klepnutím, minuty −/+.
- **💾 Uložit** zapíše plán i skutečný průběh najednou, trénink se hned počítá do statistik a pokrytí. Existující plán se nahradí až po druhém klepnutí.
- **⚡ Teď děláme** (živý trénink nad ➕ Cvičení): osm nejčastějších cvičení týmu jako velká tlačítka. Klepnutí = cvičení hned na led (délka z banky). Bez plánu stačí ⚡ Bez plánu a jedno klepnutí.
- Počet klepnutí: zpětný zápis z 35–50 na 4–6 (📝, pole, 🔍, 💾); vložení cvičení za běhu ze 4–5 na 1.

**Pro vývoj**
- Nové moduly: `domain/training-retro.js` (parser, párování, sestavení plánu přes `planDoc` a průběhu přes `tractDoc`), `views/retro-view.js` (okno), `paletteDrills` v `domain/training-impro.js`, paleta v `views/trlive-quick.js` (`S.pal`).
- Paleta načte všechny plány **jednou na zařízení** (čtení `trplan`, 📉 jednorázově při prvním otevření živého tréninku).
- Testy: `tests/training-retro.test.js` (20 kontrol parseru, párování, sestavení a palety); scénář trenéra v `tests/e2e/run.mjs` (včerejší trénink bez plánu v seedu).

**Beze změny:** pravidla databáze, tvar dokumentů `trplan` a `tract`, živý zápis, pokladna, Cloud Functions.

## v22.62.1 (13. 12. 2026) – 🧪 Automatický průchod aplikací funguje
> **Nasazení – kanál 🧪 BETA:** commit „v22.62.1“ do `beta`. Pravidla, data, funkce beze změny. Cache `hokej-beta-v171`.

- `npm run e2e` prošel celý (12 kontrol): 5 rolí se načte bez odmítnutí databází, odhlášení Anny a Báry po nominaci, návrat Anny, nominace 6 → 5, žádné chyby v konzoli. Nahrazuje ruční test kap. 63 (kroky 1–5).
- Emulátor databáze na portu 8085 (8080 obsazuje jiný program); potřebuje Javu 21+ (na PC `~/nastroje`).

## v22.62 (13. 12. 2026) – 🧪 Automatický průchod aplikací v emulátoru
> **Nasazení – kanál 🧪 BETA:** commit „v22.62“ do větve **`beta`**. firestore.rules, data i Cloud Functions beze změny. Cache `hokej-beta-v170`. 🔒 Vyžadovat verzi: ne.

**Pro vývoj** (uživatelé nic nepoznají)
- `npm run e2e`: spustí místní emulátor Firebase s pravidly `firestore.rules`, naplní zkušební tým a ve skutečném prohlížeči projde přihlášení všech rolí a odhlášení hráčky po nominaci (kap. 63). Nahrazuje ruční test.
- Aplikace se k emulátoru připojí jen na `localhost` s parametrem `?emu=` (zkušební projekt `demo-…`); na webu se nic nemění.
- Kouřový test nehlásí varování novějšího Node.js jako chybu; aktualizovaná vývojová závislost (bezpečnostní oprava).

## v22.61 (13. 12. 2026) – 🏒 Odhlášená hráčka zmizí z nominace i sestavy + bezpečnostní opravy
> **Nasazení – kanál 🧪 BETA:** commit „v22.61“ do větve **`beta`**. **firestore.rules publikovat ručně** (zúžení pomocných funkcí rolí; stabilní verze ho snese), data beze změny, Cloud Functions beze změny. Cache `hokej-beta-v169`. 🔒 Vyžadovat verzi: ne. Test: kap. 63.

**Opraveno** (nález uživatele 13. 12. 2026)
- Hráčka, která se po nominaci odhlásí ze zápasu (❌ Nejdu nebo ❓ Nejsem jistý), už nezůstane v nominaci ani v sestavě. Do zahájení zápasu se nominace, sestava, brankářka a pořadí náhradnic počítají jen s hráčkami s odpovědí ✅ Jdu (`domain/lineup.js` – `outOfMatch`, `pruneOut`; `main.js` – `joinMa` po každé změně zápasů i docházky). Platí pro trenéry i pro sestavu, kterou vidí hráčky.
- Byla-li odhlášená hráčka v sestavě, sestava se odemkne (stejně jako při ruční změně) a trenér ji po kontrole znovu uzavře; v detailu zápasu vidí upozornění „⚠️ Odhlásila se po nominaci: …“. Při první úpravě zápasu se vyčištěná nominace uloží.
- Když se hráčka před úpravou zápasu znovu přihlásí (✅ Jdu), vrátí se na své původní místo. Po zahájení a v uzavřeném zápase se nominace nemění (statistiky, platby).
- Odhlášenou hráčku nejde přetažením v sestavě nominovat (hláška: nejdřív změň její odpověď na ✅ Jdu).
- Bezpečnostní opravy (zobrazení obrázků a odkazů cvičení, vyčištění dat v zařízení po odhlášení, zpřesnění pravidel databáze).
- Testy: nový `tests/lineup-out.test.js`; `tests/messages.test.js` běží i na Windows (cesta s mezerou).

**Beze změny:** tvar dat, pokladna, živý zápis, trénink, statistiky, Cloud Functions.

## v22.60 (9. 12. 2026) – 🔔 Žadatelka se dozví, jak žádost o změnu účasti dopadla + pruh žádostí na Domů
> **Nasazení – kanál 🧪 BETA a `main` (zadání uživatele 9. 12. 2026):** commit „v22.60“. firestore.rules beze změny (publikovat **ne**), data beze změny. **Cloud Functions nasadit ručně** (přibyla `notifyAttDecision`; nasadit je třeba i funkce z v22.58, pokud ještě neběží): `firebase deploy --only functions --project hockeycoach-bb2f3`, postup v `docs/notifikace-nasazeni.md`. Cache `hokej-v168`. 🔒 Vyžadovat verzi: ne.

**Přidáno** (zadání uživatele 9. 12. 2026: trenér se o žádosti musí dozvědět sám a žadatelka musí vidět schválení / zamítnutí)
- 🔔 **Oznámení o vyřízení**: když manager, trenér nebo asistent žádost o změnu účasti schválí nebo zamítne, přijde oznámení **žadateli** na jeho zařízení („✅ Změna účasti schválena“ / „❌ … zamítnuta“, událost, odpověď). Odpověď trenéra se do oznámení neposílá (je v aplikaci). Nová funkce `notifyAttDecision` (`functions/index.js`), logika `attDecided`, `attDecisionText`, `memberDevices` (`functions/logic.js`), jádro `handleAttDecision` (`functions/core.js`), čtení `devicesOfMember` (`functions/store.js`). Stejné pojistky jako ostatní oznámení (vypínač a STOP, jedno oznámení na vyřízení, denní strop).
- 🏠 **Domů – pruh ✋ otevřených žádostí** pro managera, trenéra a asistenta (dosud jen v Událostech) včetně okna vyřízení.
- 🏠 **Domů – upozornění žadatelce**: žádost schválená nebo zamítnutá v posledních 3 dnech i s odpovědí trenéra (`attReqNotice`); stav je dál i v detailu události.
- Nápověda: nová položka ✋ Vyřízení žádosti o změnu účasti.

**Poznámka k oznámení o nové žádosti:** to existuje od v22.58, ale odchází jen po ručním nasazení Cloud Functions a se zapnutými notifikacemi na zařízení příjemce.

**Beze změny:** pravidla databáze, tvar dokumentů, pokladna, živý zápis, trénink, statistiky.

## v22.59.1 (9. 12. 2026) – 🔓 Oprava: hráčka s výjimkou se nemohla přihlásit
> **Nasazení – kanál 🧪 BETA:** commit „v22.59.1“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny, Cloud Functions beze změny. Cache `hokej-beta-v167`. 🔒 Vyžadovat verzi: ne.

**Opraveno**
- Přihlášení „Jdu“ za sebe se rozhodovalo i podle veřejného souhrnu dlužníků (`debtors`), který mohl být zastaralý a výjimku neobsahovat – hráčka s výjimkou pak byla dál blokovaná. Nově se hráčka řídí svými vlastními předpisy (`domain/debtors.js` `memberBlocked(..., own)`, volání v `views/event-core.js`). Za jiného člena (trenér, asistent) platí souhrn jako dřív.
- Test: `tests/privacy.test.js` (zastaralý souhrn vs. výjimka u vlastních předpisů).

**Beze změny:** pravidla databáze, tvar dat, pokladna, výjimky, živý zápis, trénink, statistiky.
Pokud blokace u někoho trvá: ⚙️ → Přepočítat dlužníky (srovná souhrn s předpisy).

## v22.59 (17. 11. 2026) – 📚 Hráčky vidí cvičení z plánů tréninků
> **Nasazení – kanál 🧪 BETA:** commit „v22.59“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny, Cloud Functions beze změny. Cache `hokej-beta-v166`. 🔒 Vyžadovat verzi: ne. Test: kap. 60.

**Přidáno** (zadání uživatele 17. 11. 2026: hráčky mají vidět banku cvičení; schváleno: jen cvičení z plánů nejbližších tréninků, bez změny pravidel)
- 📚 **Cvičení pro hráčky**: ve Statistikách nový chip **📚 Cvičení** (jen pro toho, kdo banku nečte – hráčky). Seznam cvičení z plánů až 5 nejbližších budoucích a 5 posledních tréninků (zrušené a zápasy ne), nejdřív ta, která jsou v plánu příště („📅 příště 18. 11.“). Klepnutím se cvičení rozbalí: pomůcky, popis, obrázky, ▶ video a 📄 PDF (kopie podrobností `dx` v plánu, od v22.20). 🔍 hledání v názvu, pomůckách a popisu bez diakritiky. Jen čtení.
- Nový soubor `domain/drill-prep.js` (`prepEvents`, `prepDrills`, `prepFilter`), `views/drill-prep-view.js`, test `tests/drill-prep.test.js`.
- Nápověda: nová položka 📚 Cvičení pro hráčky.

**Čtení databáze:** při otevření chipu se jednorázově načte až 10 plánů (`trplan`, po jednom); drží se v paměti 5 minut a plán už načtený v 🏒 Trénink se nečte znovu. Obrázky cvičení se čtou jako dosud nejdřív z paměti zařízení. Nic navíc se neposlouchá.

**Beze změny:** pravidla databáze, data, banka cvičení pro realizační tým (Team → 📚 Cvičení), plán tréninku, střely, góly a časomíra. Hráčky dál nečtou kolekci `drills`; vidí jen to, co trenér zveřejnil v plánu (u staršího plánu 📤 Zpřístupnit hráčkám).

**Ověřeno:** `npm test` (nový `tests/drill-prep.test.js`), `npm run smoke`.

## v22.58 (12. 11. 2026) – 🔔 Oznámení o nových žádostech pro managera a trenéry + oprava mott v ⚙️
> **Nasazení – kanál 🧪 BETA:** commit „v22.58“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny. **Cloud Functions nasadit ručně** (přibyly dvě funkce): `firebase deploy --only functions --project hockeycoach-bb2f3`, postup v `docs/notifikace-nasazeni.md`. Cache `hokej-beta-v165`. 🔒 Vyžadovat verzi: ne. Test: kap. 59.

**Přidáno** (zadání uživatele 12. 11. 2026: když někdo zažádá, má to rovnou přijít manageru a trenérům)
- 🔔 **Nová žádost o přijetí do týmu** (`joinreq`) → oznámení **managerovi** („Kačka (hráčka) žádá o přijetí. Vyřídíš ji v ⚙️ → 👥 Tým a členové“). Žádost čte a vyřizuje jen manager, proto ji trenéři nedostanou. Nové podání po zamítnutí (po 24 h) se oznámí znovu.
- 🔔 **Nová žádost o změnu účasti po uzávěrce** (`requests`, druh `att`) → oznámení **manageru a trenérům**: kdo, na jakou odpověď, která událost, a že do vyřízení platí dosavadní odpověď. Žadatel (i kdyby byl trenér) své oznámení nedostane.
- Důvod žádosti a poznámka žadatele se do oznámení **neposílají** (mohou být zdravotní údaj, oznámení je vidět na zamčené obrazovce); jsou jen v aplikaci.
- Dvě nové Cloud Functions: `notifyJoinRequest`, `notifyAttRequest` (`functions/index.js`); logika `functions/logic.js` (`joinIsNew`, `attIsNew`, `joinText`, `attReqText`, `requestRecipients`), jádro `functions/core.js` (`handleJoinRequest`, `handleAttRequest`), čtení `functions/store.js` (`staffEmails`, `devicesOf`, `memberName`, `eventOf`).
- Pojistky stejné jako u ostatních oznámení: hlavní vypínač a ⛔ STOP, jedno oznámení na žádost (záznam v `pushLog`), denní strop 200 oznámení na tým, zrušené tokeny se mažou. Vyřízení žádosti (změna stavu) a žádosti o změnu placení skončí na prvním řádku bez čtení databáze.
- Příjemci: účty s rolí manager (přijetí) a manager + trenér (změna účasti) a jejich zařízení se zapnutými notifikacemi (⚙️ → 🔔). **Zvláštní vypínač těchto oznámení není** (schváleno 12. 11. 2026, aby se neměnila pravidla databáze); jednotlivec je vypne vypnutím notifikací na zařízení. Asistent oznámení nedostane (změna role = jedna hodnota `REQUEST_ROLES` v `functions/config.js`).
- Text v ⚙️ → 🔔 a v ❓ Nápovědě uvádí, že manager a trenéři dostávají i oznámení o nové žádosti.

**Opraveno**
- 💬 **Motta a pokřiky v ⚙️ byla u manažera (a dalších účtů, které vidí 👥 Tým a členové) prázdná**: sekce Motta měla stejné `id` (`cmt`) jako výběr člena týmu ve formuláři „Přidat člena“, takže se motta kreslila do něj (a přepisovala jeho nabídku). Sekce má vlastní `id` `cmot`. Motta na kartě příštího zápasu fungovala vždy.
- Kouřový test teď hlídá duplicitní `id` v okně ⚙️ a to, že sekce Motta není prázdná (bez opravy selže).

**Čtení databáze:** aplikace se nemění, čtení z klienta se nezvyšuje. Na serveru jedna nová žádost stojí řádově 10 čtení (vypínač, role členů, zařízení manažera a trenérů, jméno a událost) – jen při podání žádosti, hluboko pod bezplatným limitem.

**Beze změny:** pravidla databáze, data, střely, góly a časomíra, ostatní oznámení (zrušení / změna času, uzávěrka).

**Ověřeno:** `npm test` (nový `tests/notify-requests.test.js`), `npm run smoke` všechny role bez chyb.

## v22.57.2 (9. 11. 2026) – 📜 Pravidla pro AI (VP 2)
> **Nasazení – kanál 🧪 BETA:** commit „v22.57.2“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny. Cache `hokej-beta-v164`. 🔒 Vyžadovat verzi: ne. Aplikace pro uživatele beze změny.

**Přidáno** (jen dokumentace)
- `AGENTS.md` – vstup pro každou AI: popis projektu a obecná pravidla vývoje (pravidla VP 2). `CLAUDE.md` na ni odkazuje.
- `docs/pro-AI_TOM.md` – návrhy obecných pravidel, která z projektu vzejdou.
- `README.md`: odkaz na `AGENTS.md`.

**Ověřeno:** `npm test` zelený, `npm run smoke` bez chyb.

## v22.57.1 (9. 11. 2026) – 🔧 Zámek závislostí a pevnější nasazení
> **Nasazení – kanál 🧪 BETA:** commit „v22.57.1“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny. Cache `hokej-beta-v163`. 🔒 Vyžadovat verzi: ne. Aplikace pro uživatele beze změny (jen nová cache).

**Změněno** (jen sestavení a nasazení, žádná funkce aplikace)
- `package-lock.json` (kořen i `functions/`) je v repozitáři; `.gitignore` už ho neskrývá. Testy a kouřový test v Actions běží z `npm ci`, takže se verze nemění od běhu k běhu.
- Workflow nasazení: akce připnuté na konkrétní commit (hlavní verze v komentáři), testy mají jen oprávnění ke čtení, zápis do Pages dostává až job nasazení.
- `.github/dependabot.yml`: týdně návrh nových verzí akcí a balíčků jako PR do větve `beta`.
- Bezpečnostní oprava.

**Ověřeno:** `npm test` zelený, `npm run smoke` všechny role bez chyb, `npm ci` v kořeni i `functions/` projde.

## v22.57 (8. 11. 2026) – 🕘 Střídání se nepočítá přes hranici třetiny
> **Nasazení – kanál 🧪 BETA:** commit „v22.57“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny (uložená `live.sh` se nemění). Cache `hokej-beta-v162`. 🔒 Vyžadovat verzi: ne.

**Opraveno** (hlášení trenéra po zápase Berounské Lvice: střídání přes pauzu mezi třetinami se počítala jako jedno, např. 4:56 přes konec 1. třetiny a dlouhé střídání, které nenavazovalo)
- Střídání se dělí na hranicích třetin (konce třetin z `live.ps`). Pauza mezi třetinami vždy vynuluje počítání: úsek v další třetině je nové střídání, neslučuje se s koncem předchozí.
- Statistika střídání, čas na ledě, statistiky hráček i výpis střídání ve vývoji zápasu používají stejné pravidlo (`shiftList`), takže se shodují.
- Hráčka, která na hranici třetiny jen pokračuje na ledě, se ve vývoji zápasu neukáže jako střídání.
- Uložená data (`live.sh`) a editace střídání se nemění. Pravidlo platí jen pro výpočty a zobrazení.
- Testy: `tests/shift-period.test.js` (dělení na hranici, statistika po třetinách, sloučení uvnitř třetiny, záznam začínající na hranici). `npm test` 659/659, `npm run smoke` bez chyb.
- Známé omezení: u starších zápasů bez záznamu konce třetin (`live.ps`) se hranice neznají, střídání přes pauzu se tam počítá jako dosud.

## v22.56 (6. 11. 2026) – 🔔 Notifikace na Androidu: srozumitelná chyba „Registration failed – permission denied“
> **Nasazení – kanál 🧪 BETA:** commit „v22.56“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny. Cache `hokej-beta-v161`. 🔒 Vyžadovat verzi: ne. Test: kap. 56.

**Opraveno** (hlášení uživatele 6. 11. 2026: hráčkám na Samsungu S21 nejde zapnout notifikace, hláška „registration failed permission denied“)
- Chyba z prohlížeče při přihlášení zařízení k push (oznámení zablokovaná v telefonu nebo pro web) se místo surové hlášky převede na návod pro Android: podržet ikonu aplikace → Informace o aplikaci → Oznámení → povolit, případně Chrome → Nastavení webu → Oznámení. Stejně se vysvětlí chyba spojení se službou oznámení (blokování reklam, soukromé DNS) a neaktivní service worker; neznámá chyba ukáže svůj kód.
- Důvod posledního neúspěchu zůstane **vidět v sekci ⚙️ → 🔔 Notifikace** (červený text), nejen v mizející hlášce.
- Text u zakázaných oznámení obsahuje postup i pro aplikaci z plochy, která nemá v liště ikonu zámku.
- Nové: `pushErrorText` a `ANDROID_HELP` v `domain/notif.js`; `enable()` v `data/notif-api.js` vrací důvod místo výjimky; testy v `tests/notif.test.js`.
**Beze změny:** posílání notifikací (Cloud Functions), klíč VAPID, vypínač týmu, tichá obnova, střely, góly, časomíra, databáze a pravidla.
**Ověřeno:** `npm test`.

## v22.55 (6. 11. 2026) – 🎨 Sestava jako zveřejnění velkoklubu, přihlášená hráčka zvýrazněná
> **Nasazení – kanál 🧪 BETA:** commit „v22.55“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny. Cache `hokej-beta-v160`. 🔒 Vyžadovat verzi: ne. Test: kap. 55 (doplněno).

**Změněno** (zadání uživatele 6. 11. 2026: sestava se musí vejít na šířku obrazovky, graficky ve stylu týmu jako velkoklub, přihlášenou hráčku označit)
- **📋 Sestava zápasu** (`views/lineup-card.js`) má nový vzhled: hlavička se znakem týmu a soupeřem (datum, čas, místo, doma / venku), brankářky, každá pětka jako mřížka 3 útočnice + 2 obránkyně, dlaždice s velkým číslem, jménem a příjmením, značka (C) u kapitánky, náhradnice a přesilovky / oslabení pod tím. Střídající se hráčky na jednom místě jsou pod sebou.
- **Šířka:** mřížka bez posunu do strany (ověřeno na šířce 320 a 390 px); barvy z proměnných aplikace, takže sedí ve světlém i tmavém režimu.
- **Přihlášená hráčka** je v sestavě zelená se štítkem **TY** (i v přesilovkách) a nahoře je řádek „⭐ Hraješ: 1. pětka · C“, „🥅 Jsi v brance“ nebo „⭐ Jsi mezi náhradnicemi“. Nenominovaná hráčka nic zvýrazněné nemá.
**Beze změny:** viditelnost (jen uzavřená sestava), značka „Sestava k dispozici“, živý zápis, střely, góly, časomíra, databáze a pravidla.
**Ověřeno:** `npm test`, `npm run smoke`, vykreslení karty v prohlížeči na šířce 320 a 390 px (bez vodorovného posunu).

## v22.54 (6. 11. 2026) – 📋 Hráčky vidí uzavřenou sestavu zápasu a značku „Sestava k dispozici“
> **Nasazení – kanál 🧪 BETA:** commit „v22.54“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**), data beze změny (čte se stávající `matches.luOk` a `matches.lineup`). Cache `hokej-beta-v159`. 🔒 Vyžadovat verzi: ne. Test: kap. 55. Bez dalších nákladů na čtení databáze (zápasy se poslouchají už dřív).

**Přidáno** (zadání uživatele 6. 11. 2026: hráčky nevidí sestavu na zápas, ani když je uzavřená; označit u příštího zápasu, že je sestava k dispozici)
- **📋 Sestava zápasu** – nová karta v detailu zápasu (jen čtení) pro všechny členy týmu: pětky (řady × pozice, střídající se hráčky oddělené ⇄), brankářky, náhradnice a jednotky přesilovek a oslabení. Ukáže se jen u **uzavřené** sestavy (✔ Uzavřít sestavu v kroku Sestava); rozpracovanou sestavu hráčky nevidí. U odehraného zápasu je karta pod výsledkem.
- **📋 Sestava k dispozici** – zelená značka na kartě nadcházejícího zápasu v Událostech i v 🏠 Domů (karta 🆚 příští zápas i karty příštích 7 dní). Odehraný a zrušený zápas značku nemá.
- Nový `views/lineup-card.js` (`lineupCardHtml`, `lineupTag`) a `lineupVisible` v `domain/lineup.js`; `tests/lineup-visible.test.js`.
**Změněno**
- Hostující hráčky (🎟) beze změny – formaci dál vidí z `lineuppub` po přihlášení ✅ Jdu.
- Znovuotevření sestavy (🔒 → znovu otevřít) nebo jakákoli její změna před zahájením uzavření zruší, takže karta i značka hráčkám hned zmizí (rozpracovaná sestava se nezveřejňuje).
**Beze změny:** živý zápis, střely, góly, časomíra, krok Sestava a nominace, pokladna, docházka, databázová pravidla, push notifikace (o uzavření sestavy se zatím nepíše).
**Ověřeno:** `npm test` (652 testů, nové `tests/lineup-visible.test.js`), `npm run smoke` (8 rolí bez chyb; testovací zápas m1 má uzavřenou sestavu, takže se karta i značka vykreslí ve všech rolích).

## v22.53 (5. 11. 2026) – 🏒 Členka týmu, která je zároveň hráčka, se v docházce hlásí jen jako hráčka
> **Nasazení – kanál 🧪 BETA:** commit „v22.53“ do větve **`beta`**. firestore.rules beze změny (publikovat **ne**). **Data:** přidané nepovinné pole `staff.pid` (id hráčky; schváleno uživatelem 5. 11. 2026), zapisuje se jen v ✏️ člena týmu (manager, trenér); starší stabilní verze pole ignoruje. Cache `hokej-beta-v158`. 🔒 Vyžadovat verzi: ne. Test: kap. 54. Bez dalších nákladů.

**Přidáno** (zadání uživatele 5. 11. 2026: asistentka a pokladnice je zároveň hráčka a při přihlašování ji matou dva řádky)
- **Zároveň hráčka** (👥 Team → Realizační tým → ✏️): výběr aktivní hráčky (bez hostujících), uloží se `staff.pid` (`""` = žádné propojení). V seznamu člena týmu štítek „🏒 také hráčka Jméno“.
- Nový `domain/dual-member.js` (čisté funkce, `tests/dual-member.test.js`): `dualPid`, `isDual`, `visibleStaff`, `mirrorStaffAt`.
**Změněno**
- **Propojený člen týmu se nezobrazuje** v detailu události (👥 docházka, 🎽 dresy), ve statistice 📊 Docházka (tabulka Realizační tým) ani ve formaci pro hostující (`lineuppub`); hlásí se jen jako hráčka. Počet „Trenéři“ na kartě ho nepočítá podruhé.
- **Jeho odpověď se bere z odpovědi hráčky** (`mirrorStaffAt` při sestavení docházky): 📋 plán tréninku (trenér u linky „přihlášený“) a **plat za událost** (🚫 nedorazila se nepočítá) tak dál fungují, i když se nehlásí jako člen týmu. Starý vlastní záznam člena týmu se u propojeného člena nepoužije; do databáze se nic dalšího nezapisuje.
- Když propojená hráčka skončí (stav ⛔), řádek člena týmu se vrátí a odpovídá sám za sebe.
- Rychlá tlačítka, 🏠 Domů a notifikace už dřív braly hráčku jako první (v21.9.1, v22.51) – beze změny.
**Beze změny:** živý zápis, střely, góly, časomíra, pokladna (kromě zdroje odpovědí pro plat), nepřítomnost, databázová pravidla, účty `members`.
**Poznámka:** propojení je potřeba jednou nastavit u každé takové členky (propojení účtu v `members` o něm ostatní uživatele neinformuje). Řádky se skryjí hned po uložení, nic se nemaže.
**Ověřeno:** `npm test` (648 testů), `npm run smoke` (8 rolí bez chyb); v kouřovém testu má asistentka s propojenou hráčkou v docházce o jeden řádek „Asistent“ méně než dřív.

## v22.52 (5. 11. 2026) – 📊 Měřič čtení databáze + obrázky cvičení z paměti zařízení
> **Nasazení – kanál 🧪 BETA:** commit „v22.52“ do větve **`beta`**. firestore.rules beze změny, data beze změny (měřič ukládá jen do `localStorage` zařízení, klíč `hk-reads-v1`). Cache `hokej-beta-v157`. 🔒 Vyžadovat verzi: ne. Test: kap. 53. Bez dalších nákladů.

**Přidáno** (zadání uživatele 5. 11. 2026: nezvyklý nárůst čtení databáze při 4–5 uživatelích; kontrola aplikace)
- **📊 Naměřeno v tomto zařízení** (⚙️ → 💾 Data): skutečný počet dokumentů přečtených tímto zařízením dnes (podle kolekcí, včetně „(archiv)“ = starší data ze serveru a „(záloha)“ = stažení zálohy), počet spuštění aplikace a součty za posledních 7 dní; 🧹 Vynulovat měřič. Nový `domain/read-meter.js` (čisté funkce, `tests/read-meter.test.js`) a `data/meter-store.js` (odložený zápis do localStorage).
- **Co se počítá:** první snímek každého poslechu ze serveru celý (horní mez – po pauze do 30 min se čtou jen změny), další snímky jen změněné dokumenty; snímky z paměti zařízení a vlastní zápisy ne; jednorázová čtení (`get`, `getAll`, `getWhere`, transakce, archiv, záloha, seznam členů a aktivity, účet `members`, brána verze). **Nepočítá** čtení pravidel databáze (`members`, `settings/perm`), Cloud Functions, ostatní zařízení ani prohlížení konzole Firebase.
**Změněno**
- **📉 Obrázky cvičení** (`drillimg`) se čtou nejdřív z paměti zařízení (`getCached` = `getDocFromCache`, ze serveru jen když tam nejsou). Obrázek se nikdy nepřepisuje (nový obrázek = nové id, odebraný se maže), takže zastaralá kopie nehrozí. Dřív stál každý obrázek jedno čtení ze serveru při každém spuštění.
- Stavy tréninků na kartách a Statistiky → 🏒 Trénink se z paměti záměrně **nečtou**: plán a skutečný průběh jdou i po tréninku upravit z jiného zařízení.
**Nález při kontrole (bez opravy, podklad pro D3 / D4):** v kódu není smyčka ani zápis ve smyčce, které by čtení nafukovaly. Čtení tvoří hlavně spuštění po pauze > 30 min (všechny poslouchané kolekce), nové zařízení nebo vyčištěná paměť prohlížeče (archiv událostí, zápasů a docházky celý ze serveru), stažení zálohy a rostoucí kolekce bez okna (`charges`, `cash`, `evcash`, `evprice`, `attnote`, `evpub`, `lineuppub`). Okno docházky platí jen při 🔒 minimální verzi ≥ 22.9, jinak se čte celá `attendance`.
**Beze změny:** živý zápis, střely, góly, časomíra, pokladna, docházka, databáze a pravidla.
**Ověřeno:** `npm test`, `npm run smoke`.

## v22.51 (4. 11. 2026) – 🔔 Push notifikace (zrušení / změna času, uzávěrka bez odpovědi) + ⛔ STOP
> **Nasazení – kanál 🧪 BETA:** commit „v22.51“ do větve **`beta`**. ⚠️ **firestore.rules změněno – schválit a publikovat ručně** (`settings/notif`, kolekce `devices`; kolekce `pushLog` bez pravidla). **Cloud Functions se nasazují ručně** (`docs/notifikace-nasazeni.md`); bez toho a bez zapnutí v ⚙️ → 🔔 se nic neděje (výchozí stav VYPNUTO). Cache `hokej-beta-v156`. 🔒 Vyžadovat verzi: ne. Test: kap. 52.

**Přidáno** (zadání uživatele 4. 11. 2026: notifikace jen zrušení / změna času a uzávěrka bez odpovědi hodinu předem; STOP tlačítko)
- **Cloud Functions** (`functions/`, Node 22, Firebase Functions v2, oblast `europe-west1`, `maxInstances: 1`): `notifyEventChange`, `notifyMatchChange` (změna dokumentu události / zápasu) a `notifyDeadlines` (plánovač každých 15 min + nočně úklid `pushLog`). Logika `logic.js` (čistá) a `core.js` (rozhodování nad rozhraním úložiště / odesílání), `store.js` (Firestore + FCM přes Admin SDK).
- **Příjemci:** zrušení / změna času jen přihlášeným (Jdu / Nejsem jistý) na události do 30 dní; uzávěrka jen těm, kdo neodpověděli (hráčka, jinak člen týmu).
- **⛔ STOP:** ⚙️ → 🔔 Notifikace (manager, vývojář): červené tlačítko vypne vše jedním klepnutím (`settings/notif.on = false`); zapnutí druhým klepnutím. Chybějící dokument = vypnuto.
- **Pojistky:** živý zápis zápasu nic nečte, denní strop 200, hodinový limit 3 na zařízení (4. souhrn), dedupe `pushLog`, mazání neplatných tokenů, odhlášení smaže zařízení.
- **Aplikace:** `domain/notif.js`, `data/notif-api.js` (messaging SDK se načte až při zapnutí zařízení; tichá obnova nejvýš 1× týdně), `views/notif-view.js`; `sw.js` dostal obsluhu `push`.
- Nápověda doplněna, `docs/notifikace-nasazeni.md` (kroky, vypnutí, náklady).
**Beze změny:** živý zápis, střely, góly, časomíra, pokladna, docházka.
**Ověřeno:** `npm test`, `npm run smoke`, `node --check functions/*.js`.

## v22.50 (4. 11. 2026) – 📅 Export událostí do kalendáře (.ics)
> **Nasazení – kanál 🧪 BETA:** commit „v22.50“ do větve **`beta`**. firestore.rules beze změny, data beze změny (nic se nezapisuje, soubor vzniká v zařízení). Cache `hokej-beta-v155`. 🔒 Vyžadovat verzi: ne. Test: kap. 51. Bez dalších nákladů (žádný server).

**Přidáno** (zadání uživatele 4. 11. 2026: kalendář k uživatelům, soukromě, jen název a čas)
- **📅 Do kalendáře** v detailu události (ℹ️ Podrobnosti) a **📅 Moje události do kalendáře (N)** pod seznamem Nadcházejících: stáhne se soubor `.ics` (události od dneška, na které je člen „Jdu“ nebo „Nejsem jistý“).
- **Obsah:** jen název a čas (trénink začátek a konec, zápas začátek + 90 min), řádek „Sraz HH:MM“, `CLASS:PRIVATE`, připomínky 24 h a 2 h předem. Místo, poznámky, jména a důvody zrušení v souboru nejsou.
- **Aktualizace:** stálé UID `id@hockeycoach`, `SEQUENCE` roste s každým exportem → opětovné otevření souboru událost přepíše; zrušená má `STATUS:CANCELLED` a „ZRUŠENO –“ v názvu. Čas je přepočtený z pražského času na UTC (bez VTIMEZONE, funguje v Outlooku M365, Google i Apple).
- Nové `domain/ical.js` (čisté funkce, 14 testů v `tests/ical.test.js`), `views/calendar-export.js`; nápověda doplněna.
**Příprava dalších kroků:** stejný generátor použije později automatický odběr kalendáře (ICS feed) a push notifikace – vyžadují plán Blaze a nová pravidla, nejdřív se schválí (viz `docs/plan.md`, kap. N).
**Beze změny:** živý zápis, střely, góly, časomíra, pokladna, docházka, databáze a pravidla.
**Kouřový test opraven:** záložky ve vzhledu Čistý jsou v dolní liště `#tabbar`, test hledal jen `#nav` a od v22.47 klepal naprázdno (procházel kolem 20 obrazovek). Selektory doplněny o `#tabbar`, test teď projde 25 – 83 obrazovek na roli (včetně Událostí a detailu) a hlídá i 📅 tlačítka.
**Ověřeno:** `npm test` 585 zelené, `npm run smoke` všechny role bez chyb.

## v22.49 (4. 11. 2026) – ✍️ Ruční zadání času ve stopkách
> **Nasazení – kanál 🧪 BETA:** commit „v22.49“ do větve **`beta`**. firestore.rules beze změny, data beze změny (stejný tvar `trms`). Cache `hokej-beta-v154`. 🔒 Vyžadovat verzi: ne. Test: kap. 50.

**Přidáno** (zadání uživatele 4. 11. 2026): v okně ⏲ Stopek u měření času třetí režim **✍️ Ručně** – hotový čas se napíše do pole u jména (např. 16,71) a ✓ zapíše jako pokus. Slouží ke vstupnímu měření (časy z loňska zapsané k tréninku na začátku sezony); Statistiky ukážou ▲ / ▼ zlepšení proti němu.
**Beze změny:** stopky klepnutím, 🏃 štafeta, živý zápis, pokladna.
**Ověřeno:** `npm test` 571 zelené.

## v22.48 (4. 11. 2026) – (C) u kapitánky, spravedlivé nálepky, zaoblené odpovědi, 📣 zpráva od trenéra
> **Nasazení – kanál 🧪 BETA:** commit „v22.48“ do větve **`beta`**. **firestore.rules: PUBLIKOVAT RUČNĚ** (schváleno uživatelem 4. 11. 2026; nová kolekce `coachmsg`, dokument `current`) – bez publikace zprávu nejde uložit, zbytek běží. Data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v153`). 🔒 Vyžadovat verzi: ne. Test: kap. 49.

**Změněno / přidáno** (zadání uživatele 4. 11. 2026)
- **(C):** kapitánka má za přezdívkou „ (C)“ ve všech zobrazeních jména (`capName`, `pn`, `nm`). Záměrně bez (C): export CSV, poznámky auditu a texty ukládané do databáze (⚠️ SAHÁ NA PLATBY: `views/money.js` jen `cap:false` u tří volání `nm`, logika plateb beze změny).
- **Nálepky:** `packStickers` – vejdou se dva řádky podle priority, co se nevejde, se skryje; zkrátí se jen první příliš dlouhá. `orderMottos` střídá autory po kolech, zvýhodněna je jen kapitánka.
- **Odpovědi na událost:** zvolená odpověď má zaoblení jako nálepka (pravoúhlý levý spodní roh), i ve vzhledu Čistý.
- **📣 Zpráva od trenéra:** manager, trenér, asistent zadají (podpis automaticky); okno při startu (do 30 s od spuštění) jednou na zařízení, potom sbalená karta úplně dole v Domů. Nové `domain/coach-msg.js`, `views/coach-msg-view.js`; kolekce `coachmsg` mimo zálohu.
- **firestore.rules:** `coachmsg/{id}` – čte člen týmu, zapisuje isStaff jen `current` s kontrolou tvaru (`cmsgOk`).

**Beze změny:** živý zápis, střely, góly, časomíra, logika pokladny.
**Ověřeno:** `npm test` 571 + nové testy zelené, `npm run smoke` všechny role bez chyb.

## v22.47 (4. 11. 2026) – Čitelné nálepky ve dvou řádcích, kapitánka, Čistý jako výchozí vzhled
> **Nasazení – kanál 🧪 BETA:** commit „v22.47“ do větve **`beta`**. firestore.rules beze změny (kapitánka = pole `cap` v `players`, zapisuje ho trenér stávajícím právem), data: nové volitelné pole `cap`. Cache `hokej-beta-v152`. 🔒 Vyžadovat verzi: ne.

**Změněno / přidáno** (zadání uživatele 4. 11. 2026)
- **Nálepky čitelné** ve světlém i tmavém režimu (barva akcentu + barva textu na akcentu, dřív bílý text na bílém).
- **Dva řádky nálepek:** na kartě Příští zápas je místo pro dva řádky, vejde se tolik mott, kolik dovolí délka textů (nálepky mají stejnou výšku, delší text se zkrátí „…“). Pořadí je náhodné a platí do zavření aplikace.
- **© Kapitánka:** v ✏️ Upravit hráče (manager, trenér) přepínač „Kapitánka“ (pole `cap`). **Nejnovější motto kapitánky je vždy první**, zlatá nálepka s ©; změní-li ho (přidá nové), hned je vidět.
- **🎨 Vzhled:** pořadí Čistý (výchozí), Aréna, Ledová aréna, Klasický (poslední). Kdo si vzhled ještě nezvolil, dostane Čistý; uložená volba zůstává.

## v22.46 (4. 11. 2026) – Motto jako nálepka s číslem hráčky
> **Nasazení – kanál 🧪 BETA:** commit „v22.46“ do větve **`beta`**. firestore.rules beze změny proti v22.45 (publikovat jen pokud ještě nejsou), data beze změny. Cache `hokej-beta-v151`. 🔒 Vyžadovat verzi: ne.

**Změněno:** motto na kartě 🆚 Příští zápas má místo jména před textem **„#číslo hráčky:“** a vzhled **nálepky** (zaoblený štítek v barvě akcentu, lehce nakloněný). Bez čísla dresu (členové týmu) se zobrazí jméno. Nové `mottoTag` v `domain/mottos.js`.

## v22.45 (4. 11. 2026) – 💬 Banka mott a pokřiků u příštího zápasu
> **Nasazení – kanál 🧪 BETA:** commit „v22.45“ do větve **`beta`**. **firestore.rules: PUBLIKOVAT RUČNĚ** (schváleno uživatelem 4. 11. 2026; nová kolekce `mottos`, rozšířené `joinreq` o volitelné `motto`) – bez publikace motta nejdou uložit (karta zůstane bez motta, zbytek běží). Data beze změny (jen přibývá nová kolekce). V betě Načíst novou verzi (cache `hokej-beta-v150`). 🔒 Vyžadovat verzi: ne. Test: kap. 48.

**Přidáno** (zadání uživatele 4. 11. 2026)
- **💬 Motta a pokřiky:** kolekce `mottos/{id}` = `{t, mid, by, at, off?}` (do 80 znaků, nejvýš 5 na osobu). Na kartě **🆚 Příští zápas** se pod sérií ukáže **náhodné motto** s podpisem autora (vybere se jednou za spuštění, při skrytí nebo smazání se vylosuje jiné). Bez mott se nic neukazuje.
- **⚙️ → 💬 Motta a pokřiky:** vlastní motta (přidat, smazat); trenér a asistent navíc **moderace** (🙈 Skrýt / 👁 Zobrazit, smazat druhým klepnutím).
- **✋ Žádost o přijetí:** nepovinné pole „Moje motto nebo pokřik“; při přijetí se založí první motto nové členky / člena (jedna dávka s účtem).
- Nové `domain/mottos.js` (`mottoCheck`, `mottoDoc`, `pickMotto`, `shownMottos`, `mineMottos`, `mottoBy`), `views/motto-view.js`; testy `tests/mottos.test.js` a rozšíření `join-requests.test.js`.
- **firestore.rules:** `mottos` – čte člen týmu (ne host); zakládá vlastník (`mid` = jeho pid / tid, `by` = jeho e-mail) a manager; autor upravuje a maže své (dokud je trenér neskryl); trenér jen mění `off` a maže. `joinreq` smí navíc volitelné `motto` (≤ 80). Počet 5 na osobu hlídá jen aplikace.
- Motta nejsou v záloze (💾); čtení: jednou kolekce při spuštění a změny (desítky dokumentů).

## v22.44 (4. 11. 2026) – Příští zápas se sérií a odpočtem, dresy a kalendář ve vzhledu Čistý, odpočet přihlášení, písmo STŘELY
> **Nasazení – kanál 🧪 BETA:** commit „v22.44“ do větve **`beta`**. firestore.rules beze změny, data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v149`). 🔒 Vyžadovat verzi: ne. Test: kap. 47.

**Změněno** (zadání uživatele 4. 11. 2026)
- **🏠 Příští zápas:** v nadpisu datum a zápas (pořadí názvů podle doma / venku), pod ním „Za N dní“ / „Zítra“ a při méně než 24 hodinách do začátku **živý odpočet HH:MM:SS**; **série se soupeřem v sezóně** (V · R · P z odehraných zápasů, `seriesVs`); místo a čas se nezobrazují; bez zápasu se nezobrazí nic. Výpočty `matchCountdown`, `seriesVs` (`domain/home-summary.js`).
- **⏳ Odpočet do uzávěrky přihlášení** v kartě události (Domů, Události) i v Podrobnostech detailu: „zbývá 1 den 5 h“, tiká sám bez překreslení a bez čtení databáze. Nové `domain/countdown.js`, `views/countdown-tick.js`.
- **🎽 Dresy ve vzhledu Čistý** (opraveno): zvolený dres v řádku hráčky i štítky dresů mají přechod v barvě dresu a čitelný text ve světlém i tmavém režimu (dřív zmizelo pozadí a zůstal bílý text).
- **📅 Kalendář ve vzhledu Čistý:** moderní vzhled ve značce (písmo, zaoblené dny, dnešek a vybraný den v barvě akcentu); **dny, kdy jsem přihlášená „Jdu“, mají zelený přechod** (v ostatních vzhledech jednodušší zelené podbarvení). **Události pod kalendářem** jsou od dneška dál vzestupně, dřívější dny měsíce pod nimi (`sortCal`).
- **STŘELY v záhlaví:** písmo **Russo One** (SIL OFL, `styles/fonts/OFL-russo-one.txt`) ve šikmém řezu – nejblíž písmu loga HC Střelci s českými znaky.

**Návrh (nezapsáno, čeká na souhlas):** `docs/navrhy-v22.44.md` – A banka mott a pokřiků hráček (nová kolekce + pravidla), B synchronizace kalendáře (.ics, předplatné).

**Beze změny:** živý zápis, střely, góly, časomíra, pokladna, data, pravidla Firestore, ostatní vzhledy (kromě zeleného dne v kalendáři a odpočtu přihlášení).

**Ověřeno:** `npm test` (546 ✓, nové testy odpočtů, série, řazení kalendáře), `npm run smoke`, vizuální kontrola dresů, kalendáře, karty zápasu a záhlaví ve světlém i tmavém režimu.

## v22.43 (4. 11. 2026) – Domů: příští zápas jako připomínka, hodnocení tréninku zavřené, přechodové podbarvení stavu
> **Nasazení – kanál 🧪 BETA:** commit „v22.43“ do větve **`beta`**. firestore.rules beze změny, data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v148`). 🔒 Vyžadovat verzi: ne. Test: kap. 46.

**Změněno** (zadání uživatele 4. 11. 2026)
- **🏠 Domů – 🆚 Příští zápas je jen připomínka** (psychologický moment pro tréninky): velký odpočet („Za 9 dní“, „Zítra“, „Dnes v 18:00“), soupeř (doma / venku podle pořadí názvů), den, 🕔 čas, ⏰ sraz a 📍 místo. Bez tlačítek přihlášení; klepnutí otevře událost (← Domů vrátí). Při běžícím zápase zůstává karta 🔴 (živý zápis / 👁 náhled) a připomínka ukazuje další zápas. Výpočet odpočtu: `matchCountdown` v `domain/home-summary.js`.
- **📅 Příštích 7 dní** ukazuje zase **tréninky i zápasy** jako běžné karty s ✅ ❌ ❓ (dřívější „bez zápasů“ zrušeno); počet ❔ bez odpovědi zahrnuje i zápasy.
- **⭐ Hodnocení hráček** v kartě plánu tréninku je **výchozně vždy zavřené** (dřív bylo u dnešního a proběhlého tréninku rozbalené). Rozbalení si pamatuje do zavření aplikace; `evalCardHtml` už nepřebírá datum tréninku.
- **Vzhled Čistý – podbarvení stavu přihlášení je plynulý přechod**: u pruhu nejsytější, doprava se vytrácí do barvy karty; stejně v záhlaví karty (zápas má záhlaví v barvě akcentu jako dřív). Test `clean-skin` povoluje přechod jen u karty události (`.evi`, `--evc`), jinde zůstává zakázán.

**Beze změny:** živý zápis, střely, góly, časomíra, živý trénink, pokladna, data, pravidla Firestore, ostatní vzhledy.

**Ověřeno:** `npm test` (542 ✓, nový test `matchCountdown`), `npm run smoke`.

## v22.42.1 (4. 11. 2026) – Oficiální logo v záhlaví (vzhled Čistý)
> **Nasazení – kanál 🧪 BETA:** commit „v22.42.1“ do větve **`beta`**. firestore.rules beze změny, data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v147`). 🔒 Vyžadovat verzi: ne. Test: kap. 45, bod 6.

**Změněno** (zadání uživatele 4. 11. 2026)
- Záhlaví vzhledu Čistý ukazuje **oficiální logo týmu** (`logo-strely.png`, dodané logo bez bílého pozadí, 144 × 144 px) místo zjednodušené kresby; vedle něj zůstává nápis **STŘELY**. Soubor je v offline cache (`sw.js`). Ostatní vzhledy logo nepoužívají.

**Beze změny:** veškerá funkčnost, vzhledy, data, pravidla; ikona aplikace na ploše telefonu (`icon-192.png`, `icon-512.png`).

**Ověřeno:** `npm test`, `npm run smoke`, kontrola loga na tmavě modrém i bílém podkladu.

## v22.42 (4. 11. 2026) – Vzhled Čistý: zápasy, zaoblení, jemnější pruh stavu
> **Nasazení – kanál 🧪 BETA:** commit „v22.42“ do větve **`beta`**. firestore.rules beze změny, data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v146`). 🔒 Vyžadovat verzi: ne. Test: kap. 45.

**Změněno** (zadání uživatele 4. 11. 2026, jen vzhled Čistý)
- **Zápasy zvýrazněné** proti ostatním událostem: záhlaví karty zápasu je v barvě akcentu (modrá / ve tmavém zlatá) s velkým nadpisem; tréninky a další události mají neutrální záhlaví. Karta nese atribut `data-ety` (`views/event-core.js`).
- **Lehké zaoblení** (6 px) karet, tlačítek, polí a chipů, štítky 4 px, okna se zaoblenými horními rohy (proměnné `--rd`, `--rs` v `styles/clean.css`).
- **Pruh stavu** na kartě události je **užší (5 px) a bez textu**; stav navíc dává celé kartě jemný nádech barvy (zelená Jdu, žlutá Nejsem jistý, červená Nejdu, šedá bez odpovědi / uzavřeno / zrušeno) a záhlaví mírně barvu stavu. Atribut s textem stavu (`data-evt`) z karty zmizel.

**Beze změny:** veškerá funkčnost a ovládání, ostatní vzhledy, menu dole jen s ikonami, živý zápis a trénink, data, pravidla.

**Ověřeno:** `npm test`, `npm run smoke`, vizuální kontrola karet (zápas, trénink, stavy) ve světlém i tmavém režimu na šířce telefonu.

## v22.41.1 (4. 11. 2026) – Oprava: „Načítám pokladnu…“ už nezůstane viset
> **Nasazení – kanál 🧪 BETA:** commit „v22.41.1“ do větve **`beta`**. firestore.rules beze změny, data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v145`). 🔒 Vyžadovat verzi: ne. Test: kap. 44, bod 6.

**Opraveno** (nález uživatele 4. 11. 2026)
- Moje platby, Platby a pokladna u události (📉 pokladna na vyžádání) zůstaly po otevření na „⏳ Načítám pokladnu…“, dokud uživatel nepřepnul záložku. Příčina: po načtení obou kolekcí se obrazovka překreslila o krok dřív, než se stav pokladny přepnul na „načteno“. Překreslení teď běží až poté (`src/main.js`, `moneyFull`); načítání, čtení z databáze ani data se nemění.

**Beze změny:** vše ostatní (jen pořadí kroků po načtení), ⚠️ SAHÁ NA PLATBY jen zobrazením načítání – výpočty a zápisy plateb beze změny.

**Ověřeno:** `npm test`, `npm run smoke`; ruční test v betě (Moje platby a Team → Pokladna po čerstvém spuštění).

## v22.41 (4. 11. 2026) – Menu dole jen s ikonami (vzhled Čistý)
> **Nasazení – kanál 🧪 BETA:** commit „v22.41“ do větve **`beta`**. firestore.rules beze změny, data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v144`). 🔒 Vyžadovat verzi: ne. Test: kap. 44.

**Změněno** (zadání uživatele 4. 11. 2026)
- Ve vzhledu **Čistý** jsou záložky v **dolní liště** a **jen jako obrysové ikony** (Domů, Události, Team, Statistiky, Soupeři, Moje platby); zvolená záložka má ikonu v barvě akcentu a linku nahoře. Text záložek zůstává pro čtečky obrazovky (`title`, `aria-label`).
- Pruhy staré verze, náhledu role a bety zůstávají nahoře. Změna vzhledu v ⚙️ přesune záložky hned (událost `hk-skin`, `core/skin.js` → `views/shell.js`).
- Ostatní vzhledy (Klasický, 🏟 Aréna, ❄️ Ledová aréna) mají záložky nahoře jako dřív; ikony i dolní lišta se v nich nezobrazují.

**Beze změny:** veškerá funkčnost a ovládání (jen jiné umístění a podoba záložek), živý zápis a trénink (překryvná obrazovka je nad lištou), data, pravidla.

**Ověřeno:** `npm test`, `npm run smoke`, vizuální kontrola lišty ve světlém i tmavém režimu na šířce telefonu.

## v22.40 (4. 11. 2026) – Vzhled Čistý
> **Nasazení – kanál 🧪 BETA:** commit „v22.40“ do větve **`beta`**. firestore.rules beze změny, data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v143`). 🔒 Vyžadovat verzi: ne. Test: kap. 43.

**Přidáno** (zadání uživatele 4. 11. 2026 – „méně AI vzhledu“, čistší, barva jen jako stav)
- **Čistý** v ⚙️ → 👤 Účet → 🎨 Vzhled → Grafika (`styles/clean.css`, `src/core/skin.js`): plochý styl bez přechodů, záře a stínů, ostré hrany (2 px), jedna neutrální základna a jeden akcent (světlý režim týmová tmavě modrá, tmavý týmová zlatá). Staví na Klasickém (rozměry a rozložení z `main.css`), režim Podle telefonu / Světlý / Tmavý funguje jako u ostatních vzhledů. Písmo nadpisů a záložek Barlow Condensed (už v aplikaci).
- **Pruh stavu na kartě události** (Domů i Události): levý okraj s ostrou hranou, barva = stav přihlášeného účtu (zelená Jdu, žlutá Nejsem jistý, červená Nejdu, šedá Bez odpovědi, světle šedá Uzavřeno / Zrušeno) a nenápadný svislý text stavu. Čistá funkce `cardState` v `domain/event-helpers.js`, karta (`views/event-core.js`) jen přidá atributy `data-evk` a `data-evt`; ostatní vzhledy je nepoužívají. Zvolená odpověď v rychlých tlačítkách je obrysem v barvě stavu, ne plnou výplní.
- **Černobílé ikony** (`core/emoji-clean.js`): ve vzhledu Čistý se emoji v textech zešedí (obalí se `<span class="em">`), ✅ ❌ ❓ se zobrazí jako ✓ ✕ ?. Text, tlačítka a data se nemění (`textContent` zůstává, ikona nezachytává klepnutí); mimo vzhled Čistý modul nic nedělá.
- **Záhlaví se značkou týmu** (`index.html`): zjednodušené logo (kruh, zkřížené hole, puk – jednobarevné SVG) a nápis **STŘELY**; ostatní vzhledy ukazují původní „🏒 HockeyCoach“. Verze zůstává vedle značky.
- `styles/clean.css` v offline cache (`sw.js`), nápověda ⚙️ (`views/help.js`), testy `tests/clean-skin.test.js`.

**Beze změny:** veškerá funkčnost a ovládání (střely, góly, časomíra, trénink, pokladna), barvy formací a živého zápisu, vzhledy Klasický, 🏟 Aréna a ❄️ Ledová aréna; odpočet přihlášení na kartě (zatím bez změny, čeká na rozhodnutí).

**Ověřeno:** `npm test`, `npm run smoke`, vizuální kontrola karet, záhlaví a tlačítek ve světlém i tmavém režimu na šířce telefonu.

## v22.39 (4. 11. 2026) – ❄️ Vzhled Ledová aréna
> **Nasazení – kanál 🧪 BETA:** commit „v22.39“ do větve **`beta`**. firestore.rules beze změny, data beze změny. V betě Načíst novou verzi (cache `hokej-beta-v142`). 🔒 Vyžadovat verzi: ne. Test: kap. 42.

**Přidáno** (zadání uživatele 4. 11. 2026 – vybraná varianta náhledu „Ledová aréna“, jen styl zobrazení)
- **❄️ Ledová aréna** v ⚙️ → 👤 Účet → 🎨 Vzhled → Grafika (`src/core/skin.js`, nový `styles/led.css`): tmavě modrá plocha s reflektorem nahoře, ledově modrý akcent, karty bez rámečků, štítky jako pilulky, záhlaví splývá s plochou s ledovou linkou. Staví na 🏟 Aréně (`data-skin="arena"` + `data-led`), proto písmo, rozměry a rozložení zůstávají stejné. Výchozí tmavý režim i při „Podle telefonu“, světlý při ☀ Světlý.
- První nastavení bez probliknutí v `index.html`, `styles/led.css` v offline cache (`sw.js`), nápověda ⚙️ (`views/help.js`).

**Beze změny:** veškerá funkčnost a ovládání (žádná změna JavaScriptu mimo přepínač vzhledu), vzhledy Klasický a 🏟 Aréna, živý zápis, trénink, pokladna.

**Ověřeno:** `npm test` (534 testů), `npm run smoke` bez chyb, vizuální kontrola Ledové arény (tmavá i světlá) na šířce telefonu.

## v22.38 (4. 11. 2026) – 🎯 Trestné střílení, krosček, ⏱ ukotvený odpočet tréninku
> **Nasazení – kanál 🧪 BETA:** commit „v22.38“ do větve **`beta`**. firestore.rules beze změny. **Data:** nové volitelné pole události zápasu `ps: true` (a u trestného střílení soupeře `pf` = naše faulující hráčka) v existujícím poli `events` – pravidla události nekontrolují; stabilní verze ukáže proměněné trestné střílení jako běžný gól (skóre i statistiky sedí, situace „5 na 5“) a neproměněné jako střelu. V betě Načíst novou verzi (cache `hokej-beta-v141`). 🔒 Vyžadovat verzi: ne. Test: kap. 41.

**Přidáno** (zadání uživatele 3. 11. 2026)
- **🎯 Trestné střílení** (`domain/penalty-shot.js` – `psEvent`, `isPS`, `psText`): zvláštní událost s `ps: true`. Proměněné = gól `k: "G"`, `sit: "PS"` (SIT „Trestné střílení“) – počítá se do skóre, gólů a střel střelkyně, bez asistencí a bez +/- (`on: []`), u soupeře gól brankářce; neproměněné = `k: "S"` (střela / zákrok brankářky). Trest se nezapisuje (trestné střílení ho nahrazuje) a gól z trestného střílení neukončí probíhající trest (IIHF).
- Živý zápis (`views/live-quick.js`): 🚫 Trest → kdo faulovala → **🎯 Trestné střílení** (místo délky) → faulovala soupeřka: kdo z našich střílí (nejdřív hráčky na ledě, pak ostatní nominované bruslařky) / faulovala naše: střílí soupeř na brankářku v bráně → **🥅 Gól** / neproměněno. ↩ Zpět vrací „Trestné střílení“.
- ✏️ Opravy zápisu (`views/editor.js`): **+ 🎯 Trestné střílení**, úprava (tým, střelkyně / brankářka, výsledek); neproměněné je v seznamu i bez „Zobrazit střely“.
- Průběh (živý zápis, 👁 náhled, karta zápasu, zápis utkání – i neproměněné v „Průběh (góly a tresty)“), 📤 souhrn „(trestné střílení)“ u gólu.
- **Krosček** v důvodech trestu (`config/constants.js` `REA`) – živý zápis, okno trestu i opravy zápisu. Délky trestů podle IIHF beze změny (krosček = 2 min, případně 5 + do konce).

**Změněno**
- **⏱ Živý trénink:** odpočet cvičení je menší (48 px, v Aréně 54 px) a je součástí přilepeného záhlaví vedle bloku a „do konce bloku“ spolu s pruhem průběhu – zůstává vidět při posouvání. 🔒 zámek dotyku a „✅ Plán skončil“ beze změny (`views/trlive-view.js`, `styles/arena.css`).
- Výběr situace běžného gólu (okno gólu, opravy zápisu) nabízí jen 5 na 5 / přesilovku / oslabení (`GSIT`).

**Beze změny:** střely, góly, tresty a jejich délky, ukončení trestu gólem, střídání, časomíra, buly, ↩ Zpět ostatních kroků; statistiky (`playerStats` beze změny – trestné střílení je gól / střela), zápasy bez trestného střílení (`tests/d1-baseline.test.js` beze změny); odpočet a upozornění živého tréninku (jen přesun a velikost).

**📉 Čtení databáze** (analýza, bez změny kódu): zbývající rostoucí kolekce poslouchané celé realizačním týmem – `evpub`, `lineuppub`, `evcash`, `attnote`, `drills` – návrh D4 v `docs/plan.md`, rozhodnout podle čísel z ⚙️ → 💾 Data → 📉.

**Ověřeno:** `npm test` (534 testů, nově `tests/penalty-shot.test.js` – událost, statistiky hráček a brankářek, text, krosček), `npm run smoke` bez chyb pro všechny role (nově 🎯 trestné střílení v živém zápisu: gól s `ps` bez trestu; odpočet živého tréninku v přilepeném záhlaví).

## v22.37 (3. 11. 2026) – ⚪ Buly a ⏸ přerušení hry, 📉 starší zápasy z paměti zařízení
> **Nasazení – kanál 🧪 BETA:** commit „v22.37“ do větve **`beta`**. firestore.rules beze změny (čtení zápasů dotazem povoluje stávající `isTeam()`). **Data:** nové záznamy v existujícím poli zápasu `log` (`ty: "fo"` / `"stop"`) – bez nového pole, pravidla `log` nekontrolují, stabilní verze je ignoruje (zobrazí jako „↩ Návrat z trestu: ?“ v kompletním vývoji – kosmetické, jen u zápasů zapsaných v betě). V betě Načíst novou verzi (cache `hokej-beta-v140`). 🔒 Vyžadovat verzi: ne. Test: kap. 40.

**Přidáno** (zadání uživatele 3. 11. 2026)
- **▶ Buly náš tým / soupeř** místo ▶ Start (`views/live-view.js`, `live-events.js`; `doFaceoff` v `domain/live-engine.js`): stojící čas = dvě tlačítka podle vítěze vhazování (název týmu z `TEAM_NAME`); klepnutí spustí čas a zapíše `{ty: "fo", team, per, at}` do `m.log`. Krok ↩ Zpět smaže jen záznam buly, čas běží dál.
- **⏸ Přerušit** zapíše přerušení hry `{ty: "stop", per, at}` (`doStop`). Odchod ze živého zápisu a konec třetiny přerušení nezapisují (nejde o přerušení hry).
- **Statistika buly a přerušení** (`domain/game-flow.js` – `flowStats`, `flowTotals`): v liště živého zápisu „buly X:Y“; v zápisu utkání u skóre buly s procentem a počet přerušení, v souhrnu po třetinách sloupce Buly a Přerušení; v kompletním vývoji „⚪ Buly – vyhrál …“ a „⏸ Přerušení hry“ (čip Buly a přerušení ve vývoji, CSV typ Buly / Přerušení); v 📤 souhrnu ke sdílení ⚪ Buly; ve Statistikách → Tým sloupce Buly a % buly (jen zápasy se zapsanými buly, Ø přerušení na zápas). Zápasy bez buly beze změny.
- **📉 Starší zápasy z paměti zařízení** (`domain/data-window.js` – `WIN.matches`, `data/storage.js`): `matches` v okně poslechu jako události (realizační tým 45 dní zpět, hráčka 8 dní zpět a 15 dopředu); starší zápasy z paměti zařízení, ze serveru jednou na zařízení a pak týdně pás 60 dní před oknem. Ve Statistikách řádek „📱 Starší zápasy (N) z paměti zařízení · ověřeno …“ a **🔄 Aktualizovat zápasy** (`HK.archRefresh("matches")`, stojí čtení = počet starších zápasů). Úspora: při každém spuštění po pauze se nečtou odehrané zápasy (každý zápas = 1 čtení na zařízení).

**Opraveno**
- Zápis, oprava nebo smazání dokumentu mimo živé okno (starší událost, nově i zápas) se hned projeví v zařízení – archiv se znovu vezme z paměti zařízení (`archTouch`), dřív mohla další změna okna vrátit starou kopii až do nového spuštění.

**Beze změny:** střely, góly, tresty, střídání, časomíra (běh a posun času), ↩ Zpět ostatních kroků, uzavření zápasu, pokladna; výstup Statistik a zápisu utkání u zápasů bez buly (`tests/d1-baseline.test.js` beze změny).

**Ověřeno:** `npm test` (529 testů, nově `tests/game-flow.test.js` – buly, přerušení, ↩ Zpět, pořadí ve vývoji a na hranici třetin, souhrny, 📤 souhrn), `npm run smoke` bez chyb pro všechny role (nově 🔴 živý zápis: ▶ Buly soupeř → čas běží a zápis buly, ⏸ Přerušit → zápis přerušení; hráčka vidí starší zápas z paměti).

## v22.36 (3. 11. 2026) – 🎨 Přepínatelná grafika „Aréna“
> **Nasazení – kanál 🧪 BETA:** commit „v22.36“ do větve **`beta`**. firestore.rules ani data beze změny (volba vzhledu jen v `localStorage` zařízení – nové klíče `hk-skin`, `hk-mode`). V betě Načíst novou verzi (cache `hokej-beta-v139`). 🔒 Vyžadovat verzi: ne. Test: kap. 39.

**Přidáno** (zadání uživatele 3. 11. 2026 – moderní, přehledný vzhled s prvky hokeje, funkce beze změny)
- **🎨 Vzhled** v ⚙️ → 👤 Účet (všechny role, `src/core/skin.js`): Grafika **Klasický / 🏟 Aréna**, Režim **Podle telefonu / ☀ Světlý / 🌙 Tmavý** (režim platí i pro klasický vzhled). Změna hned, bez načtení stránky; první nastavení už v `index.html` (bez probliknutí). Výchozí zůstává Klasický.
- **🏟 Aréna** (`styles/arena.css`, platí jen při `data-skin="arena"`): záhlaví jako tmavá tabule nad ledem s čarami kluziště (modrá – červená – modrá), stejný motiv u zvolené záložky; nadpisy, záložky a čísla (skóre, časomíra, odpočet tréninku, statistiky) písmem Barlow Condensed (`styles/fonts/`, licence SIL OFL, latinka i čeština, offline přes cache); karty se zaoblením mantinelu, modální okna jako spodní list s úchytem; štítky čitelné i v tmavém režimu. Barvy: kontrast textu proti pozadí ≥ 5,9 : 1 ve světlém i tmavém režimu; bílý text na barevných tlačítkách a pruzích se v tmavém režimu mění na tmavý (`--ink`).
- Rozměry, rozložení a ovládání zůstávají z `styles/main.css` (užší písmo záložek šetří místo – „Moje platby“ se vejde na šířku telefonu).

**Beze změny:** všechny funkce a obrazovky, barvy pětek L1–L4, hřiště živého zápisu, data, pravidla; živý zápis, střely, góly, časomíra, pokladna.

**Ověřeno:** `npm test`, `npm run smoke` bez chyb pro všechny role; náhled Arény ve světlém i tmavém režimu (šířka 390 px).

## v22.35 (1. 11. 2026) – ✏️ Skutečný průběh tréninku a pravidla
> **Nasazení – kanál 🧪 BETA:** commit „v22.35“ do větve **`beta`**. **firestore.rules: PUBLIKOVAT RUČNĚ** (Firebase Console → Firestore → Rules → Publish; schváleno uživatelem 1. 11. 2026) – nová kolekce `tract`, zpřísněné `budgetKeep` a `treval`. Stabilní verze pravidla snese (`tract` nepoužívá, hodnocení čte jen realizační tým, revize rozpočtu jen přidává). Do publikace se průběh neuloží (⚠️ hláška u ⏹ Konec / 💾) a statistiky počítají s plánem. V betě Načíst novou verzi (cache `hokej-beta-v138`). 🔒 Vyžadovat verzi: ne. Test: kap. 38.

**Přidáno** (návrh A – schváleno 1. 11. 2026 podle doporučení)
- **✏️ Skutečný průběh** `tract/{eid}` = `{v, blocks: [{id, dur, skip}], src, by, at}` (`domain/training-actual.js`, `views/tract-view.js`): při ⏹ Konec živého tréninku se zapíše automaticky (`tractFromLive`: zkrácené / vypuštěné bloky z úprav průběhu, rozběhnutý blok do konce hodin, nezačaté vypuštěné) – samostatný zápis, chyba nezastaví konec hodin. V kartě plánu dnešního / proběhlého tréninku řádek „skutečně N min z M“ a **✏️ Upravit** (délky −/+, ⏭ vypustit, ↺ podle plánu, 💾 Uložit průběh) pro toho, kdo smí upravovat plán. „↺ Spustit znovu“ záznam nemaže (přepíše ho až další ⏹ Konec).
- **Statistiky podle skutečnosti** (`actualPlan`): 📈 Statistiky → 🏒 Trénink (i hráčka v Můj trénink) a 📊 Pokrytí dovedností počítají minuty z plánu upraveného skutečným průběhem; ⧉ kopie, ✨ příprava a 📑 šablony berou dál plán (záměr). Bez záznamu (starší tréninky) beze změny.
- 📉 Čtení: +1 dokument na trénink v období při otevření 📈 přehledu a 📊 pokrytí, +1 při otevření detailu dnešního / proběhlého tréninku (jen realizační tým); žádný trvalý poslech. Záloha JSON obsahuje `tract`.

**Změněno – pravidla** (návrh B2, B3)
- `budgetKeep`: starší úpravy rozpočtu (`rev`) musí zůstat beze změny, seznam jde jen prodloužit.
- `treval`: čtení i zápis navíc jen realizační tým (`isStaff()`) – hráčka hodnocení trenérů nikdy, ani po omylu v matici práv.
- Nápověda: ✏️ Skutečný průběh.

**Beze změny:** plán a jeho úprava, živý trénink (kromě zápisu průběhu při ⏹ Konec), hodnocení, měření, štafeta, dresy, pokladna; živý zápis, střely, góly, časomíra. B1 (`settings/beta`) zůstává podle návrhu ponecháno.

**Ověřeno:** `npm test` (522 testů, nově `tests/training-actual.test.js`; `tests/training-eval.test.js` – pravidla `treval` s `isStaff`), `npm run smoke` bez chyb pro všechny role (nově ✏️ Skutečný průběh: úprava a zápis `tract`).

## v22.34 (1. 11. 2026) – 🚫⭐ Nehodnotit u bloku a plat bez 🚫
> **Nasazení – kanál 🧪 BETA:** commit „v22.34“ do větve **`beta`**. firestore.rules beze změny. **Data: nové volitelné pole bloku `ne: true` v `trplan/{eid}`** (schváleno uživatelem 1. 11. 2026; pravidla bloky nekontrolují, starší verze pole ignoruje a při uložení plánu ho zahodí). V betě Načíst novou verzi (cache `hokej-beta-v137`). 🔒 Vyžadovat verzi: ne. Test: kap. 37.

**⚠️ SAHÁ NA PLATBY – jen výpočet platu za událost** (`domain/cash.js` – `salaryRows`).

**Změněno** (rozhodnutí uživatele 1. 11. 2026)
- **🚫⭐ Nehodnotit u bloku** (`views/trplan-edit.js`, `noEvalBlock` v `domain/training-plan.js`, `planDoc` pole zachová): přepínač přímo u bloku v ✏️ úpravě plánu (např. předzápasová rozcvička), sbalený blok ukazuje „🚫⭐ nehodnotí se“. Takový blok nemá výzvu k hodnocení na ledě ani řádek v ⭐ Hodnocení hráček (`evalLanes`). **Nahrazuje pravidlo z v22.33** (nehodnotila se celá část 🔥 Rozbruslení a rozcvička) – běžná rozcvička se zase hodnotí.
- **Plat za událost jen za skutečnou účast:** člen realizačního týmu s „Jdu“ a 🚫 Nedorazil(a) událost do platu nedostane (dřív se počítala podle „Jdu“). Měsíční plat beze změny. Nápověda: 🚫 u realizačního týmu.

**Beze změny:** ostatní výpočty pokladny, předpisy, úhrady, rozpočet; živý trénink, stopky, štafeta, dresy; živý zápis, střely, góly, časomíra.

**Ověřeno:** `npm test` (517 testů; `tests/training-flex.test.js` – `noEvalBlock`, `evalLanes`, `planDoc` s `ne`, `salaryRows` s 🚫), `npm run smoke` bez chyb pro všechny role (nově přepínač 🚫⭐ v úpravě plánu).

## v22.33 (1. 11. 2026) – ⏱ Variabilní trénink
> **Nasazení – kanál 🧪 BETA:** commit „v22.33“ do větve **`beta`**. Pravidla databáze ani struktura dat se nemění (📝 cvičení jen do plánu je linka s názvem `dn` bez `drill` – stejně jako dosud ⚡ improvizace; volba 🔕 jen v `localStorage` zařízení `hk-tev-off`). V betě Načíst novou verzi (cache `hokej-beta-v136`). 🔒 Vyžadovat verzi: ne. Test: kap. 36 (nejlépe na ledě).

**Přidáno / změněno** (zadání uživatele 1. 11. 2026 – plán je doporučení, trénink se mění za běhu)
- **📋 Co následuje** (`views/trlive-view.js`, dřív 📋 Zbytek plánu jen pro řídícího): vidí celý realizační tým; současný blok „teď“ se zbývajícím časem a další bloky s **hodinami začátku podle skutečného průběhu** (`liveQueue`, `atClock` v `domain/training-live.js`), nahoře „Konec plánu v … · konec tréninku …“. Kdo smí upravovat plán, má dál ▶ Teď, −/+ 1 min, ⏭ vypustit, ↩ vrátit (logika `adjPatch` / `jumpPatch` beze změny).
- **⚠ Zdržení:** když plán přetahuje přes konec tréninku o 2, 5 a 10 min (`DELAY_AT`, `delayDue`, `delayLevel`), každá hranice jednou vibrace, tón a ⌚ oznámení „⚠ Zdržení N min · Zkrať / vypusť cvičení · plán ještě … · pak …“ (`delayNote`, `delayAlarm` v `trlive-alerts.js`) a pruh nad linkami s **📋 Upravit** (rozbalí Co následuje). Zdržení, které už bylo při otevření obrazovky, se jen ukáže.
- **⭐ Nepovinné hodnocení** (`views/treval-view.js`): výzva po kole má **🙂 Ostatním (N)** (označí „v pohodě“ jen hráčky bez hodnocení, `unratedPids`), **⏰ Později** (schová výzvu, doplní se v detailu) a **🔕 Dnes nehodnotit** (výzvy vypnuté pro trénink v tomto zařízení, v ⭐ Hodnocení hráček 🔔 Zapnout). Texty „nepovinné“, „bez hodnocení N z M“ místo „neohodnoceno“.
- **🔥 Rozcvička se nehodnotí nikdy** (`NO_EVAL_CATS`, `noEval` v `domain/training-eval.js`): cvičení z části „Rozbruslení a rozcvička“ (i předzápasové) nemají výzvu ani řádek v ⭐ Hodnocení hráček a nepočítají se jako chybějící. Dříve uložená hodnocení zůstávají v datech i v 📈 přehledu.
- **📝 Cvičení jen do plánu** (`views/drill-picker.js`, `views/trplan-edit.js`): ve výběru cvičení ➕ Nové cvičení → **📝 Jen do plánu (bez banky)** – název a délka, linka „📝 Název (jen v plánu)“, délka bloku z formuláře; smí každý, kdo upravuje plán (bez práva na banku jen tato volba). Kontrola plánu (`planIssues`) linku s názvem nehlásí jako „bez cvičení“. V ⚡ improvizaci je nové cvičení názvem dál jen do plánu (💾 do banky volitelně).
- **⚡ Hledání podle části tréninku** (`views/trlive-quick.js`, `quickHits(list, text, část)`): v ➕ Cvičení řádek částí tréninku – bez psaní ukáže až 15 cvičení části, s textem hledá jen v ní; nové cvičení do banky dostane zvolenou část. Výběr cvičení v plánu měl hledání a filtr už dřív (beze změny).
- Nápověda: plán jako doporučení, Co následuje, ⚠ zdržení, nepovinné hodnocení a rozcvička, 📝 jen do plánu, tabulka „Kde co najdu“.

**K rozhodnutí:** nehodnotí se celá část 🔥 Rozbruslení a rozcvička. Pokud se běžná rozcvička hodnotit má, je potřeba přepínač „nehodnotit“ u bloku = nové pole bloku v `trplan` (pravidla to dovolují, data jen přidaná) – až po souhlasu. ✏️ Úprava proběhlého tréninku dál čeká na souhlas (`docs/navrhy-v22.32.md`, A).

**Zachováno beze změny:** 🎽 rozdělení do dresů, ⏲ stopky, 🏃 štafeta, příprava na trénink pro hráčky, ⏹ Konec jen ručně, převzetí řízení, upozornění 60 / 10 s, ⌚ oznámení kol; data a pravidla; živý zápis zápasu, střely, góly, časomíra, pokladna.

**Ověřeno:** `npm test` (516 testů, nově `tests/training-flex.test.js`; `tests/training-plan.test.js` a `tests/lane-seq.test.js` – „bez cvičení“ = bez cvičení i bez názvu), `npm run smoke` bez chyb pro všechny role (nově: 📝 jen do plánu nic nezapíše do `drills`, 📋 Co následuje s hodinami začátků, filtr části tréninku v ⚡).

## v22.32.1 (1. 11. 2026) – Oprava kouřového testu (nasazení v22.32 neproběhlo)
> **Nasazení – kanál 🧪 BETA:** commit „v22.32.1“ do větve **`beta`**. Aplikace beze změny funkcí proti v22.32, jen číslo verze a cache `hokej-beta-v135`. Pravidla ani data se nemění. 🔒 Vyžadovat verzi: ne. Ruční test: kap. 35 (platí pro v22.32.1).

**Opraveno**
- GitHub Actions nasazení v22.32 selhalo v kouřovém testu („🚫 chybí u realizačního týmu“, role manager a trenér) – **beta zůstala na v22.31**. Příčina: nová kontrola v `tests/smoke/smoke-role.mjs` předpokládala časové pásmo Prahy; GitHub běží v UTC, kde je zmrazený čas testu 16:10 a trénink v 17:00 ještě nezačal, takže 🚫 se správně nenabízí nikomu. Aplikace se chovala správně.
- Kontrola teď ověřuje, že se 🚫 u realizačního týmu nabízí přesně tehdy jako u hráček – nezávisle na časovém pásmu.

**Ověřeno:** `npm test` (509 testů), `npm run smoke` bez chyb v časovém pásmu Praha i UTC (`TZ=UTC npm run smoke`).

## v22.32 (1. 11. 2026) – 🧹 Úklid drobností
> **Nasazení – kanál 🧪 BETA:** commit „v22.32“ do větve **`beta`**. Pravidla databáze ani struktura dat se nemění (🚫 u člena týmu používá stávající pole docházky `nos`, nový člen stávající `members/{e-mail}` – pravidla obojí už dovolují). V betě Načíst novou verzi (cache `hokej-beta-v134`). 🔒 Vyžadovat verzi: ne. Test: kap. 35.

**Opraveno / doplněno** (otevřené drobnosti z `docs/plan.md`, které nepotřebují změnu databáze ani pravidel)
- **2. 🚫 u realizačního týmu** (`views/event-detail.js`): v docházce události po jejím začátku má člen týmu s „Jdu“ tlačítko 🚫 a štítek „🚫 Nedorazil(a)“ – stejná funkce `toggleNos` jako u hráček (i 🕘 historie). **Plat za událost se počítá dál podle „Jdu“** – změna výpočtu pokladny čeká na rozhodnutí (`docs/navrhy-v22.32.md`, C).
- **3. Nový člen realizačního týmu s e-mailem a rolí** (`views/team.js`, jen manager): ve formuláři Přidat do realizačního týmu volitelně e-mail účtu a role (Trenér / Asistent / Manager) – po založení člena se zapíše přístup `members/{e-mail}` s propojením na člena týmu přes stávající `saveMember` (stejné kontroly jako v ⚙️ → 👥 Členové týmu).
- **5. 📊 Pokrytí dovedností bez hostujících** (`views/trplan-reuse.js`): 🎟 hostující hráčky se do pokrytí nepočítají, pod přehledem je jejich počet.
- Zbytek otevřených drobností zůstává v seznamu (1, 4, 6 – osiřelá data, mazání vyžaduje rozhodnutí o datech; 7 – omezení prohlížeče; 8 – D2; 9 – živý zápis; 10–13 rozhodnutí; 14 – pravidla, návrh připraven).

**Připraveno k rozhodnutí (bez zásahu do kódu):** `docs/navrhy-v22.32.md` – ✏️ úprava proběhlého tréninku (kolekce `tract`, pravidla, dopad na čtení), pravidla `settings/beta`, `budgetKeep`, `treval` (z kontroly v22.18.1), 🚫 člena týmu a plat.

**Beze změny:** výpočty pokladny a platů, živý zápis, střely, góly, časomíra, pravidla a struktura dat.

**Ověřeno:** `npm test` (509 testů), `npm run smoke` bez chyb pro všechny role (nově: 🚫 u realizačního týmu v docházce tréninku, e-mail a role u přidání člena týmu – manager).

## v22.31 (1. 11. 2026) – 💸 Předvyplněný výdaj
> **Nasazení – kanál 🧪 BETA:** commit „v22.31“ do větve **`beta`**. Pravidla databáze ani data se nemění (výdaj se ukládá se stejnými poli). V betě Načíst novou verzi (cache `hokej-beta-v133`). 🔒 Vyžadovat verzi: ne. Test: kap. 34.

**⚠️ SAHÁ NA PLATBY – jen formulář** (`views/cashbook.js`, nová čistá funkce v `domain/cash.js`); výpočty a zápisy pokladny beze změny.

**Změněno** (K2 bod 7 – schváleno 27. 10. 2026; tím je celý seznam K2 hotový)
- Team → 🏦 Pokladna → ➖ Výdaj předvyplní **kategorii, příjemce a účet** posledního ručně zapsaného výdaje (`lastOutPrefill` v `domain/cash.js`: nejnovější datum, při shodě později zapsaný; výplaty platů `mid` a úhrady `cid` se nepočítají; kategorie jen pokud je stále v nastavení pokladny). Datum dnešní, částka a poznámka prázdné. Zvolený účet ve filtru pohybů má přednost. Ve formuláři krátká poznámka, že jde o údaje z posledního výdaje.
- 🧾 Náklady → ➖ Zapsat platbu dál předvyplní údaje nákladu (příjemce z nákladu, ne z posledního výdaje).
- Drobnost: storno pohybu má text „Storno? Klepni znovu“ (jednotné potvrzení z v22.30).
- Nápověda: 🏦 Pokladna – předvyplněný výdaj.

**Beze změny:** výpočty zůstatků, příjmů a výdajů, předpisy, úhrady, převody, platy, rozpočet, data a pravidla; živý zápis, střely, góly, časomíra.

**Ověřeno:** `npm test` (509 testů, nově `tests/cash-prefill.test.js`; `tests/d1-baseline.test.js` beze změny zelený), `npm run smoke` bez chyb pro všechny role (nově kontrola předvyplněného výdaje: Pronájem ledu / Zimní stadion).

## v22.30 (1. 11. 2026) – 💬 Jednotné hlášky a potvrzení
> **Nasazení – kanál 🧪 BETA:** commit „v22.30“ do větve **`beta`**. Pravidla databáze ani data se nemění. V betě Načíst novou verzi (cache `hokej-beta-v132`). 🔒 Vyžadovat verzi: ne. Test: kap. 33.

**⚠️ SAHÁ NA PLATBY – jen texty hlášek a potvrzení** (`cash-settings.js`, `cashbook.js`, `bank-pair.js`, `mine.js`, `money.js`, `request-list.js`); výpočty, zápisy a pravidla pokladny beze změny.

**Změněno** (K2 bod 6 – schváleno 27. 10. 2026)
- `core/utils.js`: společné hlášky – `MSG.saved` („✅ Uloženo“), `MSG.offline` („📶 Bez připojení – uloženo v zařízení, odešle se po připojení“), `failMsg(děj, chyba)` („⚠️ Uložení se nepovedlo: důvod“), jedna délka zobrazení `TOAST_MS` = 3,5 s.
- `data/storage.js`: chyby zápisu, mazání a přihlášení přes `failMsg`; **📶 offline hláška** při zápisu bez signálu (`set`, `merge`, `delete`, dávka) – nejvýš jednou za 20 s, zobrazí se po hlášce pohledu.
- Všech 18 vlastních textů chyb v pohledech („Uložení se nepovedlo“, „Smazání se nepovedlo: …“, „Úprava se nepovedla“ …) nahrazeno `failMsg` – stejný tvar s ⚠️ a důvodem. Úspěšná uložení s ✅ (plán tréninku, nastavení, nastavení událostí a pokladny, poznámka, nepřítomnost, práva rolí, sloupce výpisu, historie placení, QR).
- **Potvrzení druhým klepnutím všude stejně:** okna prohlížeče `confirm()` nahrazena – ⚙️ → Odebrat přístup člena (`settings-view.js`) a ✕ Zamítnout návrh změny účtů (`cash-settings.js`). Všechny texty „Opravdu …“ končí „Klepni znovu“ (dřív např. „Opravdu smazat?“, „Opravdu schválit?“), doba 4 s (`CONFIRM_MS`).
- Nápověda: „Hlášky a potvrzení (stejné všude)“.

**Beze změny:** co a kdy se ukládá, živý zápis, střely, góly, časomíra, výpočty pokladny, data a pravidla.

**Ověřeno:** `npm test` (507 testů, nově `tests/messages.test.js` – tvar hlášek a kontrola zdrojů: žádné `confirm()`, každé „Opravdu …“ s „Klepni znovu“, žádný vlastní text chyby), `npm run smoke` bez chyb pro všechny role.

## v22.29 (1. 11. 2026) – 🏒 Zápas: sestava „Jako minule“ a souhrn ke sdílení
> **Nasazení – kanál 🧪 BETA:** commit „v22.29“ do větve **`beta`**. Pravidla databáze ani data se nemění (zápas se ukládá stejně jako při ruční úpravě sestavy). V betě Načíst novou verzi (cache `hokej-beta-v131`). 🔒 Vyžadovat verzi: ne. Test: kap. 32.

**Přidáno** (K2 bod 5 – schváleno 27. 10. 2026)
- **⧉ Jako minule** (krok 2 Sestava, `views/matches.js`): sestava i jednotky přesilovek a oslabení z posledního zápasu se sestavou proti komukoli (`domain/match-share.js` – `lastLineupMatch`, nejdřív zápasy do data tohoto zápasu). Jen nominované a neukončené hráčky (`lineupLike`, `unitsLike`), rotace se setřesou; nominované navíc zůstanou v Náhradnicích. Prázdná sestava se vyplní hned, vyplněná se přepíše druhým klepnutím; pod tlačítkem je napsané, ze kterého zápasu se bere. Sestava se pak uzavírá jako dosud (✔ Uzavřít sestavu).
- **📤 Souhrn zápasu ke sdílení**: po uzavření zápasu se obrazovka přepne na krok 3 a posune na kartu 📤 Souhrn zápasu; karta zůstává u každého uzavřeného zápasu. Text (`matchSummary`): zápas se skóre a třetinami (venku domácí soupeř první), datum, čas, místo, góly se stavem, střelkyní, asistencemi a časem, střely, trestné minuty a nejvíc bodů. Sdílení přes nabídku telefonu, jinak schránka, jinak text k ručnímu zkopírování.
- `core/utils.js` – `shareText` (jediné sdílení textu); 📲 připomínka v 🏠 Domů ho používá taky (chování beze změny).
- Nápověda: ⧉ Jako minule, 📤 Souhrn zápasu, tabulka „Kde co najdu“.

**Beze změny:** živý zápis (`live-engine.js` nedotčen), střely, góly, časomíra, opravy zápisu, vyúčtování při uzavření, „Zkopírovat z posledního zápasu“ u jednotek, pravidla a data.

**Ověřeno:** `npm test` (505 testů, nově `tests/match-share.test.js` – výběr posledního zápasu, filtr nominovaných, souhrn doma i venku), `npm run smoke` bez chyb pro všechny role (nově uzavřený zápas „Lvice“ ve zkušebních datech: karta 📤 a text souhrnu „Lvice – … 1:2 (0:1, 1:0, 0:1)“).

## v22.28 (1. 11. 2026) – ⏱ Přehlednější živý trénink
> **Nasazení – kanál 🧪 BETA:** commit „v22.28“ do větve **`beta`**. Pravidla databáze ani data se nemění. V betě Načíst novou verzi (cache `hokej-beta-v130`). 🔒 Vyžadovat verzi: ne. Test: kap. 31 (nejlépe na ledě).

**Změněno** (K2 – dlouho odkládané; na ledě minimum ovládání, na první pohled co běží, kolik zbývá, co bude dál a kdo je ve které skupině)
- Obrazovka ⏱ (`views/trlive-view.js`) má nové pořadí: přilepené záhlaví (zbývá plán / do konce tréninku), blok a kolo, velký odpočet, **▶ Teď** (moje linka), **⏭ Potom**, ⭐ hodnocení, ⚡ improvizace, **🎛 ovládání sbalené**, 📋 Zbytek plánu. Dřív byla nad linkami tlačítka ovládání a lišta ⚡, takže „co se teď cvičí“ bylo až pod ohybem obrazovky.
- **Kdo kde:** linky, které trenér nevede, jsou jedním řádkem – označení stanoviště, cvičení (u řady současné), barva skupiny v tomto kole a 🎓 trenér; plné karty pod „Podrobnosti ostatních linek“.
- **🎛 Ovládání sbalené:** řídící má ⏸ / ⏭ / +1 min dál v pevné spodní liště, ⏮ Zpět, ✂ −1 min, +5 min a ⏹ Konec pod „🎛“; ostatní trenéři mají celé ovládání pod „🎛 Ovládání hodin · řídí X“. Rozbalení se pamatuje do zavření obrazovky, rozpracované potvrzení (⏹, převzetí řízení) ho drží otevřené. Před spuštěním a po doběhnutí plánu zůstávají ▶ Spustit / ⏹ Konec tréninku hned vidět – trénink se dál nikdy neukončí sám.
- **⌚ Garmin / oznámení** (`domain/training-live.js` – `liveNote`, `remoteNote`): kratší texty pro malý displej – titulek = co se děje (cvičení napřed, „St. B“ místo „Stanoviště B“), text = co bude („Pak: …“). Např. „⏱ 1:00 · Střelba“ / „Pak: Přihrávky · St. C · Modrá“, „↪ Teď: Střelba · St. B“, „⏸ Pauza – Střelba“ / „zbývá 1:35“, po konci plánu „✅ Konec plánu“ / „Trénink ukončí trenér ⏹“.
- Nápověda: pořadí obrazovky a krátká oznámení.

**Zachováno beze změny chování:** lišta řídícího, 🔒 zámek dotyku, ☀, ⚡ improvizace, ▶ Teď ve Zbytku plánu, štafeta, ⏲ stopky, ⭐ hodnocení, převzetí řízení, upozornění 60 / 10 s a točení, akce ⏸ / ⏭ z oznámení, ⏹ Konec jen ručně.

**Beze změny:** data a pravidla, plán tréninku, živý zápis zápasu, střely, góly, časomíra, pokladna.

**Ověřeno:** `npm test` (501 testů; texty oznámení v `tests/stopwatch.test.js` a `tests/training-live-sync.test.js` upraveny na nové krátké znění), `npm run smoke` bez chyb pro všechny role (nově kontrola, že ▶ Teď je pod odpočtem a 🎛 ovládání až za ním).

## v22.27 (1. 11. 2026) – 📋 Plán tréninku pohodlněji
> **Nasazení – kanál 🧪 BETA:** commit „v22.27“ do větve **`beta`**. Pravidla databáze ani data se nemění. V betě Načíst novou verzi (cache `hokej-beta-v129`). 🔒 Vyžadovat verzi: ne. Test: kap. 30.

**Změněno** (požadavek uživatele 31. 10. 2026 – trenér chystá trénink na telefonu s co nejméně klepnutími)
- 🎓 **Trenéři linky přímo u linky** (`views/trplan-edit.js`): řádek se jmény přihlášeného realizačního týmu pod skupinami, jedno klepnutí přidá / odebere. Z „⚙ Další volby“ trenéři zmizeli (zůstal režim, ⚔ podle postů, točení a souběžná linka); `blockExtras` (`domain/training-plan.js`) kvůli trenérovi sekci neotevírá. Sbalený blok ukazuje trenéry v souhrnu („· 🎓 Petr“).
- ➕ **Nové cvičení přímo z plánování** (`views/drill-picker.js`): ve výběru cvičení tlačítko ➕ Nové cvičení (i u prázdného výsledku hledání) – název předvyplněný z hledání, část tréninku (z filtru), délka klepnutím, popis, volitelně 📷 obrázek, ▶ video, 📄 PDF. 💾 Uloží do 📚 banky a hned vloží do linky / řady, odkud se vybíralo; plán zůstane otevřený na stejném místě. Bez práva upravovat banku se tlačítko neukáže.
  - Žádná kopie logiky: zápis cvičení i s obrázky je jedna funkce `writeDrill` (`views/drills-view.js`, používá ji i formulář banky), výchozí dovednost podle kategorie `quickDrill` z ⚡ improvizace (`domain/training-impro.js`), zmenšení fotky `shrinkImage`. Nové cvičení se hned přidá do `S.dr`, aby linka měla název a délku ještě před odpovědí databáze.
- **Další zkrácení toku „připravit trénink“ (bod 3):**
  - Nový blok 👥 / 🔄 se posune na obrazovku a rovnou otevře výběr cvičení první linky (dřív: přidat → najít blok dole → klepnout na 📚 Vybrat).
  - 💾 Uložit plán a ← Zpět k tréninku vrátí obrazovku na kartu 📋 Plán v detailu (dřív na začátek detailu a posouvat dolů).
  - 🎓 trenéři bez rozklikávání „⚙ Další volby“ (viz výše).

**Opraveno**
- ⭐ Výkonnost (`views/line-split-view.js`): klepnutí na hvězdy už okno nepřekresluje – čísla se označí přímo v řádku a seznam zůstane na místě; poslech `plevel` při otevřeném okně nepřekresluje (souhrn se obnoví po zavření). Dřív obrazovka mohla skočit nahoru.
- `docs/STAV.md`: stabilní = v22.25 (PR #4), publikace pravidel v22.25 k ověření.

**Beze změny:** data a pravidla, živý trénink, ⚡ improvizace, živý zápis, střely, góly, časomíra, pokladna.

**Ověřeno:** `npm test` (501 testů; `tests/k1-prepare.test.js` – trenér linky už neotevírá „Další volby“), `npm run smoke` bez chyb pro všechny role (nově: trenéři nejsou v ⚙ Další volby, nový blok otevře výběr, ➕ nové cvičení zapíše `drills` a vloží se do bloku).

## v22.26 (31. 10. 2026) – 🎨 Čitelnost karet událostí
> **Nasazení – kanál 🧪 BETA:** commit „v22.26“ do větve **`beta`**. Pravidla databáze ani data se nemění. V betě Načíst novou verzi (cache `hokej-beta-v128`). 🔒 Vyžadovat verzi: ne.

**Opraveno / upraveno** (požadavek uživatele 31. 10. 2026)
- Karta události (Události, 🏠 Domů): nadpis (ikona, název, datum) je podbarvený stejně jako ostatní bloky (`#evw .evi>.evh`, barva `--a2`).
- Rychlá tlačítka ✅ / ❌ / ❓ na kartě: počet odpovědí u aktivní volby je v bílé pilulce s tmavým textem (dřív světlý na zelené špatně čitelný).
- Nápověda „Počty v tlačítkách“ a verze v README a CHANGELOGu.

## v22.25 (31. 10. 2026) – 🟢 Kdo je online
> **Nasazení – kanál 🧪 BETA:** commit „v22.25“ do větve **`beta`**. **firestore.rules: PUBLIKOVAT RUČNĚ** (Firebase Console → Firestore → Rules → Publish) – nový blok `seen` (schváleno uživatelem 31. 10. 2026); do publikace se aktivita nezapisuje (jen varování v konzoli) a manager uvidí „Aktivitu se nepodařilo načíst“. Pravidla jen přidávají novou kolekci – stabilní verze je nepotřebuje a nic jí neberou. V betě Načíst novou verzi (cache `hokej-beta-v127`). 🔒 Vyžadovat verzi: ne. Test: kap. 29.

**Přidáno** (požadavek uživatele 31. 10. 2026 – přehled, kdo je online a kdy se kdo naposledy přihlásil, vidí jen manager)
- Nová kolekce `seen/{e-mail}` = `{at: čas serveru, v: verze, ch: s | b}` (`domain/presence.js`). Každý účet zapisuje jen svůj dokument – při spuštění a pak nejvýš jednou za 10 min, když je aplikace na obrazovce (`HK.seenStart` v `storage.js`). V 👁 náhledu role se nezapisuje; starší verze zapisuje, aby manager viděl, kdo ji ještě má.
- `firestore.rules`: `seen` zapisuje jen vlastník (člen i hostující), jen pole `at`, `v`, `ch`, `at` = čas serveru, `v` nejvýš 12 znaků, `ch` jen `s` / `b`; číst a mazat smí jen manager.
- ⚙️ → 👥 Členové týmu (jen manager): 🟢 Teď online: N s ↻, u každého účtu online / poslední aktivita a verze aplikace (🧪 beta, starší verze oranžově); seznam seřazen podle poslední aktivity. Pokladník vidí seznam beze změny.
- Nápověda: 🟢 Kdo je online.

**📉 Čtení a zápisy:** aktivita se čte jen při otevření seznamu členů (1 čtení na člena), žádný trvalý poslech. Zápisy: asi 6 za hodinu otevřené aplikace na zařízení (limit zdarma 20 000 denně).

**Beze změny:** data ostatních kolekcí, záloha (aktivita v ní není), živý zápis, střely, góly, časomíra, pokladna.

**Ověřeno:** `npm test` (501 testů, nově `tests/presence.test.js` včetně kontroly textu pravidel), `npm run smoke` bez chyb pro všechny role (manager vidí 🟢 u sebe, pokladník bez aktivity).

## v22.24 (31. 10. 2026) – 📉 Pokladna na vyžádání
> **Nasazení – kanál 🧪 BETA:** commit „v22.24“ do větve **`beta`**. firestore.rules beze změny, data beze změny (nová volba jen v `localStorage` zařízení `hk-money-lazy`). V betě Načíst novou verzi (cache `hokej-beta-v126`). 🔒 Vyžadovat verzi: ne. Test: kap. 28.

**⚠️ SAHÁ NA PLATBY** (jen načítání a strážci, výpočty a zápisy pokladny beze změny)

**Přidáno** (požadavek uživatele 31. 10. 2026 – manager, který je i trenér, nemusí při každém spuštění číst celou pokladnu, ale chce přehled)
- `domain/money-load.js`: volba `lazyMoney` (výchozí: správce pokladny, který je i trenér = až při otevření; samotný pokladník hned), stav `moneyReady`, kolekce na vyžádání `LAZY_COLLS` = `charges` a `cash` (rostou s časem). Malé peněžní kolekce (`evcash`, `plpay`, `staffpay`, `requests`, `budget`) se čtou hned – úpravy hráčky / člena týmu tak nikdy nezapíší platební pole naslepo.
- `data/storage.js`: `HK.money` (`init`, `ok`, `load`, `st`, `lazy`, `setLazy`); `src/main.js` `moneyFull` spustí poslech předpisů a pohybů a splní slib po prvním snímku obou.
- Načtení: Team → 💰 režimy pokladny a Moje platby samy, detail události a 🏠 Domů tlačítkem **⬇ Načíst pokladnu**, 🕘 historie placení před otevřením.
- 🏠 Domů v úsporném režimu: 💰 Pokladna týmu = dlužníci po splatnosti z veřejného souhrnu `debtors` (⛓ blokováno) a ✋ otevřené žádosti; částky a varování cashflow až po načtení. Karta události ukazuje jen stav vyúčtování (bez počtů placení).
- ⚙️ → 💾 Data → **💰 Pokladna při spuštění** (zaškrtávátko pro toto zařízení, stav načtení).

**Strážci (předpisy ještě nejsou v zařízení)**
- Automatické vyúčtování při uzavření zápasu se přeskočí (jako u trenéra bez pokladny) – vyúčtuje se v detailu události; pokladna se začne načítat.
- Smazání události s vyúčtováním: nejdřív se načte pokladna (hláška „zkus za chvíli znovu“).
- Záloha JSON, obnova ze zálohy, ⛓ Přepočítat dlužníky a úplné smazání (vývojář) nejdřív počkají na načtení pokladny.

**Beze změny:** výpočty a zápisy pokladny, QR, pravidla, živý zápis, střely, góly, časomíra, trénink. Samotný pokladník (bez trenérských práv) načítá vše hned jako dosud.

**Ověřeno:** `npm test` (495 testů, nově `tests/money-load.test.js`), `npm run smoke` bez chyb pro všechny role (manager v úsporném režimu: Domů s odlehčenou kartou, po otevření Team → 💰 plná pokladna).

## v22.23 (31. 10. 2026) – Útokový test QR platby
> **Nasazení – kanál 🧪 BETA:** commit „v22.23“ do větve **`beta`**. firestore.rules beze změny (v22.22 publikováno uživatelem 31. 10. 2026). Aplikace beze změny funkcí, jen nové číslo verze a cache `hokej-beta-v125`. 🔒 Vyžadovat verzi: ne.

**Přidáno** (požadavek uživatele 31. 10. 2026 – ověřit, zda hráčky mohou v rámci aplikace obejít QR kód)
- `tests/qr-attack.test.js`: model pravidel `settings/cash`, `members` a `charges` (stejné výrazy jako `firestore.rules`, synchronizační kontrola textu pravidel) a útoky rolí hráčka, hostující, trenér, hráčka-pokladník, manager; útoky na obsah QR (SPD): vložení `*ACC:` / `*AM:` přes zprávu a VS, cizí IBAN v poli `acc` předpisu nebo šablony, pozměněná číslice účtu.

**Výsledek testu**
- Hráčka i hostující: účet, návrh ani potvrzení nezmění, nedá si roli ani příznak pokladníka, předpis (částka, VS, účet) nezmění. ✅
- Hráčka-pokladník: návrh účtu nepodá (jen manager), účet ani kód přímo nezmění, čekající návrh nepřepíše, potvrdí jen přesně návrh managera (jiný účet, starý kód, cizí autor = zamítnuto); druhého pokladníka smí přidat jen s rolí hracka a ten také nenavrhne. ✅
- Obsah QR: zpráva i VS se čistí (hvězdička pryč, VS jen číslice), účet vždy z nastavení pokladny, neplatný účet do QR neprojde. ✅
- **Známá mez (ne hráčky):** manager může přidat druhý vlastní Google účet s příznakem pokladníka a změnu potvrdit sám. Pravidla to neodliší – ochranou je audit, varování hráčkám po změně účtu a kód účtu.
- Mimo aplikaci: hráčka si může upravit jen svůj vlastní prohlížeč (vlastní QR na vlastním zařízení), databázi ani ostatní tím neovlivní.

**Beze změny:** aplikace, pravidla, QR, živý zápis, střely, góly, časomíra.

**Ověřeno:** `npm test` (všechny testy zelené). Firestore emulátor v prostředí vývoje nejde stáhnout – test pravidel je modelový (hlídá shodu s textem pravidel).

## v22.22 (31. 10. 2026) – Pravidla databáze: účet pokladny jen s kódem návrhu
> **Nasazení – kanál 🧪 BETA:** commit „v22.22“ do větve **`beta`**. **firestore.rules: PUBLIKOVAT RUČNĚ** (Firebase Console → Firestore → Rules → Publish) – až po schválení; do té doby platí dosud publikovaná pravidla (kód účtu kontroluje jen aplikace, databáze ho zatím nevynucuje). 🔒 Vyžadovat verzi: ne. Test: kap. 27.

**Změněno** (schváleno uživatelem 31. 10. 2026 – „pokud potřebujeme změnit pravidla pro větší bezpečnost, tak sem s tím“)
- `firestore.rules`: návrh změny účtu musí nést **kód** ve tvaru `XXXX-XXXX` (nebo dvojice). Potvrzení změny účtu jiným správcem vyžaduje, aby byl návrh s kódem, a zapíše `ibanCode` shodný s kódem návrhu. Změna `iban` / `iban2` mimo potvrzený návrh je zamítnuta (jako dosud), `ibanCode` nejde změnit samostatně. Nový dokument nastavení pokladny začíná bez kódu.
- Zápis potvrzení v aplikaci posílá `ibanCode` z návrhu. Návrh bez kódu (starší verze) se potvrdit nedá – aplikace to ohlásí a návrh je třeba zamítnout a poslat znovu.
- `ACC_META` (domain/cash.js) a `ACC_KEYS` (data/backup.js) znají `ibanCode`, takže se při „Uložit nastavení“ i při obnově ze zálohy nezahodí.
- Test `tests/account-code.test.js` hlídá, že regex kódu v pravidlech odpovídá tvaru z aplikace; `tests/rules-narrow.test.js` aktualizován na novou `pendByMe`.

**Nasazení a mez pravidel:** pravidla sdílí stabilní i beta verze (stejná databáze). Stabilní `main` (v22.18.1) návrh změny účtu bez kódu neumí – do vydání v22.22 do `main` se změna účtu nedá navrhnout. Doporučený postup: vydat v22.22 PR `beta → main`, teprve pak publikovat pravidla; případně 🔒 Vyžadovat verzi nastavit na 22.22.

**Beze změny:** samotný QR (SPD), částky, VS, zpráva, kontrola čísla účtu, varování po změně účtu, živý zápis, střely, góly, časomíra.

**Známé meze:** pravidla ověří formát a shodu uložených hodnot, nikoli, zda kód odpovídá účtu (to umí jen výpočet na zařízení). Stále platí porovnání kódu z druhého zařízení nebo u trenéra.

**Ověřeno:** `npm test` (všechny testy zelené po aktualizaci verzí), `npm run smoke` pro všechny role.

## v22.21 (31. 10. 2026) – Kontrolní kód účtu pro QR platby
> **Nasazení – kanál 🧪 BETA:** commit „v22.21“ do větve **`beta`**. firestore.rules beze změny (pole `code` v `settings/cash.ibanPend` pravidla nekontrolují). V betě Načíst novou verzi (cache `hokej-beta-v123`). 🔒 Vyžadovat verzi: ne. Test: kap. 26.

**Přidáno** (požadavek uživatele 31. 10. 2026 – nikdo nesmí v aplikaci podsunout jiný účet, a přitom zachovat pohodlí pro hráčky)
- `domain/bank-account.js`: **kód účtu** `accCode` (8 hex číslic XXXX-XXXX z dvojí hashe FNV-1a nad IBAN), `pairCode` (hlavní + provozní) a `codeMatch` (porovnání přepsaného kódu, ignoruje mezery a pomlčky).
- ⚙️ Pokladna → 🏦 Účty: u každého účtu je kód; návrh změny ukáže **Kód návrhu** a navrhovatel ho uloží spolu s účty (`ibanPend.code`).
- **Potvrzení změny účtu** (4 oči + kód): potvrzující přepíše kód, který mu navrhovatel přečetl z jeho obrazovky. Aplikace ho porovná s účty uloženými v návrhu i s kódem navrhovatele; nesouhlas = změna se nepotvrdí. Pokud kód v návrhu nesedí s účty, karta návrhu to ukáže červeně a návrh se musí zamítnout.
- 📱 Zaplatit (QR): u účtu je řádek **Kód účtu** (shodný s kódem u trenéra – porovnání z jiného zařízení). Varování po změně účtu ukáže nový účet i kód.
- ⬇️ Uložit QR: PNG má řádek **Kód účtu** pod účtem (starý obrázek po změně účtu se pozná podle kódu).
- Nápověda: u bezpečnosti platby doplněno porovnání kódu.

**Beze změny:** samotný QR (SPD), částky, VS, zpráva, kontrola čísla účtu (mod 11 a 97), varování po změně účtu, pravidla databáze, živý zápis, střely, góly, časomíra.

**Známé meze:** kód nechrání proti úplně upravené aplikaci (ta může ukázat i správný kód pro jiný účet); proto kód porovnávej z druhého zařízení nebo u trenéra. Kontrolu v databázi (rozhodnout, že `iban` smí změnit jen potvrzený návrh se shodným kódem) lze zpřísnit jen změnou `firestore.rules` – po schválení.

**Ověřeno:** `npm test` (474 testů, nově `tests/account-code.test.js`), `npm run smoke` bez chyb pro všechny role.

## v22.20 (30. 10. 2026) – Příprava na trénink pro hráčky (popis, video, PDF)
> **Nasazení – kanál 🧪 BETA:** commit „v22.20“ do větve **`beta`**. firestore.rules beze změny (kopie `dx` je uvnitř linek plánu `trplan`, pravidla kontrolují jen horní pole). V betě Načíst novou verzi (cache `hokej-beta-v122`). 🔒 Vyžadovat verzi: ne. Test: kap. 25.

**Přidáno** (požadavek uživatele 30. 10. 2026 – hráčky se mají na trénink připravit, obsah cvičení není tajný)
- 📋 Plán tréninku → klepnutí na cvičení: hráčka nově vidí kromě názvu a obrázků i **kategorii, úroveň, délku, pomůcky, popis, ▶ video a 📄 PDF**. Banku cvičení dál nečte (šetří čtení databáze) – podrobnosti se při uložení plánu zkopírují do plánu (`dx`, jen u prvního výskytu cvičení, u řady na položkách řady).
- Realizační tým: u plánu uloženého dřív (nebo když se cvičení v bance změnilo) karta ukáže **👀 Hráčky zatím nevidí aktuální popis…** a **📤 Zpřístupnit hráčkám** – plán se uloží znovu s aktuální kopií, bloky, linky a skupiny se nemění. Stejně se kopie obnoví každým 💾 Uložit plán, ⚡ cvičením na ledě i šablonou.
- `domain/training-plan.js`: `drillDx`, `planDetails`, `planDxStale`; `planDoc` ukládá kopii `dx` (bez banky zachová dosavadní). Testy `tests/plan-details.test.js`.

**Beze změny:** banka cvičení (hráčka ji dál nevidí), hodnocení trenérů (hráčky nevidí), živý trénink, měření, pravidla databáze.

**Ověřeno:** `npm test`, `npm run smoke` bez chyb.

## v22.19.1 (30. 10. 2026) – Oprava: trénink nešel ukončit po doběhnutí plánu
> **Nasazení – kanál 🧪 BETA:** commit „v22.19.1“ do větve **`beta`**. firestore.rules beze změny. V betě Načíst novou verzi (cache `hokej-beta-v121`). 🔒 Vyžadovat verzi: ne. Test: kap. 24, krok 24.7.

**Opraveno** (nález uživatele 30. 10. 2026 – trénink po skončení plánu zůstal „🔴 Právě běží“)
- `views/trlive-view.js` – po uplynutí času plánu zmizelo tlačítko ⏹ Konec (zůstalo jen ↺ Spustit znovu), trénink tak nešel ukončit. Nově je nahoře **⏹ Konec tréninku** (druhým klepnutím), pod ním ↺ Spustit znovu. Trénink se dál **neukončuje automaticky** (může být víc ledu, zdržení) – rozhodnutí uživatele.

**Beze změny:** hodiny živého tréninku, ⚡ improvizace, měření, statistiky.

**Ověřeno:** `npm test`, `npm run smoke` bez chyb.

## v22.19 (30. 10. 2026) – 🏃 Oprava pořadí uložené štafety (i zpětně)
> **Nasazení – kanál 🧪 BETA:** commit „v22.19“ do větve **`beta`**. firestore.rules beze změny (nové pole `l` je uvnitř mapy `r` dokumentu `trms`, pravidla ho nekontrolují). V betě Načíst novou verzi (cache `hokej-beta-v120`). 🔒 Vyžadovat verzi: ne. Test: kap. 24.

**Přidáno** (požadavek uživatele 30. 10. 2026 – hráčky se při štafetě vyměnily a nesedělo pořadí)
- ⏲ Výsledky měření → u běhu štafety **✏️ Opravit pořadí** (kdo smí měřit, i po tréninku). Okno ukáže běh tak, jak byl nastavený: skupiny A–D, pořadí předávek a čas každého úseku. Klepnutí na hráčku a pak na jiné místo = jména se prohodí (i mezi skupinami), **časy zůstávají na místě**. 💾 Uložit pořadí přesune čas úseku do pokusů nové hráčky (u původní se smaže) – pořadí a nejlepší časy v tabulce sedí. ↺ Vrátit, ✕ Zrušit (i systémové Zpět).
- Karta výsledků: poslední 3 běhy štafety, starší pod „Starší běhy (N)“.
- `domain/relay.js`: běh štafety nově ukládá úseky skupiny (`rl[].g[].l`); `relayRunLegs` (úseky starších běhů se dohledají z pokusů hráček odzadu a ověří součtem proti času skupiny), `relaySameSet`, `relaySwapPatch`. Kde čas úseku dohledat nejde (pokusy se mezitím změnily), prohodí se jen jméno v běhu a okno to oznámí.

**Beze změny:** měření stopkami a průběh štafety, ostatní linky a hodnocení, živý zápis zápasu (střely, góly, časomíra), pokladna, pravidla databáze.

**Ověřeno:** `npm test` (nové testy v `tests/relay.test.js`: uložení úseků, dohledání starších běhů, prohození jmen a přesun pokusů, návrat opravou zpět, běh s neznámými úseky), `npm run smoke` bez chyb.

## v22.18.2 (29. 10. 2026) – Opravy z kontroly kódu (dvojí úhrada, uzavření zápasu, testy v CI)
> **Nasazení – kanál 🧪 BETA:** commit „v22.18.2“ do větve **`beta`**. firestore.rules beze změny (transakce zapisuje stejné dokumenty jako dosavadní dávka). V betě Načíst novou verzi (cache `hokej-beta-v119`). 🔒 Vyžadovat verzi: ne. Test: kap. 23.

**Opraveno** (kontrola kódu v22.18.1, 28. 10. 2026)
- **Dvojí úhrada** (nález A): `views/payments.js` – 💳 Úhrada (`payCharge`) a hromadné úhrady (`payMany`: ✅ Zaplatila vše, 🏦 výpis) se zapisují **transakcí nad aktuálním stavem předpisu na serveru** (nové `S.db.tx` v `data/storage.js`, plán částek `payPlan` v `domain/cash.js`). Dvě zařízení se zastaralou kopií dat už nezapíšou do pokladny dvojí příjem za týž předpis – druhé dostane hlášku „už je zaplacený“ / „zbývá už jen …“, u hromadného zápisu „× už zaplaceno jinde“. Úhrady se nově zapisují **jen online** (bez připojení hláška, nic se nezapíše); souhrn dlužníků ve stejné transakci jako dosud.
- **Uzavření zápasu s běžícími hodinami** (nález B): `views/matches.js` – „Uzavřít a potvrdit zápas“ při běžících hodinách hlásí „Nejdřív přeruš hodiny v živém zápisu“ (stejně jako úpravy). Uzavřený zápas už nemůže dál přičítat čas na ledě a statistiky.

**Změněno**
- `views/bank-pair.js` – ✅ Zapsat čeká na výsledek transakce; při chybě (bez připojení) zůstane výběr i výpis a přeplatky se nezapíšou.
- `.github/workflows/pages.yml` – před nasazením běží `npm test` a kouřový test nahrané větve; při chybě se web nenasadí (nález C).
- `docs/STAV.md` – stabilní = v22.18.1 (PR #2, nález D).

**Beze změny:** výpočet předpisů a vyúčtování, výjimky z blokace, živý zápis (střely, góly, časomíra), pravidla databáze.

**Ověřeno:** `npm test` 463 / 463 (nové `tests/pay-race.test.js`: závod dvou zařízení u `payCharge` i `payMany`, chyba bez připojení, `payPlan`), `npm run smoke` 8 rolí bez chyb.

## v22.18.1 (28. 10. 2026) – Oprava: plán tréninku nešel uložit
> **Nasazení – kanál 🧪 BETA:** commit „v22.18.1“ do větve **`beta`**. firestore.rules beze změny. V betě Načíst novou verzi (cache `hokej-beta-v118`). 🔒 Vyžadovat verzi: ne. Test: kap. 22, krok 22.0.

**Opraveno** (nález uživatele 28. 10. 2026 – trénink nešlo uložit, ani druhému trenérovi)
- `views/trplan-edit.js` (💾 Uložit plán), `views/trplan-reuse.js` (📑 Uložit jako šablonu), `views/line-split-view.js` (⭐ Výkonnost) – úklid v22.1.2 odstranil pomocnou funkci `stamp` (kdo a kdy zapsal) jako „nepoužitou“; klepnutí na uložení skončilo chybou bez hlášky. Funkce je zpět v každém souboru. Chyba je i ve stabilní v22.11.

**Přidáno:** `tests/stamp-defined.test.js` (každé volání `stamp()` má definici nebo import), kouřový test klepne na 💾 Uložit plán a ověří zápis.

**Ověřeno:** `npm test` 458 / 458, `npm run smoke` 8 rolí bez chyb, kontrola nedefinovaných názvů v celém `src` (eslint `no-undef`) bez nálezu.

## v22.18 (28. 10. 2026) – ⚡ Improvizace na ledě
> **Nasazení – kanál 🧪 BETA:** commit „v22.18“ do větve **`beta`**. firestore.rules beze změny (zápisy jen do `trplan`, `trlive`, `drills` a pole 🚫 `attendance.nos` v dosavadním tvaru). V betě Načíst novou verzi (cache `hokej-beta-v117`). 🔒 Vyžadovat verzi: ne. Test: kap. 22. Odstraněno: `docs/archiv/` plány v18 – v21, plán Trénink a otestované ruční testy v21 (historie v CHANGELOG a Gitu).

**Přidáno**
- `domain/training-impro.js` – hledání v bance (`quickHits`), nový blok (`quickBlock`: cvičení pro všechny, 🥅 brankářky zvlášť, ☕ pauza), kam vložit (`quickIdx`), plán s vloženým blokem (`quickPlan`), začátek bloku v průběhu (`quickSec`), nové cvičení do banky z názvu (`quickDrill`), počty na ledě (`iceCounts`).
- `views/trlive-quick.js` – v ⏱ živém tréninku lišta **➕ Cvičení · ☕ Pauza · 👥 Na ledě** (kdo smí upravovat plán): hledání v 📚 bance nebo nové cvičení názvem (💾 i do banky s kategorií), délka klepnutím, kdy **▶ Hned** (současné cvičení skončí, hodiny všem skočí na nové) / ⏭ po tomto bloku / ⤓ na konec. Zápis jednou dávkou (cvičení + plán + hodiny); u cizího řídícího převzetí druhým klepnutím. **👥 Na ledě**: počty v dresech, 🚫 nedorazila / ↩ Je tu (stávající `toggleNos`).
- **Trénink bez plánu** – v kartě plánu **⚡ Bez plánu – improvizovat na ledě**; obrazovka rovnou nabídne první cvičení, které vytvoří plán a spustí hodiny.

**Změněno**
- `views/trplan-view.js` – `derive`: hráčka s 🚫 nedorazila není na ledě (zmizí z linek, skupin, stopek a hodnocení); `absent` = seznam pro vrácení.
- `views/trlive-view.js` – vložený blok a 🚫 překreslí obrazovku i ostatním trenérům; psaní do hledání nepřeruší překreslení.
- ❓ Nápověda (⚡ Improvizace na ledě, řádek v tabulce Kde co najdu), KONVENCE (mapa souborů), README, STAV, plan, testy-rucni kap. 22.

**Beze změny:** hodiny a ovládání živého tréninku, plán a jeho úprava, stopky, hodnocení, pokladna, živý zápis zápasu, pravidla databáze.

**Ověřeno:** `npm test` 457 / 457 (nové `tests/training-impro.test.js`), `npm run smoke` 8 rolí bez chyb (nově 👥 Na ledě, ➕ nové cvičení a vložení).

## v22.17 (28. 10. 2026) – ⏱ Živý trénink na ledě (K2/4) + kontrola před ostrým testem
> **Nasazení – kanál 🧪 BETA:** commit „v22.17“ do větve **`beta`**. firestore.rules beze změny (pole `trlive` se nemění). V betě Načíst novou verzi (cache `hokej-beta-v116`). 🔒 Vyžadovat verzi: ne. Test: kap. 21 (ostrý trénink). Odstraněno: `docs/prompt-dalsi-vlakno.md`.

**Přidáno**
- `views/trlive-view.js` – **přilepené záhlaví**: zbývá plán, čas do konce tréninku a přetahování / rezerva vždy nahoře (i při posunu obrazovky); **pevná spodní lišta řídícího** ⏸ Pauza / ▶ Dál · ⏭ Další · +1 min (vždy stejné místo, velká tlačítka), ⏮ / ✂ −1 min / +5 min / ⏹ zůstaly nad linkami; ostatní trenéři lištu nemají (méně omylů, převzetí řízení dál druhým klepnutím). **🔒 Zámek dotyku**: černá obrazovka s odpočtem do kapsy, odemknutí dvojitým klepnutím, hodiny a upozornění běží dál.
- `domain/training-live.js` – `remoteKind` / `remoteNote`: změnu hodin od řídícího trenéra (▶ start, ⏸, ▶ pokračování, ⏭ / ⏮ / ±min / ▶ Teď, 📋 úprava dalších bloků, ⏹) ostatní zařízení ohlásí vibrací, zvukem a ⌚ oznámením „co teď / kolik zbývá / co potom“ (`views/trlive-alerts.js` → `remote`).
- `views/trlive-alerts.js` – ☀ stav zámku obrazovky v záhlaví („obrazovka nezhasne“ / ⚠ „může zhasnout“ – úsporný režim), obnova ztraceného Wake Lock každých 5 s, ochrana proti souběžné žádosti.

**Opraveno**
- `domain/training-live.js` – `liveSec`: zápis řídícího odeslaný bez signálu (zimák) má čas serveru až z doručení – ostatním by hodiny ujely o dobu bez signálu. Při rozdílu čas serveru − čas zařízení > 15 s (`LATE_MS`) se počítá od času zařízení zápisu (telefony mají čas ze sítě).
- Ostatní trenéři se dřív o ⏸ / ⏭ / +1 min od řídícího nedozvěděli (odpočet se jen tiše změnil).

**Změněno**
- `docs/KONVENCE.md` kap. 0 **Práce s Claude** (start vlákna, commit do `beta`, bez ZIP, dotaz před pravidly / daty, šetření) – nahrazuje šablonu `docs/prompt-dalsi-vlakno.md` (pravidla jsou v pokynech projektu). README, KONVENCE kap. 6 a STAV podle zápisu commitem (návrat = revert).
- `views/help.js` – ⏱ Živý trénink: spodní lišta, ohlášení změn, ☀, 🔒.

**Beze změny:** plán tréninku, stopky, hodnocení, živý zápis zápasu, pokladna, pravidla databáze.

**Ověřeno:** `npm test` 451 / 451 (nové `tests/training-live-sync.test.js`), `npm run smoke` 8 rolí bez chyb (nově záhlaví, spodní lišta řídícího, 🔒 zamknutí a odemknutí).

## v22.16.2 (27. 10. 2026) – 📊 Docházka před 1. 11. 2026: vše kromě „Jdu“ = nejde
> **Nasazení – kanál 🧪 BETA:** commit „v22.16.2“ do větve **`beta`**. firestore.rules beze změny. V betě Načíst novou verzi (cache `hokej-beta-v115`). 🔒 Vyžadovat verzi: ne. Test: kap. 20, krok 20.8.

**Opraveno** (oprava v22.16.1 – zkreslovala procenta účasti)
- `domain/attendance.js` – `attSummary`: u událostí před `STRICT_FROM` (1. 11. 2026) se **počítají všechny proběhlé události** (procento účasti jako před v22.16.1); „Jdu“ = účast (🚫 zůstává 🚫), ❓ a bez odpovědi = ❌ nejde; ⏰ pozdě se nepočítá. Od 1. 11. 2026 platí ❓, bez odpovědi a ⏰ pozdě normálně. Texty v 📊 Docházce a ❓ nápovědě, testy.

**Ověřeno:** `npm test` 447 / 447, `npm run smoke` 8 rolí bez chyb.

## v22.16.1 (27. 10. 2026) – ⏰ Pozdě a bez odpovědi až od 1. 11. 2026
> **Nasazení – kanál 🧪 BETA:** commit „v22.16.1“ do větve **`beta`**. firestore.rules beze změny. V betě Načíst novou verzi (cache `hokej-beta-v114`). 🔒 Vyžadovat verzi: ne. Test: `docs/testy-rucni.md` kap. 20, krok 20.8.

**Opraveno**
- Sezóna se do aplikace zadávala zpětně, takže všechny dřívější odpovědi vypadaly jako ⏰ pozdě. `domain/attendance.js` – `STRICT_FROM = "2026-11-01"`, `strict(e)`: u událostí před tímto dnem se ⏰ pozdě nepočítá a člen bez odpovědi se do události nezapočítá (ani do počtu, ani do procenta účasti). Štítek „⌛ bez odpovědi = nejde“ v detailu jen od 1. 11. (`views/event-detail.js`). Texty v 📊 Docházce a ❓ nápovědě.

**Beze změny:** data, pravidla, odpovědi s „Jdu / Nejdu / ❓“ u starších událostí se počítají jako dosud.

**Ověřeno:** `npm test` 447 / 447, `npm run smoke` 8 rolí bez chyb.

## v22.16 (27. 10. 2026) – ✅ Potvrzení dresů, ⏳ termín přihlášení, ⏰ pozdní odpovědi
> **Nasazení – kanál 🧪 BETA:** zapsáno přímo do větve **`beta`** (commit „v22.16“; nic se nemaže ani nepřesouvá). 1) **firestore.rules beze změny** (nová pole zapisuje trenér / asistent v rámci dnešních práv). 2) Actions: běh na `beta` zelený → v betě Načíst novou verzi (cache `hokej-beta-v113`). 3) **🔒 Vyžadovat verzi: ne** – stabilní v22.11 nová pole ignoruje (hráčky v ní dresy vidí hned). 4) Test: `docs/testy-rucni.md` kap. 20. Návrat: revert commitu v22.16 (pole `lok` a nové hodnoty v `settings/events` zůstanou neškodně v databázi).

**Přidáno (data – schváleno uživatelem 27. 10. 2026)**
- **✅ Potvrzení dresů** – pole události `lok = {by, at, h}` (`domain/event-helpers.js` – `linesSig`, `lokState`, `lokDoc`; `views/event-detail.js`): trenér v 🎽 Rozdělení do dresů klepne **✅ Potvrdit dresy**. Hráčka (a hostující – `lineuppub`, `domain/guests.js`) vidí dresy i svou barvu v plánu (`views/trplan-view.js`) až po potvrzení; plán tréninku vidí hned. Změna dresů po potvrzení → hráčky vidí „⚠️ Dresy se po potvrzení změnily“, trenér **Potvrdit znovu**. Brankářka svou skupinu vidí vždy.
- **⏳ Výchozí termín přihlášení** – `settings/events` nově `dlT`, `dlM` (dní před tréninkem / zápasem, 0–14) a `dlH` (čas); ⚙️ → ⏰ Nastavení událostí (`views/event-settings.js`). Předvyplní se novému tréninku, zápasu i sérii (`domain/event-time.js` – `dlFor`; `views/event-core.js`, `modal.js`, `event-series.js`). Výchozí beze změny: den předem v 18:00.

**Změněno**
- **📊 Docházka** – sloupec **⏰ Pozdě** = odpověď nebo její změna po termínu přihlášení (z `attendance.at` proti `dl`, i zápis trenérem; `domain/attendance.js` – `isLate`, `attSummary.late`); v 📊 Moje docházka „⏰ pozdě N“. Bez odpovědi je v tabulce červeně.
- **⌛ Bez odpovědi = nejde** – po uzávěrce v detailu události u hráčky bez odpovědi štítek a v podrobnostech „⌛ bez odpovědi = nejde N“ (do dresů ani plánu se nepočítá – jako dosud).
- **Pokladna** – beze změny výpočtu: 🚫 nedorazila bez omluvy se do vyúčtování počítá (platí), odhlášení ❌ s důvodem neplatí; popsáno v ❓ nápovědě.
- ❓ Nápověda (dresy, termín, ⏰ pozdě, pokladna), testy `isLate`, `dlFor`, `lokState`; kouřový test ✅ Potvrdit dresy.

**Beze změny:** pravidla databáze, zápis odpovědí, živý zápis, statistiky. Notifikace (N) později.

**Ověřeno:** `npm test` 446 / 446. `npm run smoke` – 8 rolí bez chyb.

## v22.15 (27. 10. 2026) – 🎽 Dresy místo pětek na tréninku, kratší detail, 📋 K2-3 plán tréninku
> **Nasazení – kanál 🧪 BETA:** zapsáno přímo do větve **`beta`** (commit „v22.15“; nic se nemaže ani nepřesouvá). 1) **firestore.rules beze změny** (nepublikovat). 2) Actions: běh na `beta` zelený → v betě Načíst novou verzi (cache `hokej-beta-v112`). 3) **🔒 Vyžadovat verzi: ne.** 4) Test: `docs/testy-rucni.md` kap. 19. Vydání do stabilní se sérií v22.12 – v22.15 (PR `beta → main`). Návrat: revert commitu v22.15.

**Změněno**
- **🏠 Domů** (`views/home-view.js`): 🆚 Příští zápas opět nahoře, pod ním **📅 Tréninky – příštích 7 dní** bez zápasů (karty s ✅ ❌ ❓ zůstávají).
- **🎽 Dresy na tréninku** (`domain/event-helpers.js` – `DRESS_NAMES`, `dressName`; `domain/training-plan.js` – `grpLabel`, `BY`; `domain/guests.js`; `views/line-split-view.js`, `trplan-view.js`, `trplan-edit.js`, `trlive-view.js`, `event-detail.js`): skupiny tréninku = **Modrá, Žlutá, Zelená, Růžová** místo „1.–4. pětka“ (krátký štítek M / Ž / Z / R), „Rozdělení do pětek“ → **Rozdělení do dresů**, volba skupin bloku 🎽 Dresy. Data beze změny (`lines` = číslo 1–4), zápas dál používá pětky.
- **Detail události** (`views/event-detail.js`): hlavička jen název a datum (+ poznámka, u hráčky její odpověď); pod ní 📋 plán tréninku, pak **🎽 Rozdělení do dresů zkráceně** („Modrá: Hanča, Bětka, 🎓 Petr“, u trenéra „Bez dresu“); úprava dresů až po **✏️ Upravit dresy** (✓ Hotovo zavře). Místo, čas a sraz, termín a počty jsou ve sbaleném **ℹ️ Podrobnosti** (jsou i na kartě).
- **📋 Plán tréninku (K2, krok 3)**: v úpravě plánu jsou bloky **sbalené** – záhlaví ▸ s časem od – do, délkou, režimem, cvičeními a skupinami; klepnutí rozbalí, nový blok se rozbalí sám, ▾ Rozbalit vše / ▸ Sbalit vše (`views/trplan-edit.js`). **⧉ Jako minule** v ✨ Připravit trénink bere poslední plán **stejného dne v týdnu**, jinak poslední (`views/trplan-reuse.js`).
- ⚙️ Členové týmu: role „Asistent (zápasy, události)“ místo „(dříve Kustod)“ (`data/cfg-api.js`); nápověda bez zmínek o kustodovi.
- ❓ Nápověda: Domů, detail události, 🎽 dresy, plán tréninku (sbalené bloky, Jako minule), rychlá reference.
- Testy: `dressName` / `grpLabel`, upravené texty v `guests`, `training-plan`; kouřový test rozbalí sbalený blok.

**Beze změny:** pravidla databáze, struktura dat, zápis odpovědí, živý zápis a pětky zápasu, pokladna, statistiky. Viditelnost dresů pro hráčky až po potvrzení trenérem – čeká na rozhodnutí (nové pole události).

**Ověřeno:** `npm test` 443 / 443. `npm run smoke` – 8 rolí bez chyb.

## v22.14 (27. 10. 2026) – 🏠 Přihlášení přímo z Domů, jednotná karta události, ❓ nápověda podle role
> **Nasazení – kanál 🧪 BETA:** zapsáno přímo do větve **`beta`** (commit „v22.14“; nic se nemaže ani nepřesouvá). 1) **firestore.rules beze změny** (nepublikovat). 2) Actions: běh na `beta` zelený → v betě Načíst novou verzi (cache `hokej-beta-v111`). 3) **🔒 Vyžadovat verzi: ne.** 4) Test: `docs/testy-rucni.md` kap. 18. Vydání do stabilní se sérií v22.12 – v22.14 (PR `beta → main`). Návrat: požádat Clauda o revert commitu v22.14.

**Změněno**
- **Karta události** (`views/event-core.js` – `cardHtml`, `placeLine`, `timeLine`; `views/events.js` ji používá): pořadí 1) ikona, název a datum, 2) 📍 místo (u zápasu doma / venku, u správce pokladny 💰 náklady), 3) **🕔 čas a ⏰ sraz větším písmem**, 4) termín přihlášení, 5) útočnice / obránkyně / brankářky / trenéři, pak řádek stavu a rychlá tlačítka. Jedna funkce pro Události i 🏠 Domů.
- **Detail události** (`views/event-detail.js`): hlavička ve stejném pořadí – název a datum, 📍 místo, 🕔 čas a sraz (větší), termín přihlášení, počty a útočnice…
- **🏠 Domů** (`views/home-view.js`): 📅 Příštích 7 dní ukazuje **stejné karty jako Události s tlačítky ✅ Jdu / ❌ Nejdu / ❓ Nejsem jistý** – přihlášení bez otevírání události (❌ / ❓ otevře okno s důvodem, blokace dluhem a uzávěrka platí stejně). Klepnutí na kartu otevře detail (← Domů). 🆚 Příští zápas se ukáže zvlášť jen za hranicí 7 dní. Řádek „✅ N hráček · 🥅 N brankářek“ z v22.13 nahradil řádek útočnic / obránkyň / brankářek / trenérů z karty.
- **💳 Moje platby v Domů** jsou **první blok a jen při dluhu** (💳 k úhradě – nový předpis, ⛔ po splatnosti); vše zaplaceno = karta se neukazuje.
- **❓ Nápověda podle role** (`views/help.js` – `VIS`, `seen`, `prune`): kapitoly a body jen pro moduly, které účet vidí (hráčka 9 kapitol místo 15, bez živého zápisu, pokladny, plánu tréninku…); v 👁 Náhledu role podle náhledu. Čísla kapitol podle zobrazených. Texty aktualizovány: Domů (pořadí, přihlášení z karet, platby jen při dluhu), karta a detail události, nový bod pro hráčku (rozdělení do pětek a plán jen ke čtení), ⚙️ sekce podle rolí, okno čtení hráčky 8 / 15 dní, rychlá reference.
- Kouřový test: krok 🏠 Domů → ✅ a ❌ s důvodem přímo z karty (`tests/smoke/smoke-role.mjs`).

**Beze změny:** pravidla databáze, struktura dat, zápis odpovědí (`answer`), ❔ Chybí odpověď, 🏖 nepřítomnost, živý zápis, trénink, pokladna, statistiky. Funkce `goingSplit` zůstává v `domain/home-summary.js` (test).

**Ověřeno:** `npm test` 442 / 442. `npm run smoke` – 8 rolí bez chyb (hráčka: 💳 Moje platby nahoře, ✅ a ❌ s důvodem z Domů, nápověda 9 kapitol; trenér 14 kapitol).

## v22.13 (27. 10. 2026) – 📋 Docházka bez posouvání, 🏠 počty hráček a brankářek, 📉 kratší okno událostí hráčky
> **Nasazení – kanál 🧪 BETA:** zapsáno přímo do větve **`beta`** (commit „v22.13“; nic se nemaže ani nepřesouvá). 1) **firestore.rules beze změny** (nepublikovat). 2) Actions: běh na `beta` zelený → v betě Načíst novou verzi (cache `hokej-beta-v110`). 3) **🔒 Vyžadovat verzi: ne.** 4) Test: `docs/testy-rucni.md` kap. 17. Vydání do stabilní s celou sérií v22.12 – v22.13 (PR `beta → main`). Návrat: požádat Clauda o revert commitu v22.13.

**Změněno**
- **👥 Docházka v detailu události** (`views/event-detail.js`, `views/att-log-view.js`): pod jménem se už neukazuje řádek 🕘 čas a ✍ kdo zapsal – při zápisu odpovědi za hráčku se seznam neposouvá. Kdo zapisoval je jen v okně **🕘 Historie přihlášek** (tlačítko pod docházkou). Historie se navíc čte až po klepnutí na tlačítko (dřív při každém rozbalení docházky) – 📉 méně čtení.
- **🏠 Domů** (`domain/home-summary.js` – `goingSplit`, `views/home-view.js`): u každé události v 📅 Příštích 7 dnech a u 🆚 Příštího zápasu řádek **✅ N hráček · 🥅 N brankářek** (přihlášené „Jdu“ ze soupisky, realizační tým se nepočítá). Počítá se z docházky v paměti – žádné čtení navíc. Hostující počty nevidí.
- **📉 Okno událostí hráčky** (`domain/data-window.js` – `winTo`, `AHEAD_DAYS`, `WIN_DAYS.other` 14 → 8; `data/storage.js` – horní mez poslechu, `farListen`, `farInfo`): hráčka a hostující živě poslouchají události a docházku jen **8 dní zpět a 15 dní dopředu**. Vzdálenější budoucnost načte tlačítko **⬇ Načíst další události (od …)** v Nadcházejících (i v Kalendáři u vzdálených měsíců) – druhý živý poslech do zavření aplikace, vlastní odpověď i změny trenéra se hned projeví. Minulé ukazují 8 dní, **⬇ Starší události (N)** ukáže zbytek z paměti zařízení bez čtení. Realizační tým beze změny (45 dní zpět, celá budoucnost).
- ⚙️ → 💾 Data → 📉: okno ukazuje i konec („do …“) a počet načtené další budoucnosti; odhad pro hráčku počítá s novým oknem.
- ❓ Nápověda (Domů, Události, Historie přihlášek).

**Beze změny:** pravidla databáze, struktura dat, zápis odpovědí a historie přihlášek, okno realizačního týmu, živý zápis, trénink, pokladna, statistiky.

**Ověřeno:** `npm test` 442 / 442 (nové: `winTo`, `countFrom` s koncem, `goingSplit`). `npm run smoke` – 8 rolí bez chyb (hráčka: vzdálený trénink až po ⬇ Načíst další, ⬇ Starší události; Domů „✅ 1 hráčka · 🥅 0 brankářek“).

## v22.12 (27. 10. 2026) – 🏠 K2, krok 2: ❔ Chybí odpověď a 📲 připomenutí
> **Nasazení – kanál 🧪 BETA:** 1) Nahrát soubory ze zipu do větve **`beta`** (nové `src/domain/home-remind.js`, `tests/home-remind.test.js`; nic se nemaže ani nepřesouvá). 2) **firestore.rules beze změny** (nepublikovat). 3) Actions: běh na `beta` zelený → v betě Načíst novou verzi (cache `hokej-beta-v109`). 4) **🔒 Vyžadovat verzi: ne.** 5) Test: `docs/testy-rucni.md` kap. 16. Vydání do stabilní později s celou sérií (PR `beta → main`).

**Přidáno**
- **❔ Chybí odpověď** v 🏠 Domů (`src/domain/home-remind.js` – `nearestOpen`, `missingAnswers`; `views/home-view.js` – `missHtml`): manager, trenér a asistent vidí nahoře pruh s počtem aktivních hráček bez odpovědi u nejbližší události s otevřeným přihlašováním (stejný počet jako „bez odpovědi“ v detailu). Klepnutí rozbalí jména; **Otevřít událost →** vede do detailu (← Domů zpět).
- **📲 Připomenout** (`reminderText`, `shareText`): sdílení telefonu (WhatsApp, SMS …) s textem – událost, den, čas, sraz, místo, termín přihlášení, jména a odkaz na stabilní verzi aplikace. Bez sdílení se text zkopíruje do schránky, jinak se ukáže k ručnímu zkopírování. Žádný server, žádné čtení ani zápis databáze.
- ❓ Nápověda kap. 🏠 Domů. Testy: `tests/home-remind.test.js` (4); kouřový test – rozbalení a připomínka (manager, trenér, asistent).

**Změněno**
- `.github/workflows/pages.yml`: `actions/checkout@v5` (upozornění na Node.js 20).
- `docs/KONVENCE.md` – mapa souborů (`home-remind.js`).

**Beze změny:** pravidla databáze, zápis odpovědí, ostatní karty Domů, 🧪 beta kanál, živý zápis, pokladna, statistiky.

**Ověřeno:** `npm test` 439 / 439. `npm run smoke` – 8 rolí bez chyb (trenér: ❔ Chybí odpověď: 8 u zápasu Sokol, text připomínky s jmény a odkazem). `npm run smoke -- --beta` bez chyb.

## v22.11 (27. 10. 2026) – 🧪 Beta kanál: testování před vydáním pro všechny
> **Nasazení (tato verze jde přímo do `main`):** 1) Zip současného repozitáře. 2) **Publikovat firestore.rules PŘED nahráním kódu** (nový blok `settings/beta`, ostatní beze změny). 3) Nahrát soubory ze zipu do `main` (nové: `.github/workflows/pages.yml`, `src/core/channel.js`, `src/domain/beta.js`, `src/views/beta-view.js`, `tests/beta.test.js`; nic se nemaže ani nepřesouvá). 4) **Jednorázově v GitHubu** podle README, kap. „Kanály“: Pages → Source **GitHub Actions**, vytvořit větev **`beta`** z `main`, v Environments → github-pages povolit větev `beta`, Actions → Run workflow. 5) Načíst novou verzi (cache `hokej-v108`, beta `hokej-beta-v108`). 6) ⚙️ → 🧪 Beta testování → zaškrtnout testery. 7) **🔒 Vyžadovat verzi: ne** (nechat 22.9). 8) Test: `docs/testy-rucni.md` kap. 15.
> **Od v22.12 se nové verze nahrávají do větve `beta`**; vydání pro všechny = Pull request `beta → main` → Merge.

**Přidáno**
- **🧪 Kanály stabilní a beta** (`src/core/channel.js`): stejný kód na dvou adresách – kořen webu (větev `main`) a složka `beta/` (větev `beta`); kanál se pozná podle adresy, vydání bety do stabilní nic nepřepisuje.
- **Nasazení z obou větví** (`.github/workflows/pages.yml`): po nahrání do `main` nebo `beta` GitHub Actions postaví web (main do kořene, beta do `beta/`, bez testů a `.github`); beta dostane vlastní název ikony „HockeyCoach β“ a barvu (manifest), takže jde nainstalovat jako druhá aplikace.
- **Beta testeři** (`src/domain/beta.js`, dokument `settings/beta` = {testers, by, at}): ⚙️ → **🧪 Beta testování** (manager nebo vývojář) – seznam členů týmu se zaškrtnutím, změna se hned uloží. Vývojář je tester vždy, manager smí do bety vždy. Hostující testerem být nemůže (nečte nastavení týmu).
- **Pruh v liště** (`src/views/beta-view.js`, `views/shell.js`): v betě fialový pruh **🧪 Beta vX – testovací verze · Stabilní verze**; ve stabilní verzi testerovi **🧪 Nová beta vX k vyzkoušení · Vyzkoušet · ✕** (jen když je beta novější; ✕ skryje nabídku této bety v zařízení). Číslo bety se zjistí načtením `beta/src/core/app-version.js` z webu – jednou za spuštění, jen u testera, **bez čtení databáze**.
- **Zamčená beta:** účet, který není tester ani manager, vidí v betě jen „🧪 Beta je jen pro testery“ s tlačítkem Přejít na stabilní verzi.
- ⚙️ → 👤 Účet: kanál a přepnutí (🧪 Otevřít betu / ← Stabilní verze); verze v záhlaví bety se štítkem „🧪 beta“, okno „HockeyCoach β“.
- `npm run smoke -- --beta` – kouřový test z adresy bety. Testy: `tests/beta.test.js` (12). ❓ Nápověda kap. ⚙️.

**Změněno**
- `sw.js`: kanál podle vlastní adresy, cache `hokej-vNN` (stabilní) / `hokej-beta-vNN` (beta), maže jen staré cache svého kanálu, stabilní worker neobsluhuje adresy bety, oznámení ⏱ živého tréninku jen oknům svého kanálu; offline kopie jen z cache svého kanálu.
- **Načíst novou verzi** (`data/storage.js` – `refresh`): odregistruje workera a smaže cache jen svého kanálu (stabilní a beta se navzájem nemažou).
- **🔒 Vyžadovat verzi** se v betě nenastavuje (`data/cfg-api.js`, `views/settings-view.js` – poznámka místo tlačítka): vyšší číslo bety by zablokovalo zápis stabilní verzi.
- Záloha: `settings/beta` se neobnovuje ani nemaže (`data/backup.js`).
- `firestore.rules`: `settings/beta` zapisuje manager nebo účet vývojáře (`isDevAcct`, stejný e-mail jako `DEV_EMAILS`), jen pole testers (nejvýš 50) / by / at, nejde smazat; čtení jako ostatní nastavení (členové týmu).
- README (kap. Kanály, Nasazení), `docs/KONVENCE.md` (kap. 4 a 6 – kanál u každé verze), testy `project`, `event-time` (text pravidel).

**Beze změny:** živý zápis, časomíra, střely a góly, pokladna, statistiky, docházka, tvar ostatních dokumentů, oprávnění rolí. Stabilní verze bez bety funguje jako dosud.

**Ověřeno:** `npm test` 435 / 435. `npm run smoke` – 8 rolí bez chyb (manager: ⚙️ → 🧪 Beta testování se 7 členy). `npm run smoke -- --beta` – 8 rolí bez chyb (manager v betě s fialovým pruhem a poznámkou místo 🔒; hráčka, trenér a další bez testerství vidí zamčenou betu).

## v22.10 (27. 10. 2026) – 🖐 K2, krok 1: rychlejší události a docházka
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat). 3) Nahrát soubory ze zipu (nové `src/domain/event-prefill.js`, `tests/event-prefill.test.js`; nic se nemaže ani nepřesouvá). 4) Načíst novou verzi (cache `hokej-v107`). 5) **🔒 Vyžadovat verzi: ne** (žádná nová data, paměť jen v zařízení; nechat 22.9). 6) Test: `docs/testy-rucni.md` kap. 14.

**Přidáno**
- **↺ Předvyplnění nového tréninku** (`src/domain/event-prefill.js` – `trainingPrefill`, `views/event-form.js` – `newTraining`): název, čas od – do (ručně zadaný konec, jinak automatika), ⏰ sraz a místo z posledního nezrušeného tréninku – přednostně stejného dne v týdnu. Změna data předvyplní znovu, dokud uživatel pole ručně nezmění. Ve formuláři řádek „↺ … podle posledního tréninku“.
- **↺ Předvyplnění nového zápasu** (`matchPrefill`, `views/modal.js`): čas a místo z posledního zápasu stejného druhu (doma / venku); přepnutí Doma / Venku předvyplní znovu, dokud se čas a místo ručně nezmění.
- **Omluva jedním klepnutím** (`views/event-core.js`): v okně ❌ / ❓ klepnutí na důvod rovnou uloží odpověď; „Jiné“ otevře psaní vlastního důvodu. Naposledy použité vlastní důvody (nejvýš 4, `pushReason` / `reasonChips`) se nabízejí nahoře – paměť zařízení (`localStorage hk-reasons`), žádné čtení databáze.
- **🔁 Série:** šablona pokladny předvyplní naposledy použitou (`localStorage hk-ser-tpl`, jen když v nastavení pokladny pořád existuje).
- ❓ Nápověda kap. Události. Testy: `tests/event-prefill.test.js` (5); kouřový test – okno ❌ s rychlými důvody a nový zápas.

**Změněno**
- `views/events.js` – „+ Trénink“ volá `newTraining` (nepoužité importy `defDl`, `defs` odebrány).

**Beze změny:** pravidla databáze, tvar dokumentů, zápis odpovědi a důvodu (`setAt` – attendance + attnote v jedné dávce, 🕘 historie), blokace dluhem, úprava existující události, živý zápis, pokladna, statistiky.

**Ověřeno:** `npm test` 423 / 423. `npm run smoke` – 8 rolí bez chyb (manager: formulář tréninku 17:00 · Zimní stadion z posledního tréninku, nový zápas 18:00 · Zimní stadion z posledního domácího, okno ❌ s rychlými důvody a uložením klepnutím).

## v22.9 (27. 10. 2026) – 📉 úspora čtení, krok 2 (D2): události a docházka v okně
> **Nasazení:** 1) Zip současného repozitáře, ⚙️ → 💾 Data → Stáhnout zálohu. 2) **firestore.rules beze změny** (nepublikovat – docházka pole `d` povoluje už dnes). 3) Nahrát soubory ze zipu (nové `src/domain/data-window.js`, `tests/data-window.test.js`; nic se nemaže ani nepřesouvá). 4) Načíst novou verzi (cache `hokej-v106`) – **události** se hned poslouchají v okně. 5) Až budou zařízení aktualizovaná: **🔒 Vyžadovat verzi 22.9 (nutné pro úsporu u docházky)** – manager na zařízení s v22.9; tlačítko nejdřív doplní datum události do všech záznamů docházky (hláška „Datum události doplněno… N×“), pak nastaví minimum. Od dalšího spuštění se i docházka poslouchá v okně. 6) Test: `docs/testy-rucni.md` kap. 13, čísla z ⚙️ → 💾 Data → 📉 porovnat s v22.8 (969 / hráčka 542).

**Přidáno**
- **📉 Okno poslechu** (`src/domain/data-window.js`, `src/data/storage.js` – `listenWin`): **události a docházka se živě poslouchají jen od data okna** – realizační tým (manager, trenér, asistent) 45 dní zpět, hráčka 14 dní zpět, budoucí vždy. Starší dokumenty („archiv“) se berou **z paměti zařízení zdarma**; ze serveru se archiv načte celý jen jednou na zařízení, pak se sám ověřuje pás 60 dní před oknem (události denně, docházka týdně). V aplikaci jsou dál **všechna data** – seznamy, 📊 Docházka, statistiky, pokladna a ⚖️ Tarify počítají stejně jako dosud.
- Docházka nese **datum události `d`** – doplní ho datová vrstva při každém založení záznamu (i obnova ze zálohy a automatické omluvy); změna data události nebo zápasu se do její docházky propíše sama.
- **⚙️ → 💾 Data → 📉 Čtení databáze:** u oken „živě od …, starší N z paměti zařízení, ze serveru ověřeno …“, odhad pro hráčku z jejího okna, tlačítko **↻ Obnovit starší data ze serveru** (druhým klepnutím; načte celý archiv). ❓ Nápověda kap. ⚙️.
- `HK.cfg`: `readCountsPlayer`, `winInfo`, `archRefresh`; `readCost(counts, n, pc)` – odhad hráčky z počtů v jejím okně.
- Testy: `tests/data-window.test.js` (5), `tests/read-cost.test.js` (+1); kouřový test – trénink e9 mimo okno (archiv) s docházkou, docházka s `d`, brána verze 22.9.

**Změněno**
- `src/data/cfg-api.js` – 🔒 Vyžadovat verzi (od 22.9) nejdřív doplní / opraví `d` v docházce (idempotentní, po dávkách 400).
- `src/domain/guests.js` – `dayAdd` přesunut do `domain/data-window.js` (jediné místo; `views/event-badges.js` ho používá také).
- Zástupci Firebase v testech (`tests/support/firebase-stub.mjs`, `tests/smoke/smoke-fb.mjs`) – podmínky `where` s `>=` a `<`, `getDocsFromCache`, `getDocsFromServer`. `tests/privacy.test.js` – obnova docházky ze zálohy nově zapíše i `d`.
- `docs/KONVENCE.md` – okno poslechu, pole `d`, mapa souborů.

**Beze změny:** pravidla databáze, tvar ostatních dokumentů, výpočty pokladny, statistik a docházky, živý zápis, trénink. Poslech zápasů, soupisky, pokladny a důvodů omluv zatím celý (malé kolekce; další krok D3 v `docs/plan.md`).

**Upozornění:** změna staršího záznamu (mimo okno) z jiného zařízení se v ostatních zařízeních projeví při automatickém ověření (události do dne, docházka do týdne) nebo hned po ↻. Vlastní změny jsou vidět hned. Do 🔒 Vyžadovat verzi 22.9 se docházka poslouchá celá jako dosud.

**Ověřeno:** `npm test` 418 / 418. `npm run smoke` – 8 rolí bez chyb (Minulé s tréninkem z archivu u managera i hráčky, ⚙️ 📉 s okny „živě od 11. 9. 2026 (3), starší 1 z paměti zařízení“ u událostí a docházky).

## v22.8 (27. 10. 2026) – 📉 úspora čtení databáze, krok 1 (D1) + odhad čtení v ⚙️
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat – čte se jen podle stávajících práv). 3) Nahrát soubory ze zipu (nové `src/domain/read-cost.js`, `src/views/audit-feed.js`, `tests/read-cost.test.js`; nic se nemaže ani nepřesouvá). 4) Načíst novou verzi (cache `hokej-v105`). 5) **🔒 Vyžadovat verzi: ne** (žádná nová data; starší verze jen čtou víc). 6) Test: `docs/testy-rucni.md` kap. 12 – a **poslat čísla z ⚙️ → 💾 Data → 📉 Čtení databáze** (podklad pro krok D2).

**Přidáno**
- **⚙️ → 💾 Data → 📉 Čtení databáze** (manager, trenér, asistent): kolik dokumentů přečte jedno spuštění aplikace v tomto zařízení (po pauze delší než 30 min se poslouchané kolekce čtou celé), největší kolekce, odhad pro hráčku a kolik takových spuštění se vejde do denního limitu 50 000. Výpočet `src/domain/read-cost.js` (`readCost`, `collLabel`, `READ_LIMIT`), počty `HK.cfg.readCounts()` ze `src/data/storage.js`.
- `src/views/audit-feed.js` – `watchAudit(eid, redraw)`: poslech záznamů auditu jen jedné události (`eid ""` = změny účtů).
- Testy: `tests/read-cost.test.js` (3).

**Změněno (📉 méně čtení)**
- ⚠️ SAHÁ NA PLATBY (jen zobrazení, výpočty beze změny): **audit pokladny se už neposlouchá celý** (`src/main.js`). 💰 Pokladna u uzavřené události čte jen své záznamy (`src/views/payments.js`), 🏦 historie změn účtů se načte až při otevření nastavení pokladny (`src/views/cash-settings.js`). Záloha JSON audit načte celý až při stažení (`src/data/backup.js`, jen správce pokladny).
- **🏒 stav tréninku na kartách Událostí** (`src/views/event-badges.js`, `src/views/events.js`): místo celých kolekcí `trplan`, `trlive`, `treval` každých 5 min (i v Nadcházejících, kde se stav vůbec neukazuje) se čtou 3 dokumenty jen u **zobrazených** tréninků dnes a v minulosti, po 8 najednou. Stav tréninku staršího než 7 dní se pamatuje v zařízení natrvalo (localStorage `hk-trs-v1`), novější se obnoví po 10 min; otevření detailu události stav té události zapomene (po návratu se načte znovu).
- `src/core/state.js` – popis `au` a `trs`; `docs/KONVENCE.md` – pravidlo 📉 šetření čtení, mapa souborů.

**Beze změny:** zápis auditu (stejné dokumenty, stejná pravidla), pokladna a její výpočty, přihlašování, docházka, živý zápis, trénink, statistiky. Poslech ostatních kolekcí zatím beze změny (krok D2 čeká na rozhodnutí – `docs/plan.md`).

**Ověřeno:** `npm test` 412 / 412. `npm run smoke` – 8 rolí bez chyb (⚙️ s 📉 odhadem u realizačního týmu, seznam Událostí se stavem tréninků, pokladna u události).

## v22.7 (27. 10. 2026) – 🕘 historie přihlášek na události (kdy a kdo za koho)
> **Nasazení:** 1) Zip současného repozitáře, ⚙️ → 💾 Data → Stáhnout zálohu. 2) **Publikovat firestore.rules PŘED nahráním kódu** (nový blok `attlog`; ostatní pravidla beze změny). Kdyby pravidla publikovaná nebyla, přihlašování funguje dál, jen se nezapisuje historie a okno hlásí chybu načtení. 3) Nahrát soubory ze zipu (nové `src/domain/att-log.js`, `src/views/att-log-view.js`, `tests/att-log.test.js`; nic se nemaže ani nepřesouvá). 4) Načíst novou verzi (cache `hokej-v104`). 5) **🔒 Vyžadovat verzi: doporučeno 22.7**, až budou zařízení aktualizovaná (starší verze změny odpovědí do historie nezapisují; data se nepřevádějí). 6) Test: `docs/testy-rucni.md` kap. 11.

**Přidáno**
- **🕘 Historie přihlášek** (`src/views/att-log-view.js`, `src/domain/att-log.js`): každá změna odpovědi na událost se zapíše jako samostatný záznam `attlog/{id}` = `{eid, pid, st, by, bp, src, at}` – ✅ Jdu, ❌ Nejdu, ❓ Nejsem jistý, ↩ odpověď zrušena, 🚫 označeno / zrušeno; `by` = účet, který změnu zapsal, `bp` = jeho osoba (hráčka / člen týmu), `at` = čas serveru, `src` = 🏖 nepřítomnost, ✋ schválená žádost, automatická omluva. Záznam nejde změnit (jen přidat), mazat smí jen manager.
- **Detail události → 👥 Docházka** (manager, trenér, asistent): po rozbalení se historie události jednou načte (platí 5 min) a u každého řádku je 🕘 čas poslední změny, a když ji nezapsala hráčka / člen sám, **✍ zapsal(a) jméno**.
- **Tlačítko 🕘 Historie přihlášek** pod docházkou: okno se všemi změnami nejnovější nahoře, souhrn (změn, osob, za někoho, po termínu, po začátku), filtry **✍ Za někoho** a **⏰ Po termínu** (štítek „po začátku“ u změn po začátku události), pohled 🕒 Podle času / 👥 Podle osob, ↻ Obnovit; zavře i systémové Zpět. Odpovědi z doby před v22.7 jsou dole jako „(poslední změna)“ s časem a účtem z dokumentu docházky.
- `src/data/storage.js` – `collection(c).getWhere(pole, hodnota)`: jednorázové čtení dokumentů s rovností.
- Testy: `tests/att-log.test.js` (9); kouřový test – rozbalená docházka a okno historie s filtrem a pohledem podle osob (data: `attlog`, časy odpovědí).

**Změněno**
- Zápis historie je **tichý a mimo dávku odpovědi** (`HK.syncOps`) – chyba pravidel nebo sítě nikdy nezablokuje přihlášení. Zapisují: `views/event-core.js` (odpověď, zrušení, 🚫), `views/absence-view.js` (omluvy a jejich vrácení z 🏖; vrácená a hned znovu zapsaná omluva se nezaznamená dvakrát), `views/att-request-view.js` (✋ schválená žádost), `views/auto-sync.js` (automatická omluva, až po úspěšném zápisu).
- `src/views/event-detail.js` – řádky docházky s 🕘, tlačítko a okno historie; `src/core/nav.js` – okno v systémovém Zpět; `src/core/state.js` – `alg`, `alo`.
- `firestore.rules` – blok `attlog` (čte `isStaff`, zakládá `isStaff` za kohokoli nebo hráčka / hostující jen za sebe, `by == mail()`, `at == request.time`, `bp` z vlastního členství, bez úprav; mazat `isMgr`).
- ❓ Nápověda kap. Události: 🕘 Historie přihlášek. `docs/KONVENCE.md` – mapa souborů a kolekce `attlog`.

**Beze změny:** dokumenty `attendance` a `attnote` (tvar, pravidla, důvody omluv – v historii se důvody nezobrazují), přihlašování a blokace dluhem, 🚫, 📊 Docházka, pokladna, živý zápis, trénink, statistiky.

**Upozornění (rozhodnutí do budoucna):** historie se zapisuje od v22.7 (zpětně ji dopočítat nejde – starší odpovědi mají jen poslední změnu). Není součástí zálohy JSON a při 🧨 úplném smazání události, smazání zápasu nebo člena zůstává (jen přestane být vidět). Hráčky ani pokladník bez trenérské role historii nevidí.

**Ověřeno:** `npm test` 409 / 409. `npm run smoke` – 8 rolí bez chyb (manager, trenéři, asistenti: rozbalená docházka s 🕘 a ✍, okno historie, filtr ✍ Za někoho, 👥 Podle osob; hráčka, hostující a pokladník bez historie).

## v22.6 (27. 10. 2026) – E5 📈 přehled a analýza Tréninku (Statistiky → 🏒 Trénink)
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat – čte se jen `trplan`, `trms`, `treval` podle stávajících práv). 3) Nahrát soubory ze zipu (nové `src/domain/training-stats.js`, `src/views/train-stats.js`, `tests/training-stats.test.js`; nic se nemaže ani nepřesouvá). 4) Načíst novou verzi (cache `hokej-v103`). 5) **🔒 Vyžadovat verzi: ne** (žádná nová data, jen čtení). 6) Test: `docs/testy-rucni.md` kap. 10.

**Přidáno**
- **Statistiky → přepínač 📊 Zápasy / 🏒 Trénink** (`src/views/train-stats.js`; jen kdo čte plán tréninku – hostující beze změny). Období 30 / 60 / 90 / **180** dní, výchozí 60. Dokumenty `trplan`, `trms` a (realizační tým) `treval` se čtou jednorázově po jednom na trénink v období, platí 5 min (`S.tst`).
- **⏲ Výsledky měření** (vidí celý tým): výběr cvičení, nejlepší výsledek s datem, poslední, ▲ / ▼ zlepšení proti minulému tréninku, pořadí týmu (řadí se klepnutím), vlastní řádek hráčky zvýrazněný; ⬇️ CSV všech měření. Stejné cvičení na více linkách jednoho tréninku se sloučí (nejlepší pokus).
- **👤 Karta hráčky**: tréninky (s účastí ✅ bez 🚫, s plánem), minuty na ledě podle plánu po dovednostech, výsledky měření s grafem vývoje. **⭐ Hodnocení trenérů** (počty, průměr, poslední položky s poznámkou) jen s právem číst hodnocení – **hráčka nikdy** (nenačítá ho). Hráčka vidí jen svou kartu „Můj trénink“ s minutami po cvičeních (banku cvičení nečte).
- **🌡 Tým × dovednosti** (trenér, asistent): minuty po dovednostech za období, tmavší = víc; **🔍 Kdo netrénoval** vybranou dovednost (výchozí ta s nejvíc chybějícími), hráčky bez tréninku v období; ⬇️ CSV.
- `src/domain/training-stats.js`: `statWindow`, `measExercises`, `measTable`, `playerMeas`, `improve`, `playerLoad`, `loadSkills`, `drillList`, `missSkill`, `playerEvals`, `loadRows`, `measRows`.
- Testy: `tests/training-stats.test.js` (9); kouřový test – Statistiky → 🏒 Trénink, 30 dní, výběr hráčky u všech rolí (data: měření tréninku e0).

**Změněno**
- `src/domain/skill-coverage.js` – nové `groupDrills` (minuty skupiny po cvičeních bez banky); `groupSkills` z něj počítá stejně jako dosud.
- `src/views/shell.js` – záložka Statistiky přes `statsView`; `src/core/state.js` – `stv`, `tst`, `tsx`, `tsp`, `tsk`.
- ❓ Nápověda kap. 10: přepínač a 🏒 Trénink. `docs/KONVENCE.md` – mapa souborů.

**Beze změny:** statistiky zápasů (`stats.js`, výstup shodný – hlídá `d1-baseline`), 📊 pokrytí dovedností v plánu, měření a hodnocení v tréninku, pravidla databáze, pokladna, živý zápis.

**Ověřeno:** `npm test` 400 / 400. `npm run smoke` – 8 rolí bez chyb (Statistiky → 🏒 Trénink u všech rolí kromě hostující; hráčka bez hodnocení a bez Tým × dovednosti).

## v22.5 (27. 10. 2026) – pokladna: 🔁 převody mezi účty, datum platby, 🧾 Náklady, číslo účtu v QR
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat – kolekce `cash` nová pole přijme). 3) Nahrát soubory ze zipu (nové `src/domain/cost-check.js`, `src/views/cost-view.js`, `tests/cost-check.test.js`; nic se nemaže). 4) Načíst novou verzi (cache `hokej-v102`). 5) **🔒 Vyžadovat verzi: ne** (nepovinné – starší verze převody jen nezobrazí a zůstatky účtů ukáže bez nich; doporučeno nastavit 22.5, až budou aktualizovaná zařízení správců pokladny). 6) Test: `docs/testy-rucni.md` kap. 9.

⚠️ SAHÁ NA PLATBY (`domain/cash.js` – `sumCash` s převody a nové funkce, `views/cashbook.js`, `views/payments.js`, `views/finance.js`, `views/bank-pair.js`, `views/money.js`, `views/mine.js`, `views/qr-image.js`, nové `domain/cost-check.js`, `views/cost-view.js`; výpočet předpisů, vyúčtování a obsah QR kódu beze změny).

**Přidáno**
- **🔁 Převod mezi vlastními účty** (Team → 🏦 Pokladna, jen při dvou účtech): pohyb `cash {k: "tr", from, to, amt, d, note}`. Do příjmů, výdajů, kategorií ani hospodaření měsíce se nepočítá, mění jen zůstatky účtů (karta Účty ukáže převody +/−). V seznamu 🔁 s filtrem Převody, 🗑 storno, v CSV pohybů typ „Převod“ s účtem „z → na“. `domain/cash.js`: `TR`, `trFrom`, `trTo`, `trCheck`.
- **Datum platby** u všech zápisů úhrad: okno 💳 Úhrada, nové okno ✅ Zaplatila vše (místo potvrzení druhým klepnutím, se seznamem předpisů a součtem – `openPayAll`), ☑ Ruční výběr v Hromadně, 💸 výplata platů (📅 Měsíce). Z výpisu se datum bere z banky jako dosud.
- **Team → 🧾 Náklady** (`src/views/cost-view.js`, `src/domain/cost-check.js`): po měsících sezóny očekávané náklady událostí (uzavřená = uložené náklady, jinak nastavení / šablona) po kategorii a příjemci proti výdajům stejné kategorie – nezávisle na účtu. Stav ⏳ čeká na platbu / ✅ zaplaceno / ➕ zaplaceno víc / ❔ výdaj bez události; rozbalení s událostmi a výdaji; **➖ Zapsat platbu** předvyplní výdaj v 🏦 Pokladna (kategorie, příjemce, měsíc, zbývající částka); 🗓 i budoucí měsíce, ⬇️ CSV.
- **Výdaj: Komu a Za měsíc** – nová nepovinná pole `payee` (s nabídkou známých příjemců) a `pym` „RRRR-MM“ (led účtovaný zpětně za minulý měsíc). `domain/cash.js`: `forYm`.
- **Číslo účtu v QR**: řádek „Účet: …“ hned pod názvem platby v uloženém obrázku, příjemce i s číslem účtu (`accLabel`), číslo účtu v názvu souboru (`QR-platba-RRRR-MM-DD-VS-ucet-cislo-banka.png`); název účtu s číslem i v okně QR, u předpisů v Moje platby a na kartě Účty.
- **🏦 Výpis z banky**: nespárovaná příchozí platba jde zapsat **➕ Příjem** (kategorie Jiné příjmy, datum a značka z výpisu – podruhé se nenabídne); přeplatek vybraného páru se při ✅ Zapsat úhrady uloží jako příjem (otevřená drobnost 11).
- Testy: `tests/cost-check.test.js` (8); kouřový test – 🏦 Pokladna (převod, výdaj), 🧾 Náklady (rozbalení, ➖ Zapsat platbu), úhrada a Zaplatila vše s datem (data: druhý účet, pohyby, náklad s kategorií a příjemcem).

**Změněno**
- `src/domain/cash.js` – `sumCash` s účtem vrací i `tr {in, out}` a zůstatek účtu s převody (bez účtu beze změny); `payCharge` (`views/payments.js`) přijímá datum platby.
- `src/views/events.js` – režim 🧾 Náklady v přepínači pokladny; `src/views/team.js` – jen komentáře.
- ❓ Nápověda kap. 12: převod, datum platby, 🧾 Náklady, ➕ Příjem z výpisu.

**Beze změny:** výpočet a uzavření vyúčtování, předpisy, obsah QR kódu (SPD), párování výpisu, hospodaření měsíce a rozpočet (převody se do nich nepočítají), pravidla databáze, živý zápis, trénink, statistiky.

**Ověřeno:** `npm test` 391 / 391. `npm run smoke` – 8 rolí bez chyb, 249 obrazovek (převod, výdaj, 🧾 Náklady s předvyplněným výdajem, úhrada a Zaplatila vše s datem u správců pokladny); porovnání obrazovek s v22.4 – rozdíly jen nový čip 🧾 Náklady a změněná data kouřového testu (druhý účet).

## v22.4 (27. 10. 2026) – stav na kartě události, ⚖️ detail tarifu hráčky, 🔓 hromadné výjimky z blokace
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat). 3) Nahrát soubory ze zipu (nové `src/domain/tariff-detail.js`, `src/domain/block-exc.js`, `src/domain/event-status.js`, `src/views/tariff-detail-view.js`, `src/views/block-exc-view.js`, `src/views/event-badges.js`, `tests/v224-status.test.js`; nic se nemaže). 4) Načíst novou verzi (cache `hokej-v101`). 5) **🔒 Vyžadovat verzi: ne** (žádná nová pole). 6) Test: `docs/testy-rucni.md` kap. 8.

⚠️ SAHÁ NA PLATBY (`views/payments.js` – nová funkce `excMany`, nové `domain/block-exc.js`, `views/block-exc-view.js`, `views/tariff-detail-view.js`; výpočty předpisů, vyúčtování a úhrad beze změny).

**Přidáno**
- **Řádek stavu na kartě události** (`src/views/event-badges.js`, `src/domain/event-status.js`): správce pokladny (manager, pokladník) vidí 💰 vyúčtováno, ✅ / 💳 zaplaceno X/Y s částkou, ⏰ počet po splatnosti, u uplynulé události s náklady ⚠️ vyúčtování neuzavřeno. Trenéři (právo číst hodnocení) u tréninků dnes a v minulosti 📋 plán / bez plánu, ⏱ uzavřen / probíhá / nespuštěn, ⭐ ohodnoceno N hráček / bez hodnocení. Stav tréninků = jednorázové čtení `trplan`, `trlive`, `treval` (platí 5 min, `S.trs`), hráčky a hostující nic nečtou.
- **⚖️ Tarify → klepnutí na hráčku** (`src/views/tariff-detail-view.js`, `src/domain/tariff-detail.js`): souhrn sezóny (skutečně vs. druhý způsob), hodnota ledu na uzavřených událostech, kde byla (náklady ÷ hráčky v poli), využití v %, **Kdyby neplatila** – o kolik přijde pokladna a o kolik by se platba zvedla ostatním (příspěvky na hráčku s příspěvkem, poplatky na spoluplatící v události); 📅 po měsících předpisy a navštívené události (led, platila / v příspěvku, druhý způsob). 💡 tip na úlevu při využití pod 50 % u příspěvku. Odkaz 🕘 Historie placení. Osvobozené a 0 % klepnutím na jméno.
- **Team → 💰 Platby → 🔓 Výjimky** (`src/views/block-exc-view.js`, `src/domain/block-exc.js`): ⛓ Blokované / 🔓 S výjimkou, výběr hráček (Vybrat vše, 🔍), volitelně i předpisy před splatností, důvod do záznamů; udělení / zrušení druhým klepnutím.
- `src/views/payments.js` – `excMany()`: hromadná výjimka (předpisy jedné osoby v jedné dávce se souhrnem dlužníků, audit na osobu, nejvýš 120 předpisů na dávku).
- Testy: `tests/v224-status.test.js` (5); kouřový test – Minulé se štítky, ⚖️ detail hráčky, 🔓 Výjimky se zápisem (data: uzavřené vyúčtování e0, předpis po splatnosti).

**Změněno**
- `src/views/events.js` – karta události s řádkem stavu, `src/views/finance.js` – čip 🔓 Výjimky, rozbalení řádku v ⚖️ Tarify, `src/core/state.js` – `trs`.
- ❓ Nápověda: Události (řádek stavu), kap. 12 (⚖️ detail, 🔓 Výjimky).

**Beze změny:** výpočty pokladny, uzavření vyúčtování, úhrady, výjimka jednoho předpisu (🔒 / 🔓 u předpisu), pravidla databáze, živý zápis, trénink, statistiky.

**Ověřeno:** `npm test` 383 / 383. `npm run smoke` – 8 rolí bez chyb, 217 obrazovek (štítky 💰 u managera a pokladníka, 🏒 u trenérů; ⚖️ detail a 🔓 Výjimky se zápisem u správců pokladny).

## v22.3 (26. 10. 2026) – 🕘 zpětná změna způsobu placení, ⚙ sloupce výpisu z banky
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat). 3) Nahrát soubory ze zipu – zip obsahuje i v22.2 (pokud v22.2 ještě není nahraná, stačí tento zip). Nové soubory `src/views/pay-history.js`, `tests/pay-history.test.js` (a z v22.2 `src/domain/bank-match.js`, `src/views/bank-pair.js`, `tests/bank-match.test.js`); nic se nemaže. 4) Načíst novou verzi (cache `hokej-v100`). 5) **🔒 Vyžadovat verzi: ne.** 6) Test: `docs/testy-rucni.md` kap. 6 a 7.

⚠️ SAHÁ NA PLATBY (`domain/cash.js` – nové funkce, `domain/bank-match.js`, `views/bank-pair.js`, nové `views/pay-history.js`; výpočty předpisů beze změny).

**Přidáno**
- **🕘 Historie placení** hráčky (`src/views/pay-history.js`, správce pokladny): v okně hráčky (tlačítko pod platebními poli) a v Team → 💰 Platby → Podle hráček. Přehled dosavadních úseků, zpětná změna „od měsíce – do měsíce – způsob“ (prázdné do = trvale), po rozsahu se vrátí tehdejší způsob. Zápis `plpay/{pid}` (`grpH`, `grp`) + audit v jedné dávce, potvrzení druhým klepnutím. Pak dopad: vystavené příspěvky v období (🗑 smazat nezaplacený) a uzavřená vyúčtování, kde byla přihlášená (↩ otevřít událost – znovu otevřít a uzavřít ručně).
- `src/domain/cash.js` – `grpHRange()` (historie s rozsahem měsíců, bez opakování stejného způsobu), `grpSpans()` (úseky pro zobrazení).
- **⚙ Sloupce výpisu** (Platby → ☑ Hromadně): když se formát výpisu nepozná, otevře se sám – volba řádku záhlaví a sloupců (částka, VS, datum, plátce, zpráva, id pohybu) s ukázkou hodnoty; 💾 uložení pro účet týmu do `settings/cash.bank[účet]` (příště se použije samo, změna banky = jednou znovu přiřadit), ↺ Automaticky, 🗑 Zapomenout uložené.
- `src/domain/bank-match.js` – `readStatement(text, {map, hi})`, `mapDoc()`, `colKey()`; zpráva se pozná i v anglických sloupcích (note, memo, description…).
- Testy: `tests/pay-history.test.js` (5), přiřazení sloupců v `tests/bank-match.test.js` (2); kouřový test – 🕘 Historie placení s uložením, výpis neznámé banky s ručním přiřazením.

**Změněno**
- `src/domain/requests.js` – `impactOf()` umí i konec rozsahu (`until`); schvalování žádostí beze změny.
- `src/views/request-list.js` (`evFlags`) a `src/views/money.js` (`deleteContrib`) – jen export pro 🕘 (logika beze změny).
- ❓ Nápověda kap. 12: 🕘 Historie placení, ⚙ Sloupce výpisu.

**Beze změny:** výpočet předpisů a vyúčtování (řídí se historií jako dosud), žádosti o změnu placení, ruční změna způsobu v okně hráčky (platí od běžného měsíce), pravidla databáze, živý zápis, trénink.

**Ověřeno:** `npm test` 378 / 378. `npm run smoke` – 8 rolí bez chyb, 193 obrazovek (🕘 uložení u managera, trenéra-pokladníka a pokladníka; výpis neznámé banky → ruční sloupce → 1 přesná shoda).

## v22.2 (26. 10. 2026) – ⏱ ▶ Teď v živém tréninku, ☑ hromadné úhrady a 🏦 párování výpisu z banky
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat). 3) Nahrát soubory ze zipu (nové `src/domain/bank-match.js`, `src/views/bank-pair.js`, `tests/bank-match.test.js`; nic se nemaže). 4) Načíst novou verzi (cache `hokej-v99`). 5) **🔒 Vyžadovat verzi: ne** (nové pole `bt` v pokladně starší verze jen nečtou). 6) Test: `docs/testy-rucni.md` kap. 6.

⚠️ SAHÁ NA PLATBY (`src/views/payments.js` – nová funkce `payMany`, stávající úhrady beze změny).

**Přidáno**
- ⏱ Živý trénink → 📋 Zbytek plánu: u každého dalšího bloku **▶ Teď** (druhým klepnutím) – současný blok skončí hned, bloky mezi se pro dnešní průběh vypustí, hodiny skočí na začátek zvoleného bloku (např. nestíháme cvičení, ale hra na konci zůstane). Souhrn přejmenován na „📋 Zbytek plánu – přeskočit / zkrátit“, krátký popis ovládání.
- `src/domain/training-live.js` – `jumpPatch()` (úpravy `adj` / `skip` + čas skoku; stejná pole dokumentu `trlive` jako dosud).
- Team → 💰 Platby → čip **☑ Hromadně** (`src/views/bank-pair.js`): 🏦 načtení výpisu z banky (CSV, UTF-8 i windows-1250; Fio, ČSOB, KB, Air Bank, Raiffeisen, Moneta, ČS – sloupce podle záhlaví), párování příchozích plateb s nezaplacenými předpisy (VS předpisu → osobní VS rozdělený od nejstaršího předpisu → číslo ve zprávě), přesné shody předvybrané, částečná úhrada / přeplatek / shoda jen ve zprávě ke kontrole, nespárované příjmy a už zapsané pohyby zvlášť; při dvou účtech volba účtu výpisu. ☑ Ruční výběr nezaplacených předpisů po událostech (🔍 hledání, Vybrat vše). Spodní lišta ✅ Zapsat úhrady (počet, součet), druhým klepnutím.
- `src/domain/bank-match.js` – `readStatement`, `matchStatement`, `parseCsv`, `parseAmount`, `parseDate`, `vsNorm`.
- `src/views/payments.js` – `payMany()`: hromadná úhrada (příjem do pokladny + zaplaceno u předpisu; předpisy jedné osoby v jedné dávce se souhrnem dlužníků, nejvýš 120 předpisů na dávku). Pohyb z výpisu nese datum platby a značku `bt` (opakované načtení stejného výpisu ho nenabídne).
- Testy: `tests/bank-match.test.js` (8), `jumpPatch` v `tests/training-live-adj.test.js` (2); kouřový test – ▶ Teď v živém tréninku, ☑ Hromadně se zápisem.

**Změněno**
- ❓ Nápověda: kap. ⏱ Živý trénink (▶ Teď), kap. 12 (☑ Hromadně a výpis z banky).

**Beze změny:** jednotlivá úhrada 💳, ✅ Zaplatila vše, předpisy a vyúčtování, výpočty pokladny, pravidla databáze, živý zápis, statistiky, plán tréninku (uložený plán se skokem nemění).

**Pozn.:** XLSX / PDF výpis se nečte – v bankovnictví zvolit export CSV. Přeplatek se nezapisuje (jen upozornění) – zapsat ručně jako vklad nebo ponechat na další předpis.

**Ověřeno:** `npm test` 371 / 371. `npm run smoke` – 8 rolí bez chyb, 177 obrazovek (▶ Teď u všech, kdo řídí trénink; ☑ Hromadně se zápisem u managera, trenéra-pokladníka a pokladníka).

## v22.1.3 (26. 10. 2026) – ⚖️ porovnání placení jen pro pokladníka, 📊 docházka v Moje platby
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat). 3) Nahrát soubory ze zipu (nic nového se nemaže, žádný nový soubor v `src/`). 4) Načíst novou verzi (cache `hokej-v98`). 5) **🔒 Vyžadovat verzi: ne.** 6) Test: `docs/testy-rucni.md` kap. 5.

**Přidáno**
- Team → 💰 Platby → čip **⚖️ Tarify** (správce pokladny, `src/views/finance.js`): za sezónu u každé hráčky (bez brankářek, ukončených a hostujících) způsob placení, koeficient, docházka sezóny, skutečně předepsáno → druhý způsob placení a verdikt *nevyužívá* (platí příspěvek, za události by vyšla levněji) / *💡 příspěvek* (platí za události, příspěvek by se vyplatil) / *stejně* / *využívá*. Řazení: nejdřív ty, kterým by se vyplatila změna (podle rozdílu). Osvobozené a koeficient 0 % vypsané zvlášť.
- `src/domain/economy.js` – `tariffRows()` (výpočet přes stávající `myMonths` + `compareMonths`, beze změny jejich logiky).
- Moje platby → 📅 Po měsících: karta **📊 Moje docházka** (uplynulé události sezóny: účast, %, 🚫, ❌, ❓, bez odpovědi; tréninky / domácí / venkovní zápasy) a u každého měsíce „účast X z N“ (`src/views/mine.js`).
- `src/domain/attendance.js` – `attByMonth()` (docházka člena po měsících, z `attSummary`).
- Testy: `tariffRows` (`tests/pm-months.test.js`), `attByMonth` (`tests/attendance-nos.test.js`); kouřový test – kroky Team → Platby → ⚖️ Tarify a Moje platby → Po měsících.

**Změněno**
- Moje platby: karta **⚖️ Kdybych platila jinak** se hráčkám už nezobrazuje (zatím není žádoucí). Porovnání zůstává pro správce pokladny v ⚖️ Tarify a v okně žádosti o změnu placení.
- ❓ Nápověda: kap. 11 – místo ⚖️ Kdybych platila jinak 📊 Moje docházka; kap. 12 – Team → 💰 Platby → ⚖️ Tarify; text 💲 Doplnit ceny (i v ⚙️ → Pokladna).

**Beze změny:** předpisy, úhrady, výpočty pokladny, žádosti o změnu placení, pravidla databáze, živý zápis, statistiky, trénink.

**Pozn.:** docházka se načítá jen pro aktuální sezónu (plán, Otevřené drobnosti 8) – v Moje platby ◀ starší sezóna ukáže docházku prázdnou.

**Ověřeno:** `npm test` 361 / 361. `npm run smoke` – 8 rolí bez chyb (155 obrazovek; ⚖️ Tarify u pokladníka, 📊 Moje docházka u hráčky).

## v22.1.2 (26. 10. 2026) – úklid U1, část 3: plán a živý trénink po částech, komentáře pravidel
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules: změněny jen komentáře** – publikovat není nutné (lze kdykoli). 3) Nahrát soubory ze zipu (nové `src/views/trplan-edit.js`, `src/views/trlive-alerts.js`; nic se nemaže). 4) Načíst novou verzi (cache `hokej-v97`). 5) **🔒 Vyžadovat verzi: ne.** 6) Test: `docs/testy-rucni.md` kap. 4.

**Změněno (beze změny chování)**
- `src/views/trplan-view.js` (41 kB) rozdělen: karta plánu, okno cvičení a společné pomůcky (`trplan-view.js`, 18 kB) a úprava plánu na celé stránce (`trplan-edit.js`, 23 kB – vykreslení, obsluha, uložení se sloučením). `event-detail.js` bere `planEditor` z `trplan-edit.js`.
- `src/views/trlive-view.js` (35 kB → 30 kB): vibrace, zvuk, ⌚ oznámení a Wake Lock do `trlive-alerts.js` (6 kB). Kód přesunut beze změny.
- `firestore.rules` – jen komentáře: odstraněny odkazy na historii (OM2, v21.9.1, zrušené ⚙️ Kontrola dat); mrtvé pomocné funkce nejsou (všech 60 se používá); logika pravidel beze změny (ověřeno porovnáním bez komentářů).
- `src/domain/private-data.js` – komentáře: náhrada ze starých polí neexistuje jako samostatná větev (připojení `plpay` / `staffpay` / `attnote` je potřeba i dnes), kód beze změny.
- Kouřový test: kroky úpravy plánu (⏱ +1 min, + blok), opakovatelná náhoda (stejná id v každém běhu), role běží souběžně (≈ 15 s místo 60 s).

**Beze změny:** chování a vzhled, data, logika pravidel, živý zápis, pokladna, statistiky, docházka, trénink.

**Ověřeno:** `npm test` 359 / 359. `npm run smoke` – 8 rolí bez chyb (143 obrazovek). Porovnání HTML s v22.1.1: **shoda všech 143 obrazovek** (včetně úpravy plánu a živého tréninku).

**Úklid U1 celkem (v22.1 – v22.1.2):** živá dokumentace 398 kB → 108 kB (zbytek v `docs/archiv/`), vstup pro nové vlákno = `docs/STAV.md` (2 kB) + `docs/KONVENCE.md` (16 kB) místo ~95 kB. Kód aplikace 1 231 kB → 1 206 kB. Největší soubory pro čtení při úpravě: `events.js` 51 → 9 kB, `storage.js` 50 → 33 kB, `trplan-view.js` 41 → 18 kB, `trlive-view.js` 35 → 30 kB. Nový kouřový test všech rolí s porovnáním HTML.

## v22.1.1 (26. 10. 2026) – úklid U1, část 2: mrtvý kód, společné pomůcky, rozdělení Událostí a datové vrstvy
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat). 3) Nahrát soubory ze zipu (nové `src/views/event-core.js`, `src/views/event-detail.js`, `src/views/event-form.js`, `src/data/cfg-api.js`, `src/data/backup.js`; nic se nemaže). 4) Načíst novou verzi (cache `hokej-v96`). 5) **🔒 Vyžadovat verzi: ne.** 6) Test: `docs/testy-rucni.md` kap. 3.

**Změněno (beze změny chování)**
- `src/views/events.js` (51 kB) rozdělen: `events.js` (seznam, kalendář, karta, režimy pokladny v Team – 9 kB), `event-core.js` (styly, konstanty, sjednocený seznam událostí, odpovědi, zápis odpovědi s důvodem, okno s důvodem – 15 kB), `event-detail.js` (detail události – 19 kB), `event-form.js` (formulář – 6 kB). Kód přesunut beze změny.
- `src/data/storage.js` (50 kB → 33 kB): rozhraní okna ⚙️ do `src/data/cfg-api.js` (`cfgApi(C)` – účet, členové, náhled role, brána verze, matice práv) a zálohy do `src/data/backup.js` (`backupApi(C)` – ⚠️ záloha, CSV, obnova včetně ochrany účtů v `settings/cash`; kód beze změny). Stav účtu dostávají přes kontext `C` (funkce `user()`, `role()` …); `HK` a `HK.cfg` mají stejné položky.
- Společné pomůcky v `src/core/utils.js`: `clamp` (dříve 3 kopie v `training-plan`, `training-live`, `line-split`), `ceil` (3 kopie v `budget`, `budget-track`, `economy`; `cash.js` má vlastní – pokladna se nemění), `reqWord` (3 kopie „žádost / žádosti / žádostí“), `clone` (místo kopií ve `storage.js`, `trplan-view.js`, `plan-reuse.js`).
- Testy čtoucí zdroj Událostí a člena týmu (`tests/r-quick.test.js`, `tests/d3-cleanup.test.js`, `tests/self-member.test.js`) čtou nové soubory – kontroly beze změny.
- Kouřový test: krok formuláře + Trénink, zástupce Firebase čte i kolekci `members` (seznam členů v ⚙️).

**Odstraněno (mrtvý kód):** `blockStart`, `playerGroup` (`domain/training-live.js`), `whenLine` (`events.js`), `stars` a tři nepoužité `stamp` (`line-split-view.js`, `trplan-reuse.js`, `trplan-view.js`), nepoužité importy po přesunu.

**Beze změny:** chování a vzhled všech obrazovek, data, pravidla, živý zápis, pokladna, statistiky, docházka, trénink.

**Ověřeno:** `npm test` 359 / 359. `npm run smoke` – 8 rolí bez chyb (133 obrazovek včetně formuláře události a seznamu členů v ⚙️). Porovnání HTML s v22.1 (stejná data, zmrazený čas): **shoda všech 133 obrazovek**. Velikost: `events.js` 51 → 9 kB (+ 15 + 19 + 6 kB), `storage.js` 50 → 33 kB (+ 11 + 7 kB); kód aplikace celkem −0,6 kB.

## v22.1 (26. 10. 2026) – úklid U1, část 1: dokumentace, kouřový test, texty pokladny
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat). 3) Nahrát soubory ze zipu a **smazat** `docs/archiv-plan-v18.md`, `docs/plan-v18.md`, `docs/plan-trenink.md` (obsah je v `docs/archiv/`). 4) Načíst novou verzi (cache `hokej-v95`). 5) **🔒 Vyžadovat verzi: ne** (tvar dat se nemění). 6) Test: `docs/testy-rucni.md` kap. 2. Kouřový test na počítači: jednou `npm install`, pak `npm run smoke`.

**Přidáno**
- `docs/STAV.md` – krátký vstup pro každé vlákno (verze, cache, pravidla, k testu, další krok, trvalá rozhodnutí).
- `docs/plan.md` – jen nehotové fáze (E5, K2, N, P2, G, E6, H, F, M) a otevřené drobnosti.
- `docs/archiv/` – `CHANGELOG-do-v20.md` (záznamy v20.7.1 a starší beze změny), `plan-v18-do-v20.md` (dřívější `docs/archiv-plan-v18.md`), `plan-v18-v21.md` a `plan-trenink-v21.md` (dřívější plány), `testy-rucni-v21.md` (otestované kapitoly ručního testu).
- **Kouřový test** `tests/smoke/` (`npm run smoke`, jsdom jako devDependency – `npm test` dál bez instalace): 8 rolí (manager, trenér s 💰 i bez, asistent, asistent s hráčkou, hráčka, hostující, pokladník), zástupce Firebase s daty (where, getDocs, getDoc), scénáře start, všechny záložky, ⚙️ a sekce, ❓ nápověda, rychlé tlačítko u události, detail tréninku s plánem a řadou cvičení, úprava plánu, ⏱ živý trénink; `--save` uloží HTML obrazovek, `smoke-compare.mjs` porovná dvě verze. Postup v `docs/KONVENCE.md` kap. 5.

**Změněno**
- ⚠️ **Jen texty pokladny (logika beze změny):** „trenér a pokladník“ / „trenér nebo pokladník“ → **„správce pokladny“** v nápovědě (kap. 1, 2, 3, 4, 5, 9, 12) a v hláškách `src/data/storage.js` (smazání vyúčtované události, přepočet dlužníků, doplnění cen), `src/views/mine.js`, `src/views/cash-settings.js`, `src/views/request-list.js`, `src/views/budget-view.js`, `src/views/events.js` (odložené drobnosti 4 a 8).
- Dokumentace zkrácená: `CHANGELOG.md` jen v21+, `docs/KONVENCE.md` (mapa souborů po řádcích, kolekce Tréninku v tabulce, kouřový test), `README.md` (jen pro uživatele a správce), `docs/prompt-dalsi-vlakno.md` (krátká šablona bez historie), `docs/testy-rucni.md` (rychlá kontrola + netestované).
- Hlavičky souborů nejvýš 5 řádků o současném stavu (40 souborů); podrobná pravidla pokladny (`cash.js`), Zpět (`nav.js`) a QR (`mine.js`) přesunuta k příslušným sekcím. Jen komentáře – ⚠️ u `cash.js`, `bank-account.js`, `mine.js`, `qr-image.js`, `cash-settings.js`, `payments.js`, `money.js`, `cashbook.js`, `finance.js`, `request-list.js` se mění jen komentáře.
- `package.json` – skript `smoke`, devDependency `jsdom`.

**Beze změny:** chování aplikace, data, pravidla databáze, živý zápis, pokladna (kromě textů), statistiky, docházka, trénink.

**Ověřeno:** `npm test` 359 / 359. `npm run smoke` – všech 8 rolí bez chyb v konzoli (128 obrazovek). Porovnání vykresleného HTML s v22.0 (stejná data, zmrazený čas): shoda 120 obrazovek, odlišná jen ❓ nápověda (8 rolí – změněné texty pokladny). Úspora: živá dokumentace (README, CHANGELOG, docs bez archivu) **398 kB → 101 kB**, zdrojový kód aplikace **1 231 kB → 1 207 kB** (−24 kB, komentáře a texty).

## v22.0 (26. 10. 2026) – K-T4: 🔁 řada cvičení v lince – každé cvičení vlastní čas v okně bloku
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat; musí být publikovaná pravidla v21.9.1). 3) Nahrát soubory (nový `tests/lane-seq.test.js`; nic se nemaže). 4) Načíst novou verzi (cache `hokej-v94`). 5) **Po aktualizaci všech trenérů nastavit 🔒 Vyžadovat verzi 22.0** – starší verze by při uložení plánu řady cvičení zahodila (nechá jen první cvičení linky).

**Přidáno**
- **🔁 Řada cvičení v lince** (přání 26. 10.: blok je pro všechny stejný, hráčky a brankářky v něm cvičí odděleně a jinak časově rozdělené): v úpravě plánu u linky, která se netočí (blok 👥 Společně, souběžná linka, 🥅 linka stanovišť) tlačítko **🔁 Víc cvičení s vlastním časem** – cvičení pod sebou, každé s ⏱ −/+ / číslem, ↑ pořadí, 🗑, **+ Cvičení** (nejvýš 8), „Jedno cvičení na celý blok“ vrátí linku zpět. Výběr cvičení převezme čas z banky, dokud ho trenér nezmění. Pod řadou **Součet x z y min · volno** (⛔ když se nevejde do bloku – čas bloku určuje hlavní trenér).
- **Kontrola plánu:** ⛔ řada delší než blok, ⚠️ volno v řadě, ⚠️ cvičení řady bez výběru.
- **Karta plánu:** u linky s řadou „🔁 N cvičení“ a pod tím čas začátku, cvičení a délka (klepnutím okno cvičení), případně volno do konce bloku.
- **⭐ Moje linky:** v úpravě plánu ⭐ u linek, které vedu (🎓 trenér linky z „⚙ Další volby“), a přepínač **⭐ Jen moje linky** (ostatní bloky jen ke čtení) – asistent si naplánuje jen cvičení brankářek v čase bloku hlavního trenéra.
- **Sloučení uložení:** když plán mezitím uložil jiný trenér, uložení ho nepřepíše naslepo – kdo měnil jen řady cvičení, uloží se do nejnovějšího plánu jen jeho řady; kdo měnil bloky, uloží svůj plán, ale řady linek, které neměnil, zůstanou z nejnovější verze (hláška řekne, s kým se sloučilo).
- **⏱ Živý trénink:** na mé lince s řadou velký odpočet do konce **mého cvičení** („🔁 moje cvičení 2/3“, konec bloku menší), seznam řady s ✓ / ▶, „Za m:ss → 🔁 cvičení 3/3“, vibrace / zvuk 60 s a 10 s před koncem cvičení, ⌚ oznámení „Teď / Potom“ po cvičeních řady, ⭐ výzva k hodnocení hráček hned po skončeném cvičení řady, ⏲ stopky u měřeného cvičení řady.
- Doména `src/domain/training-plan.js`: `seqOk`, `laneSeq`, `seqMinutes`, `seqBlank`, `seqStart`, `seqTimes`, `seqStep`, `seqLid`, `expandLanes`, `mergePlan`; `src/domain/training-live.js`: `laneSub`. Testy `tests/lane-seq.test.js`.

**Změněno**
- Plán `trplan` – linka může mít `seq: [{id, drill, dn, di, dur}]`; `drill` / `dn` / `di` linky = první cvičení řady (starší verze ukáže aspoň to). Šablony a ⧉ kopie řady přenesou.
- ⭐ Hodnocení a ⏲ měření – cvičení řady má vlastní klíč `blok_linka-cvičení` (`evalLanes`, `measLanes`); 📊 pokrytí dovedností počítá minuty po cvičeních řady; použití cvičení v plánech (`drillUsage`) i z řad.
- Trenér linky je vidět v hlavičce linky v úpravě plánu.

**Beze změny:** pravidla databáze, točení stanovišť (točící se stanoviště řadu nemají), plány bez řad, živý zápis, pokladna, statistiky, docházka, žádosti, nepřítomnost, hostující.

**Ověřeno:** `npm test` 359 / 359 (nový `tests/lane-seq.test.js` – normalizace, časy, kontrola, virtuální linky, pokrytí, živý trénink, sloučení). Kouřový test jsdom (scratchpad, zástupce Firebase s daty): trenér – karta plánu s dvěma řadami, okno cvičení řady, ⏱ živý trénink 200 s po startu → „🔁 moje cvičení 1/2“, odpočet 4:3x, „→ 🔁 cvičení 2/2“; úprava plánu – součty řad, +1 min, ⭐ Jen moje linky (1 z 2 bloků k úpravě), převod linky bloku 2 na řadu, uložení se sloučením se změnou jiného trenéra (hláška „sloučeno … petr“); asistent – „🔁 moje cvičení 2/3“, odpočet 3:3x, ⭐ výzva k hodnocení 1. cvičení brankářek; bez chyb v konzoli.

## v21.9.1 (26. 10. 2026) – oprava: člen realizačního týmu, který je zároveň hráčka, se hlásí na události jako hráčka
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules publikovat PŘED kódem** (`plpay` – číst smí i manager / trenér / asistent propojený s hráčkou, jen svůj dokument; nic jiného se nemění). 3) Nahrát soubory (nový `tests/self-member.test.js`; nic se nemaže). 4) Načíst novou verzi (cache `hokej-v93`). 5) ⚙️ → Členové týmu: u dotčené členky (role Asistent / Trenér + 💰 Pokladník) znovu zadat stejný e-mail, stejnou roli, člena realizačního týmu, pokladníka **a vybrat i její hráčku** („— je zároveň hráčka (volitelné) —“) → Přidat člena (= změna nastavení). 6) 🔒 Vyžadovat verzi **nenastavovat** (není potřeba; starší verze jen přihlásí člena týmu jako dřív).

**Opraveno**
- **Hrající člen realizačního týmu** (např. hráčka s rolí Asistent kvůli zadávání událostí a s příznakem Pokladník) se na kartě události přihlašovala jako člen realizačního týmu 🎓. Účet s rolí Manager / Trenér / Asistent teď může mít v ⚙️ → Členové týmu kromě člena realizačního týmu **volitelně i hráčku** (ne hostující 🎟); rychlá tlačítka na kartě události pak platí za **hráčku (přednost)**, v detailu události je nahoře „Tvoje odpověď“ za hráčku. Bez propojené hráčky beze změny (za člena realizačního týmu). Docházku člena realizačního týmu jde dál odkliknout v detailu události.

**Změněno**
- `src/domain/event-helpers.js` – `selfMember(pid, tid, hráčky, tým, jenVlastní)`: za koho se účet hlásí (aktivní hráčka má přednost, role Hráčka nikdy za člena týmu); `src/views/events.js` ho používá pro `S.evp`, „Tvoje odpověď“ i pro člena týmu, který je zároveň hráčka.
- `src/data/storage.js` – `saveMember` zapíše `pid` i u rolí manager / trener / asistent, když je hráčka vybraná (kontrola: ne hostující); seznam členů a 👤 Účet ukazují i propojenou hráčku.
- `src/views/settings-view.js` – výběr hráčky ve formuláři členů je vidět u všech rolí; u role Hráčka / Hostující povinný, u ostatních „— je zároveň hráčka (volitelné) —“.
- `firestore.rules` – `plpay/{id}` čte i `isStaff()` s `members.pid == id` (vlastní platební pole hráčky, Moje platby). Členové (`members`) bez změny – zapisuje je manager.

**Beze změny:** docházka za ostatní, 🚫, blokace dluhem (počítá se za hráčku), pokladna a předpisy, živý zápis, statistiky, trénink, žádosti, nepřítomnost, hostující, práva rolí (role zůstává Asistent / Trenér).

**Ověřeno:** `npm test` 347 / 347 (nový `tests/self-member.test.js`, upraven test pravidel `plpay` v `tests/privacy.test.js`). Kouřový test jsdom (scratchpad, zástupce Firebase s `getDocs` / `getDoc` z dat): asistent + pokladník s hráčkou i členem týmu → rychlá tlačítka za hráčku, „Jdu“ zapíše `attendance/e1_p1`; trenér jen s členem týmu → `attendance/e1_t1` (beze změny); hráčka → `attendance/e1_p1`; manager ⚙️ → Členové: výběr hráčky u Asistenta s popiskem „volitelné“, u Hostující skrytý člen týmu, uložení asistenta s hráčkou zapíše `members/{e-mail}` = {role: asistent, rv: 2, pid, tid, cash}; bez chyb v konzoli.

## v21.9 (26. 10. 2026) – K-T3: 🏃 štafeta ve stopkách
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat; musí být publikovaná pravidla v21.8). 3) Nahrát soubory (nové `src/domain/relay.js`, `tests/relay.test.js`; nic se nemaže). 4) Na telefonech ⚙️ → 👤 Účet → Načíst novou verzi (v21.9, cache `hokej-v92`). 5) Test podle **docs/testy-rucni.md – sekce 9**. **🔒 Vyžadovat verzi: ne** (nové pole `rl` starší verze nemaže ani nečte; 🔒 21.8 z minulé verze platí).

**Přidáno**
- **🏃 Štafeta ve stopkách** (jen měření času; v okně ⏲ stopek přepínač ⏱ Jednotlivě / 🏃 Štafeta – z karty ⏲ Výsledky měření i z ⏱ živého tréninku): 2–4 skupiny A–D, rozdělení 🔀 střídavě nebo nasazením klepnutím (vybrat skupinu, klepat jména v pořadí běhu; klepnutí ve skupině vyřadí), změna počtu skupin zachová zařazené. **▶ Start štafety** = všechny neprázdné skupiny naráz; velké tlačítko skupiny (jméno běžící, kolikátá / z kolika, další na řadě, úsek a celkem) – klepnutí = předávka, ↩ vrátí poslední předávku, ✕ Zrušit štafetu (druhým klepnutím, bez uložení). Po doběhnutí všech skupin se zapíše jednou dávkou: **úsek = pokus hráčky** (`trms…ms`, pořadí hráček beze změny) a **běh skupin** do `trms/{eid}.r.{linka}.rl = [{at, g: [{p: [pořadí], t: s}]}]` (nejvýš 20 běhů); výsledek s pořadím skupin a časy úseků, ↺ Znovu se stejnými skupinami, ✎ Upravit skupiny. Zavření okna při běžící štafetě se ptá druhým klepnutím. V kartě výsledků řádek „🏃 Štafeta N×“ s posledními 3 běhy (skupiny podle času a jejich hráčky) – vidí celý tým jako ostatní výsledky měření.
- Doména `src/domain/relay.js` (`relaySplit`, `relayToggle`, `relayResize`, `relayStart`, `relayTap`, `relayUndo`, `relayDone`, `relayLive`, `relayRank`, `relayPatch`, `relayLine`) + `tests/relay.test.js`.

**Beze změny:** jednotlivé stopky, počty a body, pravidla (`trmsOk` hlídá jen velikost `r`), živý trénink, plán, hodnocení, vše mimo Trénink.

**Ověřeno:** `npm test` 339 / 339. Kouřový test jsdom (trenér): karta výsledků s řádkem 🏃 Štafeta, okno stopek → 🏃 Štafeta, 2 skupiny, start, 3 předávky → „Doběhly všechny skupiny“, zápis `trms/e1` s pokusy 3 hráček a 2 běhy v `rl`; bez chyb v konzoli.

## v21.8 (26. 10. 2026) – K-T2: ⏱ živý trénink podle skutečnosti, ☕ pauza v plánu, název HockeyCoach, sbalená docházka
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules publikovat PŘED kódem** (`trliveOk` dovolí pole `adj` a `skip`; ostatní beze změny – pravidla v21.6 s kolekcí `treval` v souboru jsou). 3) Nahrát soubory (nový jen `tests/training-live-adj.test.js`; nic se nemaže). 4) Na telefonech ⚙️ → 👤 Účet → Načíst novou verzi (v21.8, cache `hokej-v91`). Ikona na ploše se přejmenuje až po přeinstalaci (název z manifestu). 5) Test podle **docs/testy-rucni.md – sekce 8** (+ rychlá kontrola sekce 6). 6) **🔒 Vyžadovat verzi 21.8 – ano, hned po nahrání na všechny telefony realizačního týmu** (starší verze nezná ☕ pauzu – při úpravě plánu by z ní udělala prázdný blok – a nepočítá s vypuštěnými / zkrácenými bloky, ukazovala by jiný čas).

**Přidáno**
- **⏱ Živý trénink podle skutečnosti** (plán je jen návod): nahoře „do konce tréninku m:ss · plán přetahuje o N min / rezerva N min / plán sedí“ (z konce události, pauza přetahování zvětšuje); **✂ −1 min** zkrátí právě běžící kolo (posun hodin, nejdál na konec kola); **📋 Zbytek plánu** dole (sám se rozbalí, když plán přetahuje aspoň o minutu): další bloky −/+ o minutu nebo ⏭ vypustit / ↩ vrátit – **jen pro tento průběh**, uložený plán se nemění. Upravit jde jen bloky, které ještě nezačaly. Data `trlive/{eid}`: `adj {id bloku: min}`, `skip [id bloku]`, zapisuje se se stavem hodin (řídící, čas serveru); ▶ start / ↺ znovu je vynuluje. Doména `liveBlocks`, `canAdj`, `adjPatch`, `liveRest`, `liveBudget`, `cutSec`, `liveCtl("keep")` – poloha, posuny ⏮ / ⏭, upozornění, ⌚ oznámení i hodnocení po kole počítají s upraveným průběhem (vypuštěný blok = délka 0, indexy bloků zůstávají).
- **☕ Pauza v plánu** (rozhodnutí: blok, ne cvičení – nezanáší banku, hodnocení, měření ani 📊 pokrytí dovedností): v úpravě plánu **+ ☕ Pauza** (popisek, výchozí „Pití“, čas 2 / 3 / 5 / 10 min nebo −/+), v kartě šedý řádek „☕ Pití · 3 min“, v živém tréninku velký nápis a v oznámení „☕ Pauza“; výzva ⭐ po kole během pauzy nabídne cvičení před pauzou. Data `trplan.blocks[].brk` (text), bez linek; `isBreak`, `breakBlank`, `planDoc`, `planIssues`, `prevSpot`.
- **🎽 Dres pro hráčku:** v kartě plánu „Tvoje skupina … · 🎽 vezmi si modrý / žlutý / zelený / růžový dres“.

**Změněno**
- **⏱ Živý trénink jen pro realizační tým** (`HK.can("sport")`) – hráčky ho v kartě plánu nevidí (telefon na ledě nemají, plán si přečtou předem). Pravidla čtení `trlive` beze změny (`trplan r`).
- **Název aplikace HockeyCoach** (místo „Hokej – zápasy“): záhlaví, titulek, přihlašovací obrazovka (`APP_NAME`), manifest (`name`, `short_name`). Značka zálohy `hokej-zapasy` a cache `hokej-vNN` beze změny.
- **Události:** nadpis a zkrácené datum v jednom řádku („🏒 Trénink · Po 27. 10.“) v seznamu i v detailu, pod ním čas, sraz a místo; hlavička detailu podbarvená jako záhlaví karet; v kartě seznamu bez slova „Přihlášeno“. **👥 Docházka** v detailu je sbalená (v záhlaví ✅ ❓ ❌ 🚫), rozbalení se pamatuje pro otevřenou událost.
- **Team – soupiska a realizační tým:** místo „Upravit“ / „Smazat“ malá tlačítka ✏️ / 🗑 (potvrzení „🗑 Smazat?“), text se nezalamuje (`.ib` v `styles/main.css`).

**Beze změny:** živý zápis zápasu, pokladna, statistiky, docházka (jen zobrazení), zrušení událostí, žádosti, nepřítomnost, hostující, stopky, hodnocení (kromě přeskočení pauzy). Tvar `trplan` jen rozšířen o `brk`.

**Ověřeno:** `npm test` 335 / 335 (nový `tests/training-live-adj.test.js` – úpravy průběhu, rozpočet času, zkrácení kola, ☕ pauza, pravidla `trliveOk`; upraven test startu hodin o `adj` / `skip`). Kouřový test jsdom (scratchpad, zástupce Firebase s `where` / `getDocs` / `getDoc` z dat): manager, trener, asistent, hracka, trener + 💰, hracka-pokladník – start bez chyb, nadpis s datem v seznamu i detailu, podbarvená hlavička, sbalená docházka, ☕ v kartě plánu, 🎽 dres jen hráčce, ⏱ jen realizačnímu týmu, obrazovka s „do konce tréninku“, 📋 Zbytek plánu, ✂ −1 min, ⏭ vypuštění bloku po převzetí řízení zapíše `skip` do `trlive/e1`; Team ✏️ / 🗑. Hostující beze změny (nová místa nevidí).

## v21.7 (26. 10. 2026) – K-T: trénink jednodušeji – hodnocení po hráčkách, přehlednější detail události, kompaktní stopky, výběr cvičení s hledáním, náhled videa a PDF
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat; pravidla v21.6 – kolekce `treval` – musí být publikovaná). 3) Nahrát soubory (nové `src/views/drill-picker.js`; nic se nemaže). 4) Na telefonech ⚙️ → 👤 Účet → Načíst novou verzi (v21.7, cache `hokej-v90`). 5) Test podle **docs/testy-rucni.md – sekce 7** (+ rychlá kontrola sekce 6). **🔒 Vyžadovat verzi: ne** (tvar dat se nemění).

**Změněno (připomínky z testu 25.–26. 10. 2026)**
- **⭐ Hodnocení po hráčkách** (celkové hodnocení skupiny / cvičení je zbytečné): v ⏱ živém tréninku po skončeném kole vyjede „⭐ Jak šlo hráčkám?“ – seznam hráček, které byly na mém stanovišti v tom kole, řádek = jméno + 😃 🙂 😐 😴 (rychle označit, bez psaní, opětovné klepnutí zruší). Karta v detailu tréninku se jmenuje **⭐ Hodnocení hráček** („neohodnoceno N z M“), po stanovištích jako rozbalovací řádky (otevřené první s neohodnocenou hráčkou), u hráčky 📝 poznámka, u stanoviště 📝 Poznámka ke cvičení; okno linky `#tev` zrušeno. Data beze změny tvaru (`treval/{eid}.r.{linka}.pl.{pid}`), starší celkové hodnocení linky zůstává v datech.
- **Detail události:** hlavička = den a datum, název, 🕔 čas · ⏰ sraz, 📍 místo, ✅ / ❓ / ❌ v jednom řádku a „Útočnice · Obránkyně · Brankářky · Trenéři“ (bez slova „Přihlášeno“); hráčka má v hlavičce **Tvoje odpověď**. Pořadí: výsledek zápasu → rozdělení do pětek → 📋 plán tréninku → docházka → žádosti → pokladna → **⚙ Úpravy události** (✏️ Upravit, ❌ Zrušit, 🗑 Smazat, 🧨) pod rozbalením (otevřené samo při potvrzení), formulář zrušení pod nimi. 🏒 Otevřít zápas zůstává v hlavičce.
- **Podbarvené záhlaví karet** v celé aplikaci (`.cd > h2` nebo řádek s nadpisem na začátku karty – barva `--a2`, světlý i tmavý režim).
- **↻ Rozdělit automaticky** je sbalený, když už je někdo v pětce (ručně rozbalený zůstane otevřený).
- **⏲ Stopky kompaktní:** jeden řádek na hráčku (jméno + pokusy drobně, čas vpravo, ↩ na kraji), název cvičení na jeden řádek – na obrazovku se vejde ~10 hráček; ovládání beze změny.
- **📚 Výběr cvičení v úpravě plánu:** místo dlouhého seznamu tlačítko 📚 → okno přes celou obrazovku s 🔍 hledáním (název, pomůcky, popis, bez ohledu na diakritiku), částí tréninku, dovedností a ⭐ oblíbenými; ✕ Bez cvičení; Zpět zavře.
- **▶ Video a 📄 PDF přímo v aplikaci:** v okně cvičení (plán i banka) ▶ Přehrát video / 📄 Zobrazit PDF – YouTube, Google Disk (video i PDF) a přímý soubor .mp4 / .webm / .mov se přehrají v náhledu (načte se až po klepnutí), jinak odkaz; „otevřít zvlášť ↗“. Popisky polí ve formuláři cvičení vysvětlují týmový Google účet a sdílení „Kdokoli s odkazem“.

**Opraveno**
- **⭐ Výkonnost:** po označení hvězd seznam skočil nahoru – posun okna se pamatuje (`S.plvo.y`).

**Přidáno**
- `src/views/drill-picker.js` (výběr cvičení), `domain/training-eval.js` – `lanePids`, `rateLanes`, `unratedCount`; `domain/drills.js` – `mediaOf`; `views/drill-media.js` – `mediaHtml`, `bindMedia`.
- README – **Provoz a správa**: týmový Google účet spravuje manager (vedoucí týmu), doporučení pro předání provozu.
- Testy: hráčky linky a počty neohodnocených (`training-eval.test.js`), `mediaOf` (`drills.test.js`) – celkem 325.
- `docs/testy-rucni.md` – sekce 7 (v21.7); `docs/plan-v18.md`, `docs/plan-trenink.md` – nové pořadí: v21.8 živý trénink podle skutečnosti, v21.9 štafeta, G0 hodinky, v22.0 E5.

**Soubory**
- `src/views/events.js` (detail události), `src/views/line-split-view.js`, `src/views/treval-view.js`, `src/views/trlive-view.js`, `src/views/trplan-view.js`, `src/views/stopwatch-view.js`, `src/views/drills-view.js`, `src/views/drill-media.js`, `src/views/drill-picker.js` (nový), `src/domain/training-eval.js`, `src/domain/drills.js`, `src/core/nav.js` (Zpět zavře výběr cvičení), `styles/main.css`, `src/views/help.js`, verze `app-version.js`, `package.json`, `sw.js` → `hokej-v90`, `README.md`, `docs/KONVENCE.md`, `docs/plan-v18.md`, `docs/plan-trenink.md`, `docs/testy-rucni.md`, `docs/prompt-dalsi-vlakno.md`, `tests/training-eval.test.js`, `tests/drills.test.js`.
- **Návod pro trenéry (Claude Docs) upravit:** hodnocení po hráčkách (výzva po kole, karta ⭐ Hodnocení hráček), výběr cvičení 📚 s hledáním, videa a PDF na týmovém Google Disku (sdílení „Kdokoli s odkazem“), úpravy události dole pod ⚙.

**Beze změny**
- Pravidla databáze, tvar dat, `HK.can` a matice práv, živý zápis zápasu, statistiky, docházka (jen jinde na stránce), pokladna, žádosti, nepřítomnost, hostující, hodiny živého tréninku, výpočty stopek.
- Ověřeno: `npm test` (325/325); kouřový test v jsdom (Manager, Trenér, Trenér bez `rv`, Asistent, Hráčka, Pokladník-hráčka, Hostující, Kustod, vývojář; asistent bez `treval e`): start bez chyb, hlavička a pořadí detailu, „Tvoje odpověď“ jen u hráčky, ⚙ Úpravy jen u realizačního týmu, hodnocení hráčky zapíše jen `treval/e1` (`pl.p1.r`, druhé klepnutí `0`, poznámky hráčky i cvičení, starší data linky zachována), výzva v živém tréninku s hráčkami kola, hráčka / hostující hodnocení nevidí; Chromium (Playwright) 360 px – detail tréninku, karta hodnocení s poznámkou, stopky s 12 hráčkami, živý trénink s výzvou, výběr cvičení (hledání „stř“), záložky 🏠 / Události / Team / Statistiky / Soupeři: `scrollWidth = 360`, bez chyb JavaScriptu.

## v21.6 (25. 10. 2026) – E4: ⭐ hodnocení cvičení a hráček, výzva v živém tréninku, ruční testovací plán (modul Trénink)
> **Nasazení:** 1) Záloha (⚙️ → 💾 Data → Stáhnout zálohu) a zip současného repozitáře. 2) **Publikovat firestore.rules PŘED nahráním kódu** (nová kolekce `treval` – hodnocení; jen rozšíření, v21.5 s novými pravidly funguje beze změny; pokladny a plateb se změna netýká). Zkontroluj, že jsou publikovaná i pravidla v21.4 (`trms`). 3) Nahrát soubory (nové `src/domain/training-eval.js`, `src/views/treval-view.js`, `tests/training-eval.test.js`, `docs/testy-rucni.md`; nic se nemaže). 4) Na telefonech ⚙️ → 👤 Účet → Načíst novou verzi (v21.6, cache `hokej-v89`). 5) Test na Androidu podle **docs/testy-rucni.md** – sekce 5 (hodnocení), a protože v21.3 – v21.5 zatím nebyly otestované, i sekce 1 – 4 a 6. **🔒 Vyžadovat verzi: ne** (stávající data se nemění).
> Pokud se pravidla nepublikují, karta ⭐ Hodnocení ukáže „Hodnocení se nepodařilo načíst … v21.6“ a uložení skončí hláškou „Uložení se nepovedlo“; zbytek funguje. Návrat: nahrát zip v21.5 (pravidla v21.6 mohou zůstat).

**Přidáno**
- **⭐ Hodnocení cvičení** (karta pod ⏲ Výsledky měření v kartě 📋 Plán tréninku, jen realizační tým – `treval r`): každá linka plánu s cvičením zvlášť (u stanovišť každé stanoviště, linka 🥅 zvlášť) stupnicí T5 **😃 super · 🙂 v pohodě · 😐 nic moc · 😴 vůbec se nesnaží**; v záhlaví „neohodnoceno N z M“ (seznam k doplnění po tréninku), u dnešního a minulého tréninku rozbalená; klepnutí na zvolený smajlík hodnocení zruší; bez práva hodnotit jen ke čtení.
- **📝 Poznámka a hráčky** – okno linky `#tev` přes celou obrazovku: velké smajlíky cvičení, poznámka ke cvičení (do 300 znaků), volitelně hodnocení hráček linky (stejná stupnice) s poznámkou, + Přidat hráčku; ukládá se hned, Zpět / ✕ Hotovo zavře (rozepsaná poznámka se uloží).
- **⭐ Jak šlo cvičení?** v ⏱ živém tréninku: po skončeném kole / bloku výzva s velkými smajlíky pro moje linky předchozího kola (trenér své, bez přiřazené linky všechny linky kola), jedno klepnutí bez psaní; ohodnocená linka má menší tlačítka (oprava jde dál); po konci plánu poslední kolo a připomenutí neohodnocených.
- Kolekce **`treval/{eid}`** = {v, r: {blok_linka: {d, dn, r (0–4), n, pl: {pid: {r, n}}}}, by, at} – jeden dokument na trénink, zápis dávkou s hlubokým sloučením (jen daná linka / hráčka), poslech jen u otevřeného tréninku, v záloze (načte se při stažení).
- `src/domain/training-eval.js` – `TREVAL_COLL`, `RATE`, `RATES`, `rateOk`, `rateIcon`, `noteOf`, `entryOf`, `evalLanes`, `unrated`, `prevSpot`, `evalPatch`, `playerPatch`, `playerRates`, `rateCounts`; `training-plan.js` – `laneTags` (označení stanovišť A–D / 🥅 na jednom místě).
- `firestore.rules`: `trevalOk` a `match /treval/{id}` (čte `can('treval', 'r')`, zapisuje a maže `can('treval', 'e')`).
- **docs/testy-rucni.md** – ruční testovací plán na Androidu pro v21.3 – v21.6 (kroky a očekávaný výsledek, rychlá kontrola celé aplikace); od teď se doplňuje s každou verzí.
- Testy `tests/training-eval.test.js` (9).
- Nápověda: ⭐ Hodnocení cvičení, řádek v tabulce „Kde co najdu“.

**Změněno**
- `src/views/trplan-view.js` (karta hodnocení, `laneTags` z domény), `src/views/trlive-view.js` (výzva k hodnocení, `laneTags` z domény), `src/views/stopwatch-view.js` (export `lanePlayers` – hráčky linky), `src/domain/permissions.js` (popisek modulu „⏲ Měření a ⭐ hodnocení tréninku“), `src/data/storage.js` (`treval` v záloze), `src/core/nav.js` (Zpět zavře okno hodnocení), `src/views/help.js`, verze `app-version.js`, `package.json`, `sw.js` → `hokej-v89`, `README.md`, `docs/KONVENCE.md` (mapa souborů, pravidla, postup vydání + ruční testy), `docs/plan-v18.md`, `docs/plan-trenink.md`, `docs/prompt-dalsi-vlakno.md`.
- **Návod pro trenéry (Claude Docs) doplnit:** kapitola „Po tréninku“ – ⭐ Hodnocení cvičení v kartě plánu (neohodnocené nahoře v záhlaví, 📝 poznámka a hráčky); v živém tréninku „⭐ Jak šlo cvičení?“ po kole jedním klepnutím.

**Beze změny**
- Zkratky `HK.can` a výchozí matice (modul `treval` už existoval – čtení pro trenéra a asistenta pevné, hráčka nikdy; hodnotit jde v matici vypnout), živý zápis zápasu, statistiky, docházka, pokladna, události, žádosti, nepřítomnost, hostující, stávající pravidla kolekcí, ⏱ hodiny živého tréninku a ⏲ stopky (jen výzva navíc).
- Ověřeno: `npm test` (323/323, nové `training-eval`); kouřový test v jsdom (Manager, Trenér, Trenér bez `rv`, Asistent, Hráčka, Pokladník (hráčka s 💰), Hostující, stará role Kustod, vývojář; bez matice i s `settings/perm` – asistent bez `treval e`): start bez chyb, sekce ⚙️ a 🔐, karta ⭐ (realizační tým ano, hráčka / pokladník-hráčka / hostující ne, asistent bez `treval e` jen ke čtení), klepnutí zapíše jen `treval/e1` (hluboké sloučení, druhé klepnutí `r: 0`), okno linky – poznámka, hodnocení a poznámka hráček bez přepsání ostatních, výzva v živém tréninku po kole (4 tlačítka, zápis) a po konci plánu; měření v Chromiu (Playwright) na šířce 360 px – detail tréninku s kartou, okno `#tev` a živý trénink s výzvou `scrollWidth = 360`, bez chyb JavaScriptu.

## v21.5 (25. 10. 2026) – K1: telefon bez posunu do strany, ✨ Připravit trénink, jednodušší úprava plánu (modul Trénink)
> **Nasazení:** 1) Zip současného repozitáře. 2) **firestore.rules beze změny** (nepublikovat; v21.4 pravidla musí být publikovaná kvůli měření). 3) Nahrát soubory (nový `tests/k1-prepare.test.js`; nic se nemaže). 4) Na telefonech ⚙️ → 👤 Účet → Načíst novou verzi (v21.5, cache `hokej-v88`). 5) Test na Androidu: a) trénink s plánem se stanovišti A/B/C → karta i ✏️ Upravit: stránka se nedá posunout do strany (rozpis točení se vejde), dlouhý název cvičení ve výběru je zkrácený „…“; b) u bloku je vidět jen cvičení, ⏱ čas, skupiny (a u stanovišť + Stanoviště a rozpis točení), **⚙ Další volby** otevře režim, 🎽/⚔ skupiny, točení, trenéry a souběžnou linku – u bloku, který je používá, je otevřené samo; c) nový trénink bez plánu s přihlášenými → **✨ Připravit trénink**: hláška „Pětky rozděleny: …“ (když ještě nikdo nebyl v pětce), otevře se plán s nabídkou **⧉ Jako minule** a **📑 Šablona** → klepnout, zkontrolovat, 💾 Uložit; už rozdělené pětky se nepřepíšou; d) statistiky: široké tabulky se dál posouvají do strany uvnitř karty; e) ⏲ Výsledky měření se vejdou na šířku. **🔒 Vyžadovat verzi: ne.**

**Opraveno**
- **Stránka na telefonu ujížděla do šířky** (úprava plánu – volba stanovišť, rozpis točení skupin A/B/C; karta výsledků měření): globální `table { min-width: 520px }` platí jen pro tabulky v `.tw` (statistiky – posun uvnitř karty), ostatní tabulky se vejdou a dlouhé slovo zalomí; `#evw` tabulky `nowrap` jen v `.tw`; `input`, `select`, `textarea` mají `max-width: 100%` a `min-width: 0`, dlouhý `select` zkracuje „…“; položky `.row` mají `min-width: 0` a tlačítka v řádku na telefonu menší boční odsazení (dlouhé slovo se zalomí); řádek ⧉ / 📑 / 💾 se na telefonu zalomí.

**Přidáno**
- **✨ Připravit trénink** (karta 📋 Plán tréninku bez plánu, s právem upravit plán): rozdělí přihlášené hráčky do pětek posledním způsobem z tohoto zařízení (`quickSplit` – jen když ještě žádná přihlášená v pětce není a jen s `HK.can("sport")`), otevře plán a nabídne plán z posledního tréninku, který plán má, a naposledy uloženou šablonu (`loadPrep`, panel ✨ v úpravě); ➕ Prázdný plán zůstává.
- **⚙ Další volby** u bloku v úpravě plánu: režim (Společně / Stanoviště), skupiny 🎽 / ⚔, točení, trenéři linek, + Souběžná linka; otevřené samo, když je blok používá (`blockExtras`), ručně otevřené zůstane otevřené (`S.tpe.mo`). Čas „jen pro tento trénink“ je teď nápověda u ⏱ (a v nápovědě aplikace).
- `domain/training-plan.js` – `blockExtras`; `domain/plan-reuse.js` – `latestTpl`. Testy `tests/k1-prepare.test.js` (4: další volby, poslední šablona, pravidla CSS pro telefon).
- Nápověda: ✨ Připravit trénink, ⚙ Další volby, tip svěřit měření jednomu člověku.

**Změněno**
- `styles/main.css`, `src/views/trplan-view.js`, `src/views/trplan-reuse.js`, `src/views/line-split-view.js` (`quickSplit`), `src/views/events.js` (jen CSS `nowrap` tabulek), `src/views/help.js`, verze `app-version.js`, `package.json`, `sw.js` → `hokej-v88`, `README.md`, `docs/KONVENCE.md`, `docs/plan-v18.md`, `docs/prompt-dalsi-vlakno.md`.
- **Návod pro trenéry (Claude Docs) upravit:** založení plánu přes ✨ Připravit trénink; u bloku hledat režim, posty, točení a trenéry pod ⚙ Další volby.

**Beze změny**
- Pravidla databáze, data a jejich tvar, `HK.can` a matice práv, živý zápis zápasu, statistiky (tabulky se dál posouvají v `.tw`), docházka, pokladna, události, žádosti, nepřítomnost, hostující, živý trénink a stopky (jen šířka tabulky výsledků).
- Stopky: ovládání jednou rukou ověřeno – jméno hráčky je celý velký řádek, ▶ Start všech / ⏹ Stop všech přes půl šířky.
- Ověřeno: `npm test` (314/314); měření v Chromiu (Playwright) na šířce 360 px – `scrollWidth <= 360` a žádný prvek mimo obrazovku (kromě `.tw`) na záložkách 🏠, Události, Team, Statistiky, Soupeři, detail tréninku s plánem a výsledky měření, ✏️ úprava plánu (stanoviště A/B/C + brankářky, ⚔ podle postů, nový blok), ⏱ živý trénink, ⏲ stopky, nový trénink, Team → Cvičení / Platby / Pokladna / Měsíce / Rozpočet, nové cvičení, ⚙️ se všemi sekcemi; ✨ Připravit trénink zapíše jen `events/{eid}.lines` a nabídne minulý plán i nejnovější šablonu, použití šablony vyplní plán. Před opravou: detail 583 px, úprava plánu 545 px. Role manager, trenér, asistent, hráčka, stará role trenér bez `rv`: start bez chyb JavaScriptu.

## v21.4 (25. 10. 2026) – E3b: ⏲ stopky a výsledky měření, ⌚ oznámení živého tréninku (i na hodinky), čas cvičení v plánu (modul Trénink)
> **Nasazení:** 1) Záloha (⚙️ → 💾 Data → Stáhnout zálohu) a zip současného repozitáře. 2) **Publikovat firestore.rules PŘED nahráním kódu** (nová kolekce `trms` – výsledky měření, modul `treval` ve výchozí matici `permDef`; jen rozšíření, v21.3 s novými pravidly funguje beze změny; pokladny a plateb se změna netýká). 3) Nahrát soubory (nové `src/domain/stopwatch.js`, `src/views/stopwatch-view.js`, `tests/stopwatch.test.js`; nic se nemaže). 4) Na telefonech ⚙️ → 👤 Účet → Načíst novou verzi (v21.4, cache `hokej-v87` – nový service worker s obsluhou oznámení). 5) Test na Androidu: a) Team → 📚 Cvičení → cvičení s ⏲ měřením (např. ze základní sady), použít ho v plánu tréninku; b) ✏️ Upravit plán → + 👥 Společně → vybrat cvičení → **⏱ Čas** se nastaví podle banky, rychlá volba 15 → výběr jiného cvičení čas nezmění, 💾 Uložit; c) karta plánu → **⏲ Výsledky měření** → ⏲ Měřit → ▶ Start všech, klepnutím na jména zastavit, ↩ smazat poslední, + Přidat hráčku; u počtu −/+ a ✓ Zapsat; d) ⏱ Živý trénink → **⌚** (povolit oznámení) → ▶ Spustit → oznámení 60 s / 10 s před koncem kola a při točení (na telefonu i na hodinkách – v Garmin Connect povolit oznámení z Chrome), u řídícího ⏸ / ⏭ v oznámení; u měřeného cvičení na tvé lince **⏲ Stopky**; e) hráčka (👁 Náhled role): karta výsledků s pořadím, svůj řádek zvýrazněný, bez ⏲ Měřit; f) ⚙️ → 🔐 Práva rolí: nový řádek ⏲ Měření a hodnocení (asistentovi lze měření vypnout). **🔒 Vyžadovat verzi: ne** (stávající data se nemění).
> Pokud se pravidla nepublikují, karta ukáže „Výsledky se nepodařilo načíst“ a uložení pokusu skončí hláškou „Uložení se nepovedlo“; zbytek funguje. Návrat: nahrát zip v21.3 (pravidla v21.4 mohou zůstat).

**Přidáno**
- **⏲ Stopky** (`src/views/stopwatch-view.js`, okno `#tsw` přes celou obrazovku): u cvičení s měřením (`drills.meas`) – v ⏱ živém tréninku tlačítko „⏲ Stopky – cvičení“ u mé linky (hráčky skupiny v tomto kole, u Společně bez skupin všechny hráčky v poli), v kartě plánu ⏲ Měřit (hráčky linky; stanoviště = všechny hráčky v poli, linka 🥅 = brankářky). **Čas:** klepnutí na jméno = start / stop, víc hráček souběžně, ▶ Start všech / ⏹ Stop všech, velký běžící čas s desetinami, vibrace jako potvrzení; **počet a body:** −/+ (body po 0,5) nebo číslo a ✓ Zapsat. Opakované pokusy (nejvýš 20 na hráčku a linku), ⭐ nejlepší, ↩ smazat poslední pokus (druhým klepnutím), + Přidat hráčku z jiné skupiny; zavření s běžícími stopkami druhým klepnutím; Zpět zavře.
- **⏲ Výsledky měření** v kartě 📋 Plán tréninku: po měřených cvičeních pořadí (stejný výsledek = stejné místo), nejlepší výsledek a poslední pokusy; vidí celý tým kromě hostující (rozhodnutí 25. 10. 2026: měření není tajné, má motivovat), hráčka má svůj řádek zvýrazněný.
- Kolekce **`trms/{eid}`** = {v, r: {blok_linka: {d, dn, u, low, ms: {pid: [pokusy]}}}, by, at} – jeden dokument na trénink, zápis dávkou s hlubokým sloučením (jen pokusy dané hráčky na dané lince, souběžné měření na více stanovištích se nepřepisuje), kopie názvu a jednotky (hráčka banku nečte); poslech jen u otevřeného tréninku; je v záloze (načte se při stažení).
- Modul matice **`treval`** (⏲ Měření a hodnocení tréninku: číst / upravovat): Trenér a Asistent číst + měřit (měřit jde v ⚙️ → 🔐 měnit), Hráčka a Hostující nic (hodnocení a poznámky trenérů z E4 hráčka neuvidí; výsledky měření čte přes plán).
- **⌚ Oznámení živého tréninku** (tlačítko ⌚ v záhlaví obrazovky, volba v zařízení `hk-tl-ntf`, povolení systému): 60 s a 10 s před koncem kola, při točení a na konci plánu systémové oznámení s textem „co teď / co potom“ (např. „⏱ Ještě 1:00 · Střelba“ – „Teď: Stanoviště B · Střelba (2. pětka) · Potom: Stanoviště C · Přihrávky“); Android ho zrcadlí do hodinek (Garmin, Wear OS). Řídící trenér má v oznámení akce **⏸ Pauza / ▶ Pokračovat** a **⏭ Další** (service worker je předá otevřené aplikaci). Se zhasnutým telefonem aplikace tiká řidčeji – hranice se poznají i se zpožděním až 70 s (oznámení přijde později, ale přijde).
- `src/domain/stopwatch.js` – `TRMS_COLL`, `msKey`, `msVal`, `fmtVal`, `measLanes`, `laneMeas`, `swStart`, `swStop`, `swSec`, `swText`, `bestOf`, `addTry`, `dropTry`, `ranking`, `myResults`, `msMeta`, `msPatch`; `training-live.js` – `liveNote` (text oznámení), `alertsDue(…, win)` (okno pro skrytou aplikaci, při skoku jen poslední hranice).
- **📋 Plán – ⏱ čas cvičení v tomto tréninku**: u bloku rychlá volba 5 / 8 / 10 / 12 / 15 / 20 / 30 min a ↺ z banky; výběr cvičení v novém bloku převezme délku z banky (Společně = délka cvičení, Stanoviště = délka × počet kol), dokud trenér čas ručně nezmění; bloky převzaté s cvičením (uložený plán, ⧉ kopie, 📑 šablona) si čas nechají. Banka ani šablona se nemění.
- `sw.js`: obsluha klepnutí na oznámení (`notificationclick` – otevře aplikaci, akce pošle zprávou `{hk: "tl", act, eid}`).
- `firestore.rules`: `trmsOk` a `match /trms/{id}` (čte `can('trplan', 'r')`, zapisuje a maže `can('treval', 'e')`), `permDef` doplněno o `treval`.
- Testy `tests/stopwatch.test.js` (9).

**Změněno**
- `src/views/trlive-view.js` (⌚ oznámení, ⏲ Stopky u mé linky, tik skryté aplikace, akce z oznámení), `src/views/trplan-view.js` (karta výsledků, čas bloku), `src/domain/permissions.js` (`treval`), `src/data/storage.js` (`trms` v záloze), `src/core/nav.js` (Zpět zavře ⏲ stopky), `src/views/help.js`, verze `app-version.js`, `package.json`, `sw.js` → `hokej-v87`, `README.md`, `docs/KONVENCE.md`, `docs/plan-v18.md`, `docs/plan-trenink.md` (E3b hotovo, nové fáze K – komfort a G – hodinky Garmin, pořadí), `docs/prompt-dalsi-vlakno.md`.

**Kontrola kódu v21.3** (živý trénink, rozdělení do pětek): bez chyby, která by bránila nasazení. Nález: se zhasnutým telefonem upozornění vypadla (tik prohlížeče se zpomalí a hranice se nepoznala) – opraveno oknem `alertsDue(…, win)` u skryté aplikace. Odložené: odhad posunu hodin a vlastní upozornění bez otevřené aplikace vyřeší až notifikace ze serveru (N) nebo aplikace pro hodinky (G).

**Beze změny**
- Zkratky `HK.can` všech rolí (nový modul je jen v matici – srovnávací test v `stopwatch.test.js`), živý zápis zápasu, statistiky, docházka, pokladna, události, žádosti, nepřítomnost, hostující, stávající pravidla kolekcí; řízení hodin živého tréninku (`trplan e`) a jejich výpočet. Poslech `events` / `attendance` celých kolekcí (D4-8) beze změny.
- Ověřeno: `npm test` (310/310, nové `stopwatch`); kouřový test v jsdom (Manager, Trenér s 💰 i bez, Trenér bez `rv`, Asistent, Hráčka, Pokladník (hráčka s 💰), Hostující, stará role Kustod, vývojář; bez matice i s `settings/perm` – asistent bez `treval e`, trenér bez `trplan e`): start bez chyb, sekce ⚙️, karta ⏲ Výsledky měření (pořadí se jmény, hráčka svůj řádek zvýrazněný, ⏲ Měřit jen s `treval e`, hostující kartu nevidí), stopky ▶ Start všech / ⏹ Stop všech zapíší jen `trms/e1` (sloučení, 4 hráčky jedné linky), ⏲ Stopky v živém tréninku jen u mé linky s měřením, ⌚ v záhlaví, plán – výběr cvičení převezme 12 min z banky, rychlá volba 15, další výběr čas nezmění, uložení jen `trplan/e1`; Kustod bez přístupu.

## v21.3 (25. 10. 2026) – E3: ⏱ živý trénink, rozdělení do pětek s výběrem způsobu, ⭐ výkonnost, bloky podle postů (modul Trénink)
> **Nasazení:** 1) Záloha (⚙️ → 💾 Data → Stáhnout zálohu) a zip současného repozitáře. 2) **Publikovat firestore.rules PŘED nahráním kódu** (nové kolekce `trlive` – hodiny živého tréninku a `plevel` – výkonnost hráček; jen rozšíření, v21.2 s novými pravidly funguje beze změny). 3) Nahrát soubory (nic se nemaže). 4) Na telefonech ⚙️ → 👤 Účet → Načíst novou verzi (v21.3, cache `hokej-v86`). 5) **Po otestování na všech zařízeních nastavit 🔒 Vyžadovat verzi v21.3** – v21.2 by při uložení plánu zahodila u bloků volbu „podle postů“ (`by`).
> Pokud se pravidla nepublikují, ⏱ živý trénink ukáže „Načítám hodiny…“ a spuštění skončí hláškou „Uložení se nepovedlo“, ⭐ výkonnost ukáže, že se nenačetla; zbytek funguje. Návrat: nahrát zip v21.2 (pravidla v21.3 mohou zůstat).

**Přidáno**
- **⏱ Živý trénink** (`src/views/trlive-view.js`): tlačítko a stav (🔴 běží / ⏸ / skončil) v kartě 📋 Plán tréninku; obrazovka přes celý telefon s velkým odpočtem kola (oranžově pod 60 s, červeně pod 10 s), blokem, kolem točení, časem od začátku a koncem plánu. **📍 Moje stanoviště**: trenér své linky (cvičení, pomůcky, kus popisu, skupiny v tomto kole a jména hráček), hráčka linku své skupiny (pětka nebo post, brankářka 🥅), ostatní linky pod rozbalením; „Za m:ss →“ další kolo / blok a moje linka v něm. Ovládání (kdo smí upravovat plán – `trplan e`): ▶ Spustit, ⏸ Pauza / ▶ Pokračovat, ⏮ / ⏭ na začátek kola nebo bloku, +1 / +5 min, ⏹ Konec (druhým klepnutím), ↺ znovu od začátku; řízení jiného trenéra se převezme druhým klepnutím. 60 s a 10 s před koncem kola vibrace + pípnutí, při točení dlouhé pípnutí (🔔 / 🔕), obrazovka nezhasíná (Wake Lock, obnoví se po návratu do aplikace). ✕ Zavřít / Zpět obrazovku zavře, hodiny běží dál.
- Kolekce **`trlive/{eid}`** = {v, st (run / pause / end), e0, wAt, sAt (čas serveru), ctl, by, at} – zapisuje se jen při ovládání; čas se počítá z času serveru, posun hodin telefonu se dorovná odhadem z čerstvých změn (uloží se v zařízení, `hk-clk`). Poslech jen u otevřeného tréninku.
- `src/domain/training-live.js` – `tsMs`, `liveSec`, `skewObs`, `skewNext`, `liveAt`, `stops`, `stepSec`, `blockStart`, `liveCtl`, `alertsDue`, `mmss`, `playerGroup`, `groupPids`, `coachLanes`.
- **Rozdělení do pětek s výběrem způsobu** (`src/views/line-split-view.js`, `src/domain/line-split.js`): ⚖ Vyrovnaně (každá pětka podobně silná), 📶 Podle výkonnosti (nejsilnější spolu v 1. pětce), 🔀 Střídavě (pořadí soupisky), 📋 Základní formace (ostatní přihlášené se doplní vyrovnaně); počet pětek 2 / 3 / 4 a ⚔ Poměr útok / obrana; volba se pamatuje v zařízení (`hk-split`). ↻ Rozdělit přepíše jen hráčky (už rozdělené druhým klepnutím), realizační tým zůstane; souhrn pětek (počet, Ú / O, u realizačního týmu průměr ⭐).
- **⭐ Výkonnost hráček 1–5** (kolekce **`plevel/team`** = {v, lv: {pid: 1–5}, by, at}, jen realizační tým – hráčky ji nečtou): okno ⭐ Výkonnost v Rozdělení do pětek (přihlášené nahoře, pak ostatní), klepnutí ukládá hned, opakované klepnutí hodnocení zruší (pak ⭐3). Je v záloze (načte se při stažení).
- **Bloky plánu podle postů**: u každého bloku Skupiny 🎽 Pětky / ⚔ Útok / obrana (`blocks[].by = "pos"`, skupiny `"F"` ⚔ útočnice, `"D"` 🛡 obránkyně, `"G"` 🥅); točení stanovišť, kontrola plánu, „Tvoje skupina“, rozpis, ⧉ kopie plánu i 📊 pokrytí dovedností počítají s posty.
- `training-plan.js`: `FW`, `DF`, `POS_GRPS`, `BY`, `isPosBlock`, `posGrp`, `posGroups`, `groupsFor`, `groupIn`; `blockBlank(mode, groups, by)`.
- `S.db.doc().merge` / dávka: hodnota `"__now"` = čas serveru (`serverTimestamp`).
- `firestore.rules`: `trliveOk` a `match /trlive/{id}` (čte `can('trplan', 'r')`, zapisuje a maže `can('trplan', 'e')`, `sAt == request.time`, `ctl == mail()`), `plevelOk` a `match /plevel/{id}` (čte a zapisuje `isStaff`, maže `isRoster`).
- Testy `tests/line-split.test.js` (10) a `tests/training-live.test.js` (10).

**Změněno**
- Rozdělení do pětek: místo „↻ Podle základní formace“ a „⚖ Vyrovnaně do 2 / 3 / 4“ panel Rozdělit automaticky (základní formace i střídavé rozdělení v něm zůstávají).
- `planCopy(src, groups, coaches, drills, pgroups)`, `groupSkills(plan, g, drills, pg)`, `skillCoverage({…, pos})`, `planIssues` zná `ctx.pgroups`.
- `src/views/events.js` (napojení panelu), `src/views/trplan-view.js` (posty, ⏱), `src/views/trplan-reuse.js`, `src/core/nav.js` (Zpět zavře ⏱ a ⭐), `src/core/state.js` (`S.plv`, `S.plvErr`, `S.plvo`, `S.lsp`, `S.tl`), `src/data/storage.js` (`trlive`, `plevel`, `"__now"`), `tests/support/firebase-stub.mjs` (`serverTimestamp`), `src/views/help.js`, README, KONVENCE, plány.

**Beze změny**
- Zkratky `HK.can` a matice práv (nový modul nevzniká – řízení hodin je `trplan e`, výkonnost `sport`), živý zápis zápasu, statistiky, docházka, pokladna, události, žádosti, nepřítomnost, hostující, stávající pravidla kolekcí. Poslech `events` / `attendance` celých kolekcí (D4-8) beze změny. `evenLines` zůstává v doméně (testy).
- Ověřeno: `npm test` (301/301, nové `line-split` a `training-live`); kouřový test v jsdom (Manager, Trenér s 💰 i bez, Trenér bez `rv`, Asistent, Asistent s maticí bez `trplan e`, Hráčka útočnice, Hráčka obránkyně s 💰, Brankářka, Hostující, stará role Kustod, vývojář): start bez chyb, ⚙️ sekce, detail tréninku (panel rozdělení a ⭐ jen realizační tým, zápis `events/e1` a `plevel/team`), karta plánu s ⏱, obrazovka živého tréninku (Moje stanoviště trenéra, obránkyně i brankářky v bloku podle postů, co následuje), ovládání jen s `trplan e` (převzetí řízení druhým klepnutím, zápis `trlive/e1` s časem serveru), úprava plánu – přepnutí bloku na posty a uložení; hostující kartu plánu nevidí.

## v21.2 (25. 10. 2026) – E2b: 📥 základní sada a 📄 import cvičení, ⧉ kopie a 📑 šablony plánu, 📊 pokrytí dovedností (modul Trénink)
> **Nasazení:** 1) Záloha (⚙️ → 💾 Data → Stáhnout zálohu) a zip současného repozitáře. 2) **Publikovat firestore.rules PŘED nahráním kódu** (nová kolekce `trtpl` – šablony plánu; jen rozšíření, v21.1 s novými pravidly funguje beze změny; ⚠️ soubor pravidel – pokladny a plateb se změna netýká). 3) Nahrát kód (nové soubory `src/config/drill-starter.js`, `src/domain/drill-import.js`, `src/domain/plan-reuse.js`, `src/domain/skill-coverage.js`, `src/views/drill-import-view.js`, `src/views/trplan-reuse.js`, `tests/drill-import.test.js`, `tests/plan-reuse.test.js`; nic se nemaže). 4) Na zařízeních ⚙️ → 👤 Účet → Načíst novou verzi, ověřit v21.2. 5) Test na Androidu: a) Team → 📚 Cvičení → **📥 Základní sada** → zkontrolovat seznam (🏒 Hráčky / 🥅 Brankářky, Vše / Nic) → 💾 Přidat vybraná → cvičení jsou v bance; znovu 📥 = všechna označená „už v bance“ a nezaškrtnutá; b) **📄 Import z tabulky** → ⬇️ Stáhnout vzor → otevřít v Excelu / Google Tabulkách, přidat řádek, uložit jako CSV → nahrát → seznam s chybami řádků → přidat; c) trénink → 📋 Plán → ✏️ Upravit → **⧉ Z předchozího tréninku** → Použít (skupiny stanovišť podle pětek tohoto tréninku) → 💾 Uložit plán; **💾 Uložit jako šablonu** (název) → u jiného tréninku **📑 Ze šablony** → Použít, 🗑 smazat šablonu; d) karta plánu i úprava → **📊 Pokrytí dovedností** → 14 / 30 / 60 dní, klepnutí na dovednost = kdo netrénoval; e) 📚 Cvičení → vyřadit cvičení použité v plánu → detail ukáže „Používá ho … – smazat nejde“; nepoužité vyřazené → 🗑 Smazat (i s obrázky); f) hráčka (👁 Náhled role): plán vidí jako dřív, bez 📊 a bez tlačítek úprav. **🔒 Vyžadovat verzi: ne** (stávající data se nemění).
> Pokud se pravidla nepublikují, 📑 šablony ukážou „Šablony se nepodařilo načíst“ a uložení šablony skončí hláškou „Uložení se nepovedlo“; zbytek (sada, import, kopie, pokrytí) funguje. Návrat: nahrát zip v21.1 (pravidla v21.2 mohou zůstat).

**Přidáno**
- **📥 Základní sada cvičení** (Team → 📚 Cvičení, kdo smí cvičení zakládat – `drills e`): 39 připravených cvičení – 29 pro hráčky (rozbruslení, bruslení, puk, přihrávky, střelba, souboje a bránění, hra v malém prostoru, herní situace, závěr, mimo led) a 10 pro brankářky (šoupání a T-push, posuny, butterfly, úhly, chytání, odrazy, hokejka, pokrytí puku, posun po přihrávce, reakce mimo led); kategorie, dovednosti, úroveň, délka, skupiny, pomůcky, popis, u 3 cvičení ⏲ měření. Výběr se zaškrtávátky po skupinách (Vše / Nic), cvičení se stejným názvem jako v bance (i vyřazené, bez ohledu na diakritiku) se nezaškrtne – sadu jde použít opakovaně. Zápis v jedné dávce. `src/config/drill-starter.js`.
- **📄 Import cvičení z tabulky CSV**: ⬇️ vzor tabulky (Název, Kategorie, Dovednosti, Úroveň, Délka, Skupiny, Pomůcky, Popis, Video, PDF, Měření), soubor z Excelu (středník, Windows-1250 i UTF-8) nebo Google Tabulek (čárka), hodnoty jako popisky („Střelba, Ovládání puku“, „Střední“, „Stanoviště“, „čas“) i klíče; nejvýš 200 řádků; před přidáním seznam s chybami po řádcích (neznámá kategorie / dovednost / skupina / úroveň / měření, délka, odkazy) a označením shody s bankou.
- `src/domain/drill-import.js` (`starterItems`, `whoOf`, `nameKey`, `dictKey`, `csvRows`, `csvHeader`, `rowDrill`, `csvDrills`, `importPick`, `csvSample`), `src/views/drill-import-view.js` (stav `S.dri`).
- **⧉ Z předchozího tréninku** (úprava plánu, `trplan e`): posledních 12 nezrušených tréninků před tímto, nabídnou se jen ty s plánem (plány se čtou po jednom dokumentu, ne celá kolekce); použití převezme bloky, délky, točení a cvičení, skupiny stanovišť rozdělí podle pětek tohoto tréninku (🥅 linka zůstane), trenéry ponechá jen přihlášené; s rozpracovaným plánem druhým klepnutím; uloží se až 💾 Uložit plán.
- **📑 Šablony plánu** (kolekce **`trtpl/{id}`** = {v, name, goal, blocks, by, at}, sdílené pro tým, nejvýš 50): 💾 Uložit jako šablonu (bez trenérů a bez skupin stanovišť), 📑 Ze šablony → Použít, 🗑 smazat (druhým klepnutím). Čte a spravuje, kdo smí upravovat plán.
- **📊 Pokrytí dovedností** (karta plánu i úprava, jen realizační tým): pro hráčky přihlášené na trénink za posledních 14 / 30 / 60 dní – kolik z nich mělo dovednost v plánu tréninku, na kterém byly (✅ Jdu bez 🚫; podle jejich skupiny a rozpisu točení), pruh a podíl, pod 50 % zvýrazněné, klepnutí = kdo netrénoval a průměr minut; 🧤 jen u brankářek; hráčky bez tréninku s plánem v období zvlášť. Plány se čtou jen pro tréninky v období.
- `src/domain/plan-reuse.js` (`planCopy`, `tplDoc`, `tplError`, `tplSort`, `planSummary`, `copySources`), `src/domain/skill-coverage.js` (`addDays`, `coverWindow`, `groupSkills`, `skillCoverage`), `src/views/trplan-reuse.js` (stav `S.tpr`, `S.tcv`).
- `S.db.collection(c).getAll()` – jednorázové čtení celé kolekce (šablony, kontrola použití cvičení).
- `firestore.rules`: `trtplOk` a `match /trtpl/{id}` (čte, zapisuje a maže `can('trplan', 'e')`).
- Testy `tests/drill-import.test.js` (13) a `tests/plan-reuse.test.js` (10).

**Změněno**
- **🗑 Smazat vyřazené cvičení** jen, když ho nepoužívá žádný plán tréninku ani šablona (`drillUsage` nad `trplan` a `trtpl`, načte se při otevření vyřazeného cvičení); jinak „Používá ho N plánů – smazat nejde“. Smazání v jedné dávce odstraní i obrázky cvičení (`drillimg`) – odložená drobnost 9 vyřešena pro obrázky.
- Prázdná banka u trenéra radí 📥 Základní sadu.
- Záloha (⚙️ → 💾 Data) obsahuje i šablony plánu (`trtpl`, načtou se při stažení); obnova je jen doplní.
- `src/views/drills-view.js`, `src/views/trplan-view.js` (napojení ⧉ / 📑 / 📊), `src/data/storage.js` (`getAll`, záloha `trtpl`), `src/core/state.js` (`S.tpr`, `S.tcv`, `S.dri`, `S.dru`), `src/views/help.js` (sada, import, kopie, šablony, pokrytí, rychlý přehled), verze `app-version.js`, `package.json`, `sw.js` → `hokej-v85`, `README.md`, `docs/KONVENCE.md`, `docs/plan-v18.md`, `docs/plan-trenink.md`, `docs/prompt-dalsi-vlakno.md`.

**Beze změny**
- Zkratky `HK.can` a matice práv všech rolí (nový modul nevzniká – šablony patří pod `trplan`), živý zápis, statistiky, docházka, pokladna, události, žádosti, nepřítomnost, hostující, stávající pravidla kolekcí. Poslech `events` / `attendance` celých kolekcí (D4-8) se nemění. Plán tréninku pro hráčku beze změny.
- Ověřeno: `npm test` (281/281, nové `drill-import` a `plan-reuse`); kouřový test v jsdom (Manager, Trenér s 💰 i bez, Trenér bez `rv`, Asistent, Hráčka, Brankářka, Pokladník (hráčka s 💰), Hostující, stará role Kustod, vývojář; bez matice i s `settings/perm` – trenér bez `trplan e`, asistent bez `drills e`): start bez chyb, sekce ⚙️, 📥 sada (39 položek) a 📄 CSV (UTF-8 i Windows-1250, řádek s chybou nejde vybrat) zapíší jen `drills`, 🗑 nepoužitého vyřazeného cvičení smaže `drills` + `drillimg`, použité smazat nejde, ⧉ kopie z předchozího tréninku (skupiny podle nových pětek, jen přihlášený trenér), 💾 šablona zapíše jen `trtpl`, 📑 seznam šablon, 💾 plán zapíše jen `trplan/e3`, 📊 pokrytí v kartě i úpravě jen u realizačního týmu; hráčka a brankářka plán jen čtou, hostující kartu nevidí, Kustod bez přístupu.

## v21.1 (25. 10. 2026) – E2a: 📋 plán tréninku, 📷 obrázky cvičení (modul Trénink)
> **Nasazení (pořadí je důležité):** 1) Záloha (⚙️ → 💾 Data → Stáhnout zálohu) a zip současného repozitáře. 2) **Publikovat firestore.rules PŘED nahráním kódu** (nové kolekce `trplan` a `drillimg`, modul `trplan` v matici, `drills` smí mít pole `pdf` a `img` – jen rozšíření, v21.0 s novými pravidly funguje beze změny). 3) Nahrát kód (nové soubory `src/domain/training-plan.js`, `src/views/trplan-view.js`, `src/views/drill-media.js`, `tests/training-plan.test.js`; nic se nemaže). 4) Na zařízeních ⚙️ → 👤 Účet → Načíst novou verzi, ověřit v21.1. 5) Test na Androidu: a) Team → 📚 Cvičení → ✏️ Upravit → 📷 přidat fotku (z galerie i fotoaparátu) a 📄 odkaz na PDF → Uložit → v detailu náhled, klepnutí = celá obrazovka, klepnutí na obrázek = zvětšení, Zpět zavře; b) Události → trénink → ⚖ Vyrovnaně do 2 / 3 / 4 pětek; c) karta **📋 Plán tréninku** → ➕ Vytvořit plán → + 👥 Společně a + 🔄 Stanoviště, cvičení, trenér, skupiny, délka −/+, točení → 💾 Uložit; karta ukáže časy a rozpis točení, ⛔ / ⚠️ upozornění; d) hráčka (👁 Náhled role nebo testovací účet): plán vidí, svou skupinu zvýrazněnou, cvičení s obrázkem otevře, upravit nemůže; e) ⚙️ → 👤 Účet: u managera 🔒 Vyžadovat verzi pod Načíst novou verzi, sekce 🔒 Aplikace už není; f) Událost zápasu → 📋 Zápis utkání → Průběh (góly a tresty) se stavem skóre. **🔒 Vyžadovat verzi: ne** (stávající data se nemění; starší verze pole `img` / `pdf` cvičení při úpravě zachová – zapisuje přes merge).
> Pokud se pravidla nepublikují, karta plánu ukáže „Plán se nepodařilo načíst“, uložení obrázku a plánu skončí hláškou „Uložení se nepovedlo“ a zbytek aplikace běží. Návrat: nahrát zip v21.0 (pravidla v21.1 mohou zůstat).

**Přidáno**
- **📋 Plán tréninku** (`src/views/trplan-view.js`): karta pod Rozdělením do pětek v detailu tréninku (ne u zrušeného tréninku a ne pro hostující). Úprava na celé stránce (← Zpět k tréninku, s neuloženými změnami druhým klepnutím; Zpět na telefonu stejně): 🎯 téma, bloky **👥 Společně** (celý tým, volitelně souběžná linka brankářek) a **🔄 Stanoviště** (2–4 linky, skupiny se točí), ↑ ↓ 🗑, délka −/+ (1–90 min), točení automaticky (kolik stanovišť, tolik kol) nebo po N min, u linky cvičení z banky (podle kategorií), trenér(ka) z přihlášeného realizačního týmu, skupiny (pětky 1–4 a 🥅; skupina je v bloku jen na jedné lince), náhled rozpisu točení, 💾 Uložit, 🗑 Smazat plán (druhým klepnutím). Karta: časy bloků od začátku tréninku, linky s trenéry a skupinami, tabulka točení (kolo × stanoviště A–D), trenér vidí svá stanoviště ⭐ / zvýrazněná, hráčka „Tvoje skupina“ a svou skupinu zvýrazněnou, ⛔ / ⚠️ upozornění jen pro realizační tým. Klepnutí na cvičení = okno s obrázky, popisem, pomůckami, videem a PDF (hráčka vidí název a obrázky).
- `src/domain/training-plan.js` – `planGroups`, `evenLines`, `blockBlank`, `laneBlank`, `planBlank`, `planDoc`, `moveBlock`, `drillUsage`, `hm2min`, `clock`, `planTimes`, `planMinutes`, `rotation`, `planIssues` (přetečení přes konec, nenaplánovaný čas, linka bez cvičení, vyřazené / smazané cvičení, stejný trenér na dvou linkách, skupina na dvou linkách, pětka bez stanoviště, méně kol než stanovišť, nepřihlášený trenér, linka brankářek bez brankářky), `myGroup`, `laneOf`; `tests/training-plan.test.js` (doména, obrázky, výchozí práva, srovnání zkratek `HK.can`, pravidla).
- Kolekce **`trplan/{eid}`** = {v, goal, blocks [{id, mode, dur, rot, lanes [{id, drill, dn, di, co, grp}]}], by, at} – kopie názvu a obrázků cvičení (`dn`, `di`), aby plán viděla i hráčka bez banky; poslech jen otevřeného tréninku.
- Modul matice **`trplan`** (📋 Plán tréninku: číst / upravovat): Trenér a Asistent číst + upravovat (upravovat jde v ⚙️ → 🔐 měnit), Hráčka jen číst (pevně), Hostující nic.
- **📷 Obrázky u cvičení** (`src/views/drill-media.js`, kolekce **`drillimg/{id}`**): nejvýš 3 na cvičení, zmenšené v zařízení (1280 px, JPEG, do ~500 kB, obvykle ~200 kB), ukládají se spolu s cvičením v jedné dávce, odebrané se smažou; čtou se jednorázově až u otevřeného cvičení a pak i offline; prohlížeč přes celou obrazovku (‹ › mezi obrázky, klepnutí = zvětšení 2×, ✕ / Zpět). **📄 Odkaz na PDF** (pole `pdf`, např. sdílený soubor z Google Disku). Kopie cvičení obrázky nepřebírá (patří původnímu).
- **⚖ Vyrovnaně do 2 / 3 / 4 pětek** v Rozdělení do pětek (přihlášené hráčky střídavě v pořadí soupisky; realizační tým zůstane).
- `firestore.rules`: `trplanOk` a `match /trplan/{id}` podle `can('trplan', …)`, `imgOk` a `match /drillimg/{id}` (čte `isTeam`, zapisuje `can('drills', 'e')`), `drillOk` zná `pdf` a `img` (nejvýš 3), `permDef` doplněno o `trplan`.
- `S.db.doc(cesta).get()` – jednorázové čtení dokumentu (i z offline paměti).

**Změněno**
- ⚙️ **🔒 Vyžadovat verzi** je nově v kartě 👤 Účet pod Načíst novou verzi (jen manager, stále potvrzení druhým klepnutím); sekce 🔒 Aplikace zrušena, minimální verzi vidí v Účtu všichni. Práva a zápis brány verze beze změny.
- **📋 Zápis utkání → Průběh (góly a tresty):** u každého gólu stav skóre (naše : soupeř, `goalScores`) – stejně jako v detailu zápasu krok 3; týká se i uzavřených zápasů.
- Záloha (⚙️ → 💾 Data) obsahuje i plány tréninků a obrázky cvičení (načtou se při stažení, jen manager / trenér / asistent); obnova je jen doplní / přepíše, nemaže. `HK.exportJSON` je asynchronní (test `privacy.test.js` na ni čeká).
- `src/views/drills-view.js` (📷, 📄, uložení v dávce), `src/views/events.js` (karta plánu, ⚖, Zpět zavře i plán), `src/views/report.js`, `src/views/settings-view.js`, `src/core/nav.js` (Zpět zavře prohlížeč obrázku `#imv`, okno cvičení `#tpd` a úpravu plánu `#tpx`), `src/core/state.js` (`S.tp`, `S.tpErr`, `S.tpe`, `S.tpv`), `src/domain/drills.js` (`DRILLIMG_COLL`, `IMG_MAX`, `imgFit`, `imgDoc`, `imgChanges`, pole `pdf`, `img`), `src/domain/permissions.js`, `src/data/storage.js`.
- `src/views/help.js` (📋 plán, 📷 obrázky, ⚖, brána verze v Účtu, rychlý přehled), verze `app-version.js`, `package.json`, `sw.js` → `hokej-v84`, `README.md`, `docs/KONVENCE.md`, `docs/plan-v18.md`, `docs/plan-trenink.md` (E2 rozděleno na v21.1 E2a a v21.2 E2b, další fáze o číslo dál), `docs/prompt-dalsi-vlakno.md`.

**Beze změny**
- Zkratky `HK.can` všech rolí (srovnávací testy `perm-matrix`, `rules-narrow`, `drills`, `training-plan`), živý zápis, výpočet skóre, statistiky, docházka, pokladna, události, žádosti, nepřítomnost, hostující, stávající pravidla kolekcí. Poslech `events` / `attendance` celých kolekcí (D4-8) se nemění.
- Ověřeno: `npm test` (258/258); kouřový test v jsdom (Manager, Trenér s 💰 i bez, Trenér bez `rv`, Asistent, Hráčka, Hráčka bez plánu, Brankářka, Pokladník (hráčka s 💰), Hostující, stará role Kustod, vývojář; bez matice i s `settings/perm` – trenér a asistent bez `trplan e`, asistent bez `drills e`): start bez chyb, sekce ⚙️ bez 🔒 Aplikace, 🔒 Vyžadovat verzi jen u managera / vývojáře, karta plánu u všech kromě hostující, ➕ Vytvořit / ✏️ Upravit jen s `trplan e`, úprava (+ Stanoviště, cvičení, trenér, rozpis točení) a 💾 zapíše jen `trplan/e1`, hráčka a brankářka „Tvoje skupina“, okno cvičení s obrázkem a prohlížeč, ⚖ zapíše jen `events`, banka cvičení s náhledem obrázku, odkazem PDF a formulářem 📷 / 📄.

## v21.0 (25. 10. 2026) – E1: 📚 banka cvičení (modul Trénink)
> **Nasazení (pořadí je důležité):** 1) Záloha (⚙️ → 💾 Data → Stáhnout zálohu) a zip současného repozitáře. 2) **Publikovat firestore.rules PŘED nahráním kódu** (nová kolekce `drills` a modul `drills` v matici – jen rozšíření, stará verze aplikace s novými pravidly funguje beze změny). 3) Nahrát kód (nové soubory `src/config/skills.js`, `src/domain/drills.js`, `src/views/drills-view.js`, `tests/drills.test.js`; nic se nemaže). 4) Na zařízeních ⚙️ → 👤 Účet → Načíst novou verzi, ověřit v21.0. 5) Test: Team → přepínač **📚 Cvičení** (manager, trenér, asistent): ➕ Nové cvičení, uložení, hledání a filtry, ⭐ oblíbené, ✏️ Upravit, ⧉ Kopie, 🗄 Vyřadit → filtr 🗄 Vyřazená → ↩ Vrátit / 🗑 Smazat (asistent bez 🗑); hráčka přepínač nevidí; ⚙️ → 🔐 Práva rolí – nový řádek 📚 Banka cvičení. **🔒 Vyžadovat verzi: ne** (stávající data se nemění, jen nová kolekce).
> Pokud se pravidla nepublikují, 📚 Cvičení ukáže hlášku „Banku cvičení se nepodařilo načíst“ a zbytek aplikace běží. Návrat: nahrát zip v20.7.1 (pravidla v21.0 mohou zůstat).

**Přidáno**
- **📚 Banka cvičení** v záložce Team (přepínač Team | 📚 Cvičení | pokladna …; `src/views/drills-view.js`): seznam aktivních cvičení s hledáním (název, pomůcky, popis – bez diakritiky), filtr kategorie / dovednost / úroveň / ⭐ jen oblíbená / 🗄 vyřazená (s počty), detail klepnutím (dovednosti, vhodné pro, pomůcky, ⏲ měření, popis, ▶ odkaz na video, kdo a kdy upravil), formulář ➕ Nové / ✏️ Upravit (název, kategorie, dovednosti, úroveň, vhodné pro, délka 1–60 min, pomůcky, popis, odkaz, měření pro stopky – jednotka a „nižší je lepší“), ⧉ Kopie, 🗄 Vyřadit / ↩ Vrátit, 🗑 Smazat jen vyřazené (druhým klepnutím). ⭐ oblíbená jsou osobní a pamatují se v zařízení.
- `src/config/skills.js` – kategorie (část tréninku), 11 dovedností, úrovně, vhodné skupiny, jednotky měření.
- `src/domain/drills.js` – `drillError`, `drillDoc`, `drillBlank`, `drillFilter`, `drillCounts`, `drillCopy`, `drillCanDelete`, `fold`; `tests/drills.test.js` (doména, výchozí práva, srovnání zkratek `HK.can`, pravidla).
- Kolekce **`drills/{id}`** = {name, cat, sk, lvl, dur, grp, eq, desc, url, meas, by, at, arch}; poslech v `main.js` jen s právem číst, v záloze (`storage.js` COLL).
- Modul matice **`drills`** (📚 Banka cvičení: číst / upravovat / mazat): výchozí Trenér vše, Asistent číst + upravovat, Hráčka nic; v ⚙️ → 🔐 jde měnit upravovat a mazat u Trenéra a Asistenta (číst je pevné).
- `firestore.rules`: `drillOk` (jen známá pole, název 1–80 znaků, délka 1–60 min) a `match /drills/{id}` podle `can('drills', …)`, `permDef` doplněno o `drills`.

**Změněno**
- `src/views/team.js` – přepínač režimů se ukáže, když má uživatel víc než jeden režim (📚 Cvičení a / nebo pokladna); `src/core/state.js` (`S.dr`, `S.drf`, `S.dre`, `S.dro`, `S.drErr`), `src/domain/permissions.js`, `src/data/storage.js`, `src/main.js`.
- `src/views/help.js` (Team → 📚 Cvičení, rychlý přehled), verze `app-version.js`, `package.json`, `sw.js` → `hokej-v83`, `README.md`, `docs/KONVENCE.md`, `docs/plan-v18.md`, `docs/plan-trenink.md`, `docs/prompt-dalsi-vlakno.md`.

**Beze změny**
- Zkratky `HK.can` všech rolí (srovnávací testy `perm-matrix`, `rules-narrow`, `drills`), živý zápis, statistiky, docházka, pokladna, události, žádosti, nepřítomnost, hostující, stávající pravidla kolekcí.
- Ověřeno: `npm test` (244/244); kouřový test v jsdom (Manager, Trenér s 💰 i bez, Trenér bez `rv`, Asistent, Hráčka s 💰 i bez, Hostující, stará role Kustod, vývojář; bez matice i s `settings/perm`): start bez chyb, přepínač 📚 Cvičení jen u rolí s právem číst, ➕ Nové zapíše jen `drills/…` se známými poli, 🗑 Smazat jen u vyřazeného a jen s právem mazat (asistent bez, s maticí ano), trenér s maticí bez úprav nevidí ➕ ani ✏️; sekce ⚙️ stejné jako ve v20.7.1.
