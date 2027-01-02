import test from 'node:test';
import assert from 'node:assert/strict';
import { ConnectFourEngine, ROWS, COLUMNS, EMPTY, RED, BLUE, DRAW } from '../adapter/ConnectFourEngine.mjs';

test('preserves the original 6 by 7 board and gravity',()=>{
 const g=new ConnectFourEngine({aiEnabled:false});assert.equal(g.board.length,ROWS);assert.equal(g.board[0].length,COLUMNS);
 assert.equal(g.drop(3),true);assert.equal(g.board[5][3],RED);assert.equal(g.board[4][3],EMPTY);assert.equal(g.drop(3),true);assert.equal(g.board[4][3],BLUE);
});

test('rejects invalid columns, full columns and moves after terminal state',()=>{
 const g=new ConnectFourEngine();assert.equal(g.drop(-1),false);assert.equal(g.drop(7),false);
 for(let row=0;row<ROWS;row++)g.board[row][0]=row%2?BLUE:RED;
 assert.equal(g.drop(0),false);
 const finished=new ConnectFourEngine();for(const c of [0,0,1,1,2,2,3])finished.drop(c);
 assert.equal(finished.status,'won');assert.equal(finished.drop(4),false);
});

test('detects horizontal win',()=>{const g=new ConnectFourEngine();for(const c of [0,0,1,1,2,2,3])g.drop(c);assert.equal(g.status,'won');assert.equal(g.winner,RED);});

test('detects vertical win',()=>{const g=new ConnectFourEngine();for(const c of [0,1,0,1,0,1,0])g.drop(c);assert.equal(g.winner,RED);});

test('detects rising diagonal win',()=>{const g=new ConnectFourEngine();for(const c of [0,1,1,2,4,2,2,3,4,3,5,3,3])g.drop(c);assert.equal(g.winner,RED);});

test('reset returns to empty board and first player',()=>{const g=new ConnectFourEngine();g.drop(3);g.reset();assert.equal(g.status,'playing');assert.equal(g.moveCount,0);assert.equal(g.currentPlayer,RED);assert.ok(g.board.flat().every(p=>p===EMPTY));});

test('AI chooses an immediate winning move',()=>{const g=new ConnectFourEngine({random:()=>0});for(const c of [0,6,1,6,2,5])g.drop(c);assert.equal(g.chooseAiMove({depth:4,player:RED}),3);});

test('AI blocks an immediate opponent win',()=>{const g=new ConnectFourEngine({random:()=>0});for(const c of [0,6,1,6,2])g.drop(c);assert.equal(g.chooseAiMove({depth:4,player:BLUE}),3);});

test('canvas layout fits 375px viewport and maps columns',async()=>{
 const {getConnectFourLayout,hitTestColumn}=await import('../adapter/ConnectFourCanvasAdapter.mjs');
 const l=getConnectFourLayout(375,667);assert.ok(l.x>=0&&l.x+l.width<=375);assert.equal(hitTestColumn(l.x+1,l.y+1,l),0);assert.equal(hitTestColumn(0,0,l),-1);
});
