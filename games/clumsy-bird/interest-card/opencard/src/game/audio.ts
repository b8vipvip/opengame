export type BirdSound='wing'|'hit'|'lose'
const SOURCES:Record<BirdSound,string>={
 wing:'https://lf-aihub.douyinvod.com/obj/developer/card_7726035716622584602_ext/87893efb1df0.mp3',
 hit:'https://lf-aihub.douyinvod.com/obj/developer/card_7726035716622584602_ext/972d620b796a.mp3',
 lose:'https://lf-aihub.douyinvod.com/obj/developer/card_7726035716622584602_ext/0747d68f0fd9.mp3'
}
export function createBirdAudio(taro:any,withTheme=true){const contexts:Record<string,any>={};for(const[name,src]of Object.entries(SOURCES)){try{const a=taro.createInnerAudioContext();a.src=src;a.autoplay=false;contexts[name]=a}catch{/* preview may not expose audio */}}let theme:any;if(withTheme){try{theme=taro.createInnerAudioContext();theme.src='https://lf-aihub.douyinvod.com/obj/developer/card_7726035716622584602_ext/fe81d23e9948.mp3';theme.loop=true;theme.autoplay=false;theme.volume=.45}catch{/* optional host audio */}}return{play:(name:BirdSound)=>{const a=contexts[name];if(!a)return;try{a.stop();a.seek(0);a.play()}catch{/* transient host audio error */}},startTheme:()=>{try{theme?.play()}catch{/* optional */}},stopTheme:()=>{try{theme?.pause()}catch{/* optional */}},destroy:()=>{for(const a of [...Object.values(contexts),theme]){try{a?.stop();a?.destroy()}catch{/* already released */}}}}}
