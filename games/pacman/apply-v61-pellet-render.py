from pathlib import Path

path = Path("games/pacman/src/game/pacman-engine/game/render/render.ts")
source = path.read_text(encoding="utf-8")
old = """  context.arc(
    game.toPixelPos(column.col - 1) + PACMAN_RADIUS,
    game.toPixelPos(dotPosY - 1) + PACMAN_RADIUS,
    pillSize,
    0 * Math.PI,
    2 * Math.PI
  );
  context.moveTo(game.toPixelPos(column.col - 1), game.toPixelPos(dotPosY - 1));"""
new = """  const centerX = game.toPixelPos(column.col - 1) + PACMAN_RADIUS;
  const centerY = game.toPixelPos(dotPosY - 1) + PACMAN_RADIUS;
  // Canvas arc() connects to the current subpath. Start exactly at the
  // circle's first point so adjacent pellets never become diagonal strokes.
  context.moveTo(centerX + pillSize, centerY);
  context.arc(centerX, centerY, pillSize, 0, 2 * Math.PI);"""
if old in source:
    source = source.replace(old, new, 1)
elif new not in source:
    raise SystemExit("Pac-Man pellet renderer anchor missing; refusing ambiguous patch")
path.write_text(source, encoding="utf-8")
print("V61 independent pellet subpaths applied")
