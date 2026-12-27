# STATUS – HockeyCoach

## Co se udělalo (27. 12. 2026)
- v22.71 (beta): bezpečnostní oprava – testovací knihovna jsdom 31.3, aplikace, funkce a pravidla beze změny. Ověřeno: test 721/721, smoke 8 rolí, e2e vše, kontrolor bez vážného nálezu.

## Co se udělalo (20. 12. 2026)
- v22.70 (beta): bezpečnostní oprava – Cloud Functions na firebase-admin 14.7 a firebase-functions 7.4 (kód funkcí beze změny, npm audit functions 0). Vydáno do main (PR #33) a funkce nasazeny 21. 12. 2026. Podrobnosti v soukromé složce bezpečnosti. Upraven i `tests/e2e/seed.mjs` (modulární firebase-admin). Ověřeno: test 721/721, smoke 8 rolí, e2e vše, kontrolor bez vážného nálezu.

## Co se udělalo (16. 12. 2026)
- Data: všechny textové linky plánů (drill "") propojeny s bankou, aby se počítaly do statistik. Nová cvičení: Rozbruslení samostatně, Útok zpoza branky, Hra, Bago; ostatní na existující (Skills, brankářky butterfly / lapačka, 2 na 2). Popis 2 na 1 (obě cvičení) doplněn o čtení obránkyně. Záloha: `AI_TOM/hockeycoach/zaloha-pred-propojenim-banky-2026-12-16.json`. Kontrola: žádná linka mimo banku.
- Nápad: aplikace by měla textové cvičení při uložení plánu sama založit v bance (do Zásobníku).
- v22.66 (beta): 📚 banka pod nadpisy částí tréninku s počtem, značky 🎬 📷 ▶ 🧤 (drills-view.js, drill-picker.js). Ověřil tester-aplikace (713/713, smoke, e2e). Počet použití vynechán (čtení všech plánů). Vydáno do main PR #30 (c2e66af).
- v22.65 + v22.65.1 (beta): 🎬 editor pohybu cvičení (banka → 🎬 Nakreslit pohyb; pole drills.anim, kopie dx.anim pro hráčky), 🥅 brankářka ve Společně bez linky G = chytání (skillsOf, rozbruslení = bruslení). Pravidla s polem anim zveřejněna (záloha AI_TOM/bezpecnost/hockeycoach/zalohy-pravidel/firestore-2026-12-16-pred-v22.65.rules).
- Ověřeno: tester-aplikace (713/713, smoke 8 rolí, e2e), kontrolor 2 kola bez vážného nálezu.
- Změněné soubory: nové src/domain/anim.js, src/views/anim-view.js, tests/anim.test.js; upravené drills.js, training-plan.js, skill-coverage.js, training-stats.js, drill-media.js, drills-view.js, trplan-view.js, drill-prep-view.js, trlive-view.js, firestore.rules, verze a dokumentace.
- Vydáno do main: PR #29 (merge ed0ba45), hráčky vidí nákresy ve stabilní verzi.
- Další krok: přehlednost banky (nadpisy kategorií, počet použití).

## Co se udělalo (15. 12. 2026)
- Trénink st 16. 12. (`trplan/0XbK427b8eFEyqyPIgHh`) zapsán podle zadání Tomáše: 5 rozbruslení, 12 skills, 7 Zrcadlo, 10 1 na 1 obrat, 9 2 na 1, 12 hra/bagno (55 min). Plán dřív neexistoval, nic nepřepsáno.
- Do banky přidána 3 cvičení s odkazem na pohyblivý nákres: Zrcadlo (FN33L4S6dUYjdhYNldQw), 1 na 1 obrat (qHQmkvbyBLyuztJ5QWyi), 2 na 1 (XYKoEiY9XqErly9rmWyQ).
- Nové: `cviceni/animace.html` – animace cvičení (SVG, bez knihoven), výběr za # v adrese; aplikace beze změny, bez čísla verze.
- Úprava 15. 12. večer: plán 16. 12. přepsán podle Tomáše (5 rozbruslení, 10 skills ‖ brankářky T-push, ☕ 2, 16 1 na 1 od modré – 4 kola ‖ brankářky strana na stranu, ☕ 2, 10 2 na 1 z rohů, 10 hra/bagno). Nová cvičení: 8OgitvsTQAoooPr41ZfT (4 kola), JI7A9cr6WL7U9LTEm3Nk (2 na 1 z rohů); animace kolo1–kolo4, dvarohy.
- v22.64 + v22.64.1 (beta, 15. 12.): 🎬 animace v okně cvičení (iframe sandbox), 🥅 brankářka bez linky G nedostane společný blok hráček (laneOf + skill-coverage, i zpětně), filtr banky Vhodné pro. Testy: tester-aplikace (test 711/711, smoke, e2e), kontrolor 2 kola bez vážného nálezu.
- Čeká (zadání Tomáše 15. 12.): editor vlastních animací v aplikaci; přehlednost banky dál (nadpisy kategorií, počet použití); úprava a tvorba vlastních animací v aplikaci; brankářkám se zapisují jednotky jako hráčkám (opravit i zpětně); přehlednější banka.
- Další krok: přehrávat animaci přímo v okně cvičení (rámeček v `mediaHtml`, verze v22.64) a zadávání tréninku textem přes AI (návrh v odpovědi 15. 12.).

## Co se udělalo
- v22.63.3 (beta, 14. 12. 2026): bezpečnostní oprava závislostí Cloud Functions (jen `functions/package-lock.json`, bez změny hlavních verzí); aplikace, kód funkcí a pravidla beze změny. Funkce s novým zámkem zatím NENASAZENY. Podrobnosti soukromě: `AI_TOM/bezpecnost/hrozby/2026-12-13.md`.
- v22.63.2 (beta): trénink, který začal a ještě neskončil, zůstane na 🏠 Domů nahoře (konec = zadaný čas konce, jinak začátek + 60 min; zápas 90 min). Karta živého tréninku „🔴 Právě běží“ se ukáže jen v den tréninku, jinak „⏱ neukončen“.
- v22.63.1 (beta, commit 5c8186a): oprava starého běžícího zápasu a tréninku (banner jen dnes/včera, ⚠️ neuzavřen v Zápasech, ⏱ probíhá jen v den události). Po ⏹ Konec jde živý zápis pořád otevřít.
- Ověřeno: `npm test` 711/711, `npm run smoke` (8 rolí bez chyb), `npm run e2e` 18/18 (včetně kroku 7: trénink začal před 30 minutami je na Domů). Kontrola `kontrolor` (1 kolo): nalezen překlep konce = začátku (akce by trvala celý den), opraveno a otestováno. Známé omezení: akce začatá o půlnoci zmizí z Domů po půlnoci (zapsat do Zásobníku nápadů).
- Pozn.: krok 6 e2e (statistika) čeká na 2 tréninky, protože seed teď obsahuje i dnešní trénink tr1.

## Změněné soubory
- Nové: `tests/event-status.test.js`
- Upravené: `src/domain/home-summary.js`, `src/views/trlive-view.js`, `src/views/trplan-view.js`, `src/core/app-version.js`, `sw.js`, `package.json`, `package-lock.json`, `tests/home-summary.test.js`, `tests/notif.test.js`, `tests/e2e/seed.mjs`, `tests/e2e/run.mjs`, `CHANGELOG.md`, `README.md`, `docs/STAV.md`, `STATUS.md`

## Další krok
0. Ověřit jedno oznámení po nasazení funkcí v22.70 (kap. 67 ručního testu). v22.71 vydat do main s příští běžnou verzí.
1. Tomáš ověří na betě: trénink, který začal před chvílí, je na Domů nahoře; u tréninku z jiného dne je ⏱ neukončen.
2. Oprava historických dat (trplan/tract) NEZAPSÁNA. Návrh a inventář: `AI_TOM/hockeycoach/oprava-treninku-inventar-2026-12-13.md`. Čeká na Tomášovo „ano“ v chatu (zápis do produkční databáze).
3. PR #26 (beta → main, v22.63) obsahuje i v22.63.1 a v22.63.2; schválení je na Tomášovi.
