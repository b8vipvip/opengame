import test from 'node:test';
import assert from 'node:assert/strict';
import { MinesweeperEngine, DIFFICULTIES } from '../adapter/MinesweeperEngine.mjs';

function seededRandom(seed = 123456789) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test('keeps upstream difficulty presets and exact mine totals', () => {
  for (const [difficulty, config] of Object.entries(DIFFICULTIES)) {
    const game = new MinesweeperEngine({ difficulty, random: seededRandom() });
    assert.equal(game.snapshot().width, config.width);
    assert.equal(game.snapshot().height, config.height);
    game.reveal(0, 0, 1000);
    const mines = game.board.flat().filter(cell => cell.hasMine).length;
    assert.equal(mines, config.mines);
  }
});

test('first reveal is safe and starts the timer only on first reveal', () => {
  const game = new MinesweeperEngine({ random: () => 0.5 });
  assert.equal(game.status, 'ready');
  assert.equal(game.tick(5000), 0);
  assert.equal(game.reveal(4, 4, 10000), true);
  assert.equal(game.board[4][4].hasMine, false);
  assert.equal(game.status, 'running');
  assert.equal(game.tick(13500), 3);
});

test('flags toggle without revealing and update remaining mine count', () => {
  const game = new MinesweeperEngine({ random: seededRandom() });
  assert.equal(game.toggleFlag(2, 3), true);
  assert.equal(game.snapshot().remainingMines, 9);
  assert.equal(game.board[3][2].isRevealed, false);
  assert.equal(game.toggleFlag(2, 3), true);
  assert.equal(game.snapshot().remainingMines, 10);
});

test('revealing a flagged cell is ignored', () => {
  const game = new MinesweeperEngine({ random: seededRandom() });
  game.toggleFlag(1, 1);
  assert.equal(game.reveal(1, 1, 1000), false);
  assert.equal(game.status, 'ready');
});

test('zero cells cascade with iterative flood fill and do not recurse', () => {
  const game = new MinesweeperEngine({ random: () => 0 });
  game.reveal(8, 8, 1000);
  assert.ok(game.revealedSafeCells > 1);
  assert.ok(game.revealedSafeCells <= 71);
});

test('game ends in loss on a mine and reveals every mine', () => {
  const game = new MinesweeperEngine({ random: seededRandom(42) });
  game.reveal(4, 4, 1000);
  const mine = game.board.flat().find(cell => cell.hasMine);
  assert.ok(mine);
  game.reveal(mine.x, mine.y, 2000);
  assert.equal(game.status, 'lost');
  assert.equal(game.board.flat().filter(cell => cell.hasMine && cell.isRevealed).length, 10);
  assert.equal(game.reveal(0, 0, 3000), false);
});

test('new game resets board, flags, timer and terminal state', () => {
  const game = new MinesweeperEngine({ random: seededRandom() });
  game.toggleFlag(0, 0);
  game.reveal(4, 4, 1000);
  game.reset('medium');
  assert.equal(game.status, 'ready');
  assert.equal(game.flagsPlaced, 0);
  assert.equal(game.width, 16);
  assert.equal(game.height, 16);
  assert.equal(game.elapsedSeconds, 0);
  assert.equal(game.firstReveal, true);
});

test('rejects invalid coordinates and unknown difficulty', () => {
  const game = new MinesweeperEngine({ random: seededRandom() });
  assert.equal(game.reveal(-1, 0), false);
  assert.equal(game.toggleFlag(9, 0), false);
  assert.throws(() => game.reset('expert'), /Unknown difficulty/);
});


test('revealing every safe cell wins and records best time', () => {
  const game = new MinesweeperEngine({ random: seededRandom(99) });
  game.reveal(4, 4, 1000);
  // Walk a copy of the board and reveal every safe square; flagged squares are
  // deliberately not used here because the upstream win condition is all safe
  // cells revealed, not merely all mines flagged.
  for (let y = 0; y < game.height; y += 1) {
    for (let x = 0; x < game.width; x += 1) {
      if (!game.board[y][x].hasMine && !game.board[y][x].isRevealed) game.reveal(x, y, 7650);
    }
  }
  assert.equal(game.status, 'won');
  assert.equal(game.bestTimes.easy, 6);
  assert.equal(game.reveal(0, 0, 9000), false);
});
