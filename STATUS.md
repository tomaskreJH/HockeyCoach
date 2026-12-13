# STATUS – HockeyCoach

## Co se udělalo
- v22.63.1 (beta): oprava starého „běžícího“ zápasu a tréninku.
  - 🔴 banner „Zápas právě běží“ (Domů) a náhled zápasu jen pro zápas dnes nebo včera, zahájený, neuzavřený a bez ⏹ Konec (`isLive` v `domain/home-summary.js`).
  - Zápasy: starý neuzavřený zápas má ⚠️ neuzavřen a jeho tlačítko „Pokračovat v živém zápisu“ se nezobrazí (místo něj hláška).
  - Tréninky: ⏱ probíhá jen v den události, jinak ⏱ neukončen (`trainState`, `views/event-badges.js`).
  - Data a pravidla Firestore beze změny; uzavření zápasu se nespouští.
- Commit `5c8186a` na `beta`; PR #26 (beta → main) popis doplněn o v22.63.1. Nasazení na beta v době zápisu běželo (GitHub Actions `in_progress`) – ověřit web bety.
- Ověřeno: `npm test` 710/710 (nové testy `liveMatch`, `trainState`, verze), `npm run smoke` (8 rolí bez chyb), `npm run e2e` (bez chyb v konzoli).

## Změněné soubory
- Nové: `tests/event-status.test.js`
- Upravené: `src/domain/home-summary.js`, `src/domain/event-status.js`, `src/views/home-view.js`, `src/views/live-watch.js`, `src/views/live-view.js`, `src/views/matches.js`, `src/views/event-badges.js`, `src/core/app-version.js`, `sw.js`, `package.json`, `package-lock.json`, `tests/home-summary.test.js`, `tests/notif.test.js`, `CHANGELOG.md`, `README.md`, `docs/STAV.md`, `STATUS.md`

## Další krok
1. Tomáš ověří na betě: 🔴 banner už nevisí u včerejšího zápasu, v Zápasech je ⚠️ neuzavřen, tréninky mají ⏱ neukončen.
2. PR #26 (beta → main, v22.63) obsahuje i v22.63.1 po nasazení na beta; schválení je na Tomášovi.
3. Známé nedořešené: karta živého tréninku (`views/trlive-view.js`, „🔴 Právě běží“) ještě neřeší den události. Po ⏹ Konec zápasu banner a náhled zmizí, ale živý zápis jde pořád otevřít (⋯ → zrušit konec); jinak oprava zápisu v detailu zápasu (✏️ Opravit zápis).
