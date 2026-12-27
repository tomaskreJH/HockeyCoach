# Plán – jen nehotové fáze

Hotové fáze a jejich rozhodnutí: `CHANGELOG.md` (starší `docs/archiv/CHANGELOG-do-v20.md`). Aktuální stav: `docs/STAV.md`.

| Pořadí | Fáze | Obsah |
|---|---|---|
| ~~v22.2~~ | hotovo | ⏱ ▶ Teď (skok na blok), ☑ hromadné úhrady, 🏦 párování výpisu z banky (CSV) |
| ~~v22.3~~ | hotovo | 🕘 zpětná změna způsobu placení, ⚙ ruční sloupce výpisu (univerzální import) |
| ~~v22.4~~ | hotovo | stav na kartě události (💰 vyúčtování a placení, 🏒 plán / průběh / hodnocení), ⚖️ detail tarifu hráčky, 🔓 hromadné výjimky z blokace |
| ~~v22.5~~ | hotovo | 🔁 převody mezi účty, datum platby, 🧾 Náklady (led, rozhodčí … proti výdajům), číslo účtu v QR, ➕ příjem z výpisu |
| ~~v22.6~~ | hotovo | **E5** 📈 přehled a analýza Tréninku (Statistiky → 🏒 Trénink) |
| ~~v22.7~~ | hotovo | 🕘 historie přihlášek na události (časy změn, kdo zapisoval za koho) |
| ~~v22.8~~ | hotovo | **D1** 📉 úspora čtení: audit a stav tréninků na kartách na vyžádání, 📉 odhad čtení v ⚙️ → 💾 Data |
| ~~v22.9~~ | hotovo | **D2** 📉 události a docházka v okně (živě 45 / 14 dní, starší z paměti zařízení) |
| ~~v22.11~~ | hotovo | 🧪 beta kanál: větev `beta` → `…/beta/` pro vybrané testery, vydání pro všechny PR `beta → main` |
| v22.10 → | **K2** | 🖐 komfort celé aplikace – seznam schválen 27. 10. 2026 (pořadí 1–7); **1 hotovo v22.10, 2 v22.12 (beta)**, v22.13 – v22.15 připomínky (docházka, Domů, karta, nápověda podle role, 🎽 dresy, kratší detail), 3 hotovo v22.15, 4 hotovo v22.17 + ⚡ improvizace v22.18, v22.19 mimo pořadí 🏃 oprava pořadí štafety (zpětně), v22.20 příprava na trénink pro hráčky (popis, video, PDF); v22.21 kód účtu u QR platby; v22.27 📋 plán tréninku pohodlněji (🎓 trenéři u linky, ➕ nové cvičení z výběru); v22.28 přehlednější ⏱ živý trénink; 5 hotovo v22.29, 6 v22.30, 7 v22.31 – seznam K2 hotový; v22.33 ⏱ variabilní trénink (Co následuje, ⚠ zdržení, nepovinné hodnocení, 📝 jen do plánu, filtr části tréninku), v22.34 🚫⭐ Nehodnotit u bloku a plat bez 🚫; v22.35 ✏️ skutečný průběh tréninku (`tract`) a pravidla B2, B3; v22.36 🎨 přepínatelná grafika 🏟 Aréna (mimo pořadí, zadání 3. 11. 2026); v22.37 ⚪ buly a ⏸ přerušení v živém zápisu a statistikách, 📉 starší zápasy z paměti zařízení (zadání 3. 11. 2026); ✏️ úprava proběhlého tréninku (návrh `docs/navrhy-v22.32.md`, čeká na souhlas) |
| v22.x | **N** | 🔔 notifikace (i se zamčeným telefonem) |
| potom | **P2** | ⭐ jistota plateb pro hráčky |
| odloženo | **G** | ⌚ aplikace pro hodinky Garmin |
| později | **E6**, **H**, **F** | dlouhodobý plán tréninku, souběžné tresty, jeden zapisovatel živého zápisu |
| **poslední** | **M** | další tým / jiný klub |

