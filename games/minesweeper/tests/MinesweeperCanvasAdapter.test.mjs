import test from 'node:test';
import assert from 'node:assert/strict';
import { getBoardLayout, hitTestCell, drawMinesweeperBoard } from '../adapter/MinesweeperCanvasAdapter.mjs';

const snapshot = { width: 30, height: 16, totalMines: 99, flagsPlaced: 2, elapsedSeconds: 3, status: 'running', board: Array.from({length:16},()=>Array.from({length:30},()=>({isRevealed:false,isFlagged:false,hasMine:false,adjacentMines:0}))) };

test('hard board scales to a narrow phone canvas without horizontal overflow', () => {
  const layout = getBoardLayout(snapshot, 360, 640);
  assert.ok(layout.x >= 0);
  assert.ok(layout.x + layout.width <= 360);
  assert.ok(layout.cellSize >= 1);
});

test('hit test maps taps to cells and ignores taps outside the board', () => {
  const layout = getBoardLayout(snapshot, 360, 640);
  assert.deepEqual(hitTestCell(layout.x + 1, layout.y + 1, snapshot, layout), {x:0,y:0});
  assert.equal(hitTestCell(0, 0, snapshot, layout), null);
  assert.equal(hitTestCell(layout.x + layout.width, layout.y, snapshot, layout), null);
});

test('renderer draws all cells and returns a usable layout', () => {
  const calls = [];
  const ctx = new Proxy({}, { get(_target, key) { if (key === 'save' || key === 'restore') return () => {}; if (key === 'fillStyle' || key === 'font' || key === 'textAlign' || key === 'textBaseline') return undefined; return (...args) => calls.push([key, ...args]); }, set(_target, key, value) { calls.push(['set', key, value]); return true; } });
  const layout = drawMinesweeperBoard(ctx, snapshot, 360, 640);
  assert.equal(layout.width, layout.cellSize * 30);
  assert.ok(calls.filter(call => call[0] === 'fillRect').length >= 481);
  assert.ok(calls.some(call => call[0] === 'fillText' && String(call[1]).includes('地雷')));
});
