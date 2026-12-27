# HockeyCoach

**Aktuální verze: v22.71 (27. 12. 2026)** – 🔒 bezpečnostní oprava testovacích knihoven, aplikace beze změny; předchozí v22.70 (20. 12. 2026) – 🔒 bezpečnostní oprava knihoven Cloud Functions, aplikace beze změny; předchozí v22.69 (19. 12. 2026) – 🧾 Čeká na vyúčtování (seznam proběhlých nevyúčtovaných událostí v Team → 💰 Platby, ➡ Další nevyúčtovaná, počet na 🏠 Domů); předchozí v22.68 – 🔁 čitelné převody mezi účty v pokladně; předchozí v22.67 – ⬇️ export docházky do CSV; předchozí v22.66 – 📚 přehlednější banka cvičení (nadpisy částí tréninku s počtem, značky 🎬 📷 ▶ 🧤); předchozí v22.65.1 – 🔧 drobnosti editoru pohybu; předchozí v22.65 – 🎬 editor pohybu cvičení (nakreslit v bance, hráčky vidí v plánu), 🥅 brankářky bez vlastní linky chytají při cvičení hráček (počítá se samo); předchozí v22.64.1 (15. 12. 2026) – 🔧 opravy z kontroly v22.64 (brankářky i v pokrytí dovedností, bezpečnější rámeček animace); předchozí v22.64 – 🎬 pohyblivé nákresy cvičení přímo v okně cvičení, 🥅 brankářkám se nepočítají cvičení hráček, filtr banky „Vhodné pro“; předchozí v22.63.3 (13. 12. 2026) – 🔒 bezpečnostní oprava závislostí Cloud Functions, aplikace beze změny; předchozí v22.63.2 (13. 12. 2026) – 📝 zpětný zápis tréninku textem (plán i skutečný průběh z jednoho pole, náhled s opravou) a ⚡ rychlá paleta „Teď děláme“ na ledě; předchozí v22.62.1 (13. 12. 2026) – 🧪 automatický průchod aplikací prošel (`npm run e2e`), aplikace beze změny; předchozí v22.62 (13. 12. 2026) – 🧪 automatický průchod aplikací ve skutečném prohlížeči nad emulátorem (`npm run e2e`), aplikace beze změny; předchozí v22.61 (13. 12. 2026) – 🏒 odhlášená hráčka zmizí z nominace i sestavy zápasu, bezpečnostní opravy; předchozí v22.60 (9. 12. 2026) – 🔔 žadatelka dostane oznámení o schválení / zamítnutí žádosti o změnu účasti, pruh žádostí i na Domů; předchozí v22.59.1 (9. 12. 2026) – 🔓 oprava: hráčka s výjimkou z blokace se může přihlásit (vlastní přihlášení se řídí vlastními předpisy); předchozí v22.59 (17. 11. 2026) – 📚 hráčky vidí cvičení z plánů nejbližších a posledních tréninků (Statistiky → 📚 Cvičení: popis, pomůcky, obrázky, video, PDF; jen čtení, pravidla ani data beze změny); předchozí v22.58 (12. 11. 2026) – 🔔 oznámení o nových žádostech (přijetí do týmu → manager; změna účasti po uzávěrce → manager a trenéři; dvě nové Cloud Functions, nasazují se ručně) a oprava prázdných mott v ⚙️ u managera; předchozí v22.57.2 (9. 11. 2026) – 📜 pravidla pro AI (`AGENTS.md`), aplikace beze změny; předchozí v22.57.1 (9. 11. 2026) – 🔧 zámek závislostí (`package-lock.json`) a pevnější nasazení, aplikace beze změny; předchozí v22.57 (8. 11. 2026) – 🕘 střídání se nikdy nepočítá přes hranici třetiny (pauza = nové počítání, `domain/timeline.js`); předchozí v22.56 (6. 11. 2026) – 🔔 srozumitelná chyba při zapnutí notifikací na Androidu (návod, když je oznámení zablokované v telefonu; důvod zůstane vidět v ⚙️ → 🔔); v22.55: 🎨 sestava zápasu graficky jako zveřejnění velkoklubu (mřížka pětek na šířku telefonu, přihlášená hráčka zvýrazněná štítkem TY a řádkem „Hraješ: …“); v22.54: 📋 hráčky vidí uzavřenou sestavu zápasu (karta 📋 Sestava zápasu v detailu zápasu, jen čtení) a na kartě nadcházejícího zápasu v Událostech i v 🏠 Domů značku „Sestava k dispozici“ (databáze a pravidla beze změny); v22.53: 🏒 členka týmu, která je zároveň hráčka (👥 Team → Realizační tým → ✏️ Zároveň hráčka, nové nepovinné pole `staff.pid`), se v docházce, dresech a statistice hlásí jen jako hráčka a plat za událost se počítá z její odpovědi (pravidla databáze beze změny); v22.52: 📊 měřič čtení databáze v ⚙️ → 💾 Data (skutečný počet přečtených dokumentů po kolekcích, spuštění a dny; zahrnuje archiv a zálohu) a obrázky cvičení se čtou nejdřív z paměti zařízení (bez databáze, bez změny pravidel); v22.51: 🔔 push notifikace (zrušení / změna času a hodinu před uzávěrkou bez odpovědi; Cloud Functions, ⛔ STOP v ⚙️ → 🔔; ⚠️ nutné publikovat firestore.rules a nasadit funkce ručně, `docs/notifikace-nasazeni.md`); v22.50: 📅 export událostí do kalendáře (.ics: jedna událost i „Moje události“, soukromé, jen název a čas, s připomínkami); v22.49: ✍️ ruční zadání času ve stopkách (vstupní měření); v22.48: „(C)“ u jmen kapitánky, spravedlivé nálepky do dvou řádků, zaoblené odpovědi na událost, 📣 zpráva od trenéra (⚠️ nutné publikovat firestore.rules); v22.47: nálepky mott ve dvou řádcích, © kapitánka, Čistý jako výchozí vzhled; v22.46: motto jako nálepka „#číslo:“; v22.45: 💬 banka mott a pokřiků: náhodné motto týmu u příštího zápasu v Domů, vlastní motta v ⚙️ i v žádosti o přijetí, moderace trenérem (⚠️ nutné publikovat firestore.rules). Předchozí v22.44: příští zápas s odpočtem a sérií, odpočet přihlášení, dresy a kalendář ve vzhledu Čistý.