## D – 📉 šetření čtení databáze (tarif Spark: 50 000 čtení / den)
Účtuje se každý přečtený dokument. Spuštění aplikace po pauze delší než 30 min (i obnovení stránky, nová verze, 👁 náhled role) přečte **všechny dokumenty poslouchaných kolekcí**. Živý zápas je levný (1 zápis = 1 čtení na každém otevřeném zařízení), drahé je hromadné otevírání aplikace – každá hráčka čte celou `attendance`, `events`, `matches`, `players`.
- **D1 (v22.8, hotovo):** audit a stav tréninků na kartách jen na vyžádání, 📉 odhad v ⚙️.
- **D2 (v22.9, hotovo – původní návrh):** docházka a události se poslouchají jen v okně (např. 60 dní zpět + budoucí); starší se načtou jednorázově až v 📊 Docházce, Minulých, Statistikách a pokladně. Docházka dostane pole `d` (datum události) – zápis v `attDoc`, převod starých dat tlačítkem v ⚙️ → 💾 Data, pravidla rozšířit (`d` v `hasOnly`). ⚠️ Výpočty pokladny, ⚖️ Tarify a Moje platby čtou docházku starších událostí – musí dostat starší data před výpočtem. Řeší i otevřenou drobnost 8.
- **D2 výsledek:** okno realizační tým 45 dní, hráčka 14 dní; archiv z paměti zařízení, pás 60 dní ověřován (události denně, docházka týdně), ↻ ručně v ⚙️. Docházka v okně až po 🔒 Vyžadovat verzi 22.9.
- **v22.13:** okno hráčky 8 dní zpět a 15 dopředu, vzdálenější budoucnost až ⬇ Načíst další (`farListen`); 🕘 historie přihlášek se čte až po klepnutí na tlačítko.
- **v22.24:** 📉 pokladna na vyžádání – správce pokladny, který je i trenér, čte `charges` a `cash` až při otevření pokladny (volba zařízení v ⚙️ → 💾 Data); přehled v Domů z `debtors` a `requests`. v22.25: 🟢 přehled online / poslední aktivita pro managera (kolekce `seen`, čte se jen při otevření seznamu členů).
- **v22.37:** 📉 okno i pro `matches` (pole `date`, stejné dny jako události): starší zápasy z paměti zařízení, pás 60 dní ověřován týdně, 🔄 Aktualizovat zápasy ve Statistikách; zápis do staršího zápasu obnoví archiv z paměti (`archTouch`).
- **v22.69:** 🧾 Čeká na vyúčtování: `domain/unsettled.js` (výběr proběhlých nevyúčtovaných událostí z už načtených dat), `views/unsettled-view.js` (karta v Platbách, ➡ Další nevyúčtovaná, řádek na Domů); čtení databáze beze změny.
- **v22.71:** 🔒 bezpečnostní oprava: testovací knihovna jsdom 31.3, aplikace beze změny.
- **v22.70:** 🔒 bezpečnostní oprava: Cloud Functions na firebase-admin 14.7 a firebase-functions 7.4, aplikace beze změny.
- **v22.66:** 📚 banka seskupená podle částí tréninku (`drills-view.js` listHtml), značky 🎬 📷 ▶ 🧤; počet použití vynechán (čtení všech plánů).
- **v22.65:** 🎬 editor pohybu cvičení (`domain/anim.js`, `views/anim-view.js`, pole `anim` v drills a dx), 🥅 brankářka ve Společně bez linky 🥅 = chytání (`skillsOf`), firestore.rules: pole anim.
- **v22.64:** 🎬 animace cvičení v rámečku (`cviceni/animace.html`), 🥅 brankářka bez vlastní linky nedostane linku hráček (statistika i zpětně), filtr banky Vhodné pro.
- **v22.63.3:** 🔒 bezpečnostní oprava závislostí Cloud Functions, aplikace beze změny.
- **v22.62:** 🧪 automatický test v emulátoru (`npm run e2e`, `tests/e2e/`), aplikace beze změny.
- **v22.61:** 🏒 odhlášení po nominaci: nominace a sestava se přepočítají z načtené docházky (bez dalšího čtení databáze); bezpečnostní opravy.
- **v22.60:** 🔔 oznámení žadateli o vyřízení žádosti o změnu účasti, pruh žádostí a upozornění na Domů.
- **v22.59.1:** 🔓 oprava blokace „Jdu“ u hráčky s výjimkou (vlastní předpisy před souhrnem `debtors`).
- **v22.59:** 📚 hráčky vidí cvičení z plánů nejbližších a posledních tréninků (Statistiky → 📚 Cvičení); jednorázové čtení až 10 plánů (`trplan`) při otevření záložky, paměť 5 min, plány z 🏒 Trénink se znovu nečtou; pravidla a data beze změny.
- **v22.58:** 🔔 oznámení o nové žádosti o přijetí (manager) a o změně účasti po uzávěrce (manager, trenéři) – dvě nové Cloud Functions, bez změny pravidel a dat; oprava prázdných mott v ⚙️ (duplicitní `id`).
- **v22.57.2:** 📜 `AGENTS.md` s pravidly VP 2, `CLAUDE.md`, `docs/pro-AI_TOM.md`; aplikace beze změny
- **v22.57.1:** 🔧 zámek závislostí (`package-lock.json`), akce připnuté na SHA, oprávnění jobů, Dependabot do `beta`; aplikace beze změny
- **v22.56:** 🔔 zapnutí notifikací na Androidu: „Registration failed – permission denied“ ukáže návod, důvod zůstane v ⚙️ → 🔔; bez změny dat a pravidel.
- **v22.55:** 🎨 nový vzhled karty 📋 Sestava zápasu (velkoklub, mřížka na šířku telefonu, zvýrazněná přihlášená hráčka); bez změny dat a pravidel.
- **v22.54:** 📋 hráčky vidí uzavřenou sestavu zápasu: karta v detailu zápasu (`views/lineup-card.js`) a značka „Sestava k dispozici“ na kartě zápasu a v 🏠 Domů; bez změny dat a pravidel. Zatím bez push notifikace o uzavření sestavy (případný další krok).
- **v22.53:** 🏒 propojení člena týmu s hráčkou (`staff.pid`): jedna osoba = jeden řádek v docházce; členský řádek se vrátí až v budoucích modulech realizačního týmu (např. schůze – tam `visibleStaff` nepoužít). Beze změny pravidel.
- **v22.52:** 📊 měřič čtení (skutečné čtení tohoto zařízení po kolekcích, spuštění, dny; ⚙️ → 💾 Data) – podklad pro D3 / D4 místo odhadu; obrázky cvičení (`drillimg`, neměnné) nejdřív z paměti zařízení (`getCached`). Stavy tréninků a Statistiky se z paměti nečtou (plán / skutečný průběh jde i po tréninku upravit z jiného zařízení).
- **D3 (později, podle 📉):** uzavřené měsíce docházky zabalit do jednoho dokumentu `attm/{RRRR-MM}` (1 čtení místo stovek); totéž pro `charges` a `cash` uzavřených sezón; okno i pro `attnote`, `absence` (`matches` hotovo v22.37).
- **D4 (návrh v22.38, čeká na čísla z 📉):** realizační tým dosud poslouchá celé rostoucí kolekce `evpub` a `lineuppub` (tichá synchronizace – stačí okno událostí, starší se nemění), `evcash` (vyúčtování – uzavřená starší událost se nemění, stačí okno + archiv z paměti), `attnote` (okno jako docházka), `drills` (banka – číst jednou, pak jen změny podle `at`; vyžaduje pole času změny). Pořadí podle velikosti v ⚙️ → 💾 Data → 📉; `players`, `opponents`, `staff`, `debtors`, `evprice` jsou malé a mají zůstat živé (aktuálnost).
- **Pojistka:** tarif Blaze má stejný limit zdarma a platí se jen čtení nad něj (řádově haléře za tisíce čtení); hlídání rozpočtu v Google Cloud upozorní, ale neomezí. Bez Blaze po překročení limitu databáze do rána (~8–9 h) nečte.

