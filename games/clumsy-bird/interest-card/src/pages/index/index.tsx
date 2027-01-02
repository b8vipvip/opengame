import { useEffect, useRef, useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Canvas } from '@tarojs/components'
import { Button } from '@open-dy/vibecoding-sdk-taro/ui/button'
import { CustomNavSpace } from '@/components/custom-nav-space'
import { useCanvas2D } from '@/lib/canvas-game'
import { ClumsyBirdGame, type BirdSnapshot } from '@/game/ClumsyBirdGame'
import { createBirdAudio } from '@/game/audio'

export default function Index() {
  const [snapshot,setSnapshot]=useState<BirdSnapshot>({status:'ready',score:0,best:0})
  const gameRef=useRef<ClumsyBirdGame|null>(null)
  const {canvasReady,canvasInitFailed,initCanvas,canvasRef}=useCanvas2D({canvasId:'bird-game-canvas',logicalWidth:360,logicalHeight:640})
  useEffect(()=>{if(!canvasReady||!canvasRef.current)return; const audio=createBirdAudio(Taro); const onState=(next:BirdSnapshot)=>{setSnapshot(next);if(next.status==='running')audio.startTheme();else audio.stopTheme()}; const game=new ClumsyBirdGame(onState,audio.play); gameRef.current=game; game.attach(canvasRef.current,360,640); return ()=>{game.destroy(); audio.destroy(); if(gameRef.current===game)gameRef.current=null}},[canvasReady,canvasRef])
  useEffect(()=>()=>gameRef.current?.destroy(),[])
  const tap=()=>{if(snapshot.status==='over')gameRef.current?.reset();gameRef.current?.flap()}
  return <View className="flex min-h-screen flex-col bg-[#70c5ce] px-4 text-white">
    <CustomNavSpace />
    <View className="py-3 text-center font-bold"><Text className="text-xl font-black">像素鸟</Text></View>
    <View className="relative min-h-[62vh] flex-1 overflow-hidden rounded-xl bg-[#70c5ce]"><Canvas id="bird-game-canvas" type="2d" className="absolute inset-0 h-full w-full" onClick={tap}/>{canvasInitFailed?<Text onClick={()=>initCanvas()}>画面加载失败，点击重试</Text>:null}</View>
    <View className="flex flex-wrap items-center justify-center gap-3 py-3"><Button onClick={()=>snapshot.status==='running'?gameRef.current?.pause():gameRef.current?.resume()}>{snapshot.status==='running'?'暂停':'继续'}</Button><Button onClick={()=>gameRef.current?.reset()}>重新开始</Button><Text className="w-full text-center text-sm">轻触屏幕拍翼，避开管道并不断前进。</Text></View>
  </View>
}
