'use strict';
(function(root){
  function mergeLine2048(line){
    const values=line.filter(Boolean),out=[],merged=[];
    let score=0;
    for(let i=0;i<values.length;i++){
      if(values[i]===values[i+1]){
        const value=values[i]*2;out.push(value);merged.push(value);score+=value;i++;
      }else out.push(values[i]);
    }
    while(out.length<line.length)out.push(0);
    return {line:out,score,merged};
  }
  function has2048Move(board){
    const size=Math.sqrt(board.length);
    if(board.some(v=>v===0))return true;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const i=y*size+x;
      if(x+1<size&&board[i]===board[i+1])return true;
      if(y+1<size&&board[i]===board[i+size])return true;
    }
    return false;
  }
  function findMatch3Runs(board){
    const h=board.length,w=board[0].length,matched=new Set();
    for(let y=0;y<h;y++)for(let x=0;x<w;){
      let end=x+1;while(end<w&&board[y][end]===board[y][x])end++;
      if(end-x>=3)for(let k=x;k<end;k++)matched.add(y*w+k);
      x=end;
    }
    for(let x=0;x<w;x++)for(let y=0;y<h;){
      let end=y+1;while(end<h&&board[end][x]===board[y][x])end++;
      if(end-y>=3)for(let k=y;k<end;k++)matched.add(k*w+x);
      y=end;
    }
    return matched;
  }
  function swapMatch3(board,a,b){
    const h=board.length,w=board[0].length;
    if(!a||!b||Math.abs(a.x-b.x)+Math.abs(a.y-b.y)!==1||
       a.x<0||a.x>=w||b.x<0||b.x>=w||a.y<0||a.y>=h||b.y<0||b.y>=h)
      return {accepted:false,board:board.map(r=>r.slice()),matches:new Set()};
    if(board[a.y][a.x]===board[b.y][b.x])return {accepted:false,board:board.map(r=>r.slice()),matches:new Set()};
    const next=board.map(r=>r.slice()),tmp=next[a.y][a.x];
    next[a.y][a.x]=next[b.y][b.x];next[b.y][b.x]=tmp;
    const matches=findMatch3Runs(next);
    return matches.size?{accepted:true,board:next,matches}:{accepted:false,board:board.map(r=>r.slice()),matches};
  }
  function resolveMatch3(board,a,b,random=()=>Math.random()){
    const swap=swapMatch3(board,a,b);
    if(!swap.accepted)return {accepted:false,board:swap.board,score:0,cascades:0};
    const next=swap.board,h=next.length,w=next[0].length;
    let score=0,cascades=0;
    while(cascades<30){
      const matches=findMatch3Runs(next);if(!matches.size)break;
      cascades++;score+=matches.size*10;
      for(const index of matches)next[Math.floor(index/w)][index%w]=null;
      for(let x=0;x<w;x++){
        const keep=[];for(let y=h-1;y>=0;y--)if(next[y][x]!==null)keep.push(next[y][x]);
        while(keep.length<h)keep.push(Math.floor(random()*5));
        for(let y=h-1;y>=0;y--)next[y][x]=keep[h-1-y];
      }
    }
    const reshuffled=findMatch3Runs(next).size>0||!hasMatch3Move(next);
    return {accepted:true,board:reshuffled?createMatch3Board(w,h,random):next,score,cascades,reshuffled};
  }
  function hasMatch3Move(board){
    for(let y=0;y<board.length;y++)for(let x=0;x<board[0].length;x++){
      if(x+1<board[0].length&&swapMatch3(board,{x,y},{x:x+1,y}).accepted)return true;
      if(y+1<board.length&&swapMatch3(board,{x,y},{x,y:y+1}).accepted)return true;
    }
    return false;
  }
  // Generate a stable board with at least one legal swap. The seeded
  // fallback bounds the work even when the random source is degenerate.
  function createMatch3Board(width=8,height=8,random=Math.random){
    if(!Number.isInteger(width)||!Number.isInteger(height)||width<3||height<3)
      throw new RangeError('Match-3 board must be at least 3x3');
    function fill(seed){
      const board=Array.from({length:height},()=>Array(width).fill(null));
      for(let y=0;y<height;y++)for(let x=0;x<width;x++){
        if(seed&&y<3&&x<3){board[y][x]=seed[y][x];continue}
        const choices=[0,1,2,3,4].filter(v=>
          !(x>=2&&board[y][x-1]===v&&board[y][x-2]===v)&&
          !(y>=2&&board[y-1][x]===v&&board[y-2][x]===v));
        board[y][x]=choices[Math.min(choices.length-1,Math.floor(random()*choices.length))];
      }
      return board;
    }
    for(let attempt=0;attempt<8;attempt++){
      const board=fill(null);
      if(hasMatch3Move(board))return board;
    }
    return fill([[0,1,2],[1,0,1],[2,0,2]]);
  }
  function landedOnPlatform(previousBottom,nextBottom,platformTop,playerLeft,playerRight,platformLeft,platformRight,velocityY){
    return velocityY>0&&previousBottom<=platformTop&&nextBottom>=platformTop&&
      playerRight>platformLeft&&playerLeft<platformRight;
  }
  function circleOverlap(a,b){
    const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),min=a.r+b.r;
    return {overlap:dist<min,distance:dist,minDistance:min,dx,dy,nx:dist?dx/dist:1,ny:dist?dy/dist:0};
  }
  function circleRectOverlap(cx,cy,r,rect){
    const nearestX=Math.max(rect.x,Math.min(cx,rect.x+rect.w));
    const nearestY=Math.max(rect.y,Math.min(cy,rect.y+rect.h));
    const dx=cx-nearestX,dy=cy-nearestY;
    return dx*dx+dy*dy<=r*r;
  }
  function mergeFruit(a,b,radii){
    if(a.level!==b.level)return null;
    const level=a.level+1;
    if(level>=radii.length)return {level:a.level,x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:radii[a.level],merged:false};
    return {level,x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:radii[level],merged:true,age:0};
  }
  // Clear completed rows, preserving the order of all surviving rows.
  function clearFullRows(board){
    const height=board.length,width=board[0].length;
    const remaining=board.filter(row=>!row.every(Boolean)).map(row=>row.slice());
    const cleared=height-remaining.length;
    return {board:[...Array.from({length:cleared},()=>Array(width).fill('')),...remaining],cleared};
  }
  // One queued turn per grid step prevents rapid input from reversing direction.
  function queueSnakeDirection(current,pending,next){
    if(pending||Math.abs(next.x)+Math.abs(next.y)!==1||
       (next.x===-current.x&&next.y===-current.y)||
       (next.x===current.x&&next.y===current.y))return pending;
    return {x:next.x,y:next.y};
  }
  function stepSnake(body,direction,food,width,height){
    const head={x:body[0].x+direction.x,y:body[0].y+direction.y};
    const ate=!!food&&head.x===food.x&&head.y===food.y;
    const occupied=ate?body:body.slice(0,-1);
    if(head.x<0||head.x>=width||head.y<0||head.y>=height||
       occupied.some(p=>p.x===head.x&&p.y===head.y))return {body,ate:false,collision:true};
    return {body:[head,...(ate?body:body.slice(0,-1))],ate,collision:false};
  }
  function placeSnakeFood(body,width,height,random=Math.random){
    const occupied=new Set(body.map(p=>p.y*width+p.x)),free=[];
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      if(!occupied.has(y*width+x))free.push({x,y});
    }
    if(!free.length)return null;
    return free[Math.min(free.length-1,Math.floor(random()*free.length))];
  }
  const api={createMatch3Board,clearFullRows,queueSnakeDirection,stepSnake,placeSnakeFood,mergeLine2048,has2048Move,findMatch3Runs,swapMatch3,resolveMatch3,hasMatch3Move,landedOnPlatform,circleOverlap,circleRectOverlap,mergeFruit};
  root.OpenGameLogic=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
