# Minesweeper 2.0 — porting status

## Upstream source

- Repository: `bocaletto-luca/Mine-Sweeper`
- Pinned commit: `ca25a4f64a9a57ddd6a5676f76f22866d634f14a`
- Original game: 9×9/10 mines, 16×16/40 mines, 30×16/99 mines; reveal, adjacent counts, flood-fill, flagging, win/loss, elapsed timer, per-difficulty best time.
- Original source is archived intact under `upstream/`.

## Implemented adapter

- `adapter/MinesweeperEngine.mjs`: platform-neutral state engine. Uses the original difficulty presets and rules; first tap is guaranteed safe to avoid an immediate random loss on touch screens. Flood fill uses an iterative queue to avoid recursion depth problems. No DOM/localStorage dependency.
- `adapter/MinesweeperCanvasAdapter.mjs`: responsive canvas layout, draw, and pointer hit-testing. Hard mode scales to narrow phones without horizontal overflow.
- The UI should map tap to `reveal(x,y)` and long-press to `toggleFlag(x,y)`. Persist `bestTimes` through the host's supported storage adapter, not direct browser `localStorage`.

## Automated tests

Run: `node --test games/minesweeper/tests/*.test.mjs`.

Coverage: difficulty/mine totals, first-tap safety, timer, flag toggle, flagged-cell protection, flood-fill, win/loss, reset, invalid coordinates, responsive layout, pointer mapping, and renderer calls.

## Acceptance status

<badge>Implementation developed; platform integration pending</badge>

The engine and renderer are developed and unit-tested. Taro/OpenCard page wiring, two viewport previews, CLI `verify --full`, platform precheck, and Android Douyin real-device acceptance are not yet complete. No Douyin project was created because creator-center quota remains 5/5.
