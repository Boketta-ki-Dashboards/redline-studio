import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile} from 'remotion';
import ep from './current.json';
import {cue,resolve} from './timeline.mjs';
import {Finish,Glitch} from './look.jsx';
import * as T from './scenes.jsx';
const types={photo:T.Photo,doc:T.Doc,dates:T.Dates,card:T.Card,list:T.List,map:T.MapScene,quote:T.Quote,portrait:T.Portrait,flag:T.Flag,split:T.Split,montage:T.Montage,end:T.End};
const scenes=resolve(ep);
for(const s of scenes) if(s.shots) s.shots.forEach((q,i)=>{q.f=i?Math.round(cue(q[1],ep)*ep.beatmap.fps)-s.from:0;});
export const frames=ep.beatmap.durationInFrames;
export function Doku(){
 return <AbsoluteFill style={{background:'#0c0405',overflow:'hidden'}}>
 {ep.audio!==false&&<Audio src={staticFile(`${ep.name}/mix.wav`)}/>}
 {scenes.map(s=>{const S=types[s.type];return <Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.frames}><Glitch on={s.glitch} id={s.id}><S s={s} ep={ep}/></Glitch><Finish paper={s.paper||s.type==='list'}/></Sequence>;})}
 </AbsoluteFill>;
}
