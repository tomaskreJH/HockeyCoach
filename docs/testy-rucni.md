# Ruční testy na Androidu

Kontrolní seznam po nasazení. `npm test` a `npm run smoke` ověří výpočty, zápisy a vykreslení, **ne** telefon, pravidla databáze, vibrace, oznámení ani hodinky.
Po každé verzi se přidá kapitola netestované verze; otestované kapitoly se smažou (historie v `CHANGELOG.md` a v Gitu). Výsledek zapiš do vlákna: číslo kroku + ✅ / ❌ + co se stalo.

**Příprava:** na všech telefonech ⚙️ → 👤 Účet → Načíst novou verzi (číslo v záhlaví). Druhý telefon nebo 👁 Náhled role (⚙️ → 🛠 Vývojář) pro ostatní role.

## 1. Rychlá kontrola, že se nic nerozbilo (po každé verzi, 5 minut)
- [ ] 🏠 Domů se načte bez chyby, nadcházející události a moje platby.
- [ ] Události: odpověď ✅ / ❌ / ❓ u tréninku a zápasu, počty v tlačítkách.
- [ ] Zápas: sestava a 🔴 živý zápis – gól, střela, trest, časomíra (start / stop).
- [ ] Statistiky a Soupeři se otevřou.
- [ ] Team → Pokladna / Platby (správce pokladny) se otevřou, Moje platby u hráčky.
- [ ] ⚙️ všechny sekce se otevřou, 🔐 Práva rolí – přehled.

## 2. v22.1 – úklid (dokumentace, texty pokladny)
- [ ] 2.1 V záhlaví je **v22.1**.
- [ ] 2.2 ❓ Nápověda → kapitola 12 Pokladna: místo „trenér a pokladník“ píše **„správce pokladny“**. Ostatní kapitoly beze změny.
- [ ] 2.3 Detail tréninku s plánem: 📋 plán, ⏱ živý trénink (start / pauza), ⏲ stopky a ⭐ hodnocení se otevřou jako dřív.
- [ ] 2.4 Rychlá kontrola z kap. 1.

## 3. v22.1.1 – úklid (rozdělení Událostí a datové vrstvy)
- [ ] 3.1 Události: seznam, kalendář, ✅ / ❌ (okno s důvodem) / ❓ na kartě i v detailu, 🚫 nedorazila u minulého tréninku.
- [ ] 3.2 + Trénink (i 🔁 Opakovat – jen náhled), ✏️ Upravit trénink, ❌ Zrušit / ↩ Obnovit, 🗑 Smazat prázdnou událost.
- [ ] 3.3 ⚙️ → 👥 Tým a členové: seznam členů, změna člena (stejné údaje → Přidat člena), 👁 Náhled role (vývojář) a návrat.
- [ ] 3.4 ⚙️ → 💾 Data: Stáhnout zálohu (soubor se stáhne), CSV soupisky. Obnovu jen na testovacích datech.
- [ ] 3.5 ⚙️ → 🔐 Práva rolí: přehled, u managera úprava buňky a ↩ Výchozí (neukládat, nebo vrátit).

## 4. v22.1.2 – úklid (plán a živý trénink)
- [ ] 4.1 Detail tréninku → 📋 ✏️ Upravit: + blok, ⏱ −/+, ☕ pauza, 🔁 řada cvičení, ⭐ Jen moje linky, 💾 Uložit plán, Zahodit změny.
- [ ] 4.2 ⏱ Živý trénink: ▶ start, ⏸ pauza, ⏭, 📋 Zbytek plánu; 🔔 zvuk a vibrace 60 s / 10 s před koncem kola; ⌚ zapnout oznámení – přijde oznámení (i na hodinky), akce ⏸ / ⏭.
- [ ] 4.3 Obrazovka během živého tréninku nezhasne.

## 5. v22.1.3 – ⚖️ Tarify a 📊 Moje docházka
- [ ] 5.1 V záhlaví je **v22.1.3**.
- [ ] 5.2 Hráčka (👁 Náhled role nebo druhý telefon): Moje platby → 📅 Po měsících – **není** karta ⚖️ Kdybych platila jinak; je karta **📊 Moje docházka** (účast z počtu, %, 🚫, řádky tréninky / domácí / venkovní) a u měsíce „účast X z N“. Tlačítko ✋ Požádat o změnu placení zůstává.
- [ ] 5.3 Pokladník: Team → 💰 Platby → čip **⚖️ Tarify** – hráčky s verdiktem (nevyužívá / 💡 příspěvek / stejně / využívá), docházka sezóny, sezóna skutečně → druhý způsob; dole osvobozené. Bez brankářek, ukončených a hostujících.
- [ ] 5.4 Pokladník: okno ✋ žádosti o změnu placení dál ukazuje dopad (porovnání sezóny).
- [ ] 5.5 Rychlá kontrola z kap. 1.

## 6. v22.2 – ▶ Teď v živém tréninku, ☑ hromadné úhrady, 🏦 výpis z banky
- [ ] 6.1 V záhlaví je **v22.2**.
- [ ] 6.2 ⏱ Živý trénink (plán aspoň se 4 bloky): ▶ spustit, rozbalit 📋 Zbytek plánu – přeskočit / zkrátit. U posledního bloku **▶ Teď** → „Klepni znovu“ → druhé klepnutí: hodiny skočí na začátek posledního bloku, bloky mezi zmizí ze zbytku plánu, druhý telefon ukazuje totéž. Uložený plán (✏️ Upravit) je beze změny.
- [ ] 6.3 ⏮ Zpět po skoku vrátí na začátek bloku; ▶ Teď na sousední blok = jako ⏭ (nic se nevypustí).
- [ ] 6.4 Pokladník: Team → 💰 Platby → **☑ Hromadně**: ruční výběr – zaškrtnout 2 předpisy (lišta dole ukáže počet a součet, obrazovka neposkočí), Vybrat vše u události, 🔍 hledání jména. ✅ Zapsat → „Klepni znovu“ → zapsáno; v Pokladně 2 příjmy, dluhy klesly.
- [ ] 6.5 🏦 Výpis: v bankovnictví týmu stáhnout pohyby jako CSV, 📥 Načíst výpis. Souhrn (spárováno / přesně / nespárováno / výdaje), přesné shody zaškrtnuté, platba se souhrnným osobním VS rozdělená do předpisů. Zapsat → v Pokladně datum platby z výpisu.
- [ ] 6.6 Stejný výpis načíst znovu – zapsané platby se nenabídnou („už zapsáno“).
- [ ] 6.7 Dva účty (pokud jsou nastavené): volba účtu výpisu – páruje se jen s předpisy na tento účet.
- [ ] 6.8 Hráčka: Moje platby beze změny, ☑ Hromadně nevidí.
- [ ] 6.9 Rychlá kontrola z kap. 1.

## 7. v22.3 – 🕘 zpětná změna placení, ⚙ sloupce výpisu
- [ ] 7.1 V záhlaví je **v22.3**.
- [ ] 7.2 Pokladník: hráčka s Příspěvkem → okno hráčky → **🕘 Historie placení** (okno hráčky se zavře). Dosud: „od začátku dosud – Příspěvek“.
- [ ] 7.3 Od = do = minulý měsíc, Za událost → text „…pak zpět Příspěvek“ → 💾 Uložit → Klepni znovu → ✅ Uloženo. Dole nezaplacený příspěvek toho měsíce → 🗑 Smazat → Smazat? → zmizí (v 📅 Měsíce také).
- [ ] 7.4 Uzavřené vyúčtování události, kde byla: ↩ otevřít → ⚠️ Pokladna → ↩ Znovu otevřít → uzavřít: hráčka má předpis za událost. Příspěvek od dalšího měsíce se vystaví jako dřív.
- [ ] 7.5 Totéž z Team → 💰 Platby → Podle hráček → rozbalit → 🕘. Hráčka v Moje platby vidí nový způsob za daný měsíc.
- [ ] 7.6 ☑ Hromadně → načíst CSV z banky týmu: pokud se sloupce poznají, ⚙ ukazuje „automaticky“. Zkusit ⚙ → změnit sloupec VS na jiný → páry se změní; ↺ Automaticky vrátí.
- [ ] 7.7 Soubor s jinými sloupci (např. upravené záhlaví v Excelu, uložit jako CSV): ⚙ se otevře sám, přiřadit částku a VS → páry; 💾 Uložit → načíst znovu → „sloupce: uložené pro účet“. 🗑 Zapomenout uložené.
- [ ] 7.8 Rychlá kontrola z kap. 1.

## 8. v22.4 – stav na kartě události, ⚖️ detail tarifu, 🔓 Výjimky
- [ ] 8.1 V záhlaví je **v22.4**.
- [ ] 8.2 Pokladník / manager: Události → Minulé – u události s uzavřeným vyúčtováním štítky **💰 vyúčtováno** a **✅ / 💳 zaplaceno X/Y · částka**, případně **⏰ N po splatnosti**; u uplynulé události s náklady bez uzavření **⚠️ vyúčtování neuzavřeno**. Po úhradě se štítek změní.
- [ ] 8.3 Trenér: u tréninků dnes a v minulosti **📋 plán / bez plánu**, **⏱ uzavřen / probíhá / nespuštěn**, **⭐ ohodnoceno N / bez hodnocení** (načte se chvíli po otevření seznamu; po novém hodnocení se obnoví nejpozději do 5 min nebo po znovuotevření aplikace).
- [ ] 8.4 Hráčka a hostující štítky nevidí; asistent bez práva pokladny nevidí 💰.
- [ ] 8.5 Team → 💰 Platby → ⚖️ Tarify → klepnout na hráčku: souhrn sezóny, hodnota ledu a využití %, **Kdyby neplatila** (pokladna −, zvýšení ostatním), 📅 Po měsících a událostech (předpisy + navštívené uzavřené události: led, platila / v příspěvku, druhý způsob). Hráčka s nízkým využitím a příspěvkem má 💡 tip na úlevu. 🕘 Historie placení se otevře z detailu. Osvobozené – klepnutí na jméno.
- [ ] 8.6 Team → 💰 Platby → **🔓 Výjimky**: ⛓ Blokované – zaškrtnout 2 hráčky (nebo Vybrat vše), důvod → 🔓 Udělit výjimku → Klepni znovu. Hráčky přejdou do 🔓 S výjimkou, v Docházce mají 🔓, přihlášení „Jdu“ funguje. Volba „i na předpisy před splatností“ zahrne i budoucí splatnosti.
- [ ] 8.7 🔓 S výjimkou → vybrat → ⛓ Zrušit výjimku → hráčka je znovu blokovaná. V detailu události (Záznamy) / auditu je „výjimka udělena hromadně“ s důvodem.
- [ ] 8.8 Rychlá kontrola z kap. 1.

