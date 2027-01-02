import {useRef,useState} from 'react'
import {Button,Canvas,Text,View} from '@tarojs/components'
import {useCardTaro} from '@tarojs/taro'
import {resolveNavigateMiniProgramEnvType,type NavigateMiniProgramEnvType} from '@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard'
import {useOpenCardCanvas} from '@/hooks/use-open-card-canvas'
import {AsteroidsGame,type AsteroidsSnapshot} from '@/game/AsteroidsGame'
import {createAsteroidsAudio} from '@/game/audio'
import './index.css'
export default function IndexPage(){
 const[env,setEnv]=useState<NavigateMiniProgramEnvType>();const[s,setS]=useState<AsteroidsSnapshot>({status:'ready',score:0,lives:3,wave:1});const ref=useRef<AsteroidsGame|null>(null)
 useCardTaro(t=>setEnv(resolveNavigateMiniProgramEnvType(t)))
 const{failed,retry}=useOpenCardCanvas('#asteroids-card-canvas',(_t,i)=>{const audio=createAsteroidsAudio(_t);const g=new AsteroidsGame(setS,audio.play);ref.current=g;g.attach(i.node,i.width,i.height);return()=>{g.destroy();audio.destroy();if(ref.current===g)ref.current=null}})
 const pulse=(k:'left'|'right'|'thrust'|'fire')=>{ref.current?.setControl(k,true);setTimeout(()=>ref.current?.setControl(k,false),k==='fire'?180:140)}
 const start=()=>{if(s.status==='over')ref.current?.reset();ref.current?.start()}
 return <View className="widget-root asteroids-card" __lynx_timing_flag="__lynx_timing_actual_fmp"><View className="asteroids-card__header"><Text>经典小行星</Text><Text>得分 {s.score} · 生命 {s.lives}</Text></View><Canvas id="asteroids-card-canvas" type="2d" className="asteroids-card__canvas"/>{failed?<View className="asteroids-card__error" onClick={retry}><Text>点击重试</Text></View>:null}<View className="asteroids-card__controls"><View><Button onClick={()=>pulse('left')}>↶</Button><Button onClick={()=>pulse('thrust')}>推进</Button><Button onClick={()=>pulse('right')}>↷</Button></View><View><Button onClick={()=>pulse('fire')}>开火</Button><Button onClick={start}>开始 / 重开</Button></View></View><View className="asteroids-card__footer"><Button openType="navigateToMiniProgram" disabled={!env} data-app-id={APP_ID} data-path="pages/index/index" data-env-version={env}>完整挑战</Button></View></View>
}
