# Doprava a autobusy ve Špindlerově Mlýně

Stav ověření 21. 12. 2026. Modul je součástí průvodce. Otevře se z hlavní nabídky, parkování, skipasů i tras ze Špindlerovy boudy. Odkaz `doprava.html?lang=de&to=21337` předvolí cestu na boudu. Aplikace běží bez účtu, placeného API nebo služeb na pozadí. Pro GPS je nutné HTTPS nebo localhost. Veřejná BETA běží na https://spindlinfo.github.io/spindl-info/. Import a testy jsou v samostatném zdrojovém balíčku.

## Data

18 čísel linek, 21 verzí, 39 zastávek a 176 vzorů spojů včetně budoucích jízd. Jedno číslo spoje se může objevit ve více časově oddělených verzích. Tabulka uvádí první a poslední **den skutečného plánovaného provozu v importu** ve sledovaném úseku. Neznamená to každodenní provoz. Rozhoduje přesná množina dat v kalendáři konkrétního spoje. Pro každou verzi jsou v `bus/data.json` také zdroj a den kontroly.

| Linka | První den | Poslední den | Spojů |
|---|---|---|---:|
| 169221/1 | 2026-12-13 | 2027-02-28 | 3 |
| 169230/1 | 2026-12-13 | 2027-12-10 | 3 |
| 611491/1 | 2027-09-04 | 2027-09-28 | 6 |
| 611491/2 | 2027-04-24 | 2027-08-29 | 6 |
| 611530/1 | 2026-12-13 | 2027-12-11 | 4 |
| 631530/1 | 2026-12-14 | 2027-12-10 | 2 |
| 670940/2 | 2027-04-03 | 2027-12-11 | 4 |
| 670940/3 | 2026-12-19 | 2027-03-29 | 4 |
| 690110/1 | 2027-07-03 | 2027-12-11 | 2 |
| 690110/2 | 2026-12-19 | 2027-06-26 | 2 |
| 690405/1 | 2026-12-13 | 2027-12-11 | 36 |
| 690531/1 | 2026-12-13 | 2027-12-05 | 6 |
| 691453/1 | 2026-12-13 | 2027-12-11 | 21 |
| 691491/1 | 2027-05-22 | 2027-09-28 | 8 |
| 691530/1 | 2026-12-13 | 2027-12-11 | 11 |
| 695901/1 | 2026-12-12 | 2027-03-14 | 13 |
| 695902/1 | 2026-12-12 | 2027-03-14 | 14 |
| 696001/1 | 2026-12-12 | 2027-03-29 | 18 |
| 696002/1 | 2026-12-12 | 2027-03-29 | 2 |
| 696003/1 | 2026-12-12 | 2027-03-29 | 8 |
| 790802/5 | 2026-12-13 | 2028-09-24 | 3 |

### Podklady a rozpory

