// Frame coordinates copied from the original upstream assets/spriteset.jsona.
export const SIMON_ATLAS = Object.freeze({
  title: { x:0, y:0, w:383, h:88 },
  box1: { x:0, y:92, w:188, h:206 }, box1glow: { x:192, y:92, w:188, h:206 },
  box2: { x:387, y:0, w:188, h:206 }, box2glow: { x:579, y:0, w:188, h:206 },
  box3: { x:384, y:210, w:188, h:206 }, box3glow: { x:771, y:0, w:188, h:206 },
  box4: { x:576, y:210, w:188, h:206 }, box4glow: { x:768, y:210, w:188, h:206 },
  musicOn: { x:0, y:302, w:100, h:68 }, musicOff: { x:0, y:374, w:45, h:64 },
});

export function getSimonLayout(width, height) {
  const scale = Math.min(width / 360, height / 600);
  const boxW = 94 * scale, boxH = 103 * scale, gap = 26 * scale;
  const centerX = width / 2, centerY = height * 0.52;
  const positions = [
    { x:centerX-gap-boxW, y:centerY-gap-boxH },
    { x:centerX+gap, y:centerY-gap-boxH },
    { x:centerX+gap, y:centerY+gap },
    { x:centerX-gap-boxW, y:centerY+gap },
  ];
  return { scale, centerX, centerY, title:{x:centerX-95.75*scale,y:22*scale,w:191.5*scale,h:44*scale}, boxes:positions.map(p=>({...p,w:boxW,h:boxH})), music:{x:width-58*scale,y:height-48*scale,w:50*scale,h:34*scale} };
}

export function hitTestSimonBox(x,y,layout) {
  return layout.boxes.findIndex(box=>x>=box.x&&x<=box.x+box.w&&y>=box.y&&y<=box.y+box.h);
}

export function drawSimon(ctx, atlasImage, snapshot, width, height) {
  const layout=getSimonLayout(width,height);
  ctx.clearRect(0,0,width,height);ctx.fillStyle='#000';ctx.fillRect(0,0,width,height);
  const title=SIMON_ATLAS.title;ctx.drawImage(atlasImage,title.x,title.y,title.w,title.h,layout.title.x,layout.title.y,layout.title.w,layout.title.h);
  layout.boxes.forEach((box,index)=>{
    const frame=SIMON_ATLAS[`box${index+1}${snapshot.litBox===index?'glow':''}`];
    ctx.drawImage(atlasImage,frame.x,frame.y,frame.w,frame.h,box.x,box.y,box.w,box.h);
  });
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${Math.max(16,20*layout.scale)}px Arial`;
  ctx.fillText(`得分 ${snapshot.score}`,layout.centerX,layout.centerY-142*layout.scale);
  const status=snapshot.status==='ready'?'双击开始':snapshot.status==='computer'?'请记住顺序':snapshot.status==='player'?'轮到你了':'记忆失败，点击重来';
  ctx.font=`${Math.max(14,18*layout.scale)}px Arial`;ctx.fillText(status,layout.centerX,layout.centerY+190*layout.scale);
  const music=snapshot.soundEnabled?SIMON_ATLAS.musicOn:SIMON_ATLAS.musicOff;
  ctx.drawImage(atlasImage,music.x,music.y,music.w,music.h,layout.music.x,layout.music.y,layout.music.w,layout.music.h);
  return layout;
}
