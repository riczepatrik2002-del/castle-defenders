# Várvédők / Castle Defenders – tower defense (HTML5)

Mobilra (álló nézet) készült tower defense játék, sima HTML + CSS + JavaScript, külső könyvtár nélkül.
Megnyitás: `index.html` böngészőben. A grafika teljesen kódból rajzolt (canvas + inline SVG), nincs képfájl.

A mobile-first (portrait) tower defense game in plain HTML/CSS/JS, no libraries.
All graphics are drawn in code (canvas + inline SVG); there are no image files except the app icons.

## Hol van a dizájn? / Where is the design?

| Fájl | Tartalom |
|---|---|
| `index.html` | A teljes felület (menü, térkép, beállítások, panelek, ablakok) HTML-je és **az összes CSS** a `<style>` blokkban. Színek a `:root` változókban (`--bg`, `--gold`, …). |
| `js/render.js` | **A pálya rajzolása** canvasra: talaj és világok színei (`THEMES`), út, fák, sziklák, vár, **tornyok** (`drawTower`), **ellenségek** (`drawEnemy`), katonák, lövedékek, effektek. |
| `js/fx.js` | Részecskék, időjárás (hó, homok, levelek), lobogó zászló. |
| `js/worldmap.js` | A pályaválasztó **térkép** rajza (SVG) és a pályakártya. |
| `js/powers.js` | Varázslatgombok, hős rajza, skill tree és kovácsműhely képernyő. |
| `js/data.js` | Tornyok, ellenségek, varázslatok adatai, toronyikonok (`TICON`), varázslatikonok (`SPICON`). |
| `assets/` | Címer (`emblem.svg`) és app-ikonok. |

## Játéklogika (dizájnhoz nem kell módosítani) / Game logic

- `js/game.js` – játékmenet, panelek, gombok · `js/levels.js` – pályák · `js/map.js` – utak felépítése
- `js/save.js`, `js/cloud.js` – mentés (a felhőmentés csak a Claude oldalon működik, máshol magától kikapcsol)
- `js/audio.js` – hangok és zene (kódból generálva) · `js/tutorial.js` – oktató rész
- `js/i18n.js`, `js/lang/*.js` – 14 nyelv szövegei

## Fontos a dizájn cseréjénél / Notes for a redesign

- A logikai fájlok elem-azonosítóira (`id="..."`) a kód hivatkozik: ezeket érdemes megtartani.
- A canvas rácsban dolgozik: 1 mező = `T` pixel, a koordináták mezőben értendők.
- Element ids in `index.html` are used by the code – keep them. The board is a grid; `T` = tile size in px.
