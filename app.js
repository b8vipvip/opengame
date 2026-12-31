'use strict';
const G=[['jump','跳一跳','🐸','按住蓄力，松开跳跃','连续跳上更多平台'],['flappy','像素鸟','🐤','点击屏幕或按空格起飞','躲开水管，飞得更远'],['2048','2048','🔢','上下左右滑动合并数字','努力合成 2048'],['snake','贪吃蛇','🐍','滑动或方向键控制小蛇','吃果实，让小蛇变长'],['tetris','俄罗斯方块','🧩','方向键或左右滑动移动，点击旋转，下滑下降','消除完整行得分'],['breakout','打砖块','🧱','左右移动挡板接住弹球','击碎全部砖块'],['fruit','水果切切乐','🍉','在水果上快速划动','切开水果，避开炸弹'],['mole','打地鼠','🐹','地鼠出现时快速点击','限时挑战手速'],['watermelon','合成大西瓜','🍊','点击空格投放水果','合并相同水果升级'],['match3','消消乐','💎','点击相邻宝石进行交换','连成三个或更多即可消除']];
const Logic=window.OpenGameLogic;
const $=s=>document.querySelector(s),cv=$('#game'),c=cv.getContext('2d');let cur,game,score=0,active=false,raf=0,last=0,down=null;
const R=(a,b)=>Math.random()*(b-a)+a,C=a=>a[Math.floor(Math.random()*a.length)];
G.forEach(a=>{let e=document.createElement('button');e.className='card';e.innerHTML='<div class="ico">'+a[2]+'</div><b>'+a[1]+'</b><small>'+a[4]+'</small>';e.onclick=()=>open(a);$('#grid').append(e)});
function open(a){cur=a;$('#home').classList.add('hide');$('#play').classList.remove('hide');$('#title').textContent=a[1];$('#hint').textContent=a[4];$('#tip').textContent=a[3];reset()}
function reset(){stop();score=0;$('#score').textContent='0';game=make(cur[0]);$('#overlay').classList.remove('gone');$('#emoji').textContent=cur[2];$('#msg').textContent='准备开始';$('#desc').textContent=cur[4];$('#start').textContent='开始游戏';draw()}
function start(){resetGame();active=true;$('#overlay').classList.add('gone');last=0;raf=requestAnimationFrame(loop)}
function resetGame(){stop();score=0;$('#score').textContent='0';game=make(cur[0])}
function stop(){active=false;cancelAnimationFrame(raf)}
function add(n){score+=n;$('#score').textContent=score}
function end(s){if(!active)return;active=false;cancelAnimationFrame(raf);$('#overlay').classList.remove('gone');$('#msg').textContent=s;$('#desc').textContent='本次得分：'+score+' 分，再玩一次刷新纪录吧！';$('#start').textContent='再玩一次'}
function loop(t){if(!active)return;game.tick(Math.min(.04,(t-last)/1000||0));last=t;draw();if(active)raf=requestAnimationFrame(loop)}
function draw(){c.fillStyle='#111a34';c.fillRect(0,0,720,900);game&&game.draw()}
function T(s,x,y,z=30,col='#fff'){c.fillStyle=col;c.font='800 '+z+'px system-ui';c.textAlign='center';c.fillText(s,x,y)}
function B(x,y,w,h,col,r=10){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function pos(e){let r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*900}}
cv.onpointerdown=e=>{e.preventDefault();if(cv.setPointerCapture)cv.setPointerCapture(e.pointerId);down=pos(e);if(active&&game.down)game.down(down)};
cv.onpointermove=e=>{if(down&&active&&game.move)game.move(pos(e),down)};
function finishPointer(e){if(!down)return;if(active&&game.up)game.up(pos(e),down);down=null}
cv.onpointerup=finishPointer;
cv.onpointercancel=()=>{down=null};
cv.onlostpointercapture=()=>{down=null};
onkeydown=e=>{if(active&&game.key){const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup','arrowdown',' '].includes(k))e.preventDefault();game.key(k)}};
$('#back').onclick=()=>{stop();$('#play').classList.add('hide');$('#home').classList.remove('hide')};$('#start').onclick=start;$('#again').onclick=start;
function make(id){return ({jump,flappy,g2048,snake,tetris,breakout,fruit,mole,watermelon,match3})[id==='2048'?'g2048':id]()}
function jump(){
  let player={x:320,y:660,w:48,h:60,vx:0,vy:0},camera=0,charging=false,power=0,grounded=true,landed=0,highest=0;
  const platforms=[{x:250,y:720,w:220,id:0}];
  function addPlatform(){
    const last=platforms[platforms.length-1];
    platforms.push({x:R(65,540),y:last.y- R(105,145),w:Math.max(82,145-platforms.length*1.2),id:last.id+1});
  }
  for(let i=0;i<18;i++)addPlatform();
  return {
    draw(){
      platforms.forEach(p=>{const sy=p.y-camera;if(sy>-40&&sy<940){B(p.x,sy,p.w,18,p.id===0?'#5fe0c2':'#817bff',8);T(p.id===0?'起点':'',p.x+p.w/2,sy-8,12,'#b9c3ed')}});
      T('🐸',player.x+player.w/2,player.y-camera+player.h-3,52);
      T('第 '+(highest+1)+' 级平台',360,72,22,'#dce5ff');
      if(charging)B(230,835,260*power,15,'#65e5d4');
    },
    tick(dt){
      if(charging)power=Math.min(1,power+dt*1.35);
      const previousBottom=player.y+player.h;
      if(!grounded){
        player.vy+=1500*dt;player.x+=player.vx*dt;player.y+=player.vy*dt;
        player.x=Math.max(0,Math.min(720-player.w,player.x));
        const nextBottom=player.y+player.h;
        if(player.vy>0){
          for(const p of platforms){
            if(Logic.landedOnPlatform(previousBottom,nextBottom,p.y,player.x,player.x+player.w,p.x,p.x+p.w,player.vy)){
              player.y=p.y-player.h;player.vy=0;player.vx=0;grounded=true;landed=p.id;
              if(p.id>highest){highest=p.id;add(10);if(platforms[platforms.length-1].id-p.id<5)for(let i=0;i<8;i++)addPlatform()}
              break;
            }
          }
        }
      }
      if(player.y-camera>930||player.x+player.w<0||player.x>720)end('没有踩中平台！');
      const target=player.y-300;if(target>camera)camera=target;
    },
    down(p){if(grounded&&!charging){charging=true;power=0;player.targetX=p.x-player.w/2}},
    move(p){if(charging&&grounded)player.x=Math.max(0,Math.min(720-player.w,p.x-player.w/2))},
    up(p,start){if(!charging||!grounded)return;charging=false;grounded=false;player.vy=-(500+power*620);player.vx=Math.max(-220,Math.min(220,(p.x-start.x)*1.4));power=0},
    key(k){if(k==='arrowleft'||k==='a')player.x=Math.max(0,player.x-28);if(k==='arrowright'||k==='d')player.x=Math.min(720-player.w,player.x+28);if(k===' '&&grounded){charging=true;power=.45;setTimeout(()=>{if(charging)this.up({x:player.x+player.w/2},{x:player.x+player.w/2})},180)}}
  };
}
function flappy(){let y=440,v=0,p=[],n=0;function spawn(){p.push({x:760,g:R(300,570),done:false})}spawn();return{draw(){T('🐤',150,y,60);p.forEach(o=>{B(o.x,0,85,o.g-100,'#58d6a8');B(o.x,o.g+100,85,900-o.g-100,'#58d6a8')})},tick(dt){v+=1000*dt;y+=v*dt;p.forEach(o=>{o.x-=220*dt;if(o.x+85<150&&!o.done){o.done=true;n++;add(1)}});if(p[p.length-1].x<420)spawn();p=p.filter(o=>o.x>-100);let o=p.find(o=>o.x<195&&o.x+85>105);if(y<0||y>880||(o&&(y<o.g-75||y>o.g+75)))end('飞行结束')},down(){v=-400},key(k){if(k===' '||k==='arrowup')v=-400}}}
function g2048(){
  let a=Array(16).fill(0),won=false;
  function spawn(){const empty=a.map((v,i)=>v===0?i:-1).filter(i=>i>=0);if(!empty.length)return false;a[C(empty)]=Math.random()<.9?2:4;return true}
  function over(){if(!Logic.has2048Move(a))end('没有可合并的数字了！')}
  function slide(direction){
    const before=a.slice();
    for(let row=0;row<4;row++){
      const indexes=Array.from({length:4},(_,i)=>direction==='left'||direction==='right'?row*4+i:i*4+row);
      if(direction==='right'||direction==='down')indexes.reverse();
      const merged=Logic.mergeLine2048(indexes.map(i=>a[i]));
      indexes.forEach((index,i)=>a[index]=merged.line[i]);
      if(merged.score)add(merged.score);
    }
    if(a.some((v,i)=>v!==before[i])){
      spawn();
      if(a.includes(2048)&&!won){won=true;$('#msg').textContent='达成 2048！继续挑战更高分数';}
      over();
    }
  }
  spawn();spawn();
  return {
    draw(){a.forEach((v,i)=>{const x=55+i%4*155,y=165+Math.floor(i/4)*155;const colors={0:'#202a48',2:'#6677b8',4:'#7d70bd',8:'#a56aa8',16:'#c66e91',32:'#d98472',64:'#e6a45e',128:'#d9bd63',256:'#94bd73',512:'#67bca0',1024:'#58b9c4',2048:'#65e5d4'};B(x,y,140,140,colors[v]||'#5b8ec9',18);if(v)T(v,x+70,y+87,v>=1024?30:40)});T('合并相同数字，凑出 2048',360,105,22,'#dce5ff');},
    tick(){},
    key(k){if(k.includes('left'))slide('left');else if(k.includes('right'))slide('right');else if(k.includes('up'))slide('up');else if(k.includes('down'))slide('down')},
    down(p){this.start=p},
    up(p,s){if(!s)return;const dx=p.x-s.x,dy=p.y-s.y;if(Math.max(Math.abs(dx),Math.abs(dy))>24)slide(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))}
  };
}
function snake(){
  let a=[{x:8,y:8},{x:7,y:8},{x:6,y:8}],d={x:1,y:0},pending=null,f={x:12,y:8},t=0;
  function turn(x,y){pending=Logic.queueSnakeDirection(d,pending,{x,y})}
  return {
    draw(){
      for(let y=0;y<20;y++)for(let x=0;x<20;x++)B(40+x*32,110+y*32,29,29,'#1d2948',5);
      a.forEach((p,i)=>B(42+p.x*32,112+p.y*32,26,26,i?'#5cdbbc':'#b4ffe8',7));
      if(f)T('🍎',56+f.x*32,139+f.y*32,26);
    },
    tick(dt){
      t+=dt;if(t<.14)return;t-=.14;
      if(pending){d=pending;pending=null}
      const step=Logic.stepSnake(a,d,f,20,20);
      if(step.collision){end('小蛇撞到了！');return}
      a=step.body;
      if(step.ate){add(10);f=Logic.placeSnakeFood(a,20,20);if(!f)end('挑战成功！')}
    },
    key(k){
      if(k==='arrowup'||k==='w')turn(0,-1);
      if(k==='arrowdown'||k==='s')turn(0,1);
      if(k==='arrowleft'||k==='a')turn(-1,0);
      if(k==='arrowright'||k==='d')turn(1,0);
    },
    up(p,s){
      const x=p.x-s.x,y=p.y-s.y;
      if(Math.max(Math.abs(x),Math.abs(y))<24)return;
      if(Math.abs(x)>Math.abs(y))turn(x>0?1:-1,0);else turn(0,y>0?1:-1);
    }
  };
}
function tetris(){
  let a=Array.from({length:20},()=>Array(10).fill(''));
  const shapes=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]];
  let p,t=0;
  function next(){
    const s=C(shapes).map(r=>r.slice());
    p={s,x:Math.floor((10-s[0].length)/2),y:0,col:C(['#65d9d0','#e8c75b','#9c83ff','#65a9ff'])};
  }
  function fit(x,y,s){
    return s.every((r,j)=>r.every((v,i)=>!v||(x+i>=0&&x+i<10&&y+j>=0&&y+j<20&&!a[y+j][x+i])));
  }
  function lock(){
    p.s.forEach((r,j)=>r.forEach((v,i)=>{if(v)a[p.y+j][p.x+i]=p.col}));
    const result=Logic.clearFullRows(a);
    a=result.board;if(result.cleared)add(result.cleared*result.cleared*100);
    next();if(!fit(p.x,p.y,p.s))end('方块堆满了！');
  }
  function descend(){if(fit(p.x,p.y+1,p.s))p.y++;else lock()}
  function horizontal(offset){
    const step=Math.sign(offset);
    for(let i=0;i<Math.abs(offset);i++){
      if(!fit(p.x+step,p.y,p.s))break;
      p.x+=step;
    }
  }
  function rotate(){
    const s=p.s[0].map((_,i)=>p.s.map(r=>r[i]).reverse());
    for(const offset of [0,-1,1,-2,2]){
      if(fit(p.x+offset,p.y,s)){p.s=s;p.x+=offset;break}
    }
  }
  next();
  return{
    draw(){
      a.forEach((r,y)=>r.forEach((v,x)=>B(121+x*48,95+y*34,44,30,v||'#202b49',5)));
      p.s.forEach((r,y)=>r.forEach((v,x)=>{if(v)B(121+(p.x+x)*48,95+(p.y+y)*34,44,30,p.col,5)}));
    },
    tick(dt){t+=dt;if(t>=.65){t-=.65;descend()}},
    key(k){
      if(k==='arrowleft')horizontal(-1);
      else if(k==='arrowright')horizontal(1);
      else if(k==='arrowdown'){t=0;descend()}
      else if(k==='arrowup'||k===' ')rotate();
    },
    up(p,s){
      const dx=p.x-s.x,dy=p.y-s.y;
      if(Math.max(Math.abs(dx),Math.abs(dy))<24){rotate();return}
      if(Math.abs(dx)>Math.abs(dy))horizontal(Math.sign(dx)*Math.max(1,Math.round(Math.abs(dx)/48)));
      else if(dy>0){t=0;descend()}
      else rotate();
    }
  };
}
function breakout(){
  let x=290,bx=360,by=650,vx=250,vy=-330,previousX=bx,previousY=by;
  const radius=13,paddleY=790,paddleW=140,paddleH=20;
  const bricks=Array.from({length:40},(_,i)=>({x:55+i%8*78,y:130+Math.floor(i/8)*48,w:68,h:34,on:true}));
  function clampPaddle(value){x=Math.max(0,Math.min(720-paddleW,value))}
  function reflectFromBrick(o){
    const left=o.x-radius,right=o.x+o.w+radius,top=o.y-radius,bottom=o.y+o.h+radius;
    const wasAbove=previousY+radius<=o.y,wasBelow=previousY-radius>=o.y+o.h;
    const wasLeft=previousX+radius<=o.x,wasRight=previousX-radius>=o.x+o.w;
    if(wasAbove||wasBelow)vy=-vy;
    else if(wasLeft||wasRight)vx=-vx;
    else {const dx=bx-(o.x+o.w/2),dy=by-(o.y+o.h/2);if(Math.abs(dx/o.w)>Math.abs(dy/o.h))vx=-vx;else vy=-vy}
    bx=Math.max(left,Math.min(right,bx));by=Math.max(top,Math.min(bottom,by));
  }
  return{
    draw(){
      bricks.filter(o=>o.on).forEach(o=>B(o.x,o.y,o.w,o.h,['#f47c91','#e6b65f','#8b83ff','#54d8c1'][Math.floor((o.y-130)/48)%4],7));
      B(x,paddleY,paddleW,paddleH,'#76e8d8');c.fillStyle='white';c.beginPath();c.arc(bx,by,radius,0,Math.PI*2);c.fill();
    },
    tick(dt){
      previousX=bx;previousY=by;bx+=vx*dt;by+=vy*dt;
      if(bx-radius<0){bx=radius;vx=Math.abs(vx)}else if(bx+radius>720){bx=720-radius;vx=-Math.abs(vx)}
      if(by-radius<0){by=radius;vy=Math.abs(vy)}
      if(vy>0&&previousY+radius<=paddleY&&by+radius>=paddleY&&bx+radius>=x&&bx-radius<=x+paddleW){
        by=paddleY-radius;vy=-Math.abs(vy);const offset=(bx-(x+paddleW/2))/(paddleW/2);vx=Math.max(-520,Math.min(520,vx+offset*210));
      }
      for(const o of bricks){
        if(!o.on||bx+radius<o.x||bx-radius>o.x+o.w||by+radius<o.y||by-radius>o.y+o.h)continue;
        o.on=false;reflectFromBrick(o);add(10);break;
      }
      if(by-radius>900)end('弹球掉落了');else if(!bricks.some(o=>o.on))end('全部击碎！');
    },
    down(p){clampPaddle(p.x-paddleW/2)},
    move(p){clampPaddle(p.x-paddleW/2)},
    key(k){if(k.includes('left'))clampPaddle(x-40);if(k.includes('right'))clampPaddle(x+40)}
  };
}
function fruit(){let a=[],t=0;return{draw(){a.forEach(o=>T(o.b?'💣':o.i,o.x,o.y,58))},tick(dt){t+=dt;if(t>.65){t=0;for(let i=0;i<2;i++)a.push({x:R(80,640),y:930,vx:R(-130,130),vy:R(-900,-650),i:C(['🍉','🍊','🍎','🍍','🥝','🍓']),b:Math.random()<.12,cut:0})}a.forEach(o=>{o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=950*dt});a=a.filter(o=>o.y<1000&&!o.cut)},move(p){a.forEach(o=>{if(!o.cut&&Math.hypot(o.x-p.x,o.y-p.y)<48){o.cut=1;if(o.b)end('碰到炸弹了！');else add(10)}})},down(p){this.move(p)}}}
function mole(){let n=-1,t=0,tm=25;return{draw(){for(let i=0;i<9;i++){let x=145+i%3*215,y=300+(i/3|0)*190;c.fillStyle='#3a2943';c.beginPath();c.ellipse(x,y+35,66,35,0,0,7);c.fill();T(i===n?'🐹':'🕳️',x,y+15,58)}T('剩余 '+Math.ceil(tm)+' 秒',360,95,27)},tick(dt){tm-=dt;t+=dt;if(t>.7){t=0;n=R(0,9)|0}if(tm<=0)end('时间到！')},down(p){let i=Math.round((p.y-300)/190)*3+Math.round((p.x-145)/215);if(i===n){add(10);n=-1}}}}
function watermelon(){
  const radii=[0,22,29,37,46,56,67,79,92],fruits=[];
  let nextLevel=1,dropCooldown=0,elapsed=0,serial=0,merging=false;
  const left=82,right=638,floor=820,gravity=1150,danger=175;
  function spawn(x){
    if(dropCooldown>0||active===false)return;
    const r=radii[nextLevel];fruits.push({id:++serial,level:nextLevel,x:Math.max(left+r,Math.min(right-r,x)),y:105,vx:0,vy:30,r,mergeLock:0,age:0});
    dropCooldown=.45;nextLevel=C([1,1,2,2,3]);
  }
  return {
    draw(){
      B(left-9,80,9,floor-80,'#526184',4);B(right,80,9,floor-80,'#526184',4);B(left-9,floor,right-left+18,12,'#526184',5);
      c.setLineDash([10,10]);c.strokeStyle='#e8798f';c.lineWidth=3;c.beginPath();c.moveTo(left,danger);c.lineTo(right,danger);c.stroke();c.setLineDash([]);
      T('危险线',360,danger-12,15,'#f08ca1');T('下一个 '+['','🍒','🍓','🍊','🍋','🍈','🍉','🍍','🍉'][nextLevel],360,55,22,'#dce5ff');
      fruits.forEach(f=>{T(['','🍒','🍓','🍊','🍋','🍈','🍉','🍍','🍉'][Math.min(8,f.level)],f.x,f.y+f.r*.36,Math.max(22,f.r*1.45));});
    },
    tick(dt){
      dropCooldown=Math.max(0,dropCooldown-dt);elapsed+=dt;
      fruits.forEach(f=>{f.age+=dt;f.vy=Math.min(950,f.vy+gravity*dt);f.x+=f.vx*dt;f.y+=f.vy*dt;f.mergeLock=Math.max(0,f.mergeLock-dt);
        if(f.x-f.r<left){f.x=left+f.r;f.vx=Math.abs(f.vx)*.35}
        if(f.x+f.r>right){f.x=right-f.r;f.vx=-Math.abs(f.vx)*.35}
        if(f.y+f.r>floor){f.y=floor-f.r;f.vy=-Math.abs(f.vy)*.12;f.vx*=.94}
      });
      for(let i=0;i<fruits.length;i++)for(let j=i+1;j<fruits.length;j++){
        const a=fruits[i],b=fruits[j],hit=Logic.circleOverlap(a,b);if(!hit.overlap)continue;
        if(a.level===b.level&&a.mergeLock===0&&b.mergeLock===0){
          const merged=Logic.mergeFruit(a,b,radii);if(merged&&merged.merged){
            fruits.splice(j,1);fruits.splice(i,1);
            fruits.push({...merged,id:++serial,vx:(a.vx+b.vx)/2,vy:Math.min(a.vy,b.vy)-100,mergeLock:.18});
            add(merged.level*20);i=-1;break;
          }
        }
        const overlap=hit.minDistance-hit.distance,nx=hit.nx,ny=hit.ny;
        a.x-=nx*overlap*.5;b.x+=nx*overlap*.5;a.y-=ny*overlap*.5;b.y+=ny*overlap*.5;
        const relative=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
        if(relative<0){const impulse=-relative*.42;a.vx-=impulse*nx;a.vy-=impulse*ny;b.vx+=impulse*nx;b.vy+=impulse*ny}
      }
      if(fruits.some(f=>f.age>1.2&&f.y-f.r<danger&&Math.abs(f.vy)<60)){if(!merging){merging=true;elapsed=0}else if(elapsed>1.8)end('水果堆到危险线了！')}else{merging=false;elapsed=0}
    },
    down(p){spawn(p.x)},
    key(k){if(k===' '||k==='arrowdown')spawn(360)}
  };
}
function match3(){
  let a=Logic.createMatch3Board(),selected=null,notice=0;
  function shuffle(){a=Logic.createMatch3Board();selected=null;notice=2}
  return {
    draw(){
      a.forEach((row,y)=>row.forEach((v,x)=>{const xx=62+x*75,yy=170+y*75;B(xx,yy,66,66,['#ff7797','#6fd8c5','#8e83ff','#f4c86a','#78aaff'][v],12);T(['●','◆','✦','♥','★'][v],xx+33,yy+47,34);if(selected&&selected.x===x&&selected.y===y){c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(xx+2,yy+2,62,62)}}));
      T(notice>0?'棋盘已重排，继续挑战！':'交换相邻宝石，匹配三个或更多',360,95,22,'#dce5ff');
    },
    tick(dt){notice=Math.max(0,notice-dt)},
    down(p){
      const x=Math.floor((p.x-62)/75),y=Math.floor((p.y-170)/75);
      if(x<0||x>7||y<0||y>7)return;
      if(!selected){selected={x,y};return}
      if(selected.x===x&&selected.y===y){selected=null;return}
      if(Math.abs(x-selected.x)+Math.abs(y-selected.y)!==1){selected={x,y};return}
      const result=Logic.resolveMatch3(a,selected,{x,y});
      if(result.accepted){a=result.board;add(result.score);if(result.reshuffled)notice=2}
      selected=null;
    },
    key(k){if(k==='r')shuffle()}
  };
}