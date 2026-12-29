import React from 'react';
import {Img,useCurrentFrame} from 'remotion';
import {fill,place,HEAD,MONO,PULS,Glitch,usePuls} from './look.jsx';
import {Texte,src} from './scenes.jsx';
import {breite} from './satz.mjs';
import {hub} from './textblock.mjs';
import {camera,ink,progress,shot} from './cinema.mjs';

const shades={
 left:'linear-gradient(90deg,#090306fc 0%,#0a0306df 29%,transparent 66%)',
 right:'linear-gradient(270deg,#090306fa,#0a0306dd 28%,transparent 64%)',
 bottom:'linear-gradient(0deg,#090305 1%,#0b0205c9 24%,transparent 61%)',
 top:'linear-gradient(180deg,#0b0205f5,#0b0205aa 28%,transparent 61%)',
 none:'none'
};
// Den Verlauf an der längsten sichtbaren Zeile ausrichten. Die Reserve für
// den Puls bleibt konstant, damit das Licht beim Textaufbau nicht springt.
function shadeFor(s){
 const shade=s.shade||'bottom';
 const rows=s.texts.filter(t=>t.origin!=null);
 if(!rows.length)return shades[shade];
 if(shade==='left'){
  const edge=Math.max(...rows.map(t=>t.x+Math.max(...t.lines.map(breite))*t.size*hub));
  const stop=Math.min(68,100*edge/1920);
  return `linear-gradient(90deg,#090306fc,#0a0306c9 ${stop-6}%,#09030699 ${stop}%,transparent ${stop+14}%)`;
 }
 if(shade==='bottom'){
  const stop=(1080-rows[0].origin)/10.8;
  return `linear-gradient(0deg,#090305 1%,#0b0205d9 ${stop-8}%,#0b02058f ${stop}%,transparent ${stop+17}%)`;
 }
 return shades[shade];
}
const Photo=({ep,img,cam,p,style})=>{
 const m=ep.media[img];
 return <Img src={src(ep,img)} style={{...place(m.w,m.h,camera(cam,p)),...style}}/>;
};
export function Bars({positions,open=0,width=62}){
 return positions.map((x,i)=><div key={i} style={{position:'absolute',top:0,bottom:0,
  width,left:x+(i<positions.length/2?-1:1)*open*1060,
  background:'linear-gradient(90deg,#090304,#561e1d 6%,#210c0d 12%,#080304 46%,#020103 92%,#32090a)',
  boxShadow:'12px 0 24px #06010577'}}/>);
}
function Portrait({s,ep,f,p}){
 const {x,y,w}=s.figure;
 const lift=s.release?progress(f,s.release):0;
 return <>
  <Photo ep={ep} {...s} p={p}/>
  <div style={{...fill,background:'radial-gradient(ellipse at 74% 40%,#fa231827,#3504088c 56%,#080205dc)'}}/>
  <div style={{...fill,background:shades[s.shade||'left']}}/>
  <Img src={src(ep,s.subject,true)} style={{position:'absolute',left:x,top:y,width:w,transform:s.figure.angle?`rotate(${s.figure.angle}deg)`:'none',maxWidth:'none',
   filter:'brightness('+(s.light??1)+') drop-shadow(-8px 0 3px #ffd4b328) drop-shadow(-26px 0 34px #090203bd)'}}/>
  {s.bars&&<Bars positions={s.bars} open={lift}/>}
 </>;
}
function MapShot({ep,s,p,f}){
 const k=ep.karte,[cx,cy,z]=camera(s.view,p),[x,y]=k.orte[s.city];
 const light=progress(f-(s.cues.pin||0),18);
 return <svg style={fill} width="1920" height="1080">
  <g transform={`translate(${1210-cx*z} ${510-cy*z}) scale(${z})`}>
   <path d={k.land} fill="#320a0e" stroke="#741419" strokeWidth="2"/>
   <path d={k.gesamt} fill="#ae131b" stroke={ink.info} strokeWidth={4/z}/>
   <g transform={`translate(${x} ${y}) scale(${1/z})`}>
    <circle r={15+82*light} fill="none" stroke={ink.detail} opacity={1-light} strokeWidth="4"/>
    <circle r="14" fill={ink.detail} stroke="#180608" strokeWidth="5"/>
    {s.label!==false&&<text x="30" y="18" fontFamily={HEAD} fontSize="78" fontWeight="900" stroke="#120508" strokeWidth="9" paintOrder="stroke" fill={ink.info}>{s.city.toUpperCase()}</text>}
   </g>
  </g>
 </svg>;
}
function Document({ep,s,p,f}){
 const m=ep.media[s.img],{x,y,w,angle=-3}=s.sheet;
 return <div style={{position:'absolute',left:x,top:y,width:w,height:w*m.h/m.w,
  transform:`perspective(2600px) rotateY(${-6+p*4}deg) rotate(${angle}deg) translateY(${-p*(s.travel??50)}px)`,
  boxShadow:'0 35px 70px #000b'}}>
  <Img style={fill} width={w} src={src(ep,s.img)}/>
  {(s.marks||[]).map(({box:[a,b,c,d],cue},i)=><div key={i} style={{position:'absolute',left:a*100+'%',top:b*100+'%',
   height:(d-b)*100+'%',width:(c-a)*100*progress(f-s.cues[cue],15)+'%',background:'#ffb538',mixBlendMode:'multiply'}}/>)}
 </div>;
}
function Visual({s,ep,f}){
 const {p}=s;
 switch(s.type){
  case 'geography':return <MapShot {...{s,ep,p,f}}/>;
  case 'document':return <Document {...{s,ep,p,f}}/>;
  case 'cinePortrait':
  case 'payoff':return <Portrait {...{s,ep,p,f}}/>;
  case 'contrast':return <>
   <Photo ep={ep} {...s} p={p}/>
   <div style={{...fill,clipPath:`polygon(${s.split??53}% 0,100% 0,100% 100%,${(s.split??53)-7}% 100%)`}}>
    <Photo ep={ep} img={s.right} cam={s.rcam} p={p}/>
   </div>
  </>;
  default:return <Photo ep={ep} {...s} p={p}/>;
 }
}
const credit=m=>m.motiv+', '+m.datum+' · '+(m.lizenz==='Public domain'?'gemeinfrei':m.urheber+', '+m.lizenz+', bearbeitet');
export function Cinema({s,ep}){
 const f=useCurrentFrame(),c=shot(s,f),{e}=usePuls();
 const rear=c.type==='document'||c.type==='geography';
 const notes=[...new Set([c.subject,c.img,c.right].filter(Boolean).map(k=>credit(ep.media[k])))];
 if(c.note)notes.push(c.note);
 return <div style={{...fill,background:'radial-gradient(ellipse at 67% 46%,#681018,#130407 70%)'}}>
  <Glitch on={s.glitch&&!rear} ruhig id={s.id} frames={s.frames}>
   <div style={{...fill,transform:ep.stil.beatLayout?`scale(${1+PULS.foto*e})`:'none'}}>
    <Visual s={c} ep={ep} f={f}/>
   </div>
  </Glitch>
  <div style={{...fill,background:shadeFor(c)}}/>
  <div style={{...fill,background:`radial-gradient(ellipse at ${46+10*c.p}% 38%, transparent 32%,#0c020485 95%)`,opacity:.90-.09*e}}/>
  <div style={{...fill,background:'linear-gradient(0deg,#070206f5,transparent 15%)'}}/>
  {c.label&&<div style={{position:'absolute',top:64,left:80,background:'#100508ed',color:ink.info,
   fontFamily:MONO,fontWeight:500,fontSize:32,padding:'10px 19px'}}>{c.label}</div>}
  <Texte s={s} f={f}/>
  <div style={{position:'absolute',left:85,bottom:28,color:ink.info,fontFamily:MONO,fontSize:21,fontWeight:500,opacity:.88,lineHeight:1.26}}>
   {notes.map(t=><div key={t}>{t}</div>)}
  </div>
 </div>;
}