## 9. v22.5 – 🔁 převod, datum platby, 🧾 Náklady, QR s číslem účtu
- [ ] 9.1 V záhlaví je **v22.5**.
- [ ] 9.2 Team → 🏦 Pokladna (dva účty): **🔁 Převod** → Z účtu Hlavní, 1 000 Kč, datum → Uložit převod. Karta Účty: hlavní −1 000, provozní +1 000 (řádek „převody“), celkový zůstatek, příjmy a výdaje beze změny. V seznamu 🔁 Převod Hlavní → Provozní, filtr Převody, při filtru účtu znaménko podle směru. 🗑 storno převod odebere.
- [ ] 9.3 ➖ Výdaj: datum platby, Komu (nabídka známých příjemců), Za měsíc. Uložit → v seznamu „Zimní stadion · za 10/2026“. CSV pohybů: převod jako „Převod“, výdaj s příjemcem v poznámce.
- [ ] 9.4 Šablona Pravidelný trénink (⚙️ → Nastavení pokladny): náklad Pronájem ledu, příjemce, částka. Team → **🧾 Náklady**: měsíc s tréninky – ⏳ čeká na platbu (součet za proběhlé tréninky), klepnutí ukáže události. **➖ Zapsat platbu** → 🏦 Pokladna s předvyplněným výdajem (kategorie, příjemce, Za měsíc, částka) → Uložit → v 🧾 Náklady ✅ zaplaceno. Výdaj zapsaný v listopadu „za říjen“ se počítá do října.
- [ ] 9.5 Výdaj stejné kategorie bez příjemce se rozdělí na řádky kategorie; výdaj kategorie bez událostí = ❔ výdaj bez události. 🗓 I budoucí měsíce ukáže plán, ⬇️ CSV stáhne sezónu.
- [ ] 9.6 Team → 💰 Platby → rozbalit hráčku → 💳 Zaplatit: okno má **Datum platby** (zkusit včerejšek) – v 🏦 Pokladna má úhrada zvolené datum. **✅ Zaplatila vše** otevře okno se seznamem předpisů, součtem a datem → Zapsat úhrady.
- [ ] 9.7 ☑ Hromadně → Ruční výběr: Datum platby → zaškrtnout → ✅ Zapsat úhrady → úhrady mají zvolené datum. Výpis z banky: nespárovaná platba → **➕ Příjem** → Zapsat? → příjem (Jiné příjmy), po novém načtení stejného výpisu se nenabídne. Pár s přeplatkem → po zápisu je přeplatek v pokladně jako příjem.
- [ ] 9.8 📅 Měsíce → 💸 Platy: Datum výplaty → Vyplatit → výdaj má zvolené datum.
- [ ] 9.9 Hráčka: Moje platby → 📱 Zaplatit: v okně název účtu s číslem; ⬇️ Uložit QR → obrázek má pod názvem „Účet: …“, příjemce s číslem účtu, soubor má v názvu číslo účtu. Banka QR načte jako dosud.
- [ ] 9.10 Rychlá kontrola z kap. 1.

## 10. v22.6 – 📈 Statistiky → 🏒 Trénink
- [ ] 10.1 V záhlaví je **v22.6**. Statistiky → nahoře přepínač 📊 Zápasy / 🏒 Trénink; Zápasy vypadají jako dosud.
- [ ] 10.2 Trenér: 🏒 Trénink → souhrn „Tréninků v období“ (60 dní). Přepnout 30 / 90 / 180 dní – počty se změní.
- [ ] 10.3 ⏲ Výsledky měření: výběr cvičení se změřenými výsledky z ⏲ stopek; nejlepší s datem, poslední, ▲ / ▼ zlepšení proti minulému tréninku, pořadí. Klepnutí na hlavičku řadí. ⬇️ CSV všech měření se otevře v Excelu.
- [ ] 10.4 👤 Karta hráčky: výběr hráčky, počet tréninků, minuty po dovednostech, výsledky s grafem (od 2 měření), ⭐ hodnocení trenérů s poznámkami.
- [ ] 10.5 🌡 Tým × dovednosti: minuty po dovednostech, tmavší = víc; 🔍 Kdo netrénoval – výběr dovednosti, seznam hráček; ⬇️ CSV tým × dovednosti.
- [ ] 10.6 Hráčka (👁 Náhled role nebo vlastní účet): 🏒 Trénink → **Můj trénink** (jen svá karta, minuty po cvičeních, výsledky), tabulka měření celého týmu s jejím řádkem zvýrazněným. **Žádné ⭐ hodnocení**, žádné Tým × dovednosti.
- [ ] 10.7 Hostující: Statistiky bez přepínače (beze změny).
- [ ] 10.8 Rychlá kontrola z kap. 1.

## 11. v22.7 – 🕘 Historie přihlášek
Před testem publikovaná **firestore.rules** z v22.7 (jinak se historie nezapisuje a okno ukáže „nepodařilo načíst“; samotné přihlašování funguje).
- [ ] 11.1 V záhlaví je **v22.7**. Hráčka (vlastní účet): u budoucí události ✅ Jdu, pak ❌ Nejdu s důvodem, pak ❓ a nakonec odpověď zruší. Vše funguje jako dosud.
- [ ] 11.2 Trenér: detail té události → rozbalit 👥 Docházka. U hráčky řádek 🕘 s časem poslední změny (bez ✍ – psala sama).
- [ ] 11.3 Trenér změní odpověď jiné hráčce (např. ❌ s důvodem). Po chvíli je u ní 🕘 čas a **✍ zapsal(a) jméno trenéra**.
- [ ] 11.4 🕘 Historie přihlášek: všechny změny z 11.1 a 11.3 nejnovější nahoře (✅, ❌, ❓, ↩ Odpověď zrušena), souhrn Změn / osob / za někoho / po termínu. Filtr ✍ Za někoho = jen změna trenérem. 👥 Podle osob = seskupení po hráčkách. ↻ Obnovit, Zavřít i systémové Zpět okno zavřou.
- [ ] 11.5 Po termínu přihlašování změnit odpověď trenérem → v historii štítek ⏰ po termínu; po začátku 🚫 Nedorazila → „🚫 Označeno: nedorazila“ se štítkem po začátku.
- [ ] 11.6 🏖 Nepřítomnost přes budoucí událost → v historii ❌ Nejdu „🏖 z nepřítomnosti“; zrušení nepřítomnosti → ↩ Odpověď zrušena. ✋ schválená žádost o změnu účasti → „✋ schválená žádost“.
- [ ] 11.7 Starší odpovědi (před v22.7) jsou v historii dole jako „(poslední změna)“ s účtem, který je zapsal.
- [ ] 11.8 Hráčka, pokladník bez trenérské role a hostující: žádné 🕘 v docházce ani tlačítko Historie.
- [ ] 11.9 Rychlá kontrola z kap. 1.

## 12. v22.8 – 📉 Čtení databáze
- [ ] 12.1 V záhlaví je **v22.8**. ⚙️ → 💾 Data → dole **📉 Čtení databáze**: počet dokumentů na jedno spuštění, největší kolekce, odhad pro hráčku, počet spuštění do limitu. **Čísla poslat Claudovi** (manager na PC i na telefonu).
- [ ] 12.2 Události → Minulé (trenér): u tréninků se po chvíli objeví 📋 / ⏱ / ⭐ jako dosud. Nadcházející: beze změny.
- [ ] 12.3 Otevřít minulý trénink, ohodnotit hráčku, zpět → na kartě se stav po chvíli obnoví (⭐ ohodnoceno).
- [ ] 12.4 Team → 💰 Platby → uzavřená událost: dole „Záznamy“ (uzavřeno, výjimky) jako dosud. Dát / zrušit výjimku → záznam přibude.
- [ ] 12.5 ⚙️ → 💰 Nastavení pokladny: 🏦 Historie změn účtů jako dosud.
- [ ] 12.6 ⚙️ → 💾 Data → Stáhnout zálohu (manager): soubor obsahuje `audit`.
- [ ] 12.7 Firebase konzole → Firestore → Usage: druhý den porovnat čtení s 27. 10. (30 000).
- [ ] 12.8 Rychlá kontrola z kap. 1.

## 22. v22.18 (beta) – ⚡ Improvizace na ledě
- [ ] 22.0 (v22.18.1) V záhlaví **v22.18.1**. 📋 Plán → ✏️ Upravit → **💾 Uložit plán** uloží (i druhý trenér); 📑 Uložit jako šablonu; 🎽 Rozdělení → ⭐ Výkonnost – hvězdy se uloží.
- [ ] 22.1 V betě je v záhlaví **v22.18**.
- [ ] 22.2 Trénink **bez plánu** (trenér): 📋 Plán tréninku → **⚡ Bez plánu – improvizovat na ledě** → otevře se okno ➕ Cvičení. Napsat část názvu → nabídka z 📚 banky; vybrat → délka podle banky → **✅ Vložit a začít** → hodiny běží, ostatní trenéři vidí stejný blok.
- [ ] 22.3 Během tréninku **➕ Cvičení** → napsat nový název (v bance není) → 💾 Uložit i do banky + kategorie → délka 5 → **▶ Hned** → současné cvičení skončí, odpočet běží na novém; ostatním přijde vibrace / ⌚ „↪ Změna“. V 📚 bance je nové cvičení s poznámkou ⚡.
- [ ] 22.4 **⏭ Po tomto bloku** a **⤓ Na konec**: hodiny se nezmění, blok je v 📋 Zbytek plánu a „zbývá plán“ naroste. **☕ Pauza** stejně.
- [ ] 22.5 **🥅 Brankářky zvlášť**: blok má druhou linku brankářek („vlastní cvičení“), trenér brankářek ji vidí jako své stanoviště.
- [ ] 22.6 **👥 Na ledě** (po začátku tréninku): počty v dresech; 🚫 u hráčky → zmizí z linek a počtů, v docházce události má 🚫; **↩ Je tu** vrátí.
- [ ] 22.7 Hodiny řídí jiný trenér: ✅ Vložit s ▶ Hned se nejdřív zeptá na převzetí řízení, druhé klepnutí vloží.
- [ ] 22.8 Po tréninku: detail tréninku ukazuje plán i s vloženými bloky, ⭐ hodnocení a 🏒 Statistiky je započítají.

## 21. v22.17 (beta) – ⏱ Živý trénink na ledě (ostrý test 28. 10. 2026)
**Před ledem (doma / v šatně, 5 minut, každý trenér na svém telefonu):**
- [ ] 21.1 V betě je v záhlaví **v22.17** (⚙️ → 👤 Účet → Načíst novou verzi).
- [ ] 21.2 Telefon: vypnutý **úsporný režim baterie** (jinak systém nedovolí držet obrazovku), Chrome / HockeyCoach má povolená oznámení; v aplikaci hodinek (Garmin Connect) povolená oznámení z Chrome / HockeyCoach.
- [ ] 21.3 Detail tréninku → 📋 Plán → ⏱ Živý trénink → klepnout **⌚** (systém se zeptá na povolení) → přijde zkušební oznámení „⌚ Oznámení zapnuta“ i na hodinky; tlačítko ukazuje ⌚✓.
- [ ] 21.4 Nahoře v okně svítí **☀ obrazovka nezhasne** (⚠ = úsporný režim nebo starý prohlížeč).
- [ ] 21.5 Řídící trenér (jediný) ▶ Spustit trénink. Ostatní trenéři mají stejný odpočet (rozdíl do 1 s) a **nic neovládají** – jen sledují své stanoviště (📍 Moje stanoviště, u řady cvičení vlastní odpočet).

**Na ledě:**
- [ ] 21.6 Odpočet běží všem stejně; 60 s a 10 s před koncem kola / cvičení vibrace + ⌚ oznámení „co teď / co potom“, při točení dlouhá vibrace.
- [ ] 21.7 Řídící: dole pevná lišta **⏸ Pauza · ⏭ Další · +1 min** (vždy stejné místo). Po ⏸ / ⏭ / +1 min dostanou ostatní trenéři vibraci a oznámení „⏸ Trénink pozastaven“ / „↪ Změna: …“ / „▶ Pokračujeme“.
- [ ] 21.8 Nahoře vždy vidět **zbývá plán** a **do konce tréninku** (i když se obrazovka posune dolů).
- [ ] 21.9 **🔒** → černá obrazovka s velkým odpočtem; telefon do kapsy – nic se omylem nezmáčkne, vibrace a oznámení chodí dál; **dvojité klepnutí** odemkne.
- [ ] 21.10 Obrazovka během celého tréninku nezhasne (telefon položený i v kapse se zámkem dotyku). Po zhasnutí tlačítkem a odemčení telefonu se ☀ obnoví samo.
- [ ] 21.11 (bez signálu) Řídící spustí / posune hodiny s vypnutými daty → po zapnutí dat mají ostatní stejný čas jako řídící (ne o dobu bez signálu pozadu).
- [ ] 21.12 Baterie: kolik % ubylo za trénink se svítící obrazovkou (se 🔒 by mělo být méně) – napiš do vlákna.

