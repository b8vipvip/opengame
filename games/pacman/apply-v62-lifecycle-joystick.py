from pathlib import Path

def replace_once(path, old, new):
    p = Path(path)
    s = p.read_text(encoding="utf-8")
    if old in s: s = s.replace(old, new, 1)
    elif new not in s: raise SystemExit(f"V62 patch anchor missing: {path}")
    p.write_text(s, encoding="utf-8")

Path("games/pacman/src/game/pacman-engine/game/render/gameLoopScheduler.mjs").write_text("""export function createGameLoopScheduler(scheduleFn = setTimeout, cancelFn = clearTimeout) {
  let handle = null, generation = 0;
  return {
    schedule(callback, delay) {
      if (handle !== null) return false;
      const ticket = generation;
      handle = scheduleFn(() => { if (ticket !== generation) return; handle = null; callback(); }, delay);
      return true;
    },
    cancel() { generation += 1; if (handle !== null) cancelFn(handle); handle = null; },
    isScheduled() { return handle !== null; },
  };
}
exports.createGameLoopScheduler = createGameLoopScheduler;
""", encoding="utf-8")
Path("games/pacman/src/game/pacman-engine/game/render/gameLoopScheduler.d.mts").write_text("""export interface GameLoopScheduler { schedule(callback: () => void, delay: number): boolean; cancel(): void; isScheduled(): boolean; }
export function createGameLoopScheduler(scheduleFn?: (callback: () => void, delay: number) => ReturnType<typeof setTimeout>, cancelFn?: (handle: ReturnType<typeof setTimeout>) => void): GameLoopScheduler;
""", encoding="utf-8")

replace_once("games/pacman/src/game/pacman-engine/game/Game.ts", 'import { animationLoop } from "./render/animationLoop";', 'import { animationLoop } from "./render/animationLoop";\nimport { createGameLoopScheduler } from "./render/gameLoopScheduler.mjs";')
replace_once("games/pacman/src/game/pacman-engine/game/Game.ts", '  private destroyed = false;', '  private destroyed = false;\n  private loopScheduler = createGameLoopScheduler();')
replace_once("games/pacman/src/game/pacman-engine/game/Game.ts", '''  public reset = () => {
    this.score.set(0);''', '''  public reset = () => {
    this.loopScheduler.cancel();
    this.timer.reset();
    this.score.set(0);''')
replace_once("games/pacman/src/game/pacman-engine/game/Game.ts", '''  public setCanvasContext2d = (canvasContext2d: CanvasRenderingContext2D) => {
    console.debug("set canvas context");
    this.canvasContext2d = canvasContext2d;
    this.render();
  };''', '''  public setCanvasContext2d = (canvasContext2d: CanvasRenderingContext2D) => {
    this.canvasContext2d = canvasContext2d;
    this.render();
  };
  public clearCanvasContext2d = () => { this.canvasContext2d = null; };
  public scheduleAnimationLoop = () => {
    if (this.destroyed || !this.started || this.pause || this.gameOver) return;
    this.loopScheduler.schedule(() => animationLoop(this)(), this.refreshRate);
  };
  public runAnimationLoop = () => {
    this.loopScheduler.cancel();
    if (!this.destroyed && this.started && !this.pause && !this.gameOver) animationLoop(this)();
  };
  public stopAnimationLoop = () => this.loopScheduler.cancel();
  public suspendForHost = () => {
    this.loopScheduler.cancel();
    if (this.started && !this.pause && !this.gameOver) { this.timer.stop(); this.pause = true; }
  };''')
replace_once("games/pacman/src/game/pacman-engine/game/Game.ts", '''  public pauseAndShowMessage = (
    title: string,
    text: string,
    text2?: string
  ) => {
    this.timer.stop();''', '''  public pauseAndShowMessage = (
    title: string,
    text: string,
    text2?: string
  ) => {
    this.loopScheduler.cancel();
    this.timer.stop();''')
