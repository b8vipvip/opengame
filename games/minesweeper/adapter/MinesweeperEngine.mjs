/**
 * Minesweeper 2.0 game-state adapter for Taro/Canvas and OpenCard.
 * Rules and difficulty presets follow the pinned upstream implementation.
 * First reveal is guaranteed safe (mobile-friendly adaptation); all other
 * mine placement, adjacency, flag, flood-fill, win and loss rules are retained.
 */
export const DIFFICULTIES = Object.freeze({
  easy: Object.freeze({ width: 9, height: 9, mines: 10 }),
  medium: Object.freeze({ width: 16, height: 16, mines: 40 }),
  hard: Object.freeze({ width: 30, height: 16, mines: 99 }),
});

const NEIGHBORS = Object.freeze([
  [-1, -1], [0, -1], [1, -1],
  [-1, 0],             [1, 0],
  [-1, 1],  [0, 1],  [1, 1],
]);

function makeCell(x, y) {
  return { x, y, hasMine: false, isRevealed: false, isFlagged: false, adjacentMines: 0 };
}

export class MinesweeperEngine {
  constructor({ difficulty = 'easy', random = Math.random, onChange = () => {} } = {}) {
    this.random = random;
    this.onChange = onChange;
    this.bestTimes = { easy: null, medium: null, hard: null };
    this.elapsedSeconds = 0;
    this.startedAt = null;
    this.reset(difficulty, false);
  }

  reset(difficulty = this.difficulty, notify = true) {
    if (!DIFFICULTIES[difficulty]) throw new RangeError(`Unknown difficulty: ${difficulty}`);
    this.difficulty = difficulty;
    const { width, height, mines } = DIFFICULTIES[difficulty];
    this.width = width;
    this.height = height;
    this.totalMines = mines;
    this.flagsPlaced = 0;
    this.revealedSafeCells = 0;
    this.status = 'ready'; // ready | running | won | lost
    this.elapsedSeconds = 0;
    this.startedAt = null;
    this.firstReveal = true;
    this.board = Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) => makeCell(x, y)),
    );
    this._emit(notify);
  }

  _emit(notify = true) {
    if (notify) this.onChange(this.snapshot());
  }

  _inside(x, y) {
    return x >= 0 && y >= 0 && x < this.width && y < this.height;
  }

  _neighbors(x, y) {
    return NEIGHBORS
      .map(([dx, dy]) => [x + dx, y + dy])
      .filter(([nx, ny]) => this._inside(nx, ny));
  }

  _placeMines(safeX, safeY) {
    // Keep the first tapped cell safe. Do not guarantee a zero-adjacency cell;
    // this avoids making the original game materially easier than necessary.
    const candidates = [];
    for (let y = 0; y < this.height; y += 1) {
      for (let x = 0; x < this.width; x += 1) {
        if (x !== safeX || y !== safeY) candidates.push(this.board[y][x]);
      }
    }
    for (let i = candidates.length - 1; i > 0; i -= 1) {
      const j = Math.floor(this.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    for (let i = 0; i < this.totalMines; i += 1) candidates[i].hasMine = true;
    for (let y = 0; y < this.height; y += 1) {
      for (let x = 0; x < this.width; x += 1) {
        const cell = this.board[y][x];
        if (!cell.hasMine) {
          cell.adjacentMines = this._neighbors(x, y)
            .reduce((count, [nx, ny]) => count + Number(this.board[ny][nx].hasMine), 0);
        }
      }
    }
  }

  reveal(x, y, now = Date.now()) {
    if (!this._inside(x, y) || this.status === 'won' || this.status === 'lost') return false;
    const cell = this.board[y][x];
    if (cell.isRevealed || cell.isFlagged) return false;
    if (this.firstReveal) {
      this._placeMines(x, y);
      this.firstReveal = false;
      this.status = 'running';
      this.startedAt = now;
    }
    this._revealCascade(x, y);
    if (cell.hasMine) {
      this.status = 'lost';
      this.elapsedSeconds = Math.max(0, Math.floor((now - this.startedAt) / 1000));
      this._revealAllMines();
    } else if (this.revealedSafeCells === this.width * this.height - this.totalMines) {
      this.status = 'won';
      this.elapsedSeconds = Math.max(0, Math.floor((now - this.startedAt) / 1000));
      const best = this.bestTimes[this.difficulty];
      if (best === null || this.elapsedSeconds < best) this.bestTimes[this.difficulty] = this.elapsedSeconds;
    }
    this._emit();
    return true;
  }

  _revealCascade(startX, startY) {
    const queue = [[startX, startY]];
    let cursor = 0;
    while (cursor < queue.length) {
      const [x, y] = queue[cursor++];
      const cell = this.board[y][x];
      if (cell.isRevealed || cell.isFlagged || cell.hasMine) continue;
      cell.isRevealed = true;
      this.revealedSafeCells += 1;
      if (cell.adjacentMines === 0) {
        for (const [nx, ny] of this._neighbors(x, y)) {
          const neighbor = this.board[ny][nx];
          if (!neighbor.isRevealed && !neighbor.isFlagged && !neighbor.hasMine) queue.push([nx, ny]);
        }
      }
    }
  }

  toggleFlag(x, y) {
    if (!this._inside(x, y) || this.status === 'won' || this.status === 'lost') return false;
    const cell = this.board[y][x];
    if (cell.isRevealed) return false;
    cell.isFlagged = !cell.isFlagged;
    this.flagsPlaced += cell.isFlagged ? 1 : -1;
    this._emit();
    return true;
  }

  _revealAllMines() {
    for (const row of this.board) for (const cell of row) if (cell.hasMine) cell.isRevealed = true;
  }

  tick(now = Date.now()) {
    if (this.status !== 'running' || this.startedAt === null) return this.elapsedSeconds;
    this.elapsedSeconds = Math.max(0, Math.floor((now - this.startedAt) / 1000));
    return this.elapsedSeconds;
  }

  setBestTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) throw new RangeError('Best time must be a non-negative number');
    this.bestTimes[this.difficulty] = Math.floor(seconds);
  }

  snapshot() {
    return {
      difficulty: this.difficulty,
      width: this.width,
      height: this.height,
      totalMines: this.totalMines,
      flagsPlaced: this.flagsPlaced,
      remainingMines: this.totalMines - this.flagsPlaced,
      revealedSafeCells: this.revealedSafeCells,
      elapsedSeconds: this.elapsedSeconds,
      bestTime: this.bestTimes[this.difficulty],
      status: this.status,
      board: this.board.map(row => row.map(cell => ({ ...cell }))),
    };
  }
}
