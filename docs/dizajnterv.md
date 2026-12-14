# FateBook dizájnterv – „Modern Heritage” (modern örökség)

> A felhasználó által 2026-12-14-én feltöltött `FateBook_diz_jnterv.pdf` lényege,
> strukturáltan rögzítve a repóban. Az app arculata és szerkezete ehhez igazodik,
> a meglévő funkciók és adatok megtartásával.

## Hangulat és alapelv

Prémium, időtálló, finom papír- és könyvtextúrák, meleg otthonos színvilág,
elegáns tipográfia, lekerekített modern felületek, visszafogott animációk,
világos és sötét mód, idősebbeknek is könnyen kezelhető. Nem hagyományos
chatbot: megnyitáskor azt érezze a felhasználó, hogy maradandó családi
emlékarchívumot alkot.

Szlogenek:

- „Mert minden élet megér egy könyvet.”
- „Az emlékek múlandók. A történeted maradandó.”
- „Te mesélsz. Mi megőrizzük.”
- „Egy élet. Ezer emlék. Egy könyv.”
- „A múltad érték. A történeted örökség.”
- Fő szlogen: „Az életedből folyamatosan könyv lesz.”

## Színpaletta

| Szín | Hex | Szerep |
| --- | --- | --- |
| Antik pergamen | `#F5EFE3` | elsődleges háttér |
| Mély erdőzöld | `#243D35` | márkaszín, navigáció |
| Antik arany | `#C4A46C` | kiemelések, ikonok |
| Dióbarna | `#795548` | könyvek, emlékek |
| Elefántcsont | `#FFFCF5` | kártyák |
| Grafit | `#292D2B` | szövegek |
| Zsályazöld | `#A6B5A0` | másodlagos |
| Bordó | `#85474D` | fontos események |
| Palakék | `#607D8B` | információs |

## Logó

Nyitott könyv, lapjaiból életfa nő ki (ágak = életszakaszok, levelek =
emlékek). Változatok: teljes felirat szlogennel, önálló szimbólum, arany
prémium, monokróm, favicon.

## Tipográfia

Minden betűnél latin-ext készlet kell a magyar ékezetekhez (ő, ű).

| Szerep | Betű |
| --- | --- |
| Logó | Cormorant Garamond |
| Fejezetcímek | Playfair Display |
| Könyv szövege | Lora |
| Kezelőfelület | Inter |
| Kézzel írt emlékek | Caveat |
| Dátumok, statisztikák | Inter Medium |

## Képernyők és modulok

### Indítóképernyő (splash)

Mélyzöld háttér, középen arany logó, finoman mozgó porszemcsék, kinyíló könyv
+ életfa, „FateBook / Az életedből folyamatosan könyv lesz”, vékony arany
betöltősáv.

### Onboarding

Első indításkor 4 lapozható képernyő, kihagyható:

1. **Minden élet egy történet** – üres könyv
2. **Neked csak mesélned kell** – hanghullámból szöveg
3. **Az emlékeid fejezetekké válnak** – megtelt lapok
4. **Hagyd örökül a történetedet** – generációkon átadott könyv

Regisztráció letisztult, kevés adat, egyértelmű: az emlékek alapértelmezetten
privátak.

### Kezdőképernyő (FateHome)

Személyre szabott üdvözlés („Szép estét, Béla! Az életed története ma is
folytatódik.”), felül profilkép / értesítések / könyvikon haladással.
Fő csempék színnel:

- FateAI Beszélgessünk – mélyzöld
- Mesélj – arany
- Könyvem – dióbarna
- Mai kérdés – pergamen
- Idővonal – palakék
- Szereplők – zsályazöld
- Emlékek – meleg bézs
- FateFamily – erdőzöld
- FateBoard – parafa
- Örökségem – bordó
- Könyvnyomtatás – sötétbarna
- Beállítások – szürke

Alatta személyes statisztika (fejezet / emlék / szereplő / könyvoldal).
Alsó navigáció 5 elem: Kezdőlap – Idővonal – **Mesélj** (középen nagyobb,
kör alakú, aranyszínű) – Könyvem – Profil.

### FateAI csevegő

Messenger-szerű, de nyugodtabb. Felül karakter portréja / neve / téma.
Felhasználó üzenetei mélyzöld buborékban, AI válaszai világos pergamen
buborékban. Eszközök: mikrofon, kamera, gemkapocs, könyvikon (fejezet
készítése), csillag (fontos emlék), óra (dátum), három pont. Diszkrét kártya
beszélgetés közben: „Új emléket fedeztünk fel – 1998 nyara, az első
munkahelyed [Megtekintés] [Pontosítás]”.

Hat karakter saját színnel és jelmondattal (portré helyett elegáns
monogram/medál, nem stock emoji):

