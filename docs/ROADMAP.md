# Development roadmap

## Phase 1 — Foundation (current: v0.1.0)
- [x] Inspect supplied PGN archive and verify five source files.
- [x] Preserve all original PGN files.
- [x] Build collection manifest and searchable metadata indexes.
- [x] Responsive dashboard and five GM collection cards.
- [x] Game library search, filters, pagination and PGN inspection.
- [x] Dark/light theme toggle.
- [ ] Validate every movetext with a chess rules parser (next validation task).

## Phase 2 — Board and game replay
- [ ] Integrate chess.js and a board UI.
- [ ] Replay games move by move.
- [ ] Navigate previous/next move and jump to start/end.
- [ ] Board orientation, legal move display and FEN export.
- [ ] Bookmark positions.

## Phase 3 — Opening Explorer
- [ ] Classify opening positions and ECO metadata.
- [ ] Build a move tree with frequency and result statistics.
- [ ] Compare opening choices across all five grandmasters.

## Phase 4 — Repertoire
- [ ] GM repertoire generated from actual games.
- [ ] Personal White and Black repertoire editor.
- [ ] Variation notes, repertoire drill and spaced repetition.

## Phase 5 — Training Center
- [ ] Import a standard tactical puzzle database.
- [ ] Extract candidate positions from GM games.
- [ ] Verify puzzle uniqueness and solutions with an engine.
- [ ] Guess-the-move training and endgame practice.

## Phase 6 — Stockfish
- [ ] Integrate Stockfish WebAssembly.
- [ ] Position evaluation and candidate lines.
- [ ] Mistake classification and game review.

## Phase 7 — Progress and release
- [ ] Local progress tracking and training history.
- [ ] JSON/PGN backup and restore.
- [ ] Performance, accessibility and mobile QA.
- [ ] GitHub Pages release.
