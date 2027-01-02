import { ROWS, COLUMNS, EMPTY, RED, BLUE } from './ConnectFourEngine.mjs';

export function getConnectFourLayout(canvasWidth, canvasHeight, options={}) {
  const padding=options.padding??12, top=options.top??64, bottom=options.bottom??24;
  const cell=Math.floor(Math.min((canvasWidth-padding*2)/COLUMNS,(canvasHeight-top-bottom)/ROWS));
  const width=cell*COLUMNS,height=cell*ROWS;
  return {x:Math.floor((canvasWidth-width)/2),y:top+Math.floor((canvasHeight-top-bottom-height)/2),width,height,cell};
}

export function hitTestColumn(x,y,layout) {
  if(x<layout.x||x>=layout.x+layout.width||y<layout.y||y>=layout.y+layout.height)return -1;
  return Math.max(0,Math.min(COLUMNS-1,Math.floor((x-layout.x)/layout.cell)));
}

export function drawConnectFour(ctx,snapshot,canvasWidth,canvasHeight,options={}) {
  const layout=getConnectFourLayout(canvasWidth,canvasHeight,options);
  ctx.clearRect(0,0,canvasWidth,canvasHeight);
  ctx.fillStyle=options.background??'#101522';ctx.fillRect(0,0,canvasWidth,canvasHeight);
  ctx.fillStyle='#1e5bd7';ctx.fillRect(layout.x,layout.y,layout.width,layout.height);
  for(let row=0;row<ROWS;row++)for(let col=0;col<COLUMNS;col++){
    const cx=layout.x+(col+.5)*layout.cell,cy=layout.y+(row+.5)*layout.cell;
    const piece=snapshot.board[row][col];
    ctx.beginPath();ctx.arc(cx,cy,layout.cell*.39,0,Math.PI*2);
    ctx.fillStyle=piece===RED?'#ef453b':piece===BLUE?'#0059ff':'#101522';ctx.fill();
    if(snapshot.lastMove&&snapshot.lastMove.row===row&&snapshot.lastMove.column===col){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();}
  }
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 16px sans-serif';
  const message=snapshot.status==='won'?(snapshot.winner===RED?'红方获胜':'蓝方获胜'):snapshot.status==='draw'?'平局':snapshot.currentPlayer===RED?'红方回合':'蓝方回合';
  ctx.fillText(message,canvasWidth/2,28);
  return layout;
}