replace_once("games/pacman/src/game/pacman-engine/game/Game.ts", '''  public startGame = () => {
    this.destroyed = false;
    // start timer
    this.timer.start();

    this.pause = false;
    this.started = true;
    if (this.level === 0) {
      this.nextLevel();
    }
    console.log("🚀 Game started!");
    console.debug("🏁 Level " + this.level);
    this.onGameStateChange("startGame");

    animationLoop(this)();
  };''', '''  public startGame = () => {
    if (this.started && !this.pause && !this.destroyed && !this.gameOver) return;
    this.destroyed = false;
    this.started = true;
    this.pause = false;
    if (this.level === 0) this.nextLevel();
    this.gameOver = false;
    this.started = true;
    this.pause = false;
    this.timer.start();
    this.onGameStateChange("startGame");
    this.runAnimationLoop();
  };''')
replace_once("games/pacman/src/game/pacman-engine/game/Game.ts", '''  public isStarted = () => this.started;
  public isPaused = () => this.pause;
  public isGameOver = () => this.gameOver;
  public isDestroyed = () => this.destroyed;
  public destroy = () => { this.destroyed = true; this.pause = true; this.started = false; };

  public forcePause = () => {
    this.timer.stop();
    this.pauseAndShowMessage("Pause", "Click to Resume");
  };

  public forceResume = () => {
    this.pause = false;
    this.timer.start();
    this.onGameStateChange("ForceResume");
  };''', '''  public isStarted = () => this.started;
  public isPaused = () => this.pause;
  public isGameOver = () => this.gameOver;
  public isDestroyed = () => this.destroyed;
  public destroy = () => {
    this.loopScheduler.cancel(); this.destroyed = true; this.pause = true; this.started = false;
    this.timer.stop(); this.canvasContext2d = null;
  };
  public forcePause = () => {
    if (!this.started || this.pause || this.gameOver || this.destroyed) return;
    this.pauseAndShowMessage("Pause", "Click to Resume");
  };
  public forceResume = () => {
    if (this.destroyed || this.gameOver) return;
    if (!this.started) { this.startGame(); return; }
    if (!this.pause) return;
    this.pause = false; this.timer.start(); this.onGameStateChange("ForceResume"); this.runAnimationLoop();
  };''')
replace_once("games/pacman/src/game/pacman-engine/game/Game.ts", '  public endGame = (allLevelsCompleted = false) => {\n    console.info(', '  public endGame = (allLevelsCompleted = false) => {\n    this.loopScheduler.cancel();\n    console.info(')

Path("games/pacman/src/game/pacman-engine/game/Timer.ts").write_text("""export class Timer {
  private time_diff = 0;
  private time_start = 0;
  private running = false;
  public start = () => { if (this.running) return; this.time_start = Date.now(); this.running = true; };
  public stop = () => { if (!this.running) return; this.time_diff += Date.now() - this.time_start; this.time_start = 0; this.running = false; };
  public reset = () => { this.time_diff = 0; this.time_start = 0; this.running = false; };
  public get_time_diff = () => this.time_diff + (this.running ? Date.now() - this.time_start : 0);
}
""", encoding="utf-8")
replace_once("games/pacman/src/game/pacman-engine/game/render/animationLoop.ts", '  //requestAnimationFrame(animationLoop);\n  if (!game.isDestroyed()) setTimeout(animationLoop(game), game.getRefreshRate());', '  if (!game.isPaused() && !game.isDestroyed() && game.isStarted()) game.scheduleAnimationLoop();')
replace_once("games/pacman/src/game/pacman-engine/figures/Pacman.ts", '''  public reset = () => {
    this.unfreeze();
    this.posX = 0;''', '''  public reset = () => {
    this.unfreeze();
    this.directionWatcher.set(null);
    this.beastMode = false;
    this.beastModeTimer = 0;
    this.mouthDir = 1;
    this.angle1 = ANGLE1_RIGHT;
    this.angle2 = ANGLE2_RIGHT;
    this.posX = 0;''')

