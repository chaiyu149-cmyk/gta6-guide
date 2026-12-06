# GTA VI Guide

An unofficial, fan-made GTA 6 guide and wiki — interactive map, vehicle and weapon databases, cheat codes, collectibles, walkthrough and news. Built for players, not affiliated with Rockstar Games or Take-Two Interactive.

## What's here

This is a **static site**. No build step, no framework, no server-side code. Every page is plain HTML that loads data from `data/*.js` and styles/scripts from `assets/`.

| Area | Pages |
|---|---|
| Home & guides | `index.html`, `walkthrough.html`, `money.html`, `trophies.html`, `news.html` |
| Interactive map | `map.html` — Leaflet viewer with 3,756 locations, spawn heatmaps and category filters |
| Databases | `garage.html`, `vehicle.html`, `category.html`, `weapons.html`, `animals.html`, `compare.html` |
| Collectibles & secrets | `secrets.html`, `mission.html` |
| Cheats | `cheats.html` |
| Legal | `privacy.html`, `terms.html`, `credits.html`, `contact.html` |

## Run locally

Open the site with any static file server (a real server is recommended — the map tiles and deep links behave better over HTTP than `file://`):

```bash
# Python 3
python -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000/index.html`.

## Project layout

```
*.html              page templates (22 published pages)
assets/
  pages.css         shared stylesheet
  page-shell.js     shared header/footer injection
  search.js         site-wide search (lazily loads search-index.js)
  search-index.js   generated search index — rebuild with: node _build_search_index.js
  compare.js        vehicle comparison modal
  icons/            map + category icons
  map1024/          local map tiles (CC BY 4.0, see credits.html)
  heat-cards-mg/    vehicle spawn heatmap cards
  veh-full/, vehicles/, weapons/, missions/, ...   artwork and screenshots
data/               JavaScript data files (places, vehicles, weapons, missions, etc.)
vendor/             local Leaflet 1.9.4 (CSS + JS)
robots.txt
sitemap.xml
```

## Data & attribution

Map tiles, icons, fonts and libraries come from community projects and open-source libraries. Full licensing details are on the **[Credits & Sources](credits.html)** page. In short:

- **Map tiles** — gtadb.org and contributors, CC BY 4.0 (packed into 1024px local tiles; images unmodified)
- **Icons** — Phosphor (MIT), Material Symbols (Apache 2.0), game-icons.net (CC BY 3.0), plus in-house icons
- **Map software** — Leaflet 1.9.4 (BSD 2-Clause)
- **Fonts** — Anton & Chakra Petch via Google Fonts (SIL OFL 1.1)
- **Game content** — GTA VI and all related marks belong to Rockstar Games / Take-Two Interactive

Descriptions are written in our own words. Coordinates were checked against in-game screenshots.

## Development scripts

One-off data builders, debug scripts, downloaded reference dumps and backups are kept locally with an underscore prefix (`_*.js`, `_*`) and are excluded from the repository via `.gitignore`. `node _build_search_index.js` regenerates `assets/search-index.js` from the vehicle datasets when vehicle data changes.

## License

The site's original source code is released under the MIT License — see [LICENSE](LICENSE). Third-party assets (map tiles, icons, fonts, artwork, game imagery) are **not** covered by that license; they remain under their respective licenses listed in [credits.html](credits.html). See the disclaimer at the bottom of LICENSE.

## Disclaimer

This is an unofficial fan project. It is not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two Interactive. GTA, Grand Theft Auto and all related marks are trademarks of their respective owners.