## 20. v22.16 (beta) – Potvrzení dresů, termín přihlášení, ⏰ pozdě
- [ ] 20.1 V betě je v záhlaví **v22.16**.
- [ ] 20.2 Trenér: detail tréninku → 🎽 „⏳ Nepotvrzeno – hráčky dresy zatím nevidí“ → **✅ Potvrdit dresy** → „✅ Potvrzeno …“.
- [ ] 20.3 Hráčka (👁 Náhled role) před potvrzením: v 🎽 „Dresy uvidíš, až trenér…“, v plánu „🎽 Barvu dresu uvidíš…“; po potvrzení dresy i „vezmi si … dres“.
- [ ] 20.4 Trenér změní dres jedné hráčce → „⚠️ Změněno po potvrzení“ + Potvrdit znovu; hráčka vidí ⚠️ upozornění.
- [ ] 20.5 ⚙️ → 📅 Události → ⏰ Nastavení událostí: trénink 2 dny předem, čas 20:00 → Uložit → + Trénink na čtvrtek předvyplní termín úterý 20:00; + Zápas podle nastavení zápasu.
- [ ] 20.6 Události → 📊 Docházka: sloupec ⏰ Pozdě (odpověď po termínu, i zapsaná trenérem). Moje platby → 📅 Po měsících → 📊 Moje docházka: „⏰ pozdě N“.
- [ ] 20.7 Detail události po uzávěrce: hráčka bez odpovědi má štítek „⌛ bez odpovědi = nejde“ (jen u událostí od 1. 11. 2026).
- [ ] 20.8 (v22.16.2) 📊 Docházka: počet událostí stejný jako před v22.16; u říjnových událostí žádné ⏰ pozdě, ❓ ani bez odpovědi – kromě „Jdu“ je vše ve sloupci ❌.

## 19. v22.15 (beta) – Dresy, kratší detail, sbalené bloky plánu
- [ ] 19.1 V betě je v záhlaví **v22.15**.
- [ ] 19.2 🏠 Domů: nahoře 🆚 Příští zápas (karta s ✅ ❌ ❓), pod ním 📅 Tréninky – příštích 7 dní bez zápasů.
- [ ] 19.3 Detail tréninku: hlavička jen název a datum; pod ní 📋 Plán tréninku, pak 🎽 Rozdělení do dresů („Modrá: …“); ℹ️ Podrobnosti po rozbalení ukážou místo, čas, termín a počty.
- [ ] 19.4 Trenér: ✏️ Upravit dresy → volby – / M / Ž / Z / R, ↻ Rozdělit automaticky; ✓ Hotovo vrátí zkrácený přehled.
- [ ] 19.5 Plán: štítky skupin Modrá / Žlutá (krátce M / Ž), hráčka vidí „🎽 vezmi si modrý dres“; ⏱ živý trénink ukazuje barvy místo pětek. Zápas a živý zápis dál pětky.
- [ ] 19.6 ✏️ Upravit plán: bloky sbalené (▸ čas, délka, cvičení), klepnutí rozbalí, + nový blok je rozbalený, ▾ Rozbalit vše / ▸ Sbalit vše.
- [ ] 19.7 Nový trénink → ✨ Připravit trénink → ⧉ Jako minule nabízí trénink stejného dne v týdnu.
- [ ] 19.8 ⚙️ → 👥 Tým a členové → role: „Asistent (zápasy, události)“, nikde „Kustod“.

## 18. v22.14 (beta) – Přihlášení z Domů, karta události, nápověda podle role
- [ ] 18.1 V betě je v záhlaví **v22.14**.
- [ ] 18.2 Události → Nadcházející: karta v pořadí název · datum → 📍 místo → **🕔 čas · ⏰ sraz** (větší písmo) → Přihlášení do … → Útočnice / Obránkyně / Brankářky / Trenéři → tlačítka ✅ ❌ ❓.
- [ ] 18.3 Detail události: hlavička ve stejném pořadí (místo, čas a sraz větší, termín, počty a útočnice…).
- [ ] 18.4 Hráčka (telefon nebo 👁 Náhled role s Povolit zápis): 🏠 Domů → 📅 Příštích 7 dní – stejné karty; **✅ Jdu** se zapíše hned (číslo v tlačítku se změní), **❌ Nejdu** otevře okno s důvodem, klepnutí na důvod uloží. Klepnutí mimo tlačítka otevře detail, ← Domů vrátí.
- [ ] 18.5 Trenér propojený s realizačním týmem: v Domů tlačítka za sebe; trenér, který je zároveň hráčka, za hráčku.
- [ ] 18.6 Hráčka s nezaplaceným předpisem: **💳 Moje platby** je úplně nahoře; bez dluhu (vše zaplaceno) se karta v Domů neukazuje.
- [ ] 18.7 🆚 Příští zápas: zápas do 7 dní je jen mezi kartami týdne; zápas za více než 7 dní je pod nimi zvlášť.
- [ ] 18.8 ❓ Nápověda: hráčka vidí 9 kapitol (bez Team, živého zápisu, pokladny, plánu tréninku), má bod „Trénink pro hráčku“; trenér 14 kapitol bez Pokladny; manager vše kromě 👁 Náhledu role (ten jen vývojář). Hledání v nápovědě funguje.

## 17. v22.13 (beta) – Docházka bez posouvání, počty v Domů, okno událostí hráčky
- [ ] 17.1 V betě je v záhlaví **v22.13**.
- [ ] 17.2 Trenér: detail události → 👥 Docházka → zapsat odpověď za několik hráček za sebou. Seznam se neposouvá, pod jménem není 🕘 / ✍ řádek.
- [ ] 17.3 **🕘 Historie přihlášek** pod docházkou: okno ukáže právě zapsané změny s ✍ kdo zapsal.
- [ ] 17.4 🏠 Domů: u událostí v 📅 Příštích 7 dnech a u 🆚 Příštího zápasu řádek **✅ N hráček · 🥅 N brankářek**; čísla sedí s počtem ✅ v detailu (bez realizačního týmu). Hostující řádek nevidí.
- [ ] 17.5 Hráčka (nebo 👁 Náhled role Hráčka): Události → Nadcházející končí dnem +15, dole **⬇ Načíst další události (od …)**; po klepnutí se objeví vzdálenější tréninky, odpověď na vzdálený trénink se hned ukáže.
- [ ] 17.6 Hráčka: Minulé ukazují 8 dní, **⬇ Starší události (N)** ukáže zbytek.
- [ ] 17.7 Hráčka: ⚙️ → 💾 Data → 📉 (jen vývojář / náhled) – „živě od … do …“. Trenér vidí vše jako dřív (bez tlačítek).

## 16. v22.12 (beta) – 🏠 Chybí odpověď a 📲 připomenutí
- [ ] 16.1 V betě (`…/beta/`) je v záhlaví **v22.12**; stabilní verze zůstává v22.11 a testerovi ukáže pruh **🧪 Nová beta v22.12 k vyzkoušení**.
- [ ] 16.2 Trenér v betě: nahoře v 🏠 Domů pruh **❔ Chybí odpověď: N** s nejbližší událostí s otevřeným přihlašováním; N sedí s „bez odpovědi“ v detailu události.
- [ ] 16.3 Klepnutí rozbalí jména (abecedně), druhé klepnutí sbalí. **Otevřít událost →** otevře detail, ← Domů vrátí zpět.
- [ ] 16.4 **📲 Připomenout** na Androidu otevře sdílení → WhatsApp skupina: text s událostí, časem, srazem, místem, termínem, jmény a odkazem na stabilní verzi.
- [ ] 16.5 Hráčka odpoví → N se sníží (po chvíli samo); když odpoví všechny, pruh zmizí. Zamčená (po termínu) nebo zrušená událost se přeskočí na další.
- [ ] 16.6 Hráčka ani hostující pruh nevidí; pokladník bez sportovní role také ne.
- [ ] 16.7 GitHub Actions: běh na větvi `beta` zelený, bez upozornění na Node.js 20 u kroku checkout.

## 15. v22.11 – 🧪 Beta kanál
- [ ] 15.1 Po nastavení GitHubu (README, kap. Kanály): Actions → Nasazení (stabilní + beta) je zelené; stabilní adresa ukazuje **v22.11**, adresa `…/beta/` také **v22.11** s fialovým pruhem **🧪 Beta v22.11 – testovací verze**.
- [ ] 15.2 Manager: ⚙️ → **🧪 Beta testování** → zaškrtnout jednoho člena → hláška „… je beta tester“; odškrtnout a znovu zaškrtnout. V záhlaví sekce počet testerů.
- [ ] 15.3 Účet, který **není** tester (druhý telefon, např. hráčka): otevřít `…/beta/` → „🧪 Beta je jen pro testery“, žádné záložky; Přejít na stabilní verzi funguje.
- [ ] 15.4 Tester: ⚙️ → 👤 Účet → **🧪 Otevřít betu** → beta (už přihlášený); v betě ⚙️ → 👤 Účet → Kanál 🧪 Beta, **← Stabilní verze** vrátí zpět. V betě místo 🔒 Vyžadovat verzi jen poznámka.
- [ ] 15.5 Beta na plochu (Chrome → Přidat na plochu / Instalovat): vznikne druhá ikona **HockeyCoach β**, stabilní ikona dál otevírá stabilní verzi.
- [ ] 15.6 Zápis v betě (např. odpověď ✅ u tréninku) je hned vidět ve stabilní verzi na druhém telefonu a naopak.
- [ ] 15.7 Ve stabilní ⚙️ → Načíst novou verzi → beta pořád funguje i offline (ikona β v režimu letadlo se spustí); totéž obráceně.
- [ ] 15.8 Po nahrání v22.12 do větve `beta`: tester ve stabilní vidí pruh **🧪 Nová beta v22.12 k vyzkoušení**; ✕ pruh skryje (po novém spuštění se neukáže), Vyzkoušet otevře betu. Netester pruh nevidí.
- [ ] 15.9 ⏱ Živý trénink v betě: oznámení ⏸ / ⏭ ovládá betu (ne stabilní okno).
- [ ] 15.10 Rychlá kontrola z kap. 1 (stabilní verze).

## 14. v22.10 – 🖐 Rychlejší události a docházka
- [ ] 14.1 V záhlaví je **v22.10**.
- [ ] 14.2 Události → **+ Trénink**: název, čas od – do, ⏰ sraz a místo podle posledního tréninku, řádek „↺ … podle posledního tréninku“. Změna data na jiný den v týdnu → čas a místo podle posledního tréninku toho dne.
- [ ] 14.3 Ve formuláři ruční změna času nebo místa, pak změna data → ruční hodnoty zůstanou.
- [ ] 14.4 **+ Zápas**: čas a místo podle posledního domácího zápasu; přepnout **Venku** → podle posledního venkovního. Ruční přepsání místa se přepnutím nezmění.
- [ ] 14.5 ❌ Nejdu → klepnutí na **Nemoc** rovnou uloží (okno se zavře, u události ❌ s důvodem). ❓ Nejsem jistý → stejně.
- [ ] 14.6 ❌ Nejdu → **Jiné** → kurzor v poli, napsat např. „Turnaj“ → Uložit. Příště je „Turnaj“ v nabídce nahoře (jen v tomto zařízení).
- [ ] 14.7 + Trénink → 🔁 Opakovat (správce pokladny): zvolit jinou šablonu, vytvořit; další série nabídne tuto šablonu.
- [ ] 14.8 Hráčka: odpověď ❌ s rychlým důvodem funguje, trenér důvod vidí.

