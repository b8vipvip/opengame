type Status='ready'|'running'|'paused'|'over'
export type AsteroidsSnapshot={status:Status;score:number;lives:number;wave:number}
type Rock={x:number;y:number;r:number;vx:number;vy:number;angle:number;spin:number;size:number;points:number[]}
type Bullet={x:number;y:number;vx:number;vy:number;life:number}
type Controls={left:boolean;right:boolean;thrust:boolean;fire:boolean}
const W=360,H=640
export class AsteroidsGame{
 private canvas:any;private ctx:any;private status:Status='ready';private score=0;private lives=3;private wave=1;private ship={x:W/2,y:H/2,a:-Math.PI/2,vx:0,vy:0,inv:0};private rocks:Rock[]=[];private bullets:Bullet[]=[];private controls:Controls={left:false,right:false,thrust:false,fire:false};private fireTimer=0;private last=0;private accumulator=0;private raf:any=0;private onState:(s:AsteroidsSnapshot)=>void;private playSound:(name:'laser'|'explosion')=>void
 constructor(onState:(s:AsteroidsSnapshot)=>void,playSound:(name:'laser'|'explosion')=>void=()=>{}){this.onState=onState;this.playSound=playSound;this.seedRocks()}
 attach(canvas:any,_w:number,_h:number){this.canvas=canvas;this.ctx=canvas.getContext('2d');canvas.width=W;canvas.height=H;this.draw();return()=>this.destroy()}
 private emit(){this.onState({status:this.status,score:this.score,lives:this.lives,wave:this.wave})}
 private seedRocks(){this.rocks=[];for(let i=0;i<5+this.wave;i++){const a=Math.random()*Math.PI*2;const r=30+Math.random()*10;this.rocks.push(this.makeRock(Math.random()*W,Math.random()*H,r,1))}}
 private makeRock(x:number,y:number,r:number,size:number):Rock{const points=Array.from({length:10},()=>r*(.72+Math.random()*.48));return{x,y,r,vx:(Math.random()-.5)*70,vy:(Math.random()-.5)*70,angle:Math.random()*6.28,spin:(Math.random()-.5)*1.2,size,points}}
 start(){if(this.status==='over')this.reset();if(this.status==='ready'||this.status==='paused'){this.status='running';this.last=0;this.loop();this.emit()}}
 pause(){if(this.status!=='running')return;this.status='paused';this.stop();this.emit();this.draw()}
 resume(){this.start()}
 reset(){this.stop();this.status='ready';this.score=0;this.lives=3;this.wave=1;this.ship={x:W/2,y:H/2,a:-Math.PI/2,vx:0,vy:0,inv:0};this.bullets=[];this.controls={left:false,right:false,thrust:false,fire:false};this.seedRocks();this.emit();this.draw()}
 setControl(key:keyof Controls,down:boolean){this.controls[key]=down;if(down&&this.status==='ready')this.start()}
 destroy(){this.stop();this.canvas=null;this.ctx=null}
 private loop=()=>{if(this.status!=='running')return;const raf=typeof requestAnimationFrame==='function'?requestAnimationFrame:(fn:(n:number)=>void)=>setTimeout(()=>fn(Date.now()),16);this.raf=raf((now:number)=>{if(this.status!=='running')return;const frameDt=this.last?Math.min(.1,(now-this.last)/1000):1/60;this.last=now;this.accumulator+=frameDt;let steps=0;while(this.accumulator>=1/60&&steps<3){this.step(1/60);this.accumulator-=1/60;steps++}if(steps===3&&this.accumulator>1/60)this.accumulator=0;this.draw();this.loop()})}
 private stop(){if(this.raf){if(typeof cancelAnimationFrame==='function')cancelAnimationFrame(this.raf);else clearTimeout(this.raf)}this.raf=0;this.last=0;this.accumulator=0}
 private wrap(o:{x:number;y:number}){if(o.x<0)o.x+=W;if(o.x>W)o.x-=W;if(o.y<0)o.y+=H;if(o.y>H)o.y-=H}
 private step(dt:number){const s=this.ship;if(this.controls.left)s.a-=3.8*dt;if(this.controls.right)s.a+=3.8*dt;if(this.controls.thrust){s.vx+=Math.cos(s.a)*210*dt;s.vy+=Math.sin(s.a)*210*dt}const speed=Math.hypot(s.vx,s.vy);if(speed>230){s.vx*=230/speed;s.vy*=230/speed}s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=.995;s.vy*=.995;this.wrap(s);s.inv=Math.max(0,s.inv-dt)
 this.fireTimer-=dt;if(this.controls.fire&&this.fireTimer<=0){this.bullets.push({x:s.x+Math.cos(s.a)*16,y:s.y+Math.sin(s.a)*16,vx:s.vx+Math.cos(s.a)*380,vy:s.vy+Math.sin(s.a)*380,life:1.2});this.playSound('laser');this.fireTimer=.22}
 for(const b of this.bullets){b.x+=b.vx*dt;b.y+=b.vy*dt;this.wrap(b);b.life-=dt}this.bullets=this.bullets.filter(b=>b.life>0)
 for(const r of this.rocks){r.x+=r.vx*dt;r.y+=r.vy*dt;r.angle+=r.spin*dt;this.wrap(r)}
 for(const b of [...this.bullets]){const ri=this.rocks.findIndex(r=>Math.hypot(r.x-b.x,r.y-b.y)<r.r);if(ri>=0){const r=this.rocks.splice(ri,1)[0];this.playSound('explosion');this.bullets=this.bullets.filter(x=>x!==b);this.score+=r.size===1?20:r.size===2?50:100;if(r.size>1){for(let i=0;i<2;i++)this.rocks.push(this.makeRock(r.x,r.y,r.r*.58,r.size-1))}this.emit()}}
 if(s.inv<=0&&this.rocks.some(r=>Math.hypot(r.x-s.x,r.y-s.y)<r.r+10)){this.lives--;this.playSound('explosion');s.x=W/2;s.y=H/2;s.vx=s.vy=0;s.inv=2;this.emit();if(this.lives<=0){this.status='over';this.stop();this.emit();return}}
 if(this.rocks.length===0){this.wave++;this.seedRocks();this.emit()}}
 private draw(){const c=this.ctx;if(!c)return;c.clearRect(0,0,W,H);c.fillStyle='#05070c';c.fillRect(0,0,W,H);c.fillStyle='#fff';for(let i=0;i<65;i++){const x=(i*83+31)%W,y=(i*137+19)%H;c.fillRect(x,y,1.4,1.4)}c.strokeStyle='#f4f6fa';c.lineWidth=1.8;c.lineJoin='round';for(const r of this.rocks){c.save();c.translate(r.x,r.y);c.rotate(r.angle);c.beginPath();for(let i=0;i<r.points.length;i++){const a=i/r.points.length*Math.PI*2,x=Math.cos(a)*r.points[i],y=Math.sin(a)*r.points[i];if(i){c.lineTo(x,y)}else{c.moveTo(x,y)}}c.closePath();c.stroke();c.restore()}c.fillStyle='#fff';for(const b of this.bullets){c.beginPath();c.arc(b.x,b.y,2.3,0,Math.PI*2);c.fill()}const s=this.ship;if(s.inv<=0||Math.floor(Date.now()/120)%2===0){c.save();c.translate(s.x,s.y);c.rotate(s.a);c.beginPath();c.moveTo(17,0);c.lineTo(-12,-10);c.lineTo(-7,0);c.lineTo(-12,10);c.closePath();c.stroke();if(this.controls.thrust){c.beginPath();c.moveTo(-10,-5);c.lineTo(-19,0);c.lineTo(-10,5);c.stroke()}c.restore()}if(this.status!=='running'){c.fillStyle='#fff';c.textAlign='center';c.font='bold 24px sans-serif';c.fillText(this.status==='ready'?'点击开始挑战':this.status==='paused'?'已暂停':'游戏结束',W/2,H/2-8);c.font='15px sans-serif';c.fillText(this.status==='ready'?'按住方向并开火开始':this.status==='paused'?'点击继续':'点击重新开始',W/2,H/2+24)}}
}