page = r'''import { useRef, useState } from 'react'
import { Canvas, Text, View } from '@tarojs/components'
import { Button } from '@open-dy/vibecoding-sdk-taro/ui/button'
import Taro, { useDidHide, useDidShow, useReady, useUnload } from '@tarojs/taro'
import { CustomNavSpace } from '@/components/custom-nav-space'
import { Game, type GameState, type GameOverlayMessageEvent } from '@/game/pacman-engine/game/Game'
import { up, down, left, right } from '@/game/pacman-engine/figures/directions'
import { setGameImageFactory } from '@/game/pacman-engine/utils/imageFactory'
import './index.scss'

type Overlay = GameOverlayMessageEvent | null
function translateOverlay(message: GameOverlayMessageEvent): GameOverlayMessageEvent {
  const title = message.title || ''
  if (title === 'Pacman Canvas') return { title: '经典吃豆人', text: '点击开始游戏', text2: '收集豆子，躲避幽灵' }
  if (title === 'Pause') return { title: '游戏暂停', text: '点击继续', text2: '' }
  if (title.startsWith('Level')) return { title: '第 ' + (title.replace(/\D/g, '') || '1') + ' 关', text: '迷宫挑战继续', text2: '点击继续' }
  if (title.startsWith('Game Over')) return { title: '游戏结束', text: message.text.replace('Score:', '本局得分：'), text2: '点击重新开始' }
  if (title.startsWith('You won')) return { title: '挑战成功！', text: '恭喜完成全部关卡', text2: '点击再玩一次' }
  return { title: '经典吃豆人', text: message.text || '点击继续', text2: '' }
}
export default function Index() {
  const gameRef = useRef<Game | null>(null)
  const pageReadyRef = useRef(false), visibleRef = useRef(true)
  const initEpochRef = useRef(0)
  const initRetryRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const resumeAfterShowRef = useRef(false), joystickRectRef = useRef<any>(null)
  const [ready, setReady] = useState(false), [error, setError] = useState('')
  const [snapshot, setSnapshot] = useState<GameState | null>(null)
  const [overlay, setOverlay] = useState<Overlay>({ title: '经典吃豆人', text: '点击开始游戏', text2: '收集豆子，躲避幽灵' })
  const [knob, setKnob] = useState({ x: 0, y: 0 })
  const initializeCanvas = (attempt = 0) => {
    if (!pageReadyRef.current || !visibleRef.current) return
    const epoch = ++initEpochRef.current
    const query = Taro.createSelectorQuery()
    query.select('#pacman-canvas').fields({ node: true, size: true })
    query.select('#pacman-canvas').boundingClientRect()
    query.select('#pacman-joystick').boundingClientRect()
    query.exec((results: any[]) => {
      if (!visibleRef.current || epoch !== initEpochRef.current) return
      const canvas = results?.[0]?.node, rect = results?.[1], joystickRect = results?.[2]
      if (!canvas || !rect?.width || !rect?.height || typeof canvas.getContext !== 'function') {
        if (attempt < 5) {
          if (initRetryRef.current !== null) clearTimeout(initRetryRef.current)
          initRetryRef.current = setTimeout(() => initializeCanvas(attempt + 1), 120)
        } else setError('游戏画布暂不可用，请点击重试。')
        return
      }
      initRetryRef.current = null
      canvas.width = 540; canvas.height = 390
      if (joystickRect?.width && joystickRect?.height) joystickRectRef.current = joystickRect
      setGameImageFactory(() => {
        if (typeof canvas.createImage === 'function') return canvas.createImage() as HTMLImageElement
        if (typeof Image === 'function') return new Image()
        throw new Error('Canvas image factory is unavailable')
      })
      const context = canvas.getContext('2d')
      if (!context) { setError('无法创建游戏画布，请重试。'); return }
      try {
        let game = gameRef.current
        if (!game) {
          game = new Game()
          game.registerGameStateChangeListener(({ payload }) => setSnapshot(payload))
          game.registerGameOverlayMessageListener((message) => setOverlay(translateOverlay(message)))
          gameRef.current = game
        }
        game.setCanvasContext2d(context as CanvasRenderingContext2D)
        if (resumeAfterShowRef.current) { resumeAfterShowRef.current = false; game.forceResume(); setOverlay(null) }
        setSnapshot(game.getGameStateSnapshot()); setError(''); setReady(true)
      } catch (e) { setError(e instanceof Error ? e.message : '游戏初始化失败') }
    })
  }
  useReady(() => { pageReadyRef.current = true; initializeCanvas() })
  useDidShow(() => { visibleRef.current = true; if (pageReadyRef.current) initializeCanvas() })
  useDidHide(() => {
    visibleRef.current = false; initEpochRef.current += 1
    if (initRetryRef.current !== null) clearTimeout(initRetryRef.current)
    initRetryRef.current = null
    const game = gameRef.current
    resumeAfterShowRef.current = !!game && game.isStarted() && !game.isPaused() && !game.isGameOver()
    game?.suspendForHost(); game?.clearCanvasContext2d()
    setReady(false); setKnob({ x: 0, y: 0 })
  })
  useUnload(() => {
    visibleRef.current = false; initEpochRef.current += 1
    if (initRetryRef.current !== null) clearTimeout(initRetryRef.current)
    gameRef.current?.destroy(); gameRef.current = null
  })
  const startOrResume = () => {
    const game = gameRef.current
    if (!game || !ready) return
    if (game.isGameOver()) game.reset()
    if (!game.isStarted()) { game.startGame(); if (game.isPaused()) game.forceResume(); game.setPacmanDirection(right) }
    else if (game.isPaused()) game.forceResume()
    setOverlay(null); setSnapshot(game.getGameStateSnapshot())
  }
  const pause = () => {
    const game = gameRef.current
    if (!game || !game.isStarted() || game.isGameOver()) return
    if (game.isPaused()) { game.forceResume(); setOverlay(null) } else game.forcePause()
    setSnapshot(game.getGameStateSnapshot())
  }
  const restart = () => {
    const game = gameRef.current
    if (!game || !ready) return
    game.reset(); game.startGame(); if (game.isPaused()) game.forceResume()
    game.setPacmanDirection(right); setOverlay(null); setSnapshot(game.getGameStateSnapshot())
  }
  const move = (direction: typeof up) => gameRef.current?.setPacmanDirection(direction)
  const handleJoystick = (event: any) => {
    const touch = event?.touches?.[0] || event?.changedTouches?.[0], rect = joystickRectRef.current
    if (!touch || !rect) return
    const dx = touch.clientX - (rect.left + rect.width / 2), dy = touch.clientY - (rect.top + rect.height / 2)
    const distance = Math.sqrt(dx * dx + dy * dy) || 1, scale = Math.min(1, 42 / distance)
    setKnob({ x: dx * scale, y: dy * scale })
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 14) return
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? right : left)
    else move(dy > 0 ? down : up)
  }
  const resetJoystick = () => setKnob({ x: 0, y: 0 })
  return (
    <View className="pacman-page min-h-screen bg-black px-3 pb-3 text-white">
      <CustomNavSpace />
      <View className="pacman-layout">
        <View className="pacman-board">
          <View className="flex items-center justify-between gap-2 py-2">
            <View><Text className="block text-xl font-extrabold text-yellow-300">经典吃豆人</Text><Text className="mt-1 block text-xs text-slate-400">原版迷宫 · 原版幽灵 AI · 街机规则</Text></View>
            <View className="flex gap-2">
              <View className="min-w-12 rounded-lg bg-slate-900 px-2 py-1 text-center"><Text className="block text-xs text-slate-400">得分</Text><Text className="mt-0.5 block text-sm font-bold">{snapshot?.score ?? 0}</Text></View>
              <View className="min-w-12 rounded-lg bg-slate-900 px-2 py-1 text-center"><Text className="block text-xs text-slate-400">关卡</Text><Text className="mt-0.5 block text-sm font-bold">{snapshot?.level ?? 0}</Text></View>
              <View className="min-w-12 rounded-lg bg-slate-900 px-2 py-1 text-center"><Text className="block text-xs text-slate-400">生命</Text><Text className="mt-0.5 block text-sm font-bold">{snapshot?.lives ?? 3}</Text></View>
            </View>
          </View>
          <View className="pacman-canvas-wrap relative w-full overflow-hidden rounded-lg border border-blue-900 bg-black">
            <Canvas id="pacman-canvas" type="2d" className="block w-full" style={{ width: '100%', height: 'calc((100vw - 24px) * 0.722222)', backgroundColor: '#000000' }} />
            {overlay ? <View className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-center"><Text className="text-2xl font-extrabold text-yellow-300">{overlay.title}</Text><Text className="mt-2 text-sm text-white">{overlay.text}</Text>{overlay.text2 ? <Text className="mt-1 text-xs text-slate-300">{overlay.text2}</Text> : null}</View> : null}
            {error ? <View className="absolute inset-0 flex items-center justify-center bg-black px-6 text-center text-red-200"><Text>{error}</Text><Button onClick={() => initializeCanvas()} className="mt-3 rounded-lg bg-yellow-300 px-4 py-2 text-black">重试</Button></View> : null}
          </View>
        </View>
        <View className="pacman-controls">
          <View className="mt-3 flex gap-2">
            <Button className="h-11 min-w-0 flex-1 rounded-lg bg-yellow-300 text-sm font-bold text-black" disabled={!ready} onClick={startOrResume}>{snapshot?.gameOver ? '再玩一次' : snapshot?.started && !snapshot?.pause ? '继续游戏' : '开始游戏'}</Button>
            <Button className="h-11 min-w-0 flex-1 rounded-lg bg-slate-800 text-sm font-bold text-white" disabled={!ready || !snapshot?.started || snapshot?.gameOver} onClick={pause}>{snapshot?.pause ? '继续' : '暂停'}</Button>
            <Button className="h-11 min-w-0 flex-1 rounded-lg bg-slate-800 text-sm font-bold text-white" disabled={!ready} onClick={restart}>重新开始</Button>
          </View>
          <View id="pacman-joystick" className="pacman-joystick" onTouchStart={handleJoystick} onTouchMove={handleJoystick} onTouchEnd={resetJoystick} onTouchCancel={resetJoystick}>
            <View className="pacman-joystick-base"><View className="pacman-joystick-knob" style={{ transform: 'translate(' + knob.x + 'px, ' + knob.y + 'px)' }}><View className="pacman-joystick-dot" /></View></View>
          </View>
          <Text className="mt-2 block px-1 text-center text-xs leading-5 text-slate-400">滑动摇杆控制方向；吃豆升级，躲避幽灵。</Text>
          <Text className="mt-1 block px-1 text-center text-xs text-slate-500">横向窗口自动切换横屏布局；当前抖音小程序宿主仅保证竖屏。</Text>
        </View>
      </View>
    </View>
  )
}
'''
Path("games/pacman/src/pages/index/index.tsx").write_text(page, encoding="utf-8")
Path("games/pacman/src/pages/index/index.scss").write_text(""".pacman-page { box-sizing: border-box; min-height: 100vh; }
.pacman-layout { display: flex; flex-direction: column; width: 100%; gap: 8px; }
.pacman-board { min-width: 0; width: 100%; }
.pacman-canvas-wrap { width: 100%; }
.pacman-controls { display: flex; flex-direction: column; align-items: center; width: 100%; }
.pacman-controls > view:first-child { width: 100%; }
.pacman-joystick { width: 144px; height: 144px; margin: 14px auto 0; display: flex; align-items: center; justify-content: center; touch-action: none; }
.pacman-joystick-base { width: 132px; height: 132px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #253451, #101827 68%, #080d18); border: 2px solid #29436f; box-shadow: inset 0 4px 14px #0009, 0 5px 18px #0008; display: flex; align-items: center; justify-content: center; }
.pacman-joystick-knob { width: 66px; height: 66px; border-radius: 50%; background: linear-gradient(145deg, #ffe45a, #d6a900); border: 3px solid #fff0a6; box-shadow: 0 4px 12px #0009; display: flex; align-items: center; justify-content: center; }
.pacman-joystick-dot { width: 12px; height: 12px; border-radius: 50%; background: #5a4300; opacity: .7; }
@media screen and (orientation: landscape) {
  .pacman-page { padding-bottom: 8px; }
  .pacman-layout { flex-direction: row; align-items: center; gap: 14px; min-height: calc(100vh - 64px); }
  .pacman-board { flex: 1 1 auto; width: auto; }
  .pacman-board > view:first-child { padding-top: 0; padding-bottom: 6px; }
  .pacman-canvas-wrap canvas { height: min(68vh, 390px) !important; }
  .pacman-controls { flex: 0 0 190px; width: 190px; }
  .pacman-controls > view:first-child { flex-direction: column; }
  .pacman-joystick { margin-top: 8px; }
}
""", encoding="utf-8")
print("V62 lifecycle/joystick/adaptive landscape patch applied")