## 13. v22.9 – 📉 Události a docházka v okně
- [ ] 13.1 V záhlaví je **v22.9**. ⚙️ → 💾 Data → 📉: u událostí „živě od …“ (45 dní zpět), starší N z paměti zařízení, „ze serveru ověřeno …“. Číslo na spuštění je menší než u v22.8.
- [ ] 13.2 Události → Minulé a Kalendář: i staré události (např. září) jsou vidět včetně počtů ✅ ❓ ❌ a stavu 💰 / 🏒 jako dosud.
- [ ] 13.3 📊 Docházka, Statistiky, Team → 💰 Platby, ⚖️ Tarify a Moje platby ukazují stejná čísla jako v22.8.
- [ ] 13.4 Manager: 👤 Účet → 🔒 Vyžadovat verzi → hláška „Datum události doplněno do docházky: N×“ a „Minimální verze nastavena na v22.9“. Načíst znovu → v 📉 přibude řádek **docházka: živě od …**.
- [ ] 13.5 Hráčka (vlastní účet nebo 👁 náhled): odpověď na budoucí událost funguje, trenér ji vidí hned. V 📉 (realizační tým) odhad pro hráčku výrazně menší.
- [ ] 13.6 Změna data události (✏️ Upravit) → docházka zůstane u události (počty beze změny).
- [ ] 13.7 ↻ Obnovit starší data ze serveru (druhým klepnutím) → hláška, v 📉 nový čas ověření.
- [ ] 13.8 Firebase konzole → Usage: další dny porovnat čtení (27. 10.: 30 000).
- [ ] 13.9 Rychlá kontrola z kap. 1.

## 23. v22.18.2 (beta) – Opravy z kontroly kódu
- [ ] 23.1 V betě je v záhlaví **v22.18.2**.
- [ ] 23.2 Dvojí úhrada: dva telefony (pokladník + trenér s pokladnou), oba otevřou týž nezaplacený předpis. Na prvním 💳 Úhrada → zapsat. Na druhém hned potom (bez obnovení) 💳 Úhrada → hláška „už je zaplacený“ / „zbývá už jen …“, v 📒 pokladně jen jeden příjem.
- [ ] 23.3 Úhrada bez připojení (režim letadlo): 💳 Úhrada → hláška „chybí připojení“, nic se nezapíše; po připojení úhrada projde. Totéž ✅ Zaplatila vše.
- [ ] 23.4 🏦 Výpis z banky: ✅ Zapsat → počet úhrad jako dosud; bez připojení hláška, výběr zůstane.
- [ ] 23.5 Zápas: na prvním zařízení běží hodiny v živém zápisu; na druhém v detailu zápasu „Uzavřít a potvrdit zápas“ → hláška „Nejdřív přeruš hodiny v živém zápisu“. Po přerušení hodin uzavření projde a vyúčtování vznikne jako dosud.
- [ ] 23.6 GitHub → Actions → poslední běh „Nasazení (stabilní + beta)“: krok **test** zelený, potom deploy.

## 24. v22.19 (beta) – 🏃 Oprava pořadí uložené štafety
- [ ] 24.1 V betě je v záhlaví **v22.19**.
- [ ] 24.2 Starší trénink se štafetou (uložená před v22.19): 📋 Plán → ⏲ Výsledky měření → u běhu **✏️ Opravit pořadí** → okno ukáže skupiny, pořadí a časy úseků (součet = čas skupiny).
- [ ] 24.3 Klepni na hráčku, pak na jiné místo → jména se prohodí, časy zůstanou na místě, změněné místo je orámované s „původně …“. ↺ Vrátit vrátí rozpracované změny.
- [ ] 24.4 💾 Uložit pořadí → hláška, v kartě běh s novými jmény; v tabulce pokusů má každá hráčka čas svého úseku (u původní zmizel).
- [ ] 24.5 Nová štafeta (v22.19) → oprava pořadí → uložit; znovu otevřít a prohodit zpět → stav jako na začátku.
- [ ] 24.6 Systémové Zpět v okně opravy = zavřít bez uložení. Hráčka tlačítko ✏️ nevidí.
- [ ] 24.7 (v22.19.1) Živý trénink nechat doběhnout přes konec plánu → v ovládání je **⏹ Konec tréninku**; druhé klepnutí → karta „Skončil“ (u tréninku 30. 10. ukončit takto).

## 41. v22.38 (beta) – 🎯 Trestné střílení, krosček, ⏱ odpočet tréninku
- [ ] 41.1 V betě je v záhlaví **v22.38**. Živý zápis, přerušená hra: 🚫 Trest → hráčka / soupeř → v délkách je **🎯 Trestné střílení**; v důvodech trestu **Krosček**.
- [ ] 41.2 🚫 Trest → Soupeř → 🎯 → vybrat naši střelkyni → **🥅 Gól**: skóre +1, v průběhu „🎯 Trestné střílení – gól: …“, žádný štítek trestu, situace se nezmění. ↩ Zpět vrátí vše.
- [ ] 41.3 🚫 Trest → naše hráčka → 🎯 → **🧤 Chyceno**: skóre beze změny, střely soupeře +1, naše hráčka zůstává na ledě; v průběhu „… soupeře – chyceno (brankářka …) · faul: …“.
- [ ] 41.4 Probíhá náš trest (oslabení) a soupeř promění trestné střílení → trest běží dál (gól ho neukončí).
- [ ] 41.5 Po zápase: zápis utkání „Průběh (góly a tresty)“ ukazuje obě trestná střílení; Statistiky zápasu – střelkyně G +1, střely +1, +/- beze změny, asistence žádné; brankářka zásahy / góly. 📤 Sdílet souhrn: „(trestné střílení)“ u gólu.
- [ ] 41.6 ✏️ Opravit zápis → **+ 🎯 Trestné střílení** → uložit; ✏️ u něj → změna výsledku Gól ↔ Neproměněno se promítne do skóre.
- [ ] 41.7 ⏱ Živý trénink: odpočet cvičení je menší, vpravo v horním záhlaví vedle bloku; při posunu obrazovky dolů zůstává nahoře i s pruhem průběhu. Barvy upozornění (poslední minuta žlutě, 10 s červeně) fungují; 🔒 zámek má dál velký odpočet. Vyzkoušet i v Aréně.

## 40. v22.37 (beta) – ⚪ Buly, ⏸ přerušení, 📉 starší zápasy z paměti
- [ ] 40.1 V betě je v záhlaví **v22.37**. Živý zápis se stojícím časem: místo ▶ Start dvě tlačítka **▶ Buly** (náš tým plné zelené / soupeř zelený obrys), vedle ↩ Zpět; v Aréně i v tmavém režimu čitelné.
- [ ] 40.2 ▶ Buly náš tým → čas běží, v liště pod skóre „buly 1:0“, v průběhu „⚪ Buly – vyhrál …“. ⏸ Přerušit → čas stojí, v průběhu „⏸ Přerušení hry“. ▶ Buly soupeř → „buly 1:1“.
- [ ] 40.3 Omyl: po ▶ Buly klepnout ↩ Zpět → záznam buly zmizí, čas běží dál (správné buly už nejde doplnit – počítá se bez něj).
- [ ] 40.4 Gól v přerušení: ⏸ → 🥅 Gól → ▶ Buly: v průběhu pořadí přerušení → gól → buly. Konec třetiny (⋯) → ▶ Buly otevře další třetinu (buly patří do nové třetiny 00:00).
- [ ] 40.5 Zápis utkání: u skóre „Buly X : Y (Z %) · Přerušení N“, v souhrnu po třetinách sloupce Buly a Přerušení; čip „Buly a přerušení ve vývoji“ je skryje / ukáže; CSV vývoje s typem Buly / Přerušení. 📤 Sdílet souhrn obsahuje ⚪ Buly. Starší zápas bez buly vypadá jako dřív.
- [ ] 40.6 Statistiky → Tým: sloupce Buly a % buly a řádek „Buly a přerušení ze N zápasů …“ – až po uzavření zápasu s buly.
- [ ] 40.7 Statistiky dole „📱 Starší zápasy (N) z paměti zařízení · ověřeno …“ a **🔄 Aktualizovat zápasy** → hláška, datum ověření se změní. Hráčka vidí ve Statistikách i Soupeřích všechny odehrané zápasy jako dřív (i starší než 8 dní).
- [ ] 40.8 Oprava staršího uzavřeného zápasu (⋯ opravy zápisu) na jednom telefonu se hned projeví; na druhém po 🔄 Aktualizovat zápasy.
- [ ] 40.9 ⚙️ → 💾 Data → 📉 Čtení databáze: u zápasů „živě od … starší N z paměti zařízení“; odhad čtení menší o starší zápasy.

## 39. v22.36 (beta) – 🎨 Grafika Aréna
- [ ] 39.1 V betě je v záhlaví **v22.36**. Bez změny nastavení vypadá aplikace jako dřív (Klasický).
- [ ] 39.2 ⚙️ → 👤 Účet → 🎨 Vzhled → Grafika **🏟 Aréna**: hned tmavá tabule nahoře s čarami modrá – červená – modrá, záložky užším písmem, „Moje platby“ na jednom řádku.
- [ ] 39.3 Režim ☀ Světlý / 🌙 Tmavý / Podle telefonu se přepne hned; platí i pro Klasický. Po zavření a novém spuštění aplikace volba zůstane (bez probliknutí klasického vzhledu).
- [ ] 39.4 Tmavý režim: tlačítka ✅ ❌ ❓ u události, zvolené čipy, ⚠️ pruhy a potvrzení „Klepni znovu“ mají čitelný (tmavý) text; štítky (pozdě, dluh) čitelné.
- [ ] 39.5 🔴 Živý zápis v Aréně: časomíra a skóre čitelné, hřiště, pětky a tlačítka na stejném místě jako dřív (nic se neposune, scrollování stejné). Gól, střela, trest, start / stop fungují.
- [ ] 39.6 ⏱ Živý trénink a 🔒 zámek: velký odpočet čitelný. Venku na slunci (světlý) i večer (tmavý) – čitelnost všech textů.
- [ ] 39.7 Rychlá kontrola z kap. 1 v Aréně.

## 38. v22.35 (beta) – ✏️ Skutečný průběh, pravidla (po publikaci pravidel)
- [ ] 38.1 Pravidla publikovaná ručně (Firebase Console → Firestore → Rules → Publish); v betě je v záhlaví **v22.35**.
- [ ] 38.2 Dnešní trénink s plánem: v kartě plánu řádek **✏️ Skutečný průběh** „zapíše se při ⏹ Konec“. ⏱ Živý trénink → vypustit blok, ⏹ Konec → řádek ukáže „skutečně N min z M · vypuštěno 1 · ⏹ z živého tréninku“.
- [ ] 38.3 **✏️ Upravit** → −/+ u bloku, ⏭ vypustit, ↺ podle plánu → 💾 Uložit průběh → souhrn „✏️ upraveno ručně“; plán (✏️ Upravit plán) beze změny.
- [ ] 38.4 Statistiky → 🏒 Trénink: minuty hráčky odpovídají skutečnosti (vypuštěný blok se nepočítá); hráčka v Můj trénink vidí stejné minuty, ⭐ hodnocení dál ne.
- [ ] 38.5 ✏️ Plán → 📊 Pokrytí dovedností počítá se skutečností.
- [ ] 38.6 👁 Náhled role hráčka: ⭐ hodnocení nikde; 📊 Rozpočet (pokladník): úprava schváleného rozpočtu přidá revizi, starší revize zůstanou.

## 37. v22.34 (beta) – 🚫⭐ Nehodnotit u bloku, plat bez 🚫
- [ ] 37.1 V betě je v záhlaví **v22.34**.
- [ ] 37.2 Plán: ✏️ Upravit → blok (např. předzápasová rozcvička) → **🚫⭐ Nehodnotit** → 💾 Uložit; sbalený blok ukazuje „🚫⭐ nehodnotí se“.
- [ ] 37.3 ⏱ Živý trénink: po tomto bloku žádná výzva „Jak šlo hráčkám?“; v ⭐ Hodnocení hráček blok chybí. Rozcvička **bez** přepínače se hodnotí normálně.
- [ ] 37.4 💰 Pokladna → Měsíce → Platy: člen realizačního týmu s platem za událost a 🚫 Nedorazil(a) u jedné události – ta se do počtu ani částky nepočítá.

