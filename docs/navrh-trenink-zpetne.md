# Návrh: trénink bez přípravy a zpětný zápis (13. 12. 2026)

Zadání trenéra: když není čas trénink sestavit, je aplikace téměř nepoužitelná; zpětný zápis nefunguje; chci napsat, co jsme dělali, a aplikace (případně AI) to doplní do proběhlého tréninku.

## Proč to dnes nefunguje (z rozboru kódu)
1. Zpětná úprava („✏️ Skutečný průběh“, `tract-view.js`) se ukáže jen u tréninku, který **už má plán** – bez plánu není co upravit.
2. Zpětně jde měnit jen **délky bloků a vypuštění**, ne cvičení (`tract` nezná cvičení ani text).
3. Plán se staví **klik po kliku** z banky (odhad 35–50 klepnutí na 4 bloky) – po tréninku na to nikdo nemá čas.
4. Volný text (téma, poznámka, „📝 jen do plánu“) se **nepáruje na cvičení**, takže se nepočítá do statistik ani zátěže hráček.
5. ⚡ Improvizace umí stavět jen **živě** (první ➕ spustí hodiny), ne zpětně.

## Návrh (3 kroky, každý samostatně užitečný)

### Krok 1 – „📝 Co jsme dělali“ (zdarma, bez AI, funguje i offline)
U proběhlého tréninku bez plánu (i s plánem) jedno textové pole. Trenér napíše nebo nadiktuje (🎤 diktování v telefonu) třeba:
`rozbruslení 10, přihrávky ve dvojicích 15, střelba z kruhu 10, hra 3 na 3 20, pití 3`
- Aplikace rozdělí text na řádky/čárky, vezme minuty, a každou činnost **sama spáruje s bankou cvičení** (stejné hledání bez diakritiky jako ⚡ Improvizace).
- Náhled: ✅ spárováno · 🔀 vyber z 3 návrhů · ➕ založit nové cvičení · 📝 nechat jen jako text. Opravy jedním klepnutím.
- **💾 Uložit** = vznikne plán i skutečný průběh najednou → trénink se hned počítá do statistik, pokrytí dovedností a zátěže hráček (podle docházky).
- Pravidla databáze ani tvar dat se nemění (stávající `trplan` + `tract`).
- Odhad: 1 verze, testy jednotkové + e2e (zpětný zápis jako trenér).

### Krok 2 – Na ledě bez přípravy: „⚡ Rychlá paleta“
- ⏱ půjde spustit i bez plánu; nahoře 8 nejčastějších cvičení týmu (podle minulých tréninků) jako velká tlačítka. Klepnutí = „teď děláme tohle“, čas se měří sám.
- ⏹ Konec = hotový plán i skutečný průběh, nic se nedopisuje.
- Navazuje na stávající Improvizaci; přidává paletu a spuštění bez plánu.

### Krok 3 – „✨ Doplnit pomocí AI“ (volitelné, placené po souhlasu)
Pro nestrukturovaný popis („nejdřív jsme jezdily kolečka, pak holky střílely z kruhu, na konci hra na malém hřišti“). AI dostane text + seznam cvičení z banky (jen názvy, žádná jména hráček) a vrátí strukturu, kterou aplikace ukáže **ve stejném náhledu jako krok 1** – nic se neuloží bez potvrzení trenéra.

| Možnost | Cena | Data | Poznámka |
|---|---|---|---|
| A) Firebase AI Logic (Gemini Flash) | haléře za zápis; denní strop v aplikaci | text jde ke Google (už teď hostí databázi) | nejjednodušší, bez vlastního klíče v aplikaci; doporučeno zapnout App Check |
| B) Cloud Function + Claude API | jednotky haléřů až korun za zápis | text jde k Anthropic | klíč v trezoru Google (Secret Manager), víc práce |
| C) Bez AI v aplikaci: popis pošleš sem do chatu, AI vrátí řádky pro krok 1 | zdarma v rámci předplatného | nic navíc | funguje hned po kroku 1, jen ruční kopírování |

**Doporučení:** postavit krok 1 (řeší 80 % potíže, zdarma), hned po něm krok 2. Krok 3 až podle zkušenosti; do té doby varianta C.

## Rizika a pojistky
- Špatné spárování → vždy náhled a potvrzení, nic se neukládá samo.
- Stávající tréninky s plánem → zpětný zápis je nepřepíše bez potvrzení („nahradit plán“).
- Hráčky a hostující nic nového nevidí; zapisuje jen realizační tým (stávající oprávnění).
- AI (krok 3): denní strop, žádná osobní data, výsledek jen jako návrh.
