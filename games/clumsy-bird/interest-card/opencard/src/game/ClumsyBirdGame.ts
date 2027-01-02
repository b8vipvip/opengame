import assets from './assets.json'

type Status = 'ready' | 'running' | 'paused' | 'over'
export type BirdSnapshot = { status: Status; score: number; best: number }
type BirdImages = Record<string, any>
type Pipe = { x: number; gapY: number; scored: boolean }

const W = 360, H = 640, GROUND_H = 54, BIRD_W = 34, BIRD_H = 24, PIPE_W = 58

export class ClumsyBirdGame {
  private canvas: any
  private ctx: any
  private images: BirdImages = {}
  private status: Status = 'ready'
  private score = 0
  private best = 0
  private birdY = 280
  private velocity = 0
  private pipes: Pipe[] = []
  private elapsed = 0
  private spawnElapsed = 0
  private last = 0
  private raf: any = 0
  private accumulator = 0
  private onState: (s: BirdSnapshot) => void
  private playSound: (name: 'wing'|'hit'|'lose') => void
  constructor(onState: (s: BirdSnapshot) => void, playSound: (name: 'wing'|'hit'|'lose') => void = () => {}) { this.onState = onState; this.playSound = playSound }
  attach(canvas: any, _width: number, _height: number) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d'); canvas.width = W; canvas.height = H
    for (const [key, src] of Object.entries(assets)) {
      if (['wing','hit','lose','theme'].includes(key)) continue
      const img = canvas.createImage(); img.onload = () => { this.images[key] = img; this.draw() }; img.src = src
    }
    this.draw(); return () => this.destroy()
  }
  private emit() { this.onState({ status: this.status, score: this.score, best: this.best }) }
  start() { if (this.status === 'over') this.reset(); if (this.status === 'ready' || this.status === 'paused') { this.status = 'running'; this.last = 0; this.loop(); this.emit() } }
  flap() { if (this.status === 'ready') this.start(); if (this.status !== 'running') return; this.velocity = -330; this.playSound('wing'); this.draw() }
  pause() { if (this.status !== 'running') return; this.status = 'paused'; this.stop(); this.emit(); this.draw() }
  resume() { this.start() }
  reset() { this.stop(); this.status = 'ready'; this.score = 0; this.birdY = 280; this.velocity = 0; this.pipes = []; this.elapsed = 0; this.spawnElapsed = 0; this.emit(); this.draw() }
  destroy() { this.stop(); this.canvas = null; this.ctx = null }
  private loop = () => { if (this.status !== 'running') return; const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (fn: (n:number)=>void) => setTimeout(() => fn(Date.now()),16); this.raf = raf((now:number) => { if (this.status !== 'running') return; const frameDt = this.last ? Math.min(0.1,(now-this.last)/1000) : 1/60; this.last = now; this.accumulator += frameDt; let steps = 0; while (this.accumulator >= 1/60 && steps < 3) { this.step(1/60); this.accumulator -= 1/60; steps++ }; if (steps === 3 && this.accumulator > 1/60) this.accumulator = 0; this.draw(); this.loop() }) }
  private stop() { if (this.raf) { if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this.raf); else clearTimeout(this.raf) }; this.raf = 0; this.last = 0; this.accumulator = 0 }
  private step(dt:number) {
    this.elapsed += dt; this.spawnElapsed += dt; this.velocity += 920 * dt; this.birdY += this.velocity * dt
    if (this.spawnElapsed >= 1.52) { this.spawnElapsed = 0; this.pipes.push({ x: W + 8, gapY: 180 + Math.random() * 250, scored: false }) }
    for (const p of this.pipes) { p.x -= 120 * dt; if (!p.scored && p.x + PIPE_W < 90) { p.scored = true; this.score++; this.best = Math.max(this.best,this.score); this.emit() } }
    this.pipes = this.pipes.filter(p => p.x > -PIPE_W - 4)
    if (this.birdY < -10 || this.birdY + BIRD_H > H - GROUND_H) return this.end()
    for (const p of this.pipes) { const bx=88, by=this.birdY+4, br=27; const overlapX=bx+br>p.x && bx-br<p.x+PIPE_W; const inGap=by>p.gapY-95 && by<p.gapY+95; if (overlapX && !inGap) return this.end() }
  }
  private end() { this.status='over'; this.stop(); this.playSound('hit'); this.playSound('lose'); this.emit(); this.draw() }
  private draw() {
    const c=this.ctx; if (!c || !this.canvas) return; c.clearRect(0,0,W,H); c.fillStyle='#70c5ce'; c.fillRect(0,0,W,H)
    const bg=this.images.background; if (bg) c.drawImage(bg,0,0,W,H-GROUND_H)
    for (const p of this.pipes) { const pipe=this.images.pipe; if (pipe) { c.save(); c.translate(p.x,p.gapY-95); c.scale(1,-1); c.drawImage(pipe,0,0,PIPE_W,Math.min(330,H)); c.restore(); c.drawImage(pipe,p.x,p.gapY+95-330,PIPE_W,330) } else { c.fillStyle='#5aab35'; c.fillRect(p.x,0,PIPE_W,p.gapY-95); c.fillRect(p.x,p.gapY+95,PIPE_W,H-GROUND_H-p.gapY-95) } }
    const ground=this.images.ground; if (ground) { c.drawImage(ground,0,H-GROUND_H,W,GROUND_H) } else { c.fillStyle='#ded895'; c.fillRect(0,H-GROUND_H,W,GROUND_H) }
    const bird=this.images.bird; if (bird) { const frame=this.status==='running' ? Math.floor(this.elapsed*12)%3 : 0; c.save(); c.translate(88,this.birdY+BIRD_H/2); c.rotate(Math.max(-0.5,Math.min(0.7,this.velocity/600))); c.drawImage(bird,frame*85,0,85,60,-BIRD_W/2,-BIRD_H/2,BIRD_W,BIRD_H); c.restore() } else { c.fillStyle='#f6cf45'; c.beginPath(); c.arc(88,this.birdY+12,12,0,Math.PI*2); c.fill() }
    c.fillStyle='#fff'; c.strokeStyle='#543'; c.lineWidth=3; c.font='bold 32px sans-serif'; c.textAlign='center'; c.strokeText(String(this.score),W/2,58); c.fillText(String(this.score),W/2,58)
    if (this.status==='ready') { const atlas=this.images.uiAtlas; if (atlas) c.drawImage(atlas,0,0,351,145,(W-175)/2,150,175,72); c.font='bold 20px sans-serif'; c.fillStyle='#fff'; c.fillText('点击屏幕开始',W/2,300); c.font='14px sans-serif'; c.fillText('轻触拍翼，穿过管道',W/2,328) }
    if (this.status==='paused' || this.status==='over') { c.fillStyle='rgba(0,0,0,.42)'; c.fillRect(0,0,W,H); const atlas=this.images.uiAtlas; if (atlas && this.status==='over') c.drawImage(atlas,0,155,245,132,(W-122)/2,190,122,66); c.fillStyle='#fff'; c.font='bold 24px sans-serif'; c.fillText(this.status==='paused'?'已暂停':'游戏结束',W/2,310); c.font='16px sans-serif'; c.fillText(`得分 ${this.score}   最佳 ${this.best}`,W/2,344); c.fillText(this.status==='paused'?'点击继续':'点击重新开始',W/2,380) }
  }
}
