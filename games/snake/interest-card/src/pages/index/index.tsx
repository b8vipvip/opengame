import {useEffect,useRef,useState} from 'react'
import {Canvas,Text,View} from '@tarojs/components'
import {Button} from '@open-dy/vibecoding-sdk-taro/ui/button'
import {CustomNavSpace} from '@/components/custom-nav-space'
import {useCanvas2D} from '@/lib/canvas-game'
import {SnakeGame,type SnakeSnapshot} from '@/game/SnakeGame'
export default function Index(){
 const[s,setS]=useState<SnakeSnapshot>({status:'ready',score:0,best:0});const ref=useRef<SnakeGame|null>(null)
 const{canvasReady,canvasRef,canvasInitFailed,initCanvas}=useCanvas2D({canvasId:'snake-game-canvas',logicalWidth:360,logicalHeight:640})
 useEffect(()=>{if(!canvasReady||!canvasRef.current)return;const g=new SnakeGame(setS);ref.current=g;g.attach(canvasRef.current,360,640);return()=>{g.destroy();if(ref.current===g)ref.current=null}},[canvasReady,canvasRef]);useEffect(()=>()=>ref.current?.destroy(),[])
 const move=(x:number,y:number)=>ref.current?.setDirection(x,y);const start=()=>{if(s.status==='over')ref.current?.reset();ref.current?.start()}
 return <View className="flex min-h-screen flex-col items-center bg-[#080d12] px-4 text-white"><CustomNavSpace/><View className="py-3 text-center"><Text className="text-xl font-black">经典贪吃蛇</Text><Text className="text-sm text-slate-300">得分 {s.score} · 最高 {s.best}</Text></View><View className="relative min-h-[52vh] w-full max-w-[420px] flex-1 overflow-hidden"><Canvas id="snake-game-canvas" type="2d" className="absolute inset-0 h-full w-full"/>{canvasInitFailed?<Text onClick={()=>initCanvas()}>点击重试</Text>:null}</View><View className="flex flex-col items-center gap-1 py-3"><Button onClick={()=>move(0,-1)}>▲</Button><View className="flex gap-2"><Button onClick={()=>move(-1,0)}>◀</Button><Button onClick={start}>{s.status==='running'?'游戏中':'开始'}</Button><Button onClick={()=>move(1,0)}>▶</Button></View><Button onClick={()=>move(0,1)}>▼</Button><View className="mt-2 flex gap-2"><Button onClick={()=>s.status==='running'?ref.current?.pause():ref.current?.resume()}>{s.status==='running'?'暂停':'继续'}</Button><Button onClick={()=>ref.current?.reset()}>重新开始</Button></View></View></View>
}