## 36. v22.33 (beta) – ⏱ Variabilní trénink (nejlépe na ledě)
- [ ] 36.1 V betě je v záhlaví **v22.33**.
- [ ] 36.2 ⏱ Živý trénink (běžící): pod ovládáním **📋 Co následuje** – současný blok „teď“ se zbývajícím časem, další bloky s hodinami začátku (např. 17:42), nahoře „Konec plánu v … · konec tréninku …“. Asistent bez práva upravovat plán vidí seznam bez tlačítek.
- [ ] 36.3 Řídící: u dalšího bloku − / + (zkrátit / prodloužit o minutu), ⏭ vypustit, ↩ vrátit, ▶ Teď – hodiny začátků se přepočítají; uložený plán (✏️ Upravit) beze změny.
- [ ] 36.4 ⚠ Zdržení: ⏸ Pauza na 2–3 min (nebo +1 min několikrát), až plán přetahuje přes konec tréninku o 2 min → vibrace, tón, ⌚ oznámení „⚠ Zdržení 2 min“ a oranžový pruh; další upozornění až při 5 a 10 min. **📋 Upravit** v pruhu otevře Co následuje. Po vypuštění bloku pruh zmizí.
- [ ] 36.5 ⭐ Po kole „Jak šlo hráčkám? · nepovinné“: označit dvě hráčky, **🙂 Ostatním (N)** označí jen zbylé; **⏰ Později** výzvu schová (další kolo ukáže novou); **🔕 Dnes nehodnotit** – výzvy zmizí, v detailu tréninku ⭐ Hodnocení hráček je „🔔 Zapnout“.
- [ ] 36.6 (od v22.34 nahrazeno přepínačem u bloku – kap. 37.2–37.3)
- [ ] 36.7 ⚡ ➕ Cvičení: řádek částí tréninku (🔥 / 🎯 / ⚡ …) – klepnutí ukáže cvičení té části i bez psaní, druhé klepnutí filtr zruší; s textem hledá jen v části.
- [ ] 36.8 Plán: ✏️ Upravit → 📚 Vybrat cvičení → ➕ Nové cvičení → název, délka → **📝 Jen do plánu (bez banky)** → linka „📝 Název (jen v plánu)“, délka bloku podle formuláře, v 📚 bance nové cvičení není, kontrola plánu nehlásí „bez cvičení“. Trenér bez práva upravovat banku vidí jen tuto volbu.
- [ ] 36.9 Beze změny: 🎽 rozdělení do dresů, ⏲ stopky, 🏃 štafeta, příprava pro hráčky (👁 náhled hráčky – plán s popisem a videem).

## 35. v22.32 (beta) – 🧹 Úklid drobností
- [ ] 35.1 V betě je v záhlaví **v22.32.1** (v22.32 se nenasadila).
- [ ] 35.2 Detail tréninku po začátku → 👥 Docházka → Realizační tým: u člena s „Jdu“ tlačítko 🚫; klepnutí = „🚫 Nedorazil(a)“, další klepnutí zruší. 📊 Docházka ukáže člena v 🚫. 🕘 Historie přihlášek má záznam. Plat za událost (📅 Měsíce) se nemění.
- [ ] 35.3 Manager: Team → Realizační tým → jméno, funkce, **e-mail a role** → Přidat → hláška „✅ … přidán(a) – přístup …“; v ⚙️ → 👥 Členové týmu je e-mail s rolí a propojeným členem týmu (🎓). Bez e-mailu se přidá jen člen týmu jako dřív. Trenér pole e-mail nevidí.
- [ ] 35.4 Trénink s přihlášenou 🎟 hostující → 📋 ✏️ Upravit → 📊 Pokrytí dovedností: hostující se nepočítá, pod přehledem „🎟 Hostující (1) se nepočítají“.

## 34. v22.31 (beta) – 💸 Předvyplněný výdaj
- [ ] 34.1 V betě je v záhlaví **v22.31**.
- [ ] 34.2 Team → 🏦 Pokladna → ➖ Výdaj: kategorie, příjemce a účet jsou jako u posledního ručně zapsaného výdaje (nahoře poznámka „jako u posledního výdaje“); datum dnešní, částka prázdná.
- [ ] 34.3 Po 💸 Vyplatit plat (📅 Měsíce) se ➖ Výdaj dál předvyplní podle posledního výdaje, ne podle platu.
- [ ] 34.4 Se zvoleným účtem ve filtru pohybů (provozní) má přednost zvolený účet.
- [ ] 34.5 🧾 Náklady → ➖ Zapsat platbu: předvyplní se údaje nákladu (ne poslední výdaj), jako dřív.
- [ ] 34.6 Zůstatek, příjmy, výdaje a součty podle kategorií po uložení výdaje sedí jako dřív (výpočty beze změny).

## 33. v22.30 (beta) – 💬 Jednotné hlášky a potvrzení
- [ ] 33.1 V betě je v záhlaví **v22.30**.
- [ ] 33.2 Režim letadlo → přihlásit se na trénink (✅ Jdu) nebo uložit plán → dole „📶 Bez připojení – uloženo v zařízení, odešle se po připojení“ (nejvýš jednou za 20 s). Vypnout letadlo → změna je v databázi (druhé zařízení ji uvidí).
- [ ] 33.3 Uložení s chybou (např. 👁 náhled role hráčky není chyba – jen „V náhledu se nezapisuje“; chybu vyvolá třeba nepublikované pravidlo) → „⚠️ Uložení se nepovedlo: důvod“. Úspěch: „✅ … uloženo“ (plán tréninku, nastavení, poznámka, nepřítomnost).
- [ ] 33.4 ⚙️ → 👥 Členové týmu → Odebrat: tlačítko zčervená „Odebrat přístup? Klepni znovu“ (žádné okno prohlížeče), po 4 s se vrátí; druhé klepnutí odebere.
- [ ] 33.5 ⚙️ → Pokladna → návrh změny účtů (druhý správce) → ✕ Zamítnout: „Opravdu zamítnout? Klepni znovu“, druhé klepnutí návrh zamítne.
- [ ] 33.6 Namátkou: 🗑 Smazat plán, 🗑 Smazat cvičení (vyřazené), ✋ žádosti Schválit / Zamítnout – všude „… Klepni znovu“ a stejná doba 4 s.

## 32. v22.29 (beta) – 🏒 Zápas: Jako minule a souhrn
- [ ] 32.1 V betě je v záhlaví **v22.29**.
- [ ] 32.2 Nový zápas → nominace → 2 Sestava: vedle ↻ Podle základní formace je **⧉ Jako minule** a pod ním „ze zápasu X d. m. rrrr“ (poslední zápas se sestavou, i proti jinému soupeři).
- [ ] 32.3 ⧉ Jako minule u vyplněné sestavy → „Opravdu přepsat? Klepni znovu“ → sestava i přesilovky / oslabení jako minule; hráčky, které teď nejsou nominované, chybí (místa volná, rotace setřesené), nominované navíc jsou v Náhradnicích.
- [ ] 32.4 Uzavřít a potvrdit zápas (druhým klepnutím) → přepne se na krok 3 a posune na kartu **📤 Souhrn zápasu**; vyúčtování plateb vzniklo jako dřív.
- [ ] 32.5 📤 Sdílet souhrn → nabídka sdílení telefonu (WhatsApp) s textem: zápas a skóre s třetinami, datum a místo, góly se stavem (střelkyně, asistence, třetina a čas), střely, tresty, nejvíc bodů. Venku je domácí soupeř první a skóre z jeho pohledu.
- [ ] 32.6 Starší uzavřený zápas: karta 📤 je u něj také. Živý zápis, střely, góly a časomíra fungují beze změny (krátký zkušební zápas).

## 31. v22.28 (beta) – ⏱ Přehlednější živý trénink (nejlépe na ledě)
- [ ] 31.1 V betě je v záhlaví **v22.28**.
- [ ] 31.2 ⏱ Živý trénink (řídící): shora odpočet → **▶ Teď** (moje linka: cvičení, skupiny, jména) → **⏭ Za m:ss → …** → ⚡ ➕ / ☕ / 👥 → sbalené **🎛 ⏮ Zpět · ✂ −1 min · +5 min · ⏹ Konec**; dole pevná lišta ⏸ / ⏭ / +1 min.
- [ ] 31.3 Trenér, který vede jen jedno stanoviště: vidí své stanoviště celé, ostatní linky jedním řádkem (A / B / 🥅, cvičení, barva skupiny v tomto kole, 🎓 trenér); po otočení kola se barvy změní. „Podrobnosti ostatních linek“ rozbalí plné karty.
- [ ] 31.4 Druhý trenér (neřídí): 🎛 Ovládání hodin · řídí X je sbalené; po rozbalení ⏸ / ⏭ … a převzetí řízení druhým klepnutím jako dřív. Rozbalené 🎛 zůstane rozbalené i po změně kola.
- [ ] 31.5 ⏹ Konec: první klepnutí se zeptá (🎛 zůstane otevřené), druhé ukončí. Po doběhnutí plánu se trénink sám neukončí – ⏹ Konec tréninku je vidět.
- [ ] 31.6 ⌚ Oznámení na hodinkách: 60 s „⏱ 1:00 · cvičení“ + „Pak: …“; 10 s „⏱ 0:10 → další cvičení · St. X“; točení „▶ cvičení · St. X“ s barvou, „do 18:42“ a „Pak: …“; změna od řídícího „↪ Teď: …“, „⏸ Pauza – cvičení“. Texty se vejdou na displej hodinek.
- [ ] 31.7 Zachováno: 🔒 zámek dotyku (dvojité klepnutí), ☀ stav obrazovky, ⚡ improvizace, 📋 Zbytek plánu s ▶ Teď, štafeta a ⏲ stopky u měřeného cvičení.

## 30. v22.27 (beta) – 📋 Plán tréninku pohodlněji
- [ ] 30.1 V betě je v záhlaví **v22.27**.
- [ ] 30.2 Trénink → 📋 ✏️ Upravit → rozbalený blok: u každé linky pod skupinami řádek 🎓 se jmény přihlášeného realizačního týmu; klepnutí trenéra přidá (zvýrazní), další klepnutí odebere. V „⚙ Další volby“ trenéři nejsou a sekce se kvůli trenérovi sama neotevírá.
- [ ] 30.3 Sbalený blok ▸ ukazuje u linky „· 🎓 jméno“.
- [ ] 30.4 + 👥 Společně → blok se přidá, posune na obrazovku a rovnou se otevře výběr cvičení; výběr vloží cvičení a délku z banky. ✕ ve výběru = blok zůstane prázdný.
- [ ] 30.5 Ve výběru napiš hledání (např. „Zatáčky“) → ➕ Nové cvičení → název předvyplněný, zvol část tréninku, délku klepnutím (8), popis; ▸ 📷 / ▶ / 📄 → přidej fotku → 💾 Uložit do banky a vybrat → výběr se zavře, cvičení je v lince, plán zůstal na stejném místě (nic se neuložilo do plánu, dokud nedáš 💾 Uložit plán).
- [ ] 30.6 Team → 📚 Cvičení: nové cvičení je v bance (výchozí dovednost podle části tréninku, fotka, popis).
- [ ] 30.7 💾 Uložit plán i ← Zpět k tréninku vrátí obrazovku rovnou na kartu 📋 Plán (ne na začátek detailu).
- [ ] 30.8 🎽 → ⭐ Výkonnost: posuň seznam dolů, klepni hvězdy u několika hráček → seznam neskočí nahoru, čísla se hned označí; po Zavřít souhrn pod tlačítky odpovídá.
- [ ] 30.9 Role bez práva upravovat 📚 banku (🔐 Práva rolí → Banka cvičení bez „e“) nevidí ➕ Nové cvičení ve výběru; asistent ho ve výchozím nastavení vidí.