## K2 – komfort celé aplikace
**Seznam schválen celý v tomto pořadí (27. 10. 2026)** – každá skupina = jedna malá verze:
1. ~~**Události a docházka:**~~ **hotovo v22.10** (navíc 🔁 série nabídne poslední šablonu pokladny, „Jiné“ otevře psaní vlastního důvodu). formulář nové události předvyplní poslední použitou šablonu, místo a čas stejného druhu; ✅ ❌ ❓ odpověď s důvodem z nabídky posledních důvodů (jedno klepnutí místo psaní).
2. ~~**🏠 Domů:**~~ **hotovo v22.12 (beta)** – pruh ❔ Chybí odpověď u nejbližší otevřené události nahoře v Domů (manager, trenér, asistent), jména po klepnutí, 📲 Připomenout = sdílení textu s odkazem na stabilní verzi. u nejbližší události pruh „Chybí odpověď: N“ s jedním klepnutím na seznam bez odpovědi (trenér) a 📲 připomenutí přes sdílení zprávy (WhatsApp / SMS) bez serveru.
3. ~~**Plán tréninku:**~~ **hotovo v22.15** – ⧉ „Jako minule“ jedním klepnutím (kopie posledního plánu stejného dne v týdnu), sbalené bloky s celkovým časem v záhlaví.
4. ~~**Živý trénink:**~~ **hotovo v22.17 (beta)** – pevná spodní lišta řídícího ⏸ / ⏭ / +1 min, zbývá plán a do konce tréninku v přilepeném záhlaví; navíc po kontrole před ostrým testem: ohlášení změny od řídícího ostatním trenérům, 🔒 zámek dotyku, obnova Wake Lock se stavem ☀, hodiny správně po zápisu bez signálu. **v22.18 ⚡ improvizace** (zadáno 28. 10. 2026): ➕ cvičení / ☕ pauza do plánu za běhu (z banky i nové názvem, 💾 do banky), trénink bez plánu, 👥 Na ledě s 🚫.
5. ~~**Zápas:**~~ **hotovo v22.29 (beta)** – sestava „Jako minule“ (poslední sestava proti komukoli), po uzavření zápasu rovnou souhrn ke sdílení.
6. ~~**Jednotné hlášky:**~~ **hotovo v22.30 (beta)** – stejné texty a délka zobrazení (uloženo / nepovedlo se / offline – odešle se po připojení), potvrzení druhým klepnutím všude stejně.
7. ~~**Pokladna:**~~ **hotovo v22.31 (beta)** – ➖ výdaj předvyplní poslední použitou kategorii, příjemce a účet.
Drobné připomínky uživatele se přidávají sem nebo k nejbližší větší verzi.

