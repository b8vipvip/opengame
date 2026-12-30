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
    return {accepted:true,board:next,score,cascades};
  }
  function hasMatch3Move(board){
    for(let y=0;y<board.length;y++)for(let x=0;x<board[0].length;x++){
      if(x+1<board[0].length&&swapMatch3(board,{x,y},{x:x+1,y}).accepted)return true;
      if(y+1<board.length&&swapMatch3(board,{x,y},{x,y:y+1}).accepted)return true;
    }
    return false;
  }
  function landedOnPlatform(previousBottom,nextBottom,platformTop,playerLeft,playerRight,platformLeft,platformRight,velocityY){
    return velocityY>0&&previousBottom<=platformTop&&nextBottom>=platformTop&&
      playerRight>platformLeft&&playerLeft<platformRight;
  }
  function circleOverlap(a,b){
    const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),min=a.r+b.r;
    return {overlap:dist<min,distance:dist,minDistance:min,dx,dy};
  }
  function mergeFruit(a,b,radii){
    if(a.level!==b.level)return null;
    const level=a.level+1;
    if(level>=radii.length)return {level:a.level,x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:radii[a.level],merged:false};
    return {level,x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:radii[level],merged:true};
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
  const api={clearFullRows,queueSnakeDirection,stepSnake,placeSnakeFood,mergeLine2048,has2048Move,findMatch3Runs,swapMatch3,resolveMatch3,hasMatch3Move,landedOnPlatform,circleOverlap,mergeFruit};
  root.OpenGameLogic=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
