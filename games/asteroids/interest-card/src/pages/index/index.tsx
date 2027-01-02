import {useEffect,useRef,useState} from 'react'
import Taro from '@tarojs/taro'
import {Canvas,Text,View} from '@tarojs/components'
import {Button} from '@open-dy/vibecoding-sdk-taro/ui/button'
import {CustomNavSpace} from '@/components/custom-nav-space'
import {useCanvas2D} from '@/lib/canvas-game'
import {AsteroidsGame,type AsteroidsSnapshot} from '@/game/AsteroidsGame'
import {createAsteroidsAudio} from '@/game/audio'
export default function Index(){
 const[s,setS]=useState<AsteroidsSnapshot>({status:'ready',score:0,lives:3,wave:1});const ref=useRef<AsteroidsGame|null>(null)
 const{canvasReady,canvasRef,canvasInitFailed,initCanvas}=useCanvas2D({canvasId:'asteroids-game-canvas',logicalWidth:360,logicalHeight:640})
 useEffect(()=>{if(!canvasReady||!canvasRef.current)return;const audio=createAsteroidsAudio(Taro);const g=new AsteroidsGame(setS,audio.play);ref.current=g;g.attach(canvasRef.current,360,640);return()=>{g.destroy();audio.destroy();if(ref.current===g)ref.current=null}},[canvasReady,canvasRef]);useEffect(()=>()=>ref.current?.destroy(),[])
 const pulse=(k:'left'|'right'|'thrust'|'fire')=>{ref.current?.setControl(k,true);setTimeout(()=>ref.current?.setControl(k,false),k==='fire'?180:140)};const hold=(k:'left'|'right'|'thrust'|'fire')=>({onTouchStart:()=>ref.current?.setControl(k,true),onTouchEnd:()=>ref.current?.setControl(k,false),onTouchCancel:()=>ref.current?.setControl(k,false),onClick:()=>pulse(k)})
 return <View className="flex min-h-screen flex-col items-center bg-[#05070c] px-4 text-white"><CustomNavSpace/><View className="py-3 text-center"><Text className="text-xl font-black">经典小行星</Text><Text className="text-sm text-slate-300">得分 {s.score} · 生命 {s.lives} · 波次 {s.wave}</Text></View><View className="relative min-h-[58vh] w-full max-w-[420px] flex-1 overflow-hidden"><Canvas id="asteroids-game-canvas" type="2d" className="absolute inset-0 h-full w-full"/>{canvasInitFailed?<Text onClick={()=>initCanvas()}>点击重试</Text>:null}</View><View className="flex flex-col items-center gap-2 py-3"><View className="flex gap-2"><Button {...hold('left')}>↶</Button><Button {...hold('thrust')}>推进</Button><Button {...hold('right')}>↷</Button></View><View className="flex gap-2"><Button {...hold('fire')}>开火</Button><Button onClick={()=>s.status==='running'?ref.current?.pause():ref.current?.resume()}>{s.status==='running'?'暂停':'继续'}</Button><Button onClick={()=>ref.current?.reset()}>重开</Button></View></View></View>
}
