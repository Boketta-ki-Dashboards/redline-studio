import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import ep from './current.json';
import {cue,resolve} from './timeline.mjs';
import {Finish,Glitch,Stil,Takt} from './look.jsx';
import {Linien} from './RedLine.jsx';
import * as T from './scenes.jsx';
import * as G from './grafik.jsx';
import * as R from './raum.jsx';
import {filmTypes} from './cinema.mjs';
import {Cinema} from './Cinema.jsx';
import {BrandOutro} from './BrandOutro.jsx';
// Schildchen im Bild: [Text, x, y, Marke fuer das Ende]
const Hinweis=({s})=>{const f=useCurrentFrame(),[t,x,y,bis]=s.hinweis;return bis&&f>=s.cues[bis]?null:<G.Zeichen t={t} style={{left:x,top:y}}/>;};
const types={photo:T.Photo,doc:T.Doc,dates:T.Dates,card:T.Card,list:T.List,map:T.MapScene,quote:T.Quote,cloth:T.ClothClose,portrait:T.Portrait,flag:T.Flag,split:T.Split,montage:T.Montage,end:T.End,route:G.Route,fall:G.Fall,bruch:G.Bruch,lauf:G.Lauf,tage:G.Tage,wochen:G.Wochen,punkte:G.Punkte,drei:G.Drei,datum:G.Datum,tv:G.Tv,dach:G.Dach,gericht:G.Gericht,bilanz:G.Bilanz,gegen:G.Gegen,front:G.Front,strahl:G.Strahl,buehne:G.Buehne,teile:G.Teile,region:G.Region,tafel:G.Tafel,kette:G.Kette,anteil:G.Anteil,orbit:R.Orbit,flug:R.Flug};
const scenes=resolve(ep);
for(const s of scenes) if(s.shots) s.shots.forEach((q,i)=>{q.f=i?Math.round(cue(q[1],ep)*ep.beatmap.fps)-s.from:0;});
// Informationsteil und Outro sind getrennt gemessen. Ohne outroBeats (Folge 1) endet der Film mit der letzten Szene.
const info=ep.beatmap.durationInFrames;
export const frames=ep.beatmap.totalFrames??info;
const stil={akzent:null,linie:false,...ep.stil};
// klar (Sekunden, ab Folge 6): Am Anfang zerschneidet der Ruck nur das Bild, die Schlagzeile liegt unversehrt darueber.
const klar=s=>s.klar??(stil.klar?s.from<stil.klar*ep.beatmap.fps:false);
const Kopf=({s})=><T.Texte s={s} f={useCurrentFrame()}/>;
function Scene({s}){
 const film=filmTypes.includes(s.type),S=types[s.type];
 const split=klar(s);
 const visuals=split?{...s,texts:(s.texts||[]).filter(t=>t.hinten)}:s;
 const mass=stil.cinematic&&!stil.beatLayout ? 0.18 : s.type==='end' ? 0.3 : 1;
 return <Takt.Provider value={{from:s.from,frames:ep.beatmap.frames,masse:mass}}>
  {film?<Cinema s={s} ep={ep}/>:<Glitch on={s.glitch&&!stil.cinematic} ruhig={s.ruhig||s.type==='end'} id={s.id} frames={s.frames}>
   <S s={visuals} ep={ep}/>
   {s.linien&&<Linien s={s}/>}
   {s.ball&&<G.BallFlug s={s} ep={ep}/>}
  </Glitch>}
  {film&&s.linien?.length>0&&<Linien s={s}/>}
  {film&&s.ball&&<G.BallFlug s={s} ep={ep}/>}
  {s.hinweis&&<Hinweis s={s}/>}
  {!film&&split&&<Kopf s={{...s,texts:(s.texts||[]).filter(t=>!t.hinten)}}/>}
  {!film&&<Finish paper={s.paper||s.type==='list'}/>}
 </Takt.Provider>;
}
export function Doku(){
 return <Stil.Provider value={stil}><AbsoluteFill style={{background:'#0c0405',overflow:'hidden'}}>
 {ep.audio!==false&&<Audio src={staticFile(`${ep.name}/mix.wav`)}/>}
 {scenes.map(s=><Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.frames}>
  <Scene s={s}/>
 </Sequence>)}
 {frames>info&&<Sequence name="Markenoutro" from={info} durationInFrames={frames-info}><Takt.Provider value={{from:info,frames:ep.beatmap.frames,masse:1}}><BrandOutro frames={frames-info}/></Takt.Provider><Finish/></Sequence>}
 </AbsoluteFill></Stil.Provider>;
}