Původní zadání: průchod hlavních toků na Androidu (události a docházka, plán tréninku, živý trénink, zápas): méně klepnutí, výchozí hodnoty, poslední volby, rychlé akce, velká tlačítka na pevných místech, přehledy na jedné obrazovce, jednotné hlášky. Drobné připomínky uživatele se přidávají sem nebo k nejbližší větší verzi.

**Sebrané připomínky k detailu události (25. 10. 2026):** výraznější záhlaví bloků (hotovo v21.7), hlavička datum / čas a sraz / místo (hotovo v21.7). Další připomínky zapisuje Claude a sám rozhodne, kdy je jich dost na verzi.

## N – 🔔 notifikace a automatický kalendář
- **Rozhodnuto 4. 11. 2026:** plán **Blaze schválen** (karta; nastavit rozpočtové upozornění v Google Cloudu – tvrdý strop nákladů neexistuje); notifikace jen **zrušení / změna času** (přihlášeným) a **uzávěrka bez odpovědi – 1 hodinu před uzávěrkou** (členům bez odpovědi); do kalendáře jen název a čas; Cloud Functions **nasazuje uživatel ručně** (`firebase deploy --only functions`). Změny `firestore.rules` a nové kolekce nejdřív schválit (nejdou vrátit přes Git).
- **Hotovo:** v22.50 – 📅 export `.ics` (jedna událost i „Moje události“, bez serveru, bez nákladů; generátor `domain/ical.js` použije i feed).
- **Hotovo:** v22.51 – 🔔 push notifikace: `functions/` (změna času / zrušení, uzávěrka bez odpovědi hodinu předem), `settings/notif` s ⛔ STOP, `devices`; nasazení a vypnutí: `docs/notifikace-nasazeni.md`.
- **Dál (návrh, nic není implementováno):** v22.52 – ICS feed s tokenem (`calfeeds`) pro automatický odběr kalendáře. Podrobnosti a architektura: `docs/navrh-notifikace-kalendar.md`.
- **Hlídání nákladů při návrhu:** žádné plošné čtení kolekcí ve funkcích (jen dotaz na okno událostí), omezení počtu instancí funkcí, deduplikace odeslaných pushů (`pushLog`), před nasazením ověřit aktuální bezplatné limity Blaze, Cloud Scheduleru a FCM.
- Otevřené otázky: soukromí e-mailů ve feedu; tiché hodiny; kdo smí ručně poslat „📣 Připomenout“ (dnes text 📲 Připomenout v Domů).

## P2 – ⭐ jistota plateb
1. Hráčka si účet týmu uloží jednou **opsáním** (nahradí „Ověřila jsem účet“ – `bank-account.js`, `mine.js`).
2. Účet z databáze ≠ uložený v telefonu → QR se nevytvoří, červené varování.
3. Jméno příjemce v QR (`RN:`) – nové pole v `settings/cash` pod ochranou 4 očí jako `iban` (`accSame()` v pravidlech, `ACC_KEYS` v `data/backup.js`).
4. Stav „odesláno – čeká na potvrzení“, připomenutí po 7 dnech.
5. Mimo aplikaci (do nápovědy): účet jako šablona v bance, číslo účtu na papíře, dvoufázové ověření GitHub / Google.
⚠️ SAHÁ NA PLATBY, **publikovat firestore.rules**.

## G – ⌚ hodinky Garmin (odloženo 26. 10. 2026)
⌚ oznámení zatím stačí. Až se k tomu vrátí: datové pole Connect IQ v nativní aktivitě Lední hokej (aktivita s GPS a hrudním pásem v Garmin Connect, navíc data z HockeyCoache); každý trenér svá oznámení a ovládání. Nejdřív ověřit přístup z hodinek bez hesla a cenu.

