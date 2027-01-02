type Status='ready'|'running'|'paused'|'over'
export type SnakeSnapshot={status:Status;score:number;best:number}
type Point={x:number;y:number}
const SIZE=20,CELL=14,BOARD=280,LEFT=40,TOP=118
export class SnakeGame{
 private canvas:any;private ctx:any;private snake:Point[]=[];private food:Point={x:12,y:10};private dir:Point={x:1,y:0};private nextDir:Point={x:1,y:0};private status:Status='ready';private score=0;private best=0;private last=0;private accumulator=0;private raf:any=0;private onState:(s:SnakeSnapshot)=>void
 constructor(onState:(s:SnakeSnapshot)=>void){this.onState=onState;this.resetState()}
 attach(canvas:any,_w:number,_h:number){this.canvas=canvas;this.ctx=canvas.getContext('2d');canvas.width=360;canvas.height=640;this.draw();return()=>this.destroy()}
 private resetState(){this.snake=[{x:8,y:10},{x:7,y:10},{x:6,y:10}];this.dir={x:1,y:0};this.nextDir={x:1,y:0};this.food={x:13,y:10};this.score=0;this.accumulator=0}
 private emit(){this.onState({status:this.status,score:this.score,best:this.best})}
 start(){if(this.status==='over')this.reset();if(this.status==='ready'||this.status==='paused'){this.status='running';this.last=0;this.loop();this.emit()}}
 pause(){if(this.status!=='running')return;this.status='paused';this.stop();this.emit();this.draw()}
 resume(){this.start()}
 reset(){this.stop();this.resetState();this.status='ready';this.emit();this.draw()}
 setDirection(x:number,y:number){if(x===-this.dir.x&&y===-this.dir.y)return;this.nextDir={x,y};if(this.status==='ready')this.start()}
 destroy(){this.stop();this.canvas=null;this.ctx=null}
 private loop=()=>{if(this.status!=='running')return;this.raf=setTimeout(()=>{if(this.status!=='running')return;this.step();this.draw();this.loop()},130)}
 private stop(){if(this.raf)clearTimeout(this.raf);this.raf=0;this.last=0;this.accumulator=0}
 private step(){this.dir=this.nextDir;const head={x:this.snake[0].x+this.dir.x,y:this.snake[0].y+this.dir.y};if(head.x<0||head.y<0||head.x>=SIZE||head.y>=SIZE||this.snake.some((p,i)=>i>0&&p.x===head.x&&p.y===head.y)){this.status='over';this.stop();this.emit();return}this.snake.unshift(head);if(head.x===this.food.x&&head.y===this.food.y){this.score+=10;this.best=Math.max(this.best,this.score);this.spawnFood();this.emit()}else this.snake.pop()}
 private spawnFood(){for(let i=0;i<500;i++){const p={x:Math.floor(Math.random()*SIZE),y:Math.floor(Math.random()*SIZE)};if(!this.snake.some(s=>s.x===p.x&&s.y===p.y)){this.food=p;return}}}
 private draw(){const c=this.ctx;if(!c)return;c.clearRect(0,0,360,640);c.fillStyle='#080d12';c.fillRect(0,0,360,640);c.fillStyle='#b9c7d3';c.font='14px sans-serif';c.textAlign='center';c.fillText(this.status==='ready'?'点击开始并控制方向':'',180,TOP-14);c.fillStyle='#101c25';c.fillRect(LEFT-2,TOP-2,BOARD+4,BOARD+4);c.strokeStyle='#334958';c.lineWidth=2;c.strokeRect(LEFT-2,TOP-2,BOARD+4,BOARD+4);c.fillStyle='#f4c542';c.beginPath();c.arc(LEFT+this.food.x*CELL+8,TOP+this.food.y*CELL+8,6,0,Math.PI*2);c.fill();this.snake.forEach((p,i)=>{c.fillStyle=i===0?'#8ce36a':'#42b85a';c.fillRect(LEFT+p.x*CELL+1,TOP+p.y*CELL+1,CELL-2,CELL-2)});if(this.status==='ready'||this.status==='paused'||this.status==='over'){c.fillStyle='rgba(0,0,0,.58)';c.fillRect(LEFT,TOP,BOARD,BOARD);c.fillStyle='#fff';c.font='bold 24px sans-serif';c.fillText(this.status==='ready'?'准备开始':this.status==='paused'?'已暂停':'游戏结束',180,TOP+145);c.font='16px sans-serif';c.fillText(this.status==='ready'?'点击开始并控制方向':this.status==='paused'?'点击继续':'点击重新开始',180,TOP+180)}}
}
