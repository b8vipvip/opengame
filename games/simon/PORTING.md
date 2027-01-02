# Simon / Follow Me — porting status

## Upstream

- Repository: `gamedolphin/follow_me_JavaScript_simon_clone`
- Pinned commit: `a2a2c22c2b1354672c181dc2e03bc8f87da5079c`
- Original implementation: Phaser 2, four quadrant buttons, original sprite atlas and sound sprite, sequence recall, 900ms initial computer delay reduced by 50ms per completed round to a 500ms floor, score increment after each complete sequence.
- Original image/audio assets remain unchanged under `upstream/assets/` (spriteset.png/jsona, sfx.mp3/ogg/wav/m4a, title/box/glow/music frames).

## Implemented adapter

- `adapter/SimonEngine.mjs`: deterministic testable sequence state machine with computer/player phases, per-box flash schedule, original delay progression, score, failure state and sound toggle.
- `adapter/SimonCanvasAdapter.mjs`: responsive Canvas drawing uses exact source rectangles from original `spriteset.jsona`; touch hit-testing targets the four original boxes.
- Keep original sound file and marker mapping when wiring Taro audio; do not replace the original sprites/audio with generated assets.

## Tests

Run `node --test games/simon/tests/*.test.mjs`.

Eight tests cover first sequence, timing, computer-to-player transition, correct sequence progression, wrong input, partial sequence, speed floor, sound toggle, original atlas frame coordinates and phone hit-testing.

## Acceptance

Engine and original-atlas Canvas adapter are developed; eight tests pass. Taro/OpenCard wiring, original audio playback, 375×667/375×812 previews, CLI `verify --full`, platform precheck and Android Douyin real-device acceptance remain pending. Creator-center quota is still 5/5; no project is created.
