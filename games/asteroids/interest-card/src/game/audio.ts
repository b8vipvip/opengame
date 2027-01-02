export type AsteroidsSound='laser'|'explosion'
const SOURCES:Record<AsteroidsSound,string>={
 laser:'https://lf-aihub.douyinvod.com/obj/developer/card_7726035930411862811_ext/285045bbad98.wav',
 explosion:'https://lf-aihub.douyinvod.com/obj/developer/card_7726035930411862811_ext/c581ee56bac3.wav'
}
export function createAsteroidsAudio(taro:any){
 const contexts:Record<string,any>={}
 for(const [name,src] of Object.entries(SOURCES)){try{const audio=taro.createInnerAudioContext();audio.src=src;audio.autoplay=false;contexts[name]=audio}catch{/* host may not expose audio in preview */}}
 return {play:(name:AsteroidsSound)=>{const audio=contexts[name];if(!audio)return;try{audio.stop();audio.seek(0);audio.play()}catch{/* ignore transient host audio errors */}},destroy:()=>{for(const audio of Object.values(contexts)){try{audio.stop();audio.destroy()}catch{/* already released */}}}}
}
