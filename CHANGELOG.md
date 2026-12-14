# FateBook – változásnapló

## 2026-12-14 – „Modern Heritage” dizájnterv alkalmazása

A felhasználó által feltöltött dizájnterv (`FateBook_diz_jnterv.pdf`) alapján
az app teljes arculata és szerkezete átalakult, a meglévő funkciók és adatok
megtartásával. A terv strukturált leírása és megvalósítási állapota:
[docs/dizajnterv.md](docs/dizajnterv.md).

### Arculat

- Új színpaletta mindenhol: antik pergamen háttér, mély erdőzöld navigáció,
  antik arany kiemelések, elefántcsont kártyák, grafit szöveg, dióbarna,
  zsályazöld, bordó és palakék kiegészítők. A sötét slate + élénk
  Metro-csempék megszűntek.
- Új tipográfia latin-ext készlettel: Cormorant Garamond (logó), Playfair
  Display (címsorok), Lora (könyvszöveg), Inter (kezelőfelület), Caveat
  (kézzel írt emlékek).
- SVG logó: nyitott könyv, lapjaiból életfa nő ki – fejlécben, belépési
  képernyőn, indítóképernyőn és faviconként.
- UI rendszer: 20px kártya-, 14px gomblekerekítés, 52px elsődleges gomb,
  min. 48px érintési felület, 16px alapszöveg, finom papírtextúra.

### Új képernyők és funkciók

- Indítóképernyő (splash): mélyzöld háttér, arany logó, porszemcsék,
  arany betöltősáv.
- 4 lépéses, kihagyható onboarding első indításkor
  (`fatebook_onboarding_done`).
- FateHome kezdőképernyő: napszak + név szerinti üdvözlés, a terv színeivel
  készült csempék, levél/boríték formájú Mai kérdés válaszlehetőségekkel,
  valós adatokból számolt statisztikai panel.
- Alsó navigáció: Kezdőlap – Idővonal – Mesélj (középen arany kör) –
  Könyvem – Profil.
- Idővonal nézet függőleges arany vonallal, kategóriaszínekkel,
  bizonytalan dátumok szaggatott keretével és feltáratlan évtizedek
  jelzésével.
- Örökségem (FateLegacy) alapváltozat: levelek, életbölcsességek és
  családi receptek zárt emlék ládában, `localStorage`-ban tárolva.
- Beállítások nézet: témaválasztó (Classic / Midnight / Sepia / Modern /
  Accessibility), betűméret-állítás, adatvédelmi tájékoztatás, teljes
  archívum exportja JSON-ban.

### Meglévő modulok igazítása

- FateAI csevegő: felhasználó mélyzöld, AI pergamen buborék; a hat karakter
  saját színe, jelmondata és monogram-medálja; eszközsor (kamera,
  gemkapocs, mikrofon, könyv, óra, továbbiak), fontos emlék csillagozása,
  „Új emléket fedeztünk fel” kártya.
- Mesélj: sötétzöld háttér, nagy arany mikrofon körkörös hanghullámokkal.
- Könyvolvasó: Lora betű, díszes iniciálé, szalag könyvjelző.
- Fejezetkészítés: 4 stíluskártya (Életrajz, Napló, Humoros memoár,
  Irodalmi) a legördülő helyett.
- FateBoard: emberközeli reakciófeliratok (Meghatott, Átérzem, Mosolyt
  csalt az arcomra, Emlékeztet valamire, Köszönöm, hogy elmesélted).
- Belépési képernyő: logó, mélyzöld háttér, egyértelmű adatvédelmi ígéret
  (az emlékek alapértelmezetten privátak).
- Sikeres művelet visszajelzése arany pipával.

### Hátra maradt

FateMap térkép, FateInsights külön statisztika-modul, FateLegacy
videó-/hangüzenetek és örökös-jogosultságok, valódi PDF/EPUB/DOCX export,
asztali három oszlopos elrendezés jobb oldali infópanellel,
karakterportré-képek, biztonsági beállítások (PIN/biometria/2FA).
Részletek: [docs/dizajnterv.md](docs/dizajnterv.md).
