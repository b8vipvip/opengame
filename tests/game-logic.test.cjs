'use strict';
const assert=require('node:assert/strict');
const L=require('../game-logic.js');
{
  const r=L.mergeLine2048([2,2,2,2]);
  assert.deepEqual(r.line,[4,4,0,0]);assert.equal(r.score,8);
  const once=L.mergeLine2048([4,4,4,0]);
  assert.deepEqual(once.line,[8,4,0,0]);assert.equal(once.score,8);
}
{
  assert.equal(L.has2048Move([2,4,8,16,32,64,128,256,512,1024,2,4,8,16,32,64]),false);
  assert.equal(L.has2048Move([2,4,8,16,32,64,128,256,512,1024,2,4,8,16,32,32]),true);
}
{
  const board=[[0,1,2],[1,0,1],[2,0,2]];
  const invalid=L.swapMatch3(board,{x:0,y:0},{x:0,y:1});
  assert.equal(invalid.accepted,false);assert.deepEqual(invalid.board,board);
  const valid=L.swapMatch3(board,{x:1,y:0},{x:1,y:1});
  assert.equal(valid.accepted,true);assert.equal(valid.matches.size,3);
  const resolved=L.resolveMatch3(board,{x:1,y:0},{x:1,y:1},()=>.4);
  assert.equal(resolved.accepted,true);assert.ok(resolved.score>=30);assert.equal(resolved.board.length,3);
  assert.equal(L.findMatch3Runs(resolved.board).size,0);assert.equal(L.hasMatch3Move(resolved.board),true);
  assert.equal(L.hasMatch3Move([[0,1,2],[1,2,0],[2,0,1]]),false);
}
{
  assert.equal(L.landedOnPlatform(90,110,100,10,50,30,70,20),true);
  assert.equal(L.landedOnPlatform(110,120,100,10,50,30,70,20),false);
  assert.equal(L.landedOnPlatform(90,110,100,10,20,30,70,20),false);
}
{
  assert.equal(L.circleOverlap({x:0,y:0,r:10},{x:15,y:0,r:10}).overlap,true);
  assert.equal(L.circleOverlap({x:0,y:0,r:10},{x:25,y:0,r:10}).overlap,false);
  const radii=[0,10,15,20];
  assert.deepEqual(L.mergeFruit({level:1,x:0,y:0},{level:1,x:10,y:0},radii),{level:2,x:5,y:0,r:15,merged:true,age:0});
  assert.equal(L.mergeFruit({level:2,x:0,y:0},{level:1,x:10,y:0},radii),null);
}
{
  const empty=['','',''],partial=['x','','x'],full=['a','b','c'];
  const input=[empty,partial,full,full];
  const result=L.clearFullRows(input);
  assert.equal(result.cleared,2);
  assert.deepEqual(result.board,[empty,empty,empty,partial]);
  assert.deepEqual(input,[empty,partial,full,full]);
  assert.notEqual(result.board[0],result.board[1]);
  assert.deepEqual(L.clearFullRows([empty,partial]),{board:[empty,partial],cleared:0});
}
{
  const right={x:1,y:0},up={x:0,y:-1},left={x:-1,y:0};
  assert.equal(L.queueSnakeDirection(right,null,left),null);
  assert.deepEqual(L.queueSnakeDirection(right,null,up),up);
  assert.deepEqual(L.queueSnakeDirection(right,up,left),up);
  assert.equal(L.queueSnakeDirection(right,null,right),null);
  const body=[{x:1,y:1},{x:1,y:0},{x:0,y:0},{x:0,y:1}];
  const tail=L.stepSnake(body,left,null,2,2);
  assert.equal(tail.collision,false);
  assert.deepEqual(tail.body,[{x:0,y:1},...body.slice(0,-1)]);
  assert.equal(L.stepSnake(body,up,null,2,2).collision,true);
  assert.equal(L.stepSnake(body,right,null,2,2).collision,true);
  const grow=L.stepSnake(body,right,{x:2,y:1},3,2);
  assert.equal(grow.ate,true);
  assert.equal(grow.body.length,5);
  assert.deepEqual(body,[{x:1,y:1},{x:1,y:0},{x:0,y:0},{x:0,y:1}]);
  assert.deepEqual(L.placeSnakeFood(grow.body,3,2,()=>0),{x:2,y:0});
  assert.equal(L.placeSnakeFood(body,2,2),null);
  assert.ok(!body.some(p=>{const f=L.placeSnakeFood(body,3,3,()=>.999);return p.x===f.x&&p.y===f.y}));
}
{
  // Constant RNG must still produce a stable, solvable initial board.
  for(const random of [()=>0,()=>.4,()=>.999,Math.random]){
    for(let i=0;i<25;i++){
      const b=L.createMatch3Board(8,8,random);
      assert.equal(b.length,8);assert.ok(b.every(r=>r.length===8));
      assert.equal(L.findMatch3Runs(b).size,0);
      assert.equal(L.hasMatch3Move(b),true);
    }
  }
  const b=[[0,1,2],[1,0,1],[2,0,2]];
  const r=L.resolveMatch3(b,{x:1,y:0},{x:1,y:1},()=>.4);
  assert.ok(r.cascades<=30);
  assert.equal(r.reshuffled,true);
  assert.equal(L.findMatch3Runs(r.board).size,0);
  assert.equal(L.hasMatch3Move(r.board),true);
  assert.deepEqual(b,[[0,1,2],[1,0,1],[2,0,2]]);
}
{
  const hit=L.circleOverlap({x:10,y:10,r:5},{x:10,y:10,r:6});
  assert.equal(hit.overlap,true);
  assert.equal(Math.hypot(hit.nx,hit.ny),1);
  assert.equal(hit.minDistance-hit.distance,11);
  const normal=L.circleOverlap({x:0,y:0,r:5},{x:3,y:4,r:5});
  assert.equal(normal.nx,.6);assert.equal(normal.ny,.8);
}
{
  const rect={x:10,y:10,w:30,h:20};
  assert.equal(L.circleRectOverlap(5,20,5,rect),true);
  assert.equal(L.circleRectOverlap(4,4,5,rect),false);
  assert.equal(L.circleRectOverlap(25,20,1,rect),true);
  assert.equal(L.circleRectOverlap(45,20,4.9,rect),false);
}
console.log('GAME_LOGIC_OK: 2048 merges/game-over, match-3 validation/cascades, jump landing, fruit collision/merge, completed rows, snake turns/tail/food, stable playable match-3 boards, coincident fruit contacts');
