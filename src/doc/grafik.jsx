import React from 'react';
import {Img,random,staticFile,useCurrentFrame} from 'remotion';
import {Bg,Big,C,Credit,HEAD,PULS,Sub,ease,fill,lin,mixCam,place,usePuls} from './look.jsx';
import {Regen,Shade,Texte,note,src,take} from './scenes.jsx';
// Sachliche Grafikszenen. Alles hier ist gezeichnet und im Bild als Grafik gekennzeichnet, nichts davon gibt sich als Archivbild aus.
const NB='#1d0609',LAND='#c81613';
const Flieger=({x,y,w=150,r=0,farbe=C.weiss})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${w/100})`}><path fill={farbe} d="M50 0C50 -4 44 -5 38 -5H10L-12 -40H-20L-9 -5H-32L-42 -16H-48L-43 0L-48 16H-42L-32 5H-9L-20 40H-12L10 5H38C44 5 50 4 50 0Z"/></g>;
// route: Landkarte mit Flugstrecke. von/nach sind Orte aus karte.json, cues: los (Start), da (Ankunft)
export function Route({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),k=ep.karte,[ax,ay]=k.orte[s.von],[bx,by]=k.orte[s.nach],p=ease(lin(f,s.cues.los,s.cues.da,0,1)),q=ease(lin(f,s.cues.los-16,s.cues.los+14,0,1));
 const mx=(ax+bx)/2,my=(ay+by)/2,z=(1.02+(2.35-1.02)*q+.05*f/s.frames)*(1+.018*e),cx=k.breite/2+(mx-k.breite/2)*q,cy=500+(my-500)*q,X=1290-80*q,Y=540;
 const px=ax+(bx-ax)*p,py=ay+(by-ay)*p,r=Math.atan2(by-ay,bx-ax)*180/Math.PI,T=(x,y)=>[X+(x-cx)*z,Y+(y-cy)*z],A=T(ax,ay),B=T(bx,by),P=T(px,py);
 return <div style={fill}><Bg dark kind="leer"/><svg width="1920" height="1080" style={fill}><g transform={`translate(${X-cx*z} ${Y-cy*z}) scale(${z})`}>
 {Object.entries(k.nachbarn).map(([n,d])=><path key={n} d={d} fill={NB} stroke="#4a0c0f" strokeWidth={2/z}/>)}<path d={k.land} fill={LAND} stroke="#2a0507" strokeWidth={3/z}/></g>
 <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.schwarz} strokeWidth="7" strokeDasharray="4 20" strokeLinecap="round"/><line x1={A[0]} y1={A[1]} x2={P[0]} y2={P[1]} stroke={C.weiss} strokeWidth="11"/>
 {[[A,1],[B,p>.98]].map(([o,an],i)=><circle key={i} cx={o[0]} cy={o[1]} r={(an?20:14)*(1+.12*e)} fill={an?C.weiss:C.schwarz} stroke={C.schwarz} strokeWidth="6"/>)}{q>0&&p<1&&<Flieger x={P[0]} y={P[1]} r={r} w={190}/>}</svg>
 {[[A,s.von,1,30],[B,s.nach,p>.6,-20]].map(([o,n,an,dy],i)=>an&&q>.3?<div key={i} style={{position:'absolute',left:o[0]+38,top:o[1]-60+dy,fontFamily:HEAD,fontWeight:900,fontSize:118,lineHeight:1,color:C.weiss,textShadow:'0 0 18px #0a0304'}}>{n}</div>:null)}
 <Texte s={s} f={f}/><div style={note}>{s.note}. Karte: eigene Grafik, Natural Earth</div></div>;
}
const Sitze=({x,y,r,g=1})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${g})`} fill="#1a0507" stroke={C.weiss} strokeWidth="8" strokeLinejoin="round">{[-150,0,150].map(d=><g key={d}><rect x={d-62} y="-150" width="124" height="180" rx="26"/><rect x={d-70} y="22" width="140" height="62" rx="18"/></g>)}<path d="M-228 -20V96M-75 -20V96M75 -20V96M228 -20V96M-228 96H228" fill="none"/><path d="M-150 84L-168 150M150 84L168 150" fill="none"/></g>;
// fall: Hoehenangabe. zaehlt=true laesst die Hoehe bis 0 fallen, sitze=true zeigt die Sitzreihe als Schema, ohne Person
export function Fall({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),m=ep.media[s.img],p=f/s.frames,q=mixCam(s.cam[0],s.cam[1],p*p*.6+p*.4),h=s.zaehlt?Math.max(0,Math.round(3000*(1-Math.pow(lin(f,s.cues.los??0,s.frames-10,0,1),1.5))/10)*10):3000,w=(s.zaehlt?3000-h:p*900)*.62;
 return <div style={{...fill,background:C.schwarz}}><Img src={src(ep,s.img)} style={place(m.w,m.h,[q[0],q[1],q[2]*(1+PULS.foto*e)])}/><div style={{...fill,background:'linear-gradient(90deg,#0a0304d0,#0a030466 60%,#0a0304a0)'}}/>
 <svg width="1920" height="1080" style={fill}><line x1="1800" y1="0" x2="1800" y2="1080" stroke={C.weiss} strokeWidth="5" opacity=".8"/>{Array.from({length:60},(_,i)=>{const y=i*62-(w%620)-300;return <line key={i} x1={i%5?1752:1700} y1={y} x2="1800" y2={y} stroke={C.weiss} strokeWidth={i%5?4:9} opacity=".8"/>;})}
 {!s.sitze&&Array.from({length:26},(_,i)=>{const x=random('fx'+i)*1650,L=200+random('fl'+i)*420,y=1300-((random('fy'+i)*1700+f*(38+random('fv'+i)*30))%1900);return <line key={i} x1={x} y1={y} x2={x} y2={y+L} stroke={C.weiss} strokeWidth="3" opacity=".2"/>;})}
 {s.sitze&&<Sitze x={1330} y={500} r={-14+f*1.15} g={1.15*(1-.28*p)*(1+.02*e)}/>}</svg>
 {s.zaehlt?<><Big lines={[h.toLocaleString('de-DE')]} size={640} w={1120} x={74} y={250} color="weiss"/><Sub t="Meter" x={86} y={712} size={190} color="hell"/></>:<Texte s={s} f={f}/>}
 {s.sitze&&<div style={note}>Schematische Darstellung. {m.motiv}: {m.lizenz==='Public domain'?'gemeinfrei':`${m.urheber}, ${m.lizenz}, bearbeitet`}</div>}{!s.sitze&&<Credit m={m}/>}</div>;
}
// bruch: freigestelltes Flugzeug, ab cue bruch laeuft eine Bruchkante durch Bild und Wort. Keine Rekonstruktion des Unfalls.
export function Bruch({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),b=ep.media[s.hinten],m=ep.media[s.img],q=mixCam(s.cam[0],s.cam[1],f/s.frames),d=ease(lin(f,s.cues.bruch,s.cues.bruch+9,0,1))*46+Math.max(0,f-s.cues.bruch)*.4,on=f>=s.cues.bruch;
 const L='polygon(0 0,56% 0,50% 22%,57% 45%,49% 66%,55% 100%,0 100%)',R='polygon(56% 0,100% 0,100% 100%,55% 100%,49% 66%,57% 45%,50% 22%)',w=s.w||1500,h=w*m.h/m.w;
 const teil=(c,x,r)=><div style={{...fill,clipPath:on?c:undefined,transform:on?`translate(${x}px,${x>0?14:-10}px) rotate(${r}deg)`:undefined}}><Img src={src(ep,s.img,true)} style={{position:'absolute',left:s.x??210,top:s.y??60,width:w,height:h,maxWidth:'none',transform:`rotate(${s.neigung||0}deg) scale(${(1+.05*f/s.frames)*(1+PULS.foto*e)})`}}/><Texte s={s} f={f}/></div>;
 return <div style={{...fill,background:C.schwarz}}><Img src={src(ep,s.hinten)} style={place(b.w,b.h,[q[0],q[1],q[2]*(1+PULS.foto*e)])}/><Shade k="unten"/>{on?<>{teil(L,-d,-.5)}{teil(R,d,.6)}</>:teil()}<Credit m={{...m,motiv:'Bildmontage, keine Unfallaufnahme. '+m.motiv}}/></div>;
}
// lauf: Satellitenbild, der Wasserlauf wird entlang der Fliessrichtung nachgezogen (Maske <img>.lauf.webp aus dem Bild selbst)
export function Lauf({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),m=ep.media[s.img],p=ease(lin(f,4,s.frames-16,0,1)),q=mixCam(s.cam[0],s.cam[1],p),st=place(m.w,m.h,[q[0],q[1],q[2]*(1+PULS.foto*e)]),[x,y]=s.quelle;
 return <div style={{...fill,background:C.schwarz}}><Img src={src(ep,s.img)} style={{...st,filter:'brightness(.72)'}}/><div style={{...st,clipPath:`circle(${8+p*125}% at ${x*100}% ${y*100}%)`}}><Img src={staticFile(`${ep.name}/media/${s.img}.lauf.webp`)} style={{width:'100%',height:'100%',filter:`drop-shadow(0 0 ${10+10*e}px #ff3a2c)`}}/></div><Shade k="unten"/><Texte s={s} f={f}/><Credit m={m}/></div>;
}
// tage: Tageszaehler bis s.bis, erreicht die Zahl bei cue ziel
export function Tage({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),c=take(s,f),m=ep.media[c.img],n=Math.min(s.bis,1+Math.floor(lin(f,0,s.cues.ziel,0,s.bis-.001))),q=mixCam(c.cam[0],c.cam[1],c.p),da=f>=s.cues.ziel;
 return <div style={{...fill,background:C.schwarz}}><Img src={src(ep,c.img)} style={{...place(m.w,m.h,[q[0],q[1],q[2]*(1+PULS.foto*e)]),filter:'brightness(.6)'}}/><Shade k="unten"/>
 <Big key={da} lines={[`TAG ${da?s.bis:n}`]} size={760} w={1560} y={150} color={da?'weiss':'rot'} ab={da?s.cues.ziel:0} puls="karte"/>
 {Array.from({length:s.bis},(_,i)=><div key={i} style={{position:'absolute',left:84+i*160,top:800,width:142,height:78,background:i<n||da?C.rot:'transparent',border:`6px solid ${C.rot}`,transform:`scale(${i===n-1?1+.1*e:1})`}}/>)}<Credit m={m}/></div>;
}
// wochen: 21 Felder, nur eines ist ein Besuchstag
export function Wochen({s}){
 const f=useCurrentFrame(),{e}=usePuls(),n=lin(f,2,s.cues.voll,0,21),an=f>=s.cues.voll;
 return <div style={fill}><Bg paper kind="papier"/><div style={{position:'absolute',left:960,top:150}}>{Array.from({length:21},(_,i)=>i<n&&<div key={i} style={{position:'absolute',left:i%7*116,top:Math.floor(i/7)*212,width:102,height:190,background:i===17&&an?C.rot:'transparent',border:`7px solid ${i===17&&an?C.rot:C.schwarz}`,transform:`scale(${i===17&&an?1.08+.08*e:1})`}}/>)}</div><Texte s={s} f={f}/><div style={{...note,color:C.schwarz}}>{s.note}</div></div>;
}
const Mensch=({x,y,g,farbe,rand})=><g transform={`translate(${x} ${y}) scale(${g})`} fill={farbe} stroke={rand} strokeWidth={rand?4:0}><circle cx="0" cy="-34" r="13"/><path d="M-19 34V-4Q-19 -17 -6 -17H6Q19 -17 19 -4V34Z"/></g>;
// punkte: s.n Menschen als Zeichen. Ab cue nur bleibt eines hell.
export function Punkte({s}){
 const f=useCurrentFrame(),{e}=usePuls(),nur=f>=(s.cues.nur??1e9),sp=23,r=Math.ceil(s.n/sp),held=Math.floor(s.n*.62);
 return <div style={fill}><Bg dark kind="leer"/><svg width="1920" height="1080" style={{...fill,transform:`scale(${(1+.03*f/s.frames)*(1+.012*e)})`}}>{Array.from({length:s.n},(_,i)=>{const x=122+i%sp*76,y=606+Math.floor(i/sp)*112,an=!s.cues.voll||f>=Math.floor(i/s.n*s.cues.voll),h=i===held;return an&&<Mensch key={i} x={x} y={y} g={h&&nur?1.5+.12*e:1.12} farbe={nur?(h?C.weiss:'#2a080b'):C.rot} rand={nur&&!h?'#6d0d10':null}/>;})}</svg><Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
// drei: drei Gestalten im hellen Eingang, reine Schattenrisse
export function Drei({s}){
 const f=useCurrentFrame(),{e}=usePuls(),G=[[1240,0,.96],[1460,s.cues.zwei,1.08],[1655,s.cues.drei,.92]];
 return <div style={{...fill,background:'#090304'}}><div style={{...fill,background:'radial-gradient(ellipse 34% 70% at 76% 52%,#ff3a2c,#a3120f 45%,#210608 78%,#090304)'}}/><Regen f={f} n={90}/><svg width="1920" height="1080" style={{...fill,transform:`scale(${(1+.05*f/s.frames)*(1+.014*e)})`,transformOrigin:'76% 60%'}}>
 <path d="M0 0H1920V1080H1830V90L1450 40L1070 90V1080H0Z" fill="#0a0304" opacity=".93"/>{G.map(([x,ab,g],i)=>f>=ab&&<g key={i} transform={`translate(${x} 1085) scale(${g*(1.04+.0006*(f-ab))})`} fill="#050102"><ellipse cx="0" cy="-655" rx="56" ry="70"/><ellipse cx="0" cy="-700" rx="112" ry="19"/><path d="M-60 -700Q-58 -782 -24 -784Q0 -772 24 -784Q58 -782 60 -700Z"/><path d="M-26 -600H26V-560Q120 -545 132 -470L150 -190Q152 -170 128 -170L106 -380L100 0H14L0 -230L-14 0H-100L-106 -380L-128 -170Q-152 -170 -150 -190L-132 -470Q-120 -545 -26 -560Z"/></g>)}</svg><Texte s={s} f={f}/><div style={note}>Grafik</div></div>;
}
