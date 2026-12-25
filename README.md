# Mici Színező

[![Licenc: MIT](https://img.shields.io/badge/licenc-MIT-ff4f9e.svg)](LICENSE)
[![Készült Claude Code-dal](https://img.shields.io/badge/k%C3%A9sz%C3%BClt-Claude%20Code--dal-8a4fff.svg)](https://claude.com/claude-code)
![Platform: iPad és böngésző](https://img.shields.io/badge/platform-iPad%20%7C%20b%C3%B6ng%C3%A9sz%C5%91-2f5bea.svg)

Egyszerű, ingyenes színező és rajzoló app gyerekeknek, elsősorban iPadre. Eredetileg egy kislánynak készült, de bárki szabadon használhatja, továbbfejlesztheti és megoszthatja.

> **In English:** Mici Színező is a free, simple coloring and drawing app for children, made mainly for iPad. It has ready-made pictures, several brushes, glitter and rainbow colors, and soft music box tunes. It runs in the browser, can be added to the home screen and works offline, with no ads, purchases or tracking. The interface is in Hungarian. Code, drawings, icons and music are available under the [MIT License](LICENSE).

**Kipróbálás:** <https://bokrif.github.io/Mici-szinezo/>

## Tartalom

- [Funkciók](#funkciók)
- [Telepítés iPadre](#telepítés-ipadre)
- [Adatvédelem](#adatvédelem)
- [Saját példány készítése](#saját-példány-készítése)
- [Fejlesztés](#fejlesztés)
- [Közreműködés](#közreműködés)
- [Készítés](#készítés)
- [Licenc](#licenc)

## Funkciók

- **18 kiszínezhető kép**: cica, egyszarvú, pillangó, virág, szivárvány, kastély, torta, maci, fagyi, katica, halacska, házikó, valamint **6 karácsonyi kép**: karácsonyfa, hóember, Mikulás, rénszarvas, mézeskalács-ház és karácsonyi zokni. Van **üres lap** is szabad rajzoláshoz.
- **7 eszköz**: filc, zsírkréta, ecset, spray, matrica (csillag, szív, virág), festékes vödör (egy koppintással kitölt egy részt) és radír.
- **4 vonalvastagság**. Apple Pencillel a nyomásra is vastagodik a vonal.
- **25 szín**: 17 sima szín, **szivárvány**, 6 **csillámos** (arany, ezüst, rózsaszín, lila, kék, türkiz) és **szivárvány-csillám**. A csillámos színeken apró csillagok csillognak.
- A színezés nem megy rá a fekete vonalakra, és a radír sem törli le őket.
- **Visszavonás** (az utolsó 10 lépés), **törlés** megerősítéssel, és **mentés a Fotókba**.
- A félbehagyott rajzokat magától megjegyzi. A kezdőképernyőn látszik, melyik képpel hol tart a gyerek.
- **Halk zenedoboz-zene** szól rajzolás közben: egy saját dallam, valamint a *Csendes éj* és a *Csengő (Jingle Bells)*, amelyek közkincsek. A hang gomb (♪) a kezdőképernyő jobb felső sarkában és a rajzoló képernyő felső sávjában kapcsolja ki és be. Az app megjegyzi a választást.
- Telepítés után **internet nélkül** is működik.
- Nincs benne reklám, vásárlás, regisztráció vagy külső link.

## Telepítés iPadre

Ez egy telepíthető webapp (PWA), ezért nem kell hozzá App Store, Mac vagy fejlesztői fiók.

1. Az iPaden nyisd meg Safariban: <https://bokrif.github.io/Mici-szinezo/>
2. Koppints a **Megosztás** gombra (négyzet felfelé mutató nyíllal), majd válaszd a **Főképernyőhöz adás** pontot.
3. A főképernyőn megjelenik a **Mici Színező** ikon. Innen indítva teljes képernyőn fut, böngészősáv nélkül.

A böngészők csak az első koppintás után engednek hangot lejátszani, ezért a zene az első érintésre indul. Az újabb iPadeken (iOS 17-től) a zene akkor is szól, ha az iPad némításra van állítva, ezért kikapcsolni az appon belüli ♪ gombbal lehet. Ha nem szól a zene, nézd meg, hogy fel van-e hangosítva az iPad, és hogy a ♪ gomb be van-e kapcsolva. Régebbi iPadeken a némítás a zenét is elnémítja.

Tipp: kisgyereknek érdemes bekapcsolni az iPadben az **Irányított hozzáférést** (Beállítások → Kisegítő lehetőségek → Irányított hozzáférés). Így nem tud véletlenül kilépni az appból.

Más eszközökön (Android tablet, számítógép) is működik egy modern böngészőben.

## Adatvédelem

Maga az app semmilyen adatot nem gyűjt és nem küld el. Nincs benne analitika, követés vagy hirdetés.

- **Az eszközön marad:** a rajzok a böngésző saját tárhelyén (IndexedDB), valamint az, hogy a zene be vagy ki van-e kapcsolva (localStorage). A rajz csak akkor hagyja el az eszközt, ha te magad mented el vagy osztod meg.
- **A tárhely:** az oldalt a GitHub Pages szolgálja ki. A GitHub a látogatók IP-címét biztonsági okból naplózza, ahogy azt a [GitHub Pages leírása](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) és a [GitHub adatvédelmi nyilatkozata](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) ismerteti. Ezekhez az adatokhoz az app készítője nem fér hozzá. Ha saját példányt teszel közzé máshol, ott az adott tárhely szabályai érvényesek.

## Saját példány készítése

Ha saját változatot szeretnél (például más képekkel vagy a saját gyereked nevével):

1. Készíts egy **forkot** a repóról (jobb felső sarok, **Fork** gomb).
2. A saját repódban a **Settings → Pages** oldalon a *Source* legyen **GitHub Actions**.
3. Az **Actions** fülön futtasd le a „Közzététel GitHub Pages-en” folyamatot (**Run workflow**). Ezután minden `main` ágra kerülő változás magától frissül.
4. Az app ezen a címen lesz elérhető: `https://<felhasználóneved>.github.io/<repó-neve>/`

Az app tisztán statikus fájlokból áll, így bármilyen más tárhelyre is feltölthető (például Netlify vagy Cloudflare Pages). Nem kell hozzá build lépés.

## Fejlesztés

Nincsenek függőségek és nincs build lépés: sima HTML, CSS és JavaScript. Helyi kipróbáláshoz indíts egy egyszerű webszervert a repó mappájában:

```bash
python3 -m http.server 8000
```

Utána nyisd meg a böngészőben a `http://localhost:8000` címet.

### Felépítés

| Fájl | Mire való |
| --- | --- |
| `index.html` | az oldal váza |
| `styles.css` | a megjelenés (fekvő és álló iPadre is) |
| `app.js` | a rajzolás, ecsetek, kitöltés, mentés |
| `drawings.js` | a kiszínezhető képek (SVG vonalrajzok) |
| `music.js` | a háttérzene (Web Audio API, hangfájlok nélkül) |
| `sw.js`, `manifest.webmanifest`, `icons/` | telepítés és offline működés |
| `.github/workflows/pages.yml` | automatikus közzététel GitHub Pages-en |

### Új kép hozzáadása

A `drawings.js` végén lévő `window.DRAWINGS` listába kell felvenni egy új elemet egy 800×600-as SVG rajzzal. A fehér kitöltésű alakzatok eltakarják a mögöttük lévő vonalakat, így egymást fedő formák is rajzolhatók. Új kép vagy egyéb változás után a `sw.js` elején érdemes megemelni a `CACHE` verziószámát, hogy a már telepített appok is frissüljenek.

## Közreműködés

Hibajelentést, ötletet és új rajzot is szívesen fogadunk:

- **Hibát találtál vagy ötleted van?** Nyiss egy [issue-t](https://github.com/bokrif/Mici-szinezo/issues), és írd le, mi történt, milyen eszközön és böngészőben.
- **Javítanál vagy bővítenél?** Készíts forkot, dolgozz egy külön ágon, majd nyiss pull requestet. Írd le röviden, mit változtattál, és hogy hol próbáltad ki.
- Kérjük, hogy a hozzájárulások gyerekbarátok maradjanak: reklám, követés és külső linkek nélkül.

A beküldött hozzájárulások ugyanazon MIT licenc alatt kerülnek a projektbe.

## Készítés

Ez a projekt az Anthropic AI-alapú kódolási asszisztense, a [Claude Code](https://claude.com/claude-code) segítségével készült. A kódot, a vonalrajzokat, az ikonokat és a saját zenedoboz-dallamot is a Claude Code készítette.

## Licenc

A projekt az [MIT licenc](LICENSE) alatt érhető el. Ez a kódra és a benne lévő rajzokra, ikonokra és zenére is vonatkozik.

A zenéből a *Csendes éj* (Franz Xaver Gruber, 1818) és a *Csengő (Jingle Bells)* (James Lord Pierpont, 1857) dallama közkincs, ezeket bárki szabadon használhatja. Az MIT licenc a saját dallamra és a zenét megszólaltató kódra (`music.js`) vonatkozik.

Röviden: szabadon használhatod, másolhatod, módosíthatod, terjesztheted, akár üzleti célra is. Az egyetlen feltétel, hogy a szerzői jogi megjegyzést és a licenc szövegét meg kell tartanod a másolatokban. A szoftver „úgy, ahogy van” érhető el, mindenféle garancia nélkül. A licenc pontos, jogilag irányadó szövege a [LICENSE](LICENSE) fájlban olvasható (angolul).

A tartalom nagy része mesterséges intelligenciával készült, és országonként eltérhet, hogy az ilyen tartalmat mennyire védi szerzői jog. A licenc annyiban érvényes, amennyiben a tartalom szerzői jogi védelem alatt áll.

© 2026 bokrif