## E6 – Trénink později
Dlouhodobý plán (sezónní cíle, témata týdnů), ✏️ nákres cvičení (SVG kluziště), testovací baterie sezóny (3–4× ročně).

## H – souběžné tresty (jen myšlenka)
Trest, který tým neoslabuje (souběžné tresty, osobní 10 min): nabídnout doplnění chybějící hráčky v pětce jako po zranění (`S.lgap`), upozornění v `#lwarn`. Zásah do `live-engine.js` (`addPen`, `sk`) jen po dotazu. Ověřit pravidla IIHF (kdy 4 na 4 a kdy náhrada).

## F – jeden zapisovatel živého zápisu
Zámek `live.dev = {id, jméno, ts}` (obnova po 20 s, převzetí po 60 s), ostatní zařízení jen ke čtení, zápis transakcí, ochrana proti dvojímu klepnutí (~1 s). Případně pravidla – publikovat.

## M – další tým (úplně poslední)
Samostatná kopie: vlastní GitHub a vlastní projekt Firebase (možnost A). Týmy o sobě nic nevidí, administraci řeší kupující. Kód připravený (nastavení týmu v `config/team-config.js`, oprávnění přes `can`).

## Otevřené drobnosti
1. Smazání hráčky ponechá její žádosti v `requests` a nepřítomnosti v `absence` (osiřelé).
2. ~~🚫 u realizačního týmu se nezapisuje.~~ **hotovo v22.32** (plat za událost dál podle „Jdu“ – k rozhodnutí v `docs/navrhy-v22.32.md`, bod C).
3. ~~Realizační tým: zvážit přidání člena rovnou s e-mailem a rolí.~~ **hotovo v22.32** (manager: Team → Realizační tým → e-mail a role).
4. Smazání tréninku ponechá `trplan`, `trlive`, `trms`, `treval` (osiřelé, nevadí).
5. ~~Pokrytí dovedností počítá i hostující hráčku – zvážit vynechání.~~ **hotovo v22.32** (🎟 hostující se nepočítají).
6. ⭐ Výkonnost: smazaná hráčka zůstane v `plevel/team.lv` (nevadí).
7. Upozornění živého tréninku jen při otevřené obrazovce ⏱ (bez serveru – proto ☀ obrazovka svítí a 🔒 zámek dotyku); stopky běží jen v zařízení. Úsporný režim telefonu může zámek obrazovky zakázat (⚠ v záhlaví).
8. Poslech `events` / `attendance` jen aktuální sezóny – řeší fáze **D2** (zeptat se před změnou: mění statistiky a docházku za starší období).
9. `live-engine.js` ukládá přes `core/actions.js` (doména sahá na data) – oddělit jen při zásahu do živého zápisu.
10. ⚖️ Porovnání způsobu placení je od v22.1.3 jen pro správce pokladny (Team → 💰 Platby → ⚖️ Tarify); hráčkám ho zpřístupnit až na pokyn trenéra (např. volbou v ⚙️ → Pokladna).
11. 🏦 Výpis z banky: import zůstává univerzální přes CSV (banky se mohou měnit) – přímé napojení konkrétní banky se neplánuje. Přeplatek a nespárovaná platba se od v22.5 zapisují jako příjem; odchozí platby z výpisu (led, rozhodčí) se zatím nepárují – výdaje se zapisují ručně (🧾 Náklady → ➖ Zapsat platbu).
12. 🕘 Po zpětné změně placení se uzavřená vyúčtování znovu otevírají ručně (záměrně – předpisy ostatních se tím přepočítají); případně později hromadně.
13. 🧾 Náklady páruje výdaj s náklady podle kategorie a měsíce (příjemce zpřesní párování); náklady událostí musí mít v šabloně kategorii a příjemce. Zrušená nevyúčtovaná událost se nepočítá.
14. Kontrola kódu v22.18.1 (28. 10. 2026) – A, B, C, D opraveny ve v22.18.2. **Pravidla čekají na souhlas – připravený návrh `docs/navrhy-v22.32.md`, kap. B** (nelze vrátit přes Git): `settings/beta` číst jen manager / vývojář; `budgetKeep` – starší revize rozpočtu neměnné (ne jen počet); `treval` u hráček vynutit pravidly. Mimo kód: ověřit nasazená pravidla v konzoli proti `firestore.rules`, zvážit App Check. Uzavřený zápas z doby před v22.18.2 s běžícími hodinami: Znovu otevřít → přerušit hodiny → uzavřít.
