import { useRef, useState } from 'react'
import { Button, Canvas, Text, View } from '@tarojs/components'
import { useCardTaro } from '@tarojs/taro'
import { resolveNavigateMiniProgramEnvType, type NavigateMiniProgramEnvType } from '@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard'
import { useOpenCardCanvas } from '@/hooks/use-open-card-canvas'
import { ClumsyBirdGame, type BirdSnapshot } from '@/game/ClumsyBirdGame'
import { createBirdAudio } from '@/game/audio'
import './index.css'

export default function IndexPage() {
  const [envVersion,setEnvVersion]=useState<NavigateMiniProgramEnvType>()
  const [snapshot,setSnapshot]=useState<BirdSnapshot>({status:'ready',score:0,best:0})
  const gameRef=useRef<ClumsyBirdGame|null>(null)
  useCardTaro((taro)=>{setEnvVersion(resolveNavigateMiniProgramEnvType(taro))})
  const {failed,retry}=useOpenCardCanvas('#clumsy-bird-canvas',(_taro,info)=>{
    const audio=createBirdAudio(_taro,false); const game=new ClumsyBirdGame(setSnapshot,audio.play); gameRef.current=game; game.attach(info.node,info.width,info.height)
    return ()=>{game.destroy(); audio.destroy(); if(gameRef.current===game) gameRef.current=null}
  })
  const tap=()=>{ if(snapshot.status==='over') gameRef.current?.reset(); gameRef.current?.flap() }
  return <View className="widget-root bird-card" __lynx_timing_flag="__lynx_timing_actual_fmp">
    
    <Canvas id="clumsy-bird-canvas" type="2d" className="bird-card__canvas" onClick={tap}/>
    {failed?<View className="bird-card__error" onClick={retry}><Text>画面加载失败，点击重试</Text></View>:null}
    <View className="bird-card__hint"><Text>{snapshot.status==='ready'?'轻触屏幕，让小鸟起飞':snapshot.status==='over'?'碰撞了，再试一次':'轻触拍翼，穿过管道'}</Text></View>
    <View className="bird-card__footer"><Button openType="navigateToMiniProgram" disabled={!envVersion} data-app-id={APP_ID} data-path="pages/index/index" data-env-version={envVersion} className="bird-card__start">完整挑战</Button></View>
  </View>
}