## 29. v22.25 (beta) – 🟢 Kdo je online (po publikaci pravidel)
- [ ] 29.1 Pravidla publikovaná; v betě je v záhlaví **v22.25**.
- [ ] 29.2 Manager: ⚙️ → 👥 Tým a členové → nahoře „🟢 Teď online: 1“ a u vlastního účtu 🟢 online · v22.25 🧪.
- [ ] 29.3 Druhý účet (hráčka) spustí aplikaci → ↻ → u ní 🟢 online a její verze (stabilní bez 🧪, starší oranžově).
- [ ] 29.4 Po 20 min bez aplikace u ní „před 20 min“, druhý den „včera …“.
- [ ] 29.5 Pokladník (bez managera) vidí seznam členů bez aktivity; 👁 náhled role nezapisuje aktivitu.

## 28. v22.24 (beta) – 📉 Pokladna na vyžádání
- [ ] 28.1 V betě je v záhlaví **v22.24**; ⚙️ → 💾 Data → 💰 Pokladna při spuštění je u managera zaškrtnuté, stav „zatím nenačteno“.
- [ ] 28.2 🏠 Domů: 💰 Pokladna týmu ukazuje počet dlužníků a žádostí bez částek a ⬇ Načíst pokladnu; po klepnutí plný přehled (nezaplaceno, po splatnosti, cashflow).
- [ ] 28.3 Nové spuštění → Team → 💰 Platby: krátce „⏳ Načítám pokladnu…“, pak běžné Platby; ostatní režimy pokladny fungují.
- [ ] 28.4 Nové spuštění → detail vyúčtované události: blok 💰 Pokladna s ⬇ Načíst pokladnu; karta události ukazuje „💰 vyúčtováno“.
- [ ] 28.5 ⚙️ → 📉 Čtení databáze před a po načtení pokladny: před načtením chybí předpisy a pohyby pokladny (menší číslo).
- [ ] 28.6 Odškrtnout volbu → pokladna se načte hned a při dalším spuštění také. Účet pokladníka (bez trenéra) načítá pokladnu hned jako dosud.
- [ ] 28.7 Stáhnout zálohu bez otevřené pokladny → záloha obsahuje předpisy (charges) a pohyby (cash).

## 27. v22.22 (beta) – Pravidla účtů s kódem (po publikaci pravidel)
- [ ] 27.1 V betě je v záhlaví **v22.22**; pravidla publikovaná ručně v Firebase Console (Rules → Publish).
- [ ] 27.2 Trenér navrhne změnu účtu → potvrzující přepíše kód → účet se změní, v nastavení je u účtu kód z potvrzení.
- [ ] 27.3 Starý návrh (bez kódu, z doby před v22.21) → potvrzení hlásí „vznikl ve starší verzi“, lze ho zamítnout a navrhnout znovu.
- [ ] 27.4 Pokus o přímou změnu účtu mimo návrh (např. ve staré verzi) → databáze odmítne zápis (chyba oprávnění).

## 26. v22.21 (beta) – Kontrolní kód účtu
- [ ] 26.1 V betě je v záhlaví **v22.21**.
- [ ] 26.2 ⚙️ Pokladna → 🏦 Účty pro QR platby: u hlavního účtu je vedle čísla „kód XXXX-XXXX“; kód je stejný po každém otevření.
- [ ] 26.3 Trenér navrhne změnu účtu → u návrhu se ukáže „Kód návrhu“ (oba účty). Druhý správce potvrdí: prompt chce přepsat kód; špatný kód = „Kód nesouhlasí“, účet se nezmění.
- [ ] 26.4 Hráčka: 📱 Zaplatit (QR) → řádek „Kód účtu“ shodný s kódem v nastavení pokladny; ⬇️ Uložit QR → PNG má řádek „Kód účtu“.
- [ ] 26.5 Hráčka po změně účtu → varování ukáže nový účet i kód; po „Ověřila jsem účet“ QR s kódem.

## 25. v22.20 (beta) – Příprava na trénink pro hráčky
- [ ] 25.1 V betě je v záhlaví **v22.20**.
- [ ] 25.2 Trenér: starší plán (uložený před v22.20) → v kartě 👀 „Hráčky zatím nevidí…“ → **📤 Zpřístupnit hráčkám** → hláška, upozornění zmizí, plán beze změny.
- [ ] 25.3 👁 Náhled role hráčka (nebo účet hráčky): 📋 Plán → klepnout na cvičení → kategorie, úroveň, délka, pomůcky, popis, ▶ video a 📄 PDF se zobrazí a přehrají.
- [ ] 25.4 Změnit popis cvičení v 📚 bance → u plánu se znovu ukáže 👀 upozornění; 💾 Uložit plán nebo 📤 ho vyřeší.
- [ ] 25.5 Hráčka dál nevidí 📚 banku cvičení ani ⭐ hodnocení trenérů.

## 42. v22.39 (beta) – ❄️ Vzhled Ledová aréna
1. ⚙️ → 👤 Účet → 🎨 Vzhled → Grafika **❄️ Ledová aréna**: aplikace hned ztmavne (tmavě modrá plocha, ledově modrý akcent), po znovunačtení bez probliknutí jiného vzhledu.
2. Režim **Podle telefonu** i **🌙 Tmavý** = tmavý; **☀ Světlý** = světlá varianta. Texty čitelné, štítky jako pilulky.
3. Projít Domů, detail události (Jdu / Nejdu), Team, Statistiky, ⚙️, živý zápis (lišta, skóre, čas) a živý trénink – rozložení a tlačítka na stejném místě jako v 🏟 Aréně, vše funguje stejně.
4. Přepnout zpět na Klasický a 🏟 Aréna – beze změny proti v22.38.

## 43. v22.40 (beta) – Vzhled Čistý
1. ⚙️ → 👤 Účet → 🎨 Vzhled → Grafika **Čistý**: aplikace se hned zploští, ostré hrany, záhlaví se značkou a nápisem **STŘELY**, ikony černobílé (✓ ✕ ? místo barevných emoji).
2. Domů a Události: každá karta má vlevo pruh stavu s textem (Jdu / Nejdu / Nejsem jistý / Bez odpovědi / Uzavřeno / Zrušeno). Klepnout na **Jdu**, **Nejdu**, **Nejsem jistý**: pruh i tlačítko změní barvu a odpověď se uloží stejně jako dřív (i klepnutím přímo na ikonu uvnitř tlačítka).
3. Režim **Podle telefonu**, **☀ Světlý**, **🌙 Tmavý**: texty čitelné, žlutý akcent ve tmavém, tmavě modrý ve světlém.
4. Projít detail události, Team, Statistiky, ⚙️, 🔴 živý zápis (klepnutí na hráčky, ikony na tlačítkách) a ⏱ živý trénink – vše funguje stejně, formace mají své barvy.
5. Znovu načíst aplikaci: vzhled zůstane bez probliknutí. Přepnout na Klasický / 🏟 Aréna / ❄️ Ledová aréna – beze změny proti v22.39 (barevná emoji, původní záhlaví).
6. Napsat nález: co ještě působí „moc“ (barvy, ikony, rozměry), případně které ikony nahradit vlastními.

## 44. v22.41 (beta) – Menu dole jen s ikonami
1. Vzhled **Čistý**: záložky jsou dole v liště a jsou jen ikony (domek, kalendář, lidé, sloupce, štít, peněženka); zvolená má barvu akcentu a linku nahoře. Klepnutí přepíná obrazovky jako dřív.
2. Dole nic nezakrývá poslední kartu (dá se doposouvat); lišta je nad spodním okrajem telefonu.
3. 🔴 Živý zápis a ⏱ živý trénink: překryvná obrazovka je nad lištou, ovládání beze změny.
4. Náhled role a pruh bety (🧪) jsou nahoře, ne dole. Přepnout vzhled na Klasický / 🏟 Aréna / ❄️ Ledová aréna: záložky se hned vrátí nahoře s textem.
5. Nález: srozumitelnost ikon (které poznáš hůř), velikost lišty.

6. (v22.41.1) Čerstvě spustit aplikaci (pokladník / manager), otevřít **Moje platby** a **Team → Pokladna**: po „⏳ Načítám pokladnu…“ se obsah zobrazí sám, bez přepnutí záložky.

## 45. v22.42 (beta) – Vzhled Čistý: zápasy, zaoblení, pruh stavu
1. Vzhled **Čistý**, Domů a Události: karta **zápasu** má záhlaví v barvě akcentu s velkým nadpisem, tréninky mají neutrální záhlaví – zápas je hned vidět.
2. Karty mají lehce zaoblené rohy; tlačítka, pole a okna také. Nic se nepřekrývá a nic neuřezává.
3. Pruh stavu vlevo je užší a **bez textu**; celá karta má jemný nádech barvy stavu. Klepnout na Jdu / Nejdu / Nejsem jistý: pruh, nádech i obrys tlačítka změní barvu, odpověď se uloží jako dřív.
4. Světlý i tmavý režim, zrušená a uzavřená událost (šedá).
5. Nález: je zápas dost výrazný? Je nádech karty dost vidět (nebo moc)? Případně šířka pruhu a míra zaoblení.
6. (v22.42.1) Vzhled Čistý: v záhlaví je oficiální logo týmu (modrý kruh se zlatým lemem, zkřížené hole, puk) a vedle něj nápis STŘELY; logo je ostré a bez bílého okraje ve světlém i tmavém režimu.

## 46. v22.43 (beta) – Domů: připomínka příštího zápasu, hodnocení zavřené, přechod stavu
1. 🏠 Domů: nad seznamem je **🆚 Příští zápas** jako karta s odpočtem („Za N dní“ / „Zítra“ / „Dnes v 18:00“), soupeřem, dnem, časem, srazem a místem; **bez tlačítek** ✅ ❌ ❓. Klepnutí otevře událost, ← Domů vrátí zpět.
2. Pod ní **📅 Příštích 7 dní**: tréninky **i zápasy** jako běžné karty s ✅ ❌ ❓ (zápas do 7 dní je tedy vidět dvakrát – připomínka a karta). Počet ❔ bez odpovědi vpravo nahoře zahrnuje i zápasy. Zápas za více než 7 dní je jen v připomínce.
3. Během běžícího zápasu: karta 🔴 (trenér ▶ Do živého zápisu, ostatní 👁 náhled); připomínka ukazuje další zápas, nebo zmizí, žádný další není.
4. Trenér: detail dnešního i proběhlého tréninku s plánem → karta **⭐ Hodnocení hráček** je **zavřená**; klepnutím se rozbalí, po překreslení (např. označení smajlíku) zůstane rozbalená. Budoucí trénink: také zavřená.
5. Vzhled **Čistý**, Domů a Události: podbarvení karty podle stavu (Jdu / Nejdu / Nejsem jistý / bez odpovědi / uzavřeno) je **plynulý přechod** – u barevného pruhu nejsytější, doprava se vytrácí; stejně záhlaví karty (zápas má záhlaví v barvě akcentu). Světlý i tmavý režim; změna odpovědi přechod přebarví.
6. Nález: je přechod dost vidět (nebo moc)? Je připomínka zápasu dost výrazná, nebo naopak ruší?