| Karakter | Szín | Jelmondat |
| --- | --- | --- |
| Életrajzíró | mélyzöld | „Minden részlet számít” |
| Barát | zsályazöld | „Mesélj, figyelek” |
| Riporter | palakék | „Mi történt valójában?” |
| Emlékvadász | dióbarna | „A múlt még tartogat kincseket” |
| Humorista | mustársárga | „Minden történetben van valami vicces” |
| Író | bordó | „A szavaidból történet születik” |

### Mesélj (hang)

Teljes képernyős sötétzöld háttér, középen nagy arany mikrofon, körkörös
hanghullámok, eltelt idő, élő átirat, szünet / folytatás / mentés,
automatikus piszkozatmentés.

### Mai kérdés (FateDaily)

Borítékból előbukkanó levélként, dátummal. Válaszlehetőségek: mesélek róla /
leírom / fotót csatolok / másik kérdés / később. Nincs büntető
sorozatszámláló.

### Könyvem (Reader)

Központi vizuális élmény: asztalin kétoldalas valósághű könyv, telefonon
egyoldalas. Borító bőr/vászon, gerinc arany felirattal, elefántcsont papír,
nagy fejezetcím, díszes iniciálé, fotók keretben, oldalszám alul középen,
szalag könyvjelző, finom lapozás, kihúzható tartalomjegyzék, több kötet
virtuális könyvespolcon.

### Fejezetkészítés (FateWriter)

Íróműhely, 4 stíluskártya: Életrajz (klasszikus könyvlap), Napló (kézírásos
jegyzetfüzet), Humoros memoár (játékos illusztráció), Irodalmi (elegáns
könyv). Asztalin bal oldalt eredeti beszélgetés, jobb oldalt kész fejezet.
Cím / hangnem / terjedelem / fotók / szöveg módosítható, változatok külön
menthetők. Nyers beszélgetés és jóváhagyott fejezet mindig külön; az AI nem
írja felül az eredeti emléket.

### Idővonal

Függőleges arany vonal, események fotókkal/dátumokkal, kategóriaszínek
(gyermekkor világoskék, iskola sárga, munka szürke, szerelem bordó, család
zöld, utazás türkiz, fordulópont arany, veszteség tompa lila), évek/évtizedek
szerint nagyítható, bizonytalan dátum szaggatott, feltáratlan időszak
kérdőjel.

### Szereplők

Digitális fényképes emlékkártya adatlap (portré, becenév, rokoni kapcsolat,
megismerkedés, közös emlékek, fotók, történetek), kártyás / családfa /
kapcsolati háló nézet, AI-felismerés jóváhagyásra vár.

### Emlékek

Digitális emlékdoboz, típusonként vizuális forma (fotó polaroid, videó
filmszalag, hang hanghullám, levél boríték, dokumentum papírlap, képeslap
vintage, újságkivágás, történet könyvlap, recept kézzel írt kártya), keresés
dátum / hely / személy / címke / tartalom szerint.

### FateMap

Interaktív térkép: születési hely, lakóhelyek, iskolák, munkahelyek,
utazások; helyre kattintva történetek/fotók; pontos hely opcionális.

### FateBoard

Valósághű parafatábla, rajzszöggel rögzített papírlapok/képeslapok,
emberközeli reakciók (Meghatott, Átérzem, Mosolyt csalt az arcomra,
Emlékeztet valamire, Köszönöm, hogy elmesélted), nincs követőszám /
népszerűségi verseny, publikálás előtt előnézet az eltávolított személyes
adatokkal, az anonimizálás nem garantál beazonosíthatatlanságot, végső
jóváhagyás kell.

### FateFamily

Interaktív életfa központi elem, portrék az ágakon, több generáció, egy
eseményhez több családtag története külön füleken, eltérő nézőpontok nem
olvadnak össze.

### FateLegacy (Örökségem)

Személyes levelek, videóüzenetek, életbölcsességek, családi receptek,
hangüzenetek; elegáns zárt emlék láda; örökösök/jogosultságok külön
beállítás.

### Könyvnyomtatás (FatePrint)

Élő előnézet, borító / kötés / szín / felirat / méret / papír / fotók /
ajánlás, export PDF/EPUB/DOCX, nyomdai PDF kifutóval és margóval.

### Statisztikák (FateInsights)

Visszafogott infografika (emlékek, fejezetek, könyvoldalak, személyek,
hanganyag hossza), kevésbé lefedett életszakaszok jelzése.

### Beállítások és adatvédelem

Profil, megjelenés (téma, betűméret), FateAI karakter/hangnem, hang,
értesítések, adatvédelem, családi hozzáférés, biztonság (PIN, biometria,
2FA), mentés, exportálás, fiók törlése. Minden emlék mellett ikon: privát /
családdal megosztott / nyilvános. Teljes archívum szabványos exportja.

### Témák

