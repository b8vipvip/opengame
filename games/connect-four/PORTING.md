# Connect Four — porting status

## Upstream

- Repository: `kenrick95/c4`
- Pinned commit: `a572b2af70bd8e0ef4568a6fc688dde2a2d8d131`
- Original core is TypeScript, 6 rows × 7 columns, gravity-based drop, red/blue pieces, horizontal/vertical/diagonal four-in-a-row, draw detection, and a depth-4 minimax AI with alpha-beta pruning.
- Upstream source remains archived intact under `upstream/`; its MIT license is retained.

## Implemented adapter

- `adapter/ConnectFourEngine.mjs`: platform-neutral board/game state and depth-4 minimax/alpha-beta AI, retaining original board dimensions, red/blue turn order, and chain-scoring heuristic.
- `adapter/ConnectFourCanvasAdapter.mjs`: responsive board renderer and touch-to-column mapping. At 375px viewport the board fits without horizontal overflow.
- UI should call `drop(column)` on a tap; the next player/AI response should only execute when `status === 'playing'`.

## Tests

Run `node --test games/connect-four/tests/*.test.mjs`.

Nine tests cover board size, gravity, invalid/full/terminal moves, horizontal/vertical/diagonal wins, reset, AI immediate win, AI block, responsive layout, and column hit testing.

## Acceptance

Engine and Canvas adapter are developed; nine tests pass. Taro/OpenCard UI wiring, AI response scheduling in page lifecycle, 375×667/375×812 preview, CLI `verify --full`, platform precheck, and Android Douyin real-device acceptance remain pending. No new Douyin project is created while creator-center quota is 5/5.