## 47. v22.44 (beta) – Příští zápas, odpočet přihlášení, dresy, kalendář, písmo
1. 🏠 Domů: karta příštího zápasu má v nadpisu **datum a zápas**, pod ním „Za N dní“ / „Zítra“; **bez místa a času**. Dole „Série v sezóně: V · R · P“ (sedí s odehranými zápasy proti soupeři v této sezóně); bez předchozího zápasu „zatím bez zápasu“.
2. Zápas začíná za méně než 24 hodin: místo textu **tikají hodiny HH:MM:SS**. Bez naplánovaného zápasu se karta vůbec neukáže. Klepnutí otevře událost.
3. Karta události (Domů i Události) a Podrobnosti: u otevřeného přihlašování **„⏳ zbývá …“** (např. 1 den 5 h, pod hodinu minuty), mění se samo; po uzávěrce 🔒 bez odpočtu.
4. Vzhled **Čistý**, trénink → 🎽 ✏️ Upravit dresy: zvolená barva (M / Ž / Z / R) má **přechod v barvě dresu a čitelné písmeno** ve světlém i tmavém režimu; štítky „Modrá: 4…“ také.
5. Události → **Kalendář**: moderní vzhled, dnešek a vybraný den v barvě akcentu, **dny s mým „Jdu“ zelený přechod**. Pod kalendářem jsou události **od dneška dál**, dřívější dny měsíce až dole; klepnutí na den zúží seznam.
6. Záhlaví vzhledu Čistý: **STŘELY** šikmým hranatým písmem (Ř správně); porovnat s logem HC Střelci.
7. Nález: čitelnost, výraznost zeleného přechodu v kalendáři, písmo (případně jiné tučnější).

## 48. v22.45 (beta) – Motta a pokřiky
Před testem **publikovat firestore.rules** (Firebase → Firestore → Pravidla).
1. ⚙️ → **💬 Motta a pokřiky** (každý člen týmu): napsat motto („Holky, jedeeeem!“) → ➕ Přidat; objeví se v seznamu. Šesté se nepřidá (hláška o max 5), prázdné ani přes 80 znaků také ne.
2. 🏠 Domů s naplánovaným zápasem: pod sérií **nálepka „#číslo: motto“** (v22.46; člen bez čísla dresu = jméno). Z jiného účtu se po novém spuštění ukáže (náhodně) některé motto týmu. Bez mott žádný řádek.
3. Trenér / asistent: ⚙️ → 💬 → **Moderace týmu**: 🙈 Skrýt → motto zmizí z karty; autor ho v seznamu vidí jako „skryto trenérem“ a nemůže ho smazat ani upravit; 👁 Zobrazit vrátí. 🗑 smaže druhým klepnutím.
4. Hráčka nesmí skrýt ani smazat cizí motto (zkusit přes konzoli → zamítnuto pravidly); host motta nevidí.
5. Nový účet bez členství: formulář ✋ Žádost má pole **Moje motto**; manager žádost přijme → motto se založí u nové hráčky (⚙️ → 💬 ji vidí v moderaci, podpis = její jméno).
6. (v22.47) Nálepky jsou **čitelné** ve světlém i tmavém režimu; vejdou se **dva řádky**, víc mott = zbytek se neukáže; delší text končí „…“.
7. (v22.47) ✏️ Upravit hráče → **© Kapitánka: Ano** → její nejnovější motto je **první, zlatá s ©**; přidá-li nové, je hned první.
8. (v22.47) ⚙️ → Vzhled: pořadí Čistý, Aréna, Ledová aréna, Klasický; na novém zařízení (bez volby) se otevře Čistý.
9. Nález: čitelnost řádku s mottem ve všech vzhledech (Classic, Aréna, Ledová, Čistý), světlý i tmavý režim.

## 49. v22.48 (beta) – (C), nálepky, zaoblení odpovědí, zpráva od trenéra
Před testem **publikovat firestore.rules** (nová kolekce `coachmsg`).
1. Hráčka s příznakem Kapitánka má všude za jménem **(C)** (Domů, událost, zápas, sestava, platby); v exportech CSV a auditu bez (C).
2. Nálepky mott: nejdřív se vynechají ty, co se nevejdou do dvou řádků, text se zkrátí jen u jediné příliš dlouhé; pořadí střídá autory (nikdo není zvýhodněn, kromě kapitánky).
3. Události: zvolené ✅ Jdu / ❌ Nejdu / ❓ má **pravoúhlý levý spodní roh** (i ve vzhledu Čistý).
4. Trenér / asistent / manager: úplně dole v Domů **📣 Zadat zprávu týmu** → uložit. Z jiného účtu po novém spuštění okno **📣 Zpráva od trenéra** → Rozumím; po dalším spuštění už ne.
5. V Domů dole sbalená karta (🆕 u nepřečtené); klepnutím rozbalit. Trenér: ✏️ Upravit (s volbou znovu ukázat), 🗑 smazat druhým klepnutím. Hráčka nemá tlačítka zadání.
6. Zpráva zadaná za běhu aplikace okno nevyvolá (jen kartu).
7. Nález: čitelnost okna, (C) ve všech výskytech.

## 50. v22.49 (beta) – Ruční zadání času
1. Trénink s datem začátku sezony a plánem s cvičením s měřením času (bank. cvičení s ⏲ čas) → ⏲ Měřit → přepínač **✍️ Ručně**.
2. U jména pole „16,71“; zapsat čas a ✓ → pokus se uloží (řádek ukáže ⭐ nejlepší). Neplatné (0, text) → „Zadej platné číslo“.
3. Zpět na ⏱ Jednotlivě: stopky fungují jako dřív, 🏃 Štafeta také.
4. Statistiky → 🏒 Trénink → období 90 / 180 dní → ⏲ Výsledky měření: pořadí a nejlepší čas; po dalším měření ▲ / ▼ oproti vstupnímu.

## 51. v22.50 (beta) – 📅 export do kalendáře
Bez změny databáze, nic se neukládá.
1. Detail události → ℹ️ Podrobnosti → **📅 Do kalendáře**: stáhne se soubor `.ics`; otevřít v kalendáři telefonu (Android) a v Outlooku na PC (M365) → událost má správný den a čas (trénink od – do, zápas začátek + 90 min), název, řádek „Sraz …“, **žádné místo ani poznámku**, je soukromá a má dvě připomínky (24 h a 2 h předem).
2. 🏠 / Události → Nadcházející: úplně dole **📅 Moje události do kalendáře (N)**; N = počet nadcházejících, kde jsi ✅ Jdu nebo ❓ Nejsem jistý. Bez takových událostí blok není. Soubor se po otevření uloží všechny najednou.
3. Změň čas události (✏️), stáhni soubor znovu a otevři → událost se v kalendáři **přepíše**, nevznikne duplicita (v Outlooku případně ověřit, zda se přepsala – nález zapsat).
4. Zruš událost (❌) a stáhni znovu → v kalendáři „ZRUŠENO – …“ bez připomínek.
5. Čas kolem změny času (přelom března a října): událost v kalendáři ve stejnou hodinu jako v aplikaci.
6. Nález: čitelnost tlačítka a textu pod seznamem, název souboru, chování stahování na telefonu (otevře se kalendář, nebo jen uloží do Stažených?).

## 52. v22.51 (beta) – 🔔 Notifikace a ⛔ STOP
Předpoklad: pravidla publikována, funkce nasazeny, klíč VAPID vložen (`docs/notifikace-nasazeni.md`). **Změna databáze: `settings/notif`, `devices`, `pushLog`.**
1. ⚙️ → 🔔 Notifikace: bez zapnutého týmu stav „🔴 vypnuto“; zapnout na zařízení ještě jde (zapíše se), ale nic nepřijde.
2. Manager: **▶️ Zapnout notifikace týmu** (druhé klepnutí) → „🟢 zapnuto“. Člen: **🔔 Zapnout na tomto zařízení**, povolit oznámení → „Zapnuto na tomto zařízení“.
3. Testovací událost za několik dní, člen ✅ Jdu. Trenér změní začátek → do pár vteřin přijde „🕒 Změna: …“ jen přihlášeným. Zrušení → „❌ Zrušeno“, obnovení → „↩️ Obnoveno“.
4. Změna jen názvu / místa / poznámky nebo živý zápis zápasu → žádné oznámení.
5. Událost s uzávěrkou za ~1 h, člen bez odpovědi → do 15 min přijde „⏳ Hodina do uzávěrky“ jen jemu (ne těm, co odpověděli); podruhé už ne.
6. **⛔ STOP** (manager): změna času události → nepřijde nic. Zapnout znovu → zase chodí.
7. Odhlásit → zařízení zmizí z `devices` (Firebase konzole); sdílený telefon cizí oznámení nedostává.
8. iPhone: bez přidání na plochu aplikace vysvětlí, proč notifikace nejdou. Zamítnuté povolení: sekce to řekne.
9. Nález: čitelnost sekce, rychlost doručení, texty oznámení, baterie.

## 53. v22.52 (beta) – 📊 Měřič čtení a obrázky cvičení
Bez změny databáze a pravidel.
1. ⚙️ → 💾 Data → **📊 Naměřeno v tomto zařízení**: ukáže dnešní čtení (součet, nejvíc kolekcí) a počet spuštění; po obnovení stránky se spuštění zvýší o 1.
2. Otevři ➕ 📚 Cvičení s obrázky: poprvé se obrázky načtou, po dalším spuštění už se v měřiči „banka cvičení / drillimg“ nezvyšuje (čtou se z paměti zařízení).
3. Stáhni zálohu (JSON): v měřiči přibydou řádky „(záloha)“ (např. drillimg, trplan) – ukazuje, kolik čtení záloha stojí.
4. 🧹 Vynulovat měřič (druhé klepnutí) → dnes 0.
5. Porovnej dnešní součet s grafem Usage ve Firebase konzoli (Firestore → Usage): konzole je vyšší o čtení pravidel, funkcí a ostatních zařízení.
6. Nález: čitelnost bloku, zda čísla odpovídají tvému očekávání.

## 54. v22.53 (beta) – 🏒 Členka týmu, která je zároveň hráčka
**Změna databáze:** nepovinné pole `staff.pid` (pravidla beze změny). Starší stabilní verze pole ignoruje.
1. Manager / trenér: 👥 Team → Realizační tým → ✏️ u členky (asistentka a pokladnice) → **Zároveň hráčka** → vybrat ji v seznamu → Uložit. V seznamu je pod jménem „🏒 také hráčka …“.
2. Detail tréninku (🎓 docházka sbalená rozbalit): členka je **jen jednou**, mezi hráčkami; v bloku Realizační tým už není. Ostatní členové týmu (Manager, Trenér) tam jsou beze změny.
3. 🎽 Dresy → ✏️ Upravit dresy: členka je jen mezi hráčkami (pokud jde); 🎓 řádek s jejím jménem se nenabízí.
4. Přihlas se jako ona: rychlá tlačítka na kartě, v 🏠 Domů i v detailu mění **jen její hráčský řádek**; odhlášení (Nejdu / zrušení Jdu) taky. Počet „Trenéři“ na kartě ji nepočítá podruhé.
5. 📊 Docházka (Události → Docházka): v tabulce Realizační tým už není, v tabulce Hráčky ano.
6. 💰 Platby → platy (pokud má plat **za událost**): počet událostí odpovídá jejím odpovědím ✅ Jdu jako hráčky; událost s 🚫 Nedorazila se nepočítá.
7. 📋 Plán tréninku: přihlášená členka jde zvolit jako 🎓 trenér u linky bez varování „trenér není přihlášený“.
8. Vrať propojení na „— není hráčka —“ → řádek člena týmu se v docházce vrátí. Totéž když hráčku označíš ⛔ Ukončila.
9. Nález: čitelnost nové volby v ✏️, zda ji manager najde, jestli někde zůstal druhý řádek (např. v poznámce k události nebo v nepřítomnosti – ta se v této verzi nemění).

