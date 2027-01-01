# Upstream Pac-Man Canvas engine

- Repository: https://github.com/platzhersh/pacman-canvas-next
- Upstream commit imported: `d07d04dd9e47a26217b0e170b59ef63b4d159326`
- Upstream package: `@platzh1rsch/pacman-canvas`
- Package version: `0.0.6`
- Core engine files retained: `game/Game.ts`, `figures/Pacman.ts`, `figures/ghosts/*`, `game/map/*`, `game/render/*`.
- Original sprites, fruit SVGs, fonts, sounds and source maps are retained under `assets/`.
- Platform-only changes are isolated to canvas image creation, window keyboard listener guards, and loop teardown; game movement, maze data, ghost AI, collisions, scoring and level logic remain upstream.