Aplikace pro managery, trenéry, asistenty a hráčky jednoho týmu: soupiska, formace, události a docházka, trénink (banka cvičení, plán, živý trénink, měření, hodnocení), pokladna a rozpočet, zápasy s živým zápisem, soupeři, statistiky.
Běží v prohlížeči jako PWA (instalace na plochu, offline), bez vlastního serveru. Data ve Firebase (Firestore, bezplatný tarif Spark), přihlášení účtem Google. Uživatelský návod = nápověda ❓ v aplikaci.

| Dokument | Obsah |
|---|---|
| [AGENTS.md](AGENTS.md) | pravidla pro AI (projekt + obecná pravidla vývoje) |
| [docs/STAV.md](docs/STAV.md) | kde projekt stojí – **vstup pro vývoj** |
| [docs/KONVENCE.md](docs/KONVENCE.md) | práce s Claude (kap. 0), programovací řád, mapa souborů, testy, vydání verze |
| [docs/plan.md](docs/plan.md) | nehotové fáze |
| [docs/testy-rucni.md](docs/testy-rucni.md) | ruční test na telefonu |
| `docs/archiv/` | starší CHANGELOG (do v20) |

## Spuštění a testy
- Lokálně: `npm start` a otevřít `http://localhost:3000` (z `file://` se moduly nenačtou).
- `npm test` – Node 22+, nic se neinstaluje. `npm run smoke` – kouřový test všech rolí (jednou `npm install`).

## Nastavení Firebase (jednorázově)
1. Projekt v console.firebase.google.com, *Firestore Database* v EU.
2. *Firestore → Rules*: vložit `firestore.rules` → **Publish**.
3. *Authentication → Google → Enable*; v *Authorized domains* doména hostingu.
4. *Project settings → Your apps → Web app* → hodnoty do `src/data/firebase-config.js` (klíč není tajný, chrání pravidla).
5. První manager ručně: kolekce `members`, ID dokumentu = e-mail malými písmeny, `role` = `manager`, `rv` = `2` (číslo). Další členy přidává manager v ⚙️ → 👥 Tým a členové.

Hosting kdekoli přes HTTPS (Firebase Hosting, Netlify, GitHub Pages) – nahrát celou složku kromě `node_modules/`.

## Kanály: stabilní a 🧪 beta (od v22.11)
Web staví GitHub Actions (`.github/workflows/pages.yml`) z obou větví: **`main` = stabilní** verze pro všechny (kořen webu), **`beta` = 🧪 beta** pro testery (složka `beta/`, např. `https://tomaskrejh.github.io/HockeyCoach/beta/`). Databáze je jedna, kód stejný – kanál se pozná podle adresy. Před nasazením běží testy nahrané větve (`npm test` + kouřový test); červený test = nic se nenasadí (Actions → detail běhu ukáže chybu).

