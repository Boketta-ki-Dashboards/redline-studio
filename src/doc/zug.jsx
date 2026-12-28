import React from 'react';
import {random,useCurrentFrame} from 'remotion';
import {C,HEAD,PULS,fill,mixCam,useStil,usePuls} from './look.jsx';
import {RedLine} from './RedLine.jsx';
import {Texte,note} from './scenes.jsx';
// zug (ab Folge 10): gezeichneter Gueterzug im Schnee, im Bild immer als Illustration beschriftet. sicht [[x,y,zoom],[x,y,zoom]], tempo in Pixel je Bild. Die rote Linie ist das Gleis.
const Waggon=({x,i})=><g transform={`translate(${x} 0)`}>
 <rect x="0" y="-232" width="500" height="200" fill="#4b0f10" stroke="#120506" strokeWidth="8"/>{Array.from({length:19},(_,k)=><line key={k} x1={26*(k+1)-10} x2={26*(k+1)-10} y1="-228" y2="-36" stroke="#210708" strokeWidth="5"/>)}
 <path d="M-14 -232Q250 -300 514 -232Z" fill="#2a090a" stroke="#120506" strokeWidth="8"/><path d="M0 -243Q250 -306 500 -243Q250 -284 0 -243Z" fill={C.weiss} opacity=".85"/>
 <rect x="180" y="-222" width="140" height="184" fill="#6a1614" stroke="#120506" strokeWidth="8"/><path d="M180 -222L320 -38M180 -130H320" stroke="#2a090a" strokeWidth="9"/>
 {[60,382].map(a=><g key={a}><rect x={a} y="-206" width="62" height="40" fill={i%3===1&&a===60?'#ffb27a':'#0a0304'} stroke="#120506" strokeWidth="7"/>{[1,2,3].map(b=><line key={b} x1={a+b*15.5} x2={a+b*15.5} y1="-206" y2="-166" stroke="#120506" strokeWidth="5"/>)}</g>)}
 <rect x="-22" y="-34" width="544" height="18" fill="#120506"/>{[84,416].map(a=><g key={a}><circle cx={a} cy="-6" r="36" fill="#1b0809" stroke="#7a1a17" strokeWidth="7"/><circle cx={a} cy="-6" r="9" fill="#7a1a17"/></g>)}</g>;
export function Zug({s}){
 const f=useCurrentFrame(),{e}=usePuls(),st=useStil(),q=mixCam(s.sicht[0],s.sicht[1],f/s.frames),z=q[2]*(1+PULS.foto*1.3*e),w=560,d=(f*(s.tempo||7)+(s.start||0))%w;
 return <div style={{...fill,background:'linear-gradient(180deg,#0b0405,#3a0b0d 52%,#8a1a18 71%,#d9c6ae 71.5%,#8f7a6b)'}}><svg width="1920" height="1080" style={fill}><g transform={`translate(${960-q[0]*z} ${540-q[1]*z}) scale(${z})`}>
 <path d="M-900 772L-300 690L200 750L800 670L1300 742L1900 684L2800 772Z" fill="#250709"/><rect x="-900" y="768" width="3700" height="900" fill="#cdb9a3"/>
 {Array.from({length:62},(_,i)=><rect key={i} x={-900+i*60} y="806" width="34" height="14" fill="#3a1412"/>)}{st.linie?<RedLine d="M-900 804H2800" w={11} puls={false}/>:<path d="M-900 804H2800" stroke="#3a1412" strokeWidth="11"/>}
 <g transform="translate(0 760)">{Array.from({length:8},(_,i)=><Waggon key={i} i={i} x={-1100+i*w+d}/>)}</g></g>
 {Array.from({length:190},(_,i)=>{const v=5+random('zv'+i)*9;return <circle key={i} cx={((random('zx'+i)*2100-f*(3+v*.7))%2000+2000)%2000-30} cy={(random('zy'+i)*1140+f*v)%1140-30} r={2+random('zr'+i)*5.5} fill={C.weiss} opacity={.3+random('zo'+i)*.55}/>;})}</svg>
 <div style={{...fill,background:s.oben?'linear-gradient(180deg,#0a0304d8,#0a030460 40%,transparent 56%)':'linear-gradient(0deg,#0a0304f0 5%,#0a0304b0 32%,transparent 58%)'}}/><Texte s={s} f={f}/><div style={{...note,...(s.oben?{color:C.schwarz}:{})}}>{s.note||'Illustration, kein historisches Foto'}</div></div>;
}