- [GGU – převod JDF do GTFS](https://data.jr.ggu.cz/) z 19. 12. 2026, [CIS JŘ – JDF](https://portal.cisjr.cz/pub/JDF/JDF.zip) zkontrolován 20. 12. 2026. Import prochází všechny časy zastavení celostátního souboru. Vyhledá spoje přes Špindlerův Mlýn a zachová jejich časované zastávky na území obou měst i skutečnou konečnou. Neobsahuje samostatné místní linky, které do Špindlerova Mlýna vůbec nezajíždějí. Výjimky, školní dny, svátky a zveřejněné změny zpracovává jako konkrétní data z calendar a calendar_dates. Nekontroluje výluky v reálném čase.
- [Dopravce](https://smsm.cz/jizdni-rady/), [město](https://www.spindleruvmlyn.org/prakticke-info/doprava-mhd-spindlerova-bouda-skibusy-doprava-kh-kraje/), [kontrola 696001](https://portal.radekpapez.cz/linka/696001). Staré základní soubory 2 a 7 skončily 11. 12. 2026. Vybrány dokumenty označené jako další období pro [696001](https://smsm.cz/soubory_jizdni_add/000002.pdf) a [696002](https://smsm.cz/soubory_jizdni_add/000007.pdf). Platnost je vytištěná uvnitř obou PDF. Na zpáteční 696001 jsou Medvědín a Grand jen pro výstup. Dne 24. a 31. prosince odpadá poslední pár. Letní období 2027 těchto dvou linek zatím nelze potvrdit. Na boudu v konkrétní dny zajíždějí i 611491 a 691491.
- [Skiareál](https://www.skiareal.cz/resort/zima/skibusy) potvrzuje bezplatné L1, L2, L3. [L1](https://smsm.cz/soubory_jizdni/000003.pdf) je 696003. [L2](https://www.skiareal.cz/fileadmin/user_upload/SKIBUS_L2_na_sirku.jpg) je 695901. [L3](https://www.skiareal.cz/fileadmin/user_upload/SKIBUS_L3_na_sirku.jpg) je 695902. Obrázkové PDF 4–6 u městských služeb patří sezoně 2025/26. L4 ani zastávku u recepce Horalu proto neuvádíme jako aktivní. Pro [Horal](https://mapcarta.com/cs/N656503295) je zkratka na Zvon s pěším pokračováním. Cíle v údolí a Bedřichově směřují na točnu a bytovky. [Terminál P1 s lanovkou](https://www.skiareal.cz/resort/zima/strediska/terminal-p1) a Labská jsou dvě různé zastávky. Názvy Nico a P1 byly spárovány podle časů v JDF, PDF, tabulky L3 a mapových názvů OSM. Nejde o garantovanou pěší trasu ke vstupu do lanovky.
- [Ceník dopravce](https://smsm.cz/soubory_cenik/000002.pdf) platí podle PDF od 1. 4. 2022 a město jej odkazuje i letos. Běžné ceny na 696001 jsou uvedeny podle jeho matice. U MHD uvádí 10 Kč, zatímco soubor Udaje.txt v aktuální dávce JDF 696002 uvádí bezplatnou přepravu. Proto zobrazeno jako neověřené. Regionální a dálkové jízdné se nepočítá. Na dálkových linkách může mít přednost delší přeprava nebo místenka. Dostupnost míst se nezjišťuje.
- [Jízdní řád dopravce 169230](https://www.ad-pelc.cz/wp-content/uploads/2026/12/L_920_V_169230_Pelc_261213.pdf) a JDF. Samotné GTFS nepostihuje všechny zákazy mezi dvojicemi zastávek. Omezení stejnými kódy §, A, B atd. filtrujeme i při přestupu. Vyřazeno 13 vzorů bez přípustné místní dvojice na linkách 169230 a 790802. U zbylých je kontrolována konkrétní dvojice nástup–výstup.
- [PID GTFS](https://data.pid.cz/PID_GTFS.zip) v období 20. 12. 2026 až 2. 1. 2027, [otevřená data PID](https://pid.cz/o-systemu/opendata/), [© přispěvatelé OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright), [výřez OSM](https://download.openstreetmap.fr/extracts/europe/czech_republic/). Směrové souřadnice na silnici byly převzaty z pořadí linky PID 405 a v horách z relací OSM. Číslo stanoviště uvádíme jen na lince 405 podle platform_code, nikoli podle interního ID označníku. U stejného směru jiných linek se používá poloha na společné silnici bez záruky, že zastaví u stejného sloupku. U autobusových nádraží mimo 405, otoček a nejasných směrů může mapa ukázat společný bod. Geometrie nebyla ověřena v terénu. Souřadnice OSM a odvozenou databázi bodů poskytujeme za podmínek ODbL.

## Jak funguje hledání

`bus/data.json` odděluje stops, lines, trips, times, calendars a sources. Řádek times je [zastávka, příjezd, odjezd, zákaz, skupiny]. Časy jsou minuty od místní půlnoci. Bit 1 zakazuje nástup a bit 2 výstup. Stejná zastávka se může v seznamu opakovat, rozhoduje pořadí. Při dalším importu se zachovávají místní klíče podle názvu. Tarif je v `bus/fares.mjs`, směry v `bus/directions.mjs`, body v `bus/platforms.mjs`, výpočet v `bus/engine.mjs`, překlady v `bus/text.mjs`. Rozhraní tvoří doprava.html, bus/app.mjs a bus/style.css. Vstupy doplňují index.html, skipasy.html a spindlerovka.html.

Poloha se nedává do URL, trvalé paměti ani externího požadavku. Odkazy do map obsahují pouze cíl. Vzdálenost je vzdušná, chůze 55 m/min. Pro hledání s GPS se uvažuje 1,5 km, přestup do 300 m, nejméně 5 minut plus chůze a nejvýše 90 minut dalšího čekání. Jeden přestup v rámci jednoho provozního dne. Při podobné době jízdy má přednost přímá varianta. Centrum navíc nabídne pěší přístup na aut. st., P2 či Grand. Nadmořskou výšku ani průchodnost chodníků model nezná. Plánované časy se přepočítávají po 30 sekundách. Nejde o polohu vozidla ani skutečné zpoždění.

## Aktualizace bez zápisu do produkce

1. V kořeni repozitáře spusťte `python scripts/check_bus.py` s Pythonem 3.10+ a Node 22+. Stáhne obě dávky do dočasného adresáře, sestaví kandidáta a ohlásí změny. Vyžaduje internet. Záměrně se nespouští z GitHub Actions na produkční větvi.
2. Pro ručně stažená data použijte `python scripts/import_bus.py JDF_merged_GTFS.zip JDF.zip 2026-12-20` s odpovídajícím datem nové kontroly. Skript očekává strukturu českého feedu GGU a archiv CIS se vnořenými ZIPy. Kontroluje stáří GTFS, pořadí časů, polohu, shodu s JDF a pokles počtů. Při chybě zastavte postup. Starý soubor data.json zůstane funkční. Po vypršení platnosti se staré odjezdy neukazují.
3. Porovnejte zdroje, první a poslední spoje, období platnosti, výjimky a tarify. Ověřte také zkratky, nové názvy, výluky a přesuny označníků. Při změně sezony aktualizujte zdroje, číselníky, ceny a texty. Ztrátu zastávky nebo změnu číslování vždy prověřte ručně. Data GPS nejsou přepisována denním importem. Pro aktualizaci bodů slouží `python scripts/platforms.py PID_GTFS.zip nodes.json`, kde nodes.json obsahuje OSM ID jako klíč a [lat, lon, tags] jako hodnotu. Předem ověřte, že se nezměnily relace, čísla a směry. Zdrojová ID jsou v platforms.mjs.
4. Spusťte `node scripts/bus_test.mjs bus/data.candidate.json`. Až po kontrole a porovnání s IDOS přejmenujte kandidáta na data.json. Prohlídka přes `python scripts/serve.py` na localhost:8080. Pro další sezonu přepište referenční vzorky níže i ve skriptech. Zapisujte pouze na pracovní větev.

## Kontrola 20. 12. 2026

- `node scripts/bus_test.mjs bus/data.json --snapshot` ověřuje mimo jiné omezení přepravy, letní provoz a vánoční výjimky, přestup, zmeškaný autobus, opakované zastávky, změnu času a vypršení řádů. Vzorek z [IDOS](https://idos.cz/vlakyautobusymhdvse/spojeni/) pro pondělí 21. 12. 2026 odpovídá ve 12 z 12 případů.
- `node scripts/bus_mobile.cjs` potřebuje Playwright a Chromium, případně cestu v CHROME_PATH. Prošlo všech 12 kombinací cs/de/pl/en × 360/390/430 px v emulaci. Testuje lokální HTTP, dotyky, změnu směru a dne, přechody z průvodce, odepřenou i simulovanou polohu a formát odkazů na mapy. Netestuje fyzické telefony ani skutečný průchod terénem.

| Směr | Porovnané odjezdy a příjezdy 21. 12. 2026 |
|---|---|
| Vrchlabí aut. st. → Špindlerův Mlýn aut. st. | 8:38–9:01, 9:00–9:24, 9:35–9:59 |
| Špindlerův Mlýn aut. st. → Vrchlabí aut. st. | 13:05–13:30, 13:40–14:03, 13:55–14:20 |
| Labská → Špindlerův Mlýn aut. st. | 9:19–9:24, 9:54–9:59, 10:47–10:52 |
| P3 Medvědín → Špindlerova bouda | 8:35–8:52, 9:35–9:52, 10:35–10:52 |

## BETA 21. 12. 2026

Po novém importu CIS JŘ a GGU spoj 690405/4006 nejede 31. prosince. Testy kontrolují tuto výjimku. Při dalším importu porovnejte provozní dny a projděte změny před výměnou bus/data.json.
Parkování aktualizuje parking-live.yml na samostatné větvi spindl-parking-live. Kontrolujte čas posledního úspěšného běhu v Actions a čerstvost parking.json. Ruční spuštění přes Run workflow. GitHub může plánované běhy opozdit.
Předchozí letní vydání a3c31f8 lze obnovit novým commitem se stromem tohoto vydání na main. Ověřte dokončení Pages a původní adresu včetně QR kódů.