**Jednorázové nastavení repozitáře (po nahrání v22.11 do `main`):**
1. *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.
2. Na hlavní stránce repozitáře rozbalit větev `main` → napsat `beta` → **Create branch: beta from main**.
3. *Settings → Environments → github-pages → Deployment branches and tags* → **Add deployment branch or tag rule** → `beta` (jinak se beta nenasadí).
4. *Actions* → Nasazení (stabilní + beta) → **Run workflow** (nebo počkat na další nahrání). Za 1–2 min běží obě adresy.
5. Manager v aplikaci: ⚙️ → **🧪 Beta testování** → zaškrtnout testery (vývojář je tester vždy).

**Běžný postup (malé a střední verze bez zásahu do dat):**
1. Claude zapíše verzi do větve **`beta`** jako jeden commit `vX.Y – název` (do `main` nikdy; návrat = revert commitu).
2. Testeři dostanou ve stabilní verzi pruh **🧪 Nová beta v… k vyzkoušení** (nebo ⚙️ → 👤 Účet → 🧪 Otevřít betu); v betě je nahoře fialový pruh **🧪 Beta v…**. Beta jde přidat na plochu jako druhá ikona „HockeyCoach β“.
3. Takto lze nasadit a testovat více verzí za sebou.
4. **Vydání do stabilní:** *Pull requests → New → base: `main` ← compare: `beta`* → Create → **Merge**. Pak v aplikaci (stabilní) Načíst novou verzi a případně 🔒 Vyžadovat verzi.

**Mimo betu:** změny dat nebo pravidel, které nesnesou souběh starší stabilní verze, a naléhavé opravy připraví Claude také jako commit v `beta`; do `main` je dostane uživatel PR `beta → main` (případně hned po commitu). CHANGELOG u každé verze uvádí, zda je potřeba vydat hned. Pravidla `firestore.rules` publikuje uživatel ručně v konzoli Firebase – Claude se před jejich změnou vždy zeptá.

**V betě platí:** 🔒 Vyžadovat verzi se nenastavuje (vyšší číslo bety by zablokovalo stabilní verzi) – až ve stabilní po vydání. Pravidla databáze musí fungovat pro stabilní i betu (data jen přidávat).

## Nasazení nové verze
1. Záloha dat: ⚙️ → 💾 Data → Stáhnout zálohu (kód má historii v Gitu).
2. Podle CHANGELOG nasadit `firestore.rules` (AI: `firebase deploy --only firestore:rules` se zálohou předchozích pravidel).
3. Commit verze je v `beta` (zapisuje Claude, včetně smazaných souborů); vydání pro všechny PR `beta → main`.
4. Na zařízeních ⚙️ → **Načíst novou verzi** (maže jen kopii svého kanálu).
5. Když to CHANGELOG uvádí: manager ve **stabilní** verzi ⚙️ → **🔒 Vyžadovat verzi** (starší zařízení pak nic nezapisují).
6. Návrat: revert commitu verze (beta), ve stabilní revert merge PR; pravidla z historie v konzoli Firebase, `settings/app.minVer` snížit ručně.

**Starou verzi po nahrání** vyřeší ⚙️ → Načíst novou verzi (data zůstanou v databázi). Na webu musí být všechny soubory včetně `sw.js` a celé složky `src/`.

## Role
| Role | Smí |
|---|---|
| Manager | vše; managerů víc, aspoň jeden zůstává; pokladna vždy |
| Trenér | sport (zápasy a živý zápis, události, docházka, soupeři, formace), soupiska a realizační tým, celý Trénink; pokladna jen s 💰 |
| Asistent | sport jako trenér bez soupisky; Trénink podle matice práv |
| Hráčka | čte týmová data, zapisuje vlastní docházku; plán tréninku a výsledky měření vidí, hodnocení trenérů ne; Moje platby jen své |
| Hostující 🎟 | vidí jen sebe a události, na které jde |
| 💰 Pokladník (příznak) | pokladna, předpisy, platby; členy jen s rolí Hráčka, nikdy vlastní účet |

Manager / trenér / asistent může mít propojenou hráčku – na události se pak hlásí jako hráčka. Práva Trenér / Asistent / Hráčka po modulech mění manager v ⚙️ → 🔐 Práva rolí. Účet bez členství smí jen poslat ✋ žádost o přijetí. Skutečná ochrana = `firestore.rules`.

## Provoz a správa (připravit před předáním aplikace)
- **Teď** vše spravuje vývojář. Po uvolnění k distribuci převezme provoz **manager – vedoucí týmu**.
- **Týmový Google účet** (spravuje manager): složka „Cvičení“ s videi (.mp4 / .webm) a PDF, sdílení „Kdokoli s odkazem“, odkaz se vloží do cvičení. Soubory nepatří jednomu trenérovi.
- Doporučení: týmový účet je vlastníkem projektu Firebase a managerem v ⚙️, vývojář má jen přístup vývojáře (`DEV_EMAILS`); záloha (⚙️ → 💾 Data) pravidelně na týmový Disk.