- **Classic** – pergamen, erdőzöld, arany
- **Midnight** – sötétzöld, grafit, arany
- **Sepia** – antik könyv, meleg barna
- **Modern** – fehér, minimalista
- **Accessibility** – magas kontraszt, nagy betűk

### UI rendszer

Kártya lekerekítés 20px, gomb 14px, elsődleges gombmagasság 52px, min.
érintési felület 48×48px, Lucide ikonok, 8px térközrendszer, animáció
200–350ms, normál szöveg 16px, nagybetűs mód 20–24px, könyvolvasó
betűméret állítható, lágy természetes árnyékok, finom papír/vászon/fa/parafa
textúrák, betöltőanimáció lapozódó könyv, sikeres mentés arany pipa, üres
állapot illusztráció + segítő szöveg, hibaüzenet közérthető.

Asztali/web: három oszlop (bal állandó navigáció, közép aktív modul, jobb
opcionális infópanel emlékekkel/szereplőkkel/AI-javaslatokkal). Mobil, tablet
és web ugyanaz az arculat.

---

## Megvalósítási állapot (2026-12-14)

### Elkészült

- Színpaletta és tipográfia cseréje az egész appon (CSS változók +
  Tailwind színleképezés), a sötét slate + élénk Metro-csempék helyett
  Modern Heritage arculat.
- SVG logó (nyitott könyv + életfa) komponensként: fejléc, auth képernyő,
  splash, favicon.
- Indítóképernyő (splash) és 4 lépéses, kihagyható onboarding első
  indításkor (`localStorage` jelző: `fatebook_onboarding_done`).
- FateHome: napszak + név szerinti üdvözlés, a terv színeivel készült
  csempék (FateAI, Mesélj, Könyvem, Mai kérdés levél formában, Idővonal,
  Szereplők, Emlékek, FateFamily, FateBoard, Örökségem, Könyvnyomtatás,
  Beállítások), valós adatokból számolt statisztikai panel.
- Alsó navigáció a terv szerint: Kezdőlap – Idővonal – Mesélj (középen
  arany kör) – Könyvem – Profil.
- Csevegő: felhasználó mélyzöld, AI pergamen buborék; a hat karakter színe,
  jelmondata és monogram-medálja; eszközsor (mikrofon, kamera, gemkapocs,
  könyv, csillag, óra, továbbiak); „Új emléket fedeztünk fel” kártya
  Megtekintés / Pontosítás gombokkal.
- Könyvolvasó Lora betűvel, iniciáléval, szalag könyvjelzővel, oldalszámmal;
  idővonal függőleges arany vonallal (fejezetekből és szereplőkből);
  FateBoard parafa arculattal és emberközeli reakciófeliratokkal; Mesélj
  sötétzöld háttérrel, arany mikrofonnal és hanghullámokkal.
- Örökségem (FateLegacy) egyszerű működő alapváltozat: levelek és
  életbölcsességek írása, listázása, törlése, `localStorage`-ban
  (`fatebook_legacy`) tárolva, címzett és típus megadásával.
- Beállítások nézet: témaválasztó (Classic / Midnight / Sepia / Modern /
  Accessibility, CSS változókkal, `fatebook_theme` kulcsban mentve),
  betűméret-állítás, adatvédelmi tájékoztatás, teljes archívum exportja
  JSON-ban, kijelentkezés.
- UI rendszer: 20px kártya-, 14px gomblekerekítés, 52px elsődleges gomb,
  min. 48px érintési felület, 16px alapszöveg, reszponzív elrendezés.

### Hátra maradt (tudatosan, nem félkész álfunkcióként)

- **FateMap** interaktív térkép – nincs térképadat/modul; helyek jelenleg a
  FateMemory szereplő/hely entitásai között érhetők el.
- **FateInsights** külön statisztika-modul – a kezdőképernyő statisztikai
  panelje és az admin felület fedi le részben; életszakasz-lefedettségi
  infografika még nincs.
- FateLegacy videó-/hangüzenetek, örökösök és jogosultságkezelés – csak
  szöveges levél/bölcsesség alapváltozat készült.
- Könyvnyomtatás élő előnézet és valódi PDF/EPUB/DOCX export – a meglévő
  nyomtatási varázsló arculata frissült, a tényleges fájlgenerálás hátra van.
- Asztali három oszlopos elrendezés jobb oldali infópanellel – jelenleg
  felső navigáció + középső modul van.
- Karakterportrék festményszerű képekkel – monogram-medál helyettesíti.
- Biztonsági beállítások (PIN, biometria, 2FA), családi hozzáférés-kezelés,
  emlékenkénti láthatósági ikonok – adatvédelmi tájékoztatás van, tényleges
  jogosultságrendszer nincs (az app továbbra is böngészőben, localStorage-ban
  tárol).
