import test from 'node:test';
import assert from 'node:assert/strict';
import { SimonEngine } from '../adapter/SimonEngine.mjs';
import { getSimonLayout, hitTestSimonBox, SIMON_ATLAS } from '../adapter/SimonCanvasAdapter.mjs';

function randomSequence(values){let i=0;return()=>values[i++%values.length]/4;}

test('starts with one computer-selected box and emits original 900ms schedule',()=>{
 const g=new SimonEngine({random:randomSequence([2])});assert.equal(g.status,'ready');const s=g.start();assert.deepEqual(s,[{box:2,at:900,duration:400}]);assert.equal(g.getComputerFinishDelay(),1800);assert.equal(g.status,'computer');
});

test('computer flashes then hands control to player',()=>{
 const g=new SimonEngine({random:randomSequence([0])});g.start();assert.equal(g.flash(0),true);assert.equal(g.litBox,0);assert.equal(g.finishComputerTurn(),true);assert.equal(g.status,'player');assert.equal(g.litBox,-1);
});

test('correct full sequence adds one random step and increases score',()=>{
 const g=new SimonEngine({random:randomSequence([1,3])});g.start();g.finishComputerTurn();const r=g.choose(1);assert.equal(r.correct,true);assert.equal(r.complete,true);assert.equal(g.score,1);assert.equal(g.sequence.length,2);assert.equal(g.compDelay,850);assert.deepEqual(r.next,[{box:1,at:850,duration:400},{box:3,at:1700,duration:400}]);
});

test('wrong sequence ends round and preserves the score for the result screen',()=>{
 const g=new SimonEngine({random:randomSequence([0])});g.start();g.finishComputerTurn();g.choose(1);assert.equal(g.status,'gameover');assert.equal(g.lastScore,0);assert.equal(g.choose(0).accepted,false);
});

test('partial sequence accepts only the expected next box',()=>{
 const g=new SimonEngine({random:randomSequence([0,1])});g.start();g.finishComputerTurn();g.sequence.push(1);assert.equal(g.choose(0).complete,false);assert.equal(g.inputIndex,1);assert.equal(g.choose(1).complete,true);assert.equal(g.score,1);
});

test('computer speed bottoms out at original 500ms floor',()=>{
 const g=new SimonEngine({random:randomSequence([0])});g.compDelay=510;g.sequence=[0];g.start();g.finishComputerTurn();g.choose(0);assert.equal(g.compDelay,500);
});

test('sound toggle is reversible',()=>{const g=new SimonEngine();assert.equal(g.toggleSound(),false);assert.equal(g.toggleSound(),true);});

test('original atlas coordinates are retained and boxes are touchable at 375px',()=>{
 assert.deepEqual(SIMON_ATLAS.box1,{x:0,y:92,w:188,h:206});const l=getSimonLayout(375,667);assert.equal(hitTestSimonBox(l.boxes[0].x+1,l.boxes[0].y+1,l),0);assert.equal(hitTestSimonBox(0,0,l),-1);
});
