# Grandmaster Chess Trainer — Phase 1 Foundation

A mobile-first, local-first chess study web app built around five original PGN collections.

## Included in this build
- Dark-first responsive dashboard with light/dark toggle.
- Five grandmaster collections and verified PGN game counts.
- Searchable, filterable game library with pagination.
- Per-game PGN inspection and copy action.
- Original PGN files preserved in `data/pgn/`.
- Compact per-player indexes and a combined game index.
- No backend, account, cloud database, or build step required.

## Verified collection
| Grandmaster | Games |
|---|---:|
| Magnus Carlsen | 7,818 |
| Bobby Fischer | 827 |
| Garry Kasparov | 2,128 |
| Hikaru Nakamura | 10,220 |
| Mikhail Tal | 2,431 |
| **Total** | **23,424** |

Counts are based on `[Event "..."]` game headers in the supplied files. This phase indexes PGN metadata; legal move-by-move validation will be added with the chess rules library in a later step.

## Run locally
Do not open `index.html` as a `file://` URL because browsers may block JSON/PGN fetches. From this folder run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages
1. Create a repository named `Grandmaster-Chess-Trainer`.
2. Upload the contents of this folder (not the parent folder).
3. In Settings → Pages, choose Deploy from a branch, `main`, `/ (root)`.
4. Open the published Pages URL.

## Project structure
- `data/pgn/` — original source PGN files.
- `data/indexes/games.json` — combined searchable metadata index.
- `data/indexes/*.json` — per-grandmaster metadata indexes.
- `data/manifest.json` — collection manifest.
- `assets/` — frontend styles and scripts.
- `docs/ROADMAP.md` — phased development plan.

## Next
Phase 2 adds chess.js-based legal move parsing, interactive board replay, move navigation, FEN support, and game position bookmarks.