## 55. v22.54 (beta) – 📋 Hráčky vidí uzavřenou sestavu zápasu
**Změna databáze:** žádná (čte se stávající `luOk` a `lineup` zápasu; pravidla beze změny).
1. Trenér: Zápas → 2 Sestava → vyplň 1. pětku a brankářku → **✔ Uzavřít sestavu**.
2. Přihlas se jako hráčka (jiné zařízení / účet): v **Událostech** má karta zápasu zelenou značku **📋 Sestava k dispozici**; v **🏠 Domů** ji má karta 🆚 příští zápas i karta zápasu v příštích 7 dnech.
3. Klepni na zápas → pod hlavičkou je karta **📋 Sestava zápasu** (v22.55: vzhled velkoklubu): hlavička se znakem a soupeřem, Brankářky, pětky (3 útočnice + 2 obránkyně), Náhradnice, Přesilovky a oslabení. Nic v ní nejde měnit.
3a. Karta se vejde na šířku telefonu bez posunu do strany (zkus i úzký telefon a otočení). **Ty** jsi zeleně se štítkem TY a nahoře je „⭐ Hraješ: 1. pětka · C“ (brankářka „🥅 Jsi v brance“, náhradnice „⭐ Jsi mezi náhradnicemi“). Trenér vidí kartu bez zvýraznění, pokud sám není hráčka.
4. Trenér: **🔒 Sestava uzavřena – znovu otevřít** (nebo změní hráčku v sestavě) → hráčce značka i karta **zmizí** (rozpracovaná sestava se neukazuje).
5. Znovu ✔ Uzavřít sestavu → značka a karta se vrátí.
6. Zrušený zápas (❌ Zrušit) značku ani kartu nemá. Odehraný (uzavřený) zápas značku nemá, karta sestavy je pod výsledkem.
7. Hostující hráčka 🎟: beze změny (Formace z veřejného dokumentu po ✅ Jdu).
8. Živý zápis, střely, góly a časomíra: beze změny – krátce projet běžící zápas.
9. Nález: čitelnost tabulky na telefonu (širší tabulka se posouvá do strany), zda hráčky značku najdou.

## 56. v22.56 (beta) – 🔔 Zapnutí notifikací na Androidu (Samsung S21)
1. Hráčka v ⚙️ → 🔔 Notifikace klepne na **🔔 Zapnout na tomto zařízení** při zablokovaných oznámeních (Informace o aplikaci → Oznámení vypnuto): pod nadpisem „Toto zařízení“ zůstane červený návod (Informace o aplikaci → Oznámení → povolit), ne jen mizející hláška.
2. Podle návodu oznámení povolit, aplikaci znovu otevřít, znovu klepnout na Zapnout → „🔔 Zapnuto na tomto zařízení“, červený text zmizí.
3. Test z manažerského účtu: ⚙️ → 🔔 → změna události (zrušení) → na telefonu hráčky přijde oznámení.
4. Zakázané oznámení v Chrome (Nastavení webu): stav ukáže zakázáno s postupem pro Android i zámek vedle adresy.
5. Střely, góly, časomíra a ostatní notifikace (živý trénink): beze změny.
6. Nález: je text srozumitelný pro hráčky? Pomohl postup na S21?

## 57. v22.57.1 (beta) – 🔧 Zámek závislostí a nasazení
1. Po nahrání do `beta` proběhne v záložce Actions běh „Nasazení (stabilní + beta)“ celý zelený (testy, kouřový test, nasazení).
2. Beta se otevře, ⚙️ ukáže v22.57.1, přihlášení a Domů fungují jako dřív (aplikace beze změny).
3. Stabilní verze (kořen webu) se nezměnila.
4. Za týden přijde první PR od Dependabota do větve `beta` (není nález, jen návrh).
5. Nález: selhal některý krok Actions? Odmítlo nasazení z bety?

## 58. v22.57.2 (beta) – 📜 Pravidla pro AI
1. Běh „Nasazení (stabilní + beta)“ v Actions je zelený.
2. Beta se otevře, ⚙️ ukáže v22.57.2, Domů a přihlášení fungují jako dřív (aplikace beze změny).
3. Nález: něco z aplikace se změnilo?

## 59. v22.58 (beta) – 🔔 Oznámení o nových žádostech a 💬 motta v ⚙️
Předpoklad: funkce nasazené (`docs/notifikace-nasazeni.md`, krok 4), notifikace týmu zapnuté a zapnuté na zařízení managera i trenéra (⚙️ → 🔔).
1. **Motta:** manager otevře ⚙️ → 💬 Motta a pokřiky: je tam pole pro vlastní motto (je-li účet propojený) a dole 🙈 Moderace týmu s motty; „Přidat člena“ v 👥 Tým a členové má dál svůj výběr člena realizačního týmu.
2. **Žádost o přijetí:** z cizího Google účtu podat ✋ žádost o přijetí → na telefon managera přijde „Nová žádost o přijetí do týmu“ s přezdívkou; trenér nic nedostane. Po přijetí nebo zamítnutí žádné další oznámení nepřijde.
3. **Změna účasti po uzávěrce:** hráčka po uzávěrce události podá ✋ žádost o změnu účasti → manager i trenér dostanou oznámení se jménem, novou odpovědí a událostí; hráčka své oznámení nedostane. Důvod v oznámení není.
4. Trenér podá žádost sám za sebe → dostane ji manager a ostatní trenéři, on ne.
5. ⛔ STOP: po zastavení žádné oznámení o žádosti nepřijde.
6. Žádost o změnu placení (pokladna) oznámení nespouští.
7. Nález: je text oznámení srozumitelný (co se děje, co udělat)? Chce i asistent oznámení? Je jich moc?

## 60. v22.59 (beta) – 📚 Cvičení pro hráčky
Předpoklad: aspoň jeden budoucí trénink má plán s cvičeními (popis, obrázek nebo video v bance); u plánu uloženého před v22.20 klepnout ve 📋 Plánu na 📤 Zpřístupnit hráčkám.
1. **Hráčka:** Statistiky → nahoře chip **📚 Cvičení** → seznam cvičení z plánů nejbližších 5 tréninků a posledních 5 (nejdřív ta, která jsou „📅 příště“). Klepnutím se cvičení rozbalí: pomůcky, popis, obrázky (klepnutím zvětšit), ▶ video, 📄 PDF.
2. 🔍 hledání funguje bez diakritiky (název, pomůcky, popis).
3. **Trenér / asistent / manager** chip 📚 Cvičení ve Statistikách nemá (banku mají v Team → 📚 Cvičení).
4. Hostující hráčka Statistiky nemá, beze změny.
5. Zrušený trénink a zápasy se do seznamu nezapočítají.
6. 📉 Čtení: po otevření chipu přibude nejvýš ~10 čtení plánů (ověřit v ⚙️ → 💾 Data → 📊 Měřič), druhé otevření do 5 min nic nečte.
7. Nález: chybí cvičení, které je v plánu? Je seznam moc dlouhý? Chce hráčka vidět celou banku (to by vyžadovalo změnu pravidel)?

## 61. v22.59.1 (beta) – 🔓 přihlášení s výjimkou
1. Hráčce s předpisem po splatnosti dej výjimku (Team → 💰 Platby → 🔓 Výjimky).
2. Jako ona klepni ✅ Jdu na kartě v 🏠 Domů i v detailu události – přihlásí se.
3. Hráčka bez výjimky zůstává blokovaná (hláška o neuhrazeném předpisu).

## 62. v22.60 – 🔔 vyřízení žádosti o změnu účasti
1. Nasaď Cloud Functions (`docs/notifikace-nasazeni.md`), na telefonech manažera, trenéra i hráčky zapni ⚙️ → 🔔.
2. Jako hráčka podej po uzávěrce žádost o změnu účasti → manager a trenér dostanou oznámení; na Domů vidí pruh ✋.
3. Schval jednu a zamítni druhou → hráčka dostane oznámení a na Domů kartu „Vyřízená žádost“ (3 dny) s odpovědí.

## 63. v22.61 – 🏒 odhlášení po nominaci
1. Publikuj `firestore.rules` (v22.61) v konzoli Firebase. Přihlas se jako manager, trenér, hráčka a hostující – vše se načte jako dřív (žádné „permission-denied“).
2. Jako trenér nominuj zápas a uzavři sestavu, kde je hráčka A v 1. pětce a hráčka B jen náhradnice.
3. Jako hráčka A dej ❌ Nejdu → u trenéra A zmizí z nominace i sestavy, nahoře „⚠️ Odhlásila se po nominaci“, sestava je „hotová, ale neuzavřená“ (nebo v 1. pětce chybí). Hráčky uzavřenou sestavu nevidí, dokud ji trenér znovu neuzavře.
4. Jako hráčka B dej ❓ Nejsem jistý → zmizí z náhradnic, sestava zůstane uzavřená.
5. Hráčka A znovu ✅ Jdu (před úpravou zápasu trenérem) → vrátí se na své místo.
6. Zahájený a uzavřený zápas: změna odpovědi nominaci nemění.
7. Odhlášení z aplikace (⚙️ → Odhlásit) → po novém přihlášení jiným účtem se data předchozího účtu neukážou ani offline.
8. Cvičení s obrázkem a videem: obrázky i video se zobrazují; odkaz `http://` (bez s) už nejde uložit.

## 64. v22.64 – 🎬 animace cvičení, 🥅 brankářky
1. 📚 Banka → „1 na 1 od modré k modré – 4 kola“ → tlačítko videa: animace běží v okně, jde pauza a 🐢.
2. Banka → Filtry → Vhodné pro → Brankářky: jen cvičení pro brankářky.
3. 📈 Statistiky → 🏒 Trénink u brankářky: bloky Společně bez linky 🥅 se jí nepočítají.

## 65. v22.65 – 🎬 editor pohybu, 🥅 brankářky
1. Banka → ✏️ cvičení → 🎬 Nakreslit pohyb: ➕ Útočnice, klepnout začátek a 3 body, ▶ Zkusit, 💾 Hotovo, Uložit.
2. Detail cvičení → 🎬 Přehrát pohyb: hráčka jede po dráze, ⏸ / 🐢 fungují.
3. Vložit cvičení do plánu, jako hráčka 📚 Cvičení → 🎬 Přehrát pohyb.
4. 📈 Trénink u brankářky: blok Společně bez linky 🥅 = 🧤 Brankářky, ne bruslení / střelba.

## 66. v22.69 – 🧾 Čeká na vyúčtování
1. Team → 💰 Platby: nahoře karta „🧾 Čeká na vyúčtování (N)“ s proběhlými událostmi od nejstarší (datum, šablona, náklady, počet přihlášených); zrušená, uzavřená ani budoucí událost tam není.
2. Klepnout na řádek: otevře se událost rovnou u karty 💰 Pokladna (stránka je posunutá dolů, ne na začátku).
3. 💰 Uzavřít vyúčtování: pod pokladnou se ukáže „➡ Další nevyúčtovaná (zbývá N)“ a „← Zpět na seznam“. ➡ otevře další událost u pokladny; po poslední je hláška „Žádná další“.
4. ← Zpět na seznam (nebo ← Team): vrátí na kartu 🧾 v Platbách, ne na začátek stránky; uzavřená událost ze seznamu zmizela, počet klesl.
5. 🏠 Domů → karta 💰 Pokladna týmu: řádek „🧾 Čeká na vyúčtování: N“; klepnutí otevře seznam v Platbách. Když N = 0, řádek není.
6. Tréninky 2. 12., 9. 12. a 16. 12. 2026 (bez uloženého vyúčtování) jsou v seznamu, náklady podle šablony.

## 67. v22.70 – 🔒 knihovny Cloud Functions
1. Po vydání do `main` a nasazení funkcí (`firebase deploy --only functions`): změnit čas jedné testovací události a ověřit, že přijde oznámení.
2. Ve Firebase konzoli → Functions: všech 6 funkcí běží bez chyb v logu.
