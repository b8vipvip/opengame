/** Connect Four rules and original depth-4 minimax/alpha-beta AI adapter. */
export const ROWS = 6;
export const COLUMNS = 7;
export const EMPTY = 0;
export const RED = 1;
export const BLUE = 2;
export const DRAW = 3;
const DIRECTIONS = [[0,1],[1,0],[1,1],[-1,1]];
const WIN_SCORE = 1_000_000_007;

export class ConnectFourEngine {
  constructor({ firstPlayer = RED, aiEnabled = true, random = Math.random, onChange = () => {} } = {}) {
    this.random = random;
    this.onChange = onChange;
    this.aiEnabled = aiEnabled;
    this.firstPlayer = firstPlayer;
    this.reset(false);
  }

  reset(notify = true) {
    this.board = Array.from({ length: ROWS }, () => Array(COLUMNS).fill(EMPTY));
    this.currentPlayer = this.firstPlayer;
    this.winner = EMPTY;
    this.status = 'playing';
    this.lastMove = null;
    this.moveCount = 0;
    this._emit(notify);
  }

  _emit(notify = true) { if (notify) this.onChange(this.snapshot()); }
  _inside(row, col) { return row >= 0 && row < ROWS && col >= 0 && col < COLUMNS; }
  availableColumns() { return Array.from({length:COLUMNS},(_,c)=>c).filter(c=>this.board[0][c]===EMPTY); }

  drop(column) {
    if (!Number.isInteger(column) || column < 0 || column >= COLUMNS || this.status !== 'playing' || this.board[0][column] !== EMPTY) return false;
    let row = ROWS - 1;
    while (row >= 0 && this.board[row][column] !== EMPTY) row -= 1;
    if (row < 0) return false;
    this.board[row][column] = this.currentPlayer;
    this.lastMove = { row, column, player: this.currentPlayer };
    this.moveCount += 1;
    if (this._hasWon(row, column, this.currentPlayer)) {
      this.winner = this.currentPlayer;
      this.status = 'won';
    } else if (this.moveCount === ROWS * COLUMNS) {
      this.winner = DRAW;
      this.status = 'draw';
    } else {
      this.currentPlayer = this.currentPlayer === RED ? BLUE : RED;
    }
    this._emit();
    return true;
  }

  _countDirection(row, col, dr, dc, player) {
    let count = 0;
    let r = row + dr, c = col + dc;
    while (this._inside(r,c) && this.board[r][c] === player) { count += 1; r += dr; c += dc; }
    return count;
  }

  _hasWon(row, col, player) {
    return DIRECTIONS.some(([dr,dc]) => 1 + this._countDirection(row,col,dr,dc,player) + this._countDirection(row,col,-dr,-dc,player) >= 4);
  }

  _score(board, perspective) {
    const enemy = perspective === RED ? BLUE : RED;
    const value = piece => piece === perspective ? 1 : piece === enemy ? -1 : 0;
    let chain = 0, winner = EMPTY;
    for (let r=0;r<ROWS;r++) for (let c=0;c<COLUMNS;c++) {
      let right=0,bottom=0,downRight=0,upRight=0;
      for(let k=0;k<=3;k++) {
        if(c+k<COLUMNS) right += value(board[r][c+k]);
        if(r+k<ROWS) bottom += value(board[r+k][c]);
        if(r+k<ROWS&&c+k<COLUMNS) downRight += value(board[r+k][c+k]);
        if(r-k>=0&&c+k<COLUMNS) upRight += value(board[r-k][c+k]);
      }
      chain += right**3 + bottom**3 + downRight**3 + upRight**3;
      if(Math.abs(right)===4) winner=right>0?perspective:enemy;
      else if(Math.abs(bottom)===4) winner=bottom>0?perspective:enemy;
      else if(Math.abs(downRight)===4) winner=downRight>0?perspective:enemy;
      else if(Math.abs(upRight)===4) winner=upRight>0?perspective:enemy;
    }
    if (board[0].every(piece=>piece!==EMPTY) && winner===EMPTY) winner=DRAW;
    return { chain, winner };
  }

  _simulate(board, column, piece) {
    if (column<0||column>=COLUMNS||board[0][column]!==EMPTY) return null;
    const next=board.map(row=>row.slice());
    let row=ROWS-1; while(row>=0&&next[row][column]!==EMPTY) row--;
    if(row<0)return null; next[row][column]=piece; return next;
  }

  _minimax(board, depth, maximizing, perspective, alpha, beta, ply = 0) {
    const {chain,winner}=this._score(board,perspective);
    if(depth===0||winner!==EMPTY) {
      if(winner===perspective)return {value:WIN_SCORE-ply*ply,move:-1};
      if(winner!==EMPTY&&winner!==DRAW)return {value:-WIN_SCORE+ply*ply,move:-1};
      return {value:chain,move:-1};
    }
    let best=maximizing?-Infinity:Infinity, moves=[];
    const player=maximizing?perspective:(perspective===RED?BLUE:RED);
    // Center-first move order improves pruning and keeps choices human-looking.
    for(const col of [3,2,4,1,5,0,6]) {
      const next=this._simulate(board,col,player); if(!next)continue;
      const score=this._minimax(next,depth-1,!maximizing,perspective,alpha,beta,ply+1).value;
      if(maximizing?score>best:score<best){best=score;moves=[col];}
      else if(score===best)moves.push(col);
      if(maximizing){alpha=Math.max(alpha,best);if(alpha>=beta)break;}
      else {beta=Math.min(beta,best);if(beta<=alpha)break;}
    }
    return {value:best,move:moves.length?moves[Math.floor(this.random()*moves.length)]:-1};
  }

  chooseAiMove({ depth = 4, player = BLUE } = {}) {
    const result=this._minimax(this.board,depth,true,player,-Infinity,Infinity,0);
    return result.move;
  }

  playAiTurn(options = {}) {
    if(this.status!=='playing')return false;
    const column=this.chooseAiMove(options);
    return column>=0?this.drop(column):false;
  }

  snapshot() {
    return { board:this.board.map(row=>row.slice()), currentPlayer:this.currentPlayer, winner:this.winner, status:this.status, lastMove:this.lastMove?{...this.lastMove}:null, moveCount:this.moveCount, availableColumns:this.availableColumns() };
  }
}
