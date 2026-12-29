import React,{createContext,useContext} from 'react';
import {ink as cinemaInk} from './cinema.mjs';
import {PULS,puls,VOR} from './puls.mjs';
export {PULS};
import {satz} from './satz.mjs';
export {satz};
import {continueRender,delayRender,interpolate,random,staticFile,useCurrentFrame} from 'remotion';
import '@fontsource/sofia-sans-extra-condensed/900.css';
import '@fontsource/sofia-sans-extra-condensed/700.css';
import '@fontsource/ibm-plex-mono/500.css';
// Farben: Schwarz, Weinrot, Rot, sparsam Archivweiss. Blau kommt nur in der Trikolore vor.
export const C={schwarz:'#0c0405',wein:'#6d0d10',tiefrot:'#8f0c0f',rot:'#f3201b',hell:'#ff3a2c',weiss:'#f3e7d3'};
export const HEAD="'Sofia Sans Extra Condensed'",MONO="'IBM Plex Mono'";
export const fill={position:'absolute',inset:0};
if(typeof document!=='undefined'){
 const h=delayRender('Schriften');
 Promise.all([['900 90px '+HEAD,'AÄßЖȘ'],['700 90px '+HEAD,'AÄßЖȘ'],['500 20px '+MONO,'AÄЖ']].map(([f,t])=>document.fonts.load(f,t))).then(()=>continueRender(h));
}
// Der Beat im Bild. Kurve an der Hauptreferenz gemessen: Sprung zwei Frames vor dem Schlag, danach in rund 150 ms
// zurueck auf die laufende Kamerafahrt. Die Eins jedes Taktes schlaegt staerker. PULS = Hub in Anteilen der Groesse.
// Stil der Folge aus episodes/<folge>/stil.json: akzent (z. B. #FFD600 oder null) und linie. color "akzent" faellt ohne Akzentfarbe auf Rot zurueck.
export const Stil=createContext({akzent:null,linie:false});
export const useStil=()=>useContext(Stil);
export const Takt=createContext({from:0,frames:[0],masse:1});
export function usePuls(){
 const c=useContext(Takt);
 return puls(c.frames,c.from+useCurrentFrame(),c.masse);
}
// Anzahl der Zweierschlaege seit Szenenbeginn, fuer Hintergrundwechsel auf dem Beat
export function useWechsel(){const c=useContext(Takt),{k}=usePuls();let a=0;while(a+1<c.frames.length&&c.frames[a+1]-VOR<=c.from+8) a++;return Math.floor(k/2)-Math.floor(a/2);}
export const lin=(f,a,b,x,y)=>interpolate(f,[a,Math.max(a+1,b)],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
// Kamera: Punkt (cx,cy) des Bildes in Bildmitte, z = Vergroesserung ueber "cover". Raender bleiben immer gedeckt.
export function place(w,h,[cx,cy,z]){
 const s=Math.max(1920/w,1080/h)*z,W=w*s,H=h*s,k=(v,lo)=>Math.min(0,Math.max(lo,v));
 return {width:W,height:H,transform:`translate3d(${k(960-cx*W,1920-W)}px,${k(540-cy*H,1080-H)}px,0)`,position:'absolute',left:0,top:0,maxWidth:'none',transformOrigin:'0 0'};
}
export const mixCam=(a,b,p)=>a.map((v,i)=>i===2?v*Math.pow(b[2]/v,p):v+(b[i]-v)*p);
// Schlagzeile. pos: o = oben, m = Mitte, u = unten. Groesse passt sich an w und h an, size ist nur die Obergrenze.
export function Big({lines,size,w,h,x=80,y,pos='o',align='left',color='rot',puls='titel',ab=0,style,origin,accent}){
 const f=useCurrentFrame(),{e}=usePuls(),st=useStil(),{q,H,base}=satz({lines,size,w,h}),c=align==='center',top=y??(pos==='u'?1080-92-H:pos==='m'?(1080-H)/2:74);
 const g=origin!=null?1+PULS.titel*e:st.cinematic?1:(1+.03*(f-ab)/60)*(1+PULS[puls]*e)*(1+.07*Math.exp(-(f-ab)/3.2));
 return <div style={{position:'absolute',left:0,top,width:1920,height:H,transform:`scale(${g})`,transformOrigin:origin!=null?`${x}px ${origin-top}px`:c?'50% 50%':`${x+320}px 50%`,fontFamily:HEAD,fontWeight:900,fontSize:q,lineHeight:1,letterSpacing:-q*.012,color:color==='akzent'?(st.akzent||C.hell):C[color]||color,whiteSpace:'pre',...style,...(st.cinematic?{color:Object.values(cinemaInk).includes(color)?color:cinemaInk.info,textShadow:origin!=null?'none':'0 4px 14px #08030599'}:{})}}>{lines.map((l,i)=><div key={i} style={{position:'absolute',left:c?0:x,width:c?1920:undefined,textAlign:align,top:base[i]-q*.8}}>{accent?<>{accent}<span style={{color:cinemaInk.info}}>{l.slice(accent.length)}</span></>:l}</div>)}</div>;
}
export const Sub=({t,x=96,y,size=66,color='weiss',style})=>{const st=useStil();return <div style={{position:'absolute',left:x,top:y,fontFamily:HEAD,fontWeight:700,fontSize:size,letterSpacing:.6,lineHeight:1,color:C[color]||color,whiteSpace:'pre',...style,...(st.cinematic?{color:Object.values(cinemaInk).includes(color)?color:cinemaInk.info,textShadow:'0 4px 14px #08030599'}:{})}}>{t}</div>;};
// Bildnachweis direkt im Bild. Erfuellt die Namensnennung der CC-Lizenzen auch ohne Beschreibungstext.
export const Credit=({m,dark})=>m?<div style={{position:'absolute',left:92,bottom:34,fontFamily:MONO,fontWeight:500,fontSize:21,letterSpacing:.2,color:dark?C.schwarz:C.weiss,opacity:dark?.8:.72,textShadow:dark?'none':'0 0 8px #0009'}}>{m.motiv}, {m.datum}. {m.lizenz==='Public domain'?'Gemeinfrei':`Foto: ${m.urheber}, ${m.lizenz}, bearbeitet`}</div>:null;
export const Tag=({t,frames})=>t?<div style={{position:'absolute',left:90,bottom:80,background:C.schwarz,color:C.hell,fontFamily:HEAD,fontWeight:700,fontSize:74,lineHeight:1,padding:'9px 22px 13px'}}>{t}</div>:null;
export function Bg({kind='linien',ghost='СССР',dark,paper}){
 const cinematic=useStil().cinematic;
 if(cinematic&&kind==='linien')kind='leer';
 const f=useCurrentFrame(),ink=paper?'#7a1a14':dark?'#c01513':'#3a0305',o=paper?.13:dark?.26:.4;
 const base=paper?'radial-gradient(ellipse 75% 85% at 50% 46%,#f6ecd9,#e6d3b6 70%,#c9ab8a)':dark?'radial-gradient(ellipse 80% 90% at 50% 48%,#43090c,#1b0507 62%,#0a0304)':'radial-gradient(ellipse 78% 92% at 50% 48%,#ff2019,#e01512 46%,#8e0c0d 88%,#6d090b)';
 const star=r=>Array.from({length:10},(_,i)=>{const a=Math.PI*(i/5-.5),q=i%2?r*.42:r;return (960+Math.cos(a)*q).toFixed(1)+','+(560+Math.sin(a)*q).toFixed(1);}).join(' ');
 return <div style={{...fill,background:base}}>
 <svg width="1920" height="1080" style={{...fill,opacity:o}}>
 {kind==='linien'&&Array.from({length:8},(_,i)=><rect key={i} x="0" width="1920" y={((i*158+f*1.1)%1264)-90} height={i%2?5:12} fill={ink}/>)}
 {kind==='schraffur'&&<g transform="rotate(24 960 540)">{Array.from({length:34},(_,i)=><rect key={i} x={-420+((i*82+f*1.3)%2788)} y="-500" width="26" height="2100" fill={ink}/>)}</g>}
 {kind==='stern'&&Array.from({length:8},(_,i)=>{const r=60+((i*170+f*2.1)%1360);return <polygon key={i} points={star(r)} fill="none" stroke={ink} strokeWidth={4+r*.006} opacity={Math.min(1,r/240)}/>;})}
 {kind==='papier'&&Array.from({length:22},(_,i)=><rect key={i} x="0" width="1920" y={i*52+14} height="2" fill={ink}/>)}
 </svg>
 {kind==='geist'&&<div style={{position:'absolute',top:-150,left:0,fontFamily:HEAD,fontWeight:900,fontSize:1280,lineHeight:1,letterSpacing:-10,whiteSpace:'pre',color:ink,opacity:dark?.3:.34,transform:`translate3d(${-60-f*2.6}px,0,0)`}}>{ghost}</div>}
 </div>;
}
export function Finish({paper}){
 const f=useCurrentFrame(),k=Math.floor(f/4);
 return <><div style={{...fill,background:'radial-gradient(ellipse 82% 88% at 50% 50%,transparent 55%,#0a0203'+(paper?'55':'aa')+')'}}/>
 <div style={{...fill,backgroundImage:`url(${staticFile('grain.png')})`,backgroundPosition:`${Math.floor(random('x'+k)*512)}px ${Math.floor(random('y'+k)*512)}px`,opacity:.17,mixBlendMode:'overlay'}}/></>;
}
// Streifenversatz: beim Schnitt bis 10 Frames, dazu ein kurzer Ruck (6 Frames) alle zwei Beats auf der Achtel dazwischen,
// so wie in der Hauptreferenz. Nicht direkt nach einem Schnitt und nicht in ruhigen Szenen.
export function Glitch({on,ruhig,id,frames,children}){
 const f=useCurrentFrame(),c=useContext(Takt),a=c.from+f;let amp=0,k=0;
 if(on&&f<10){k=Math.floor(f/2);amp=[150,95,60,30,12][k];}
 else if(!ruhig&&f>=16&&f<frames-3){
  const b=c.frames.findIndex((x,i)=>i%2===0&&i+1<c.frames.length&&a>=Math.round((x+c.frames[i+1])/2)&&a<Math.round((x+c.frames[i+1])/2)+6);
  if(b>=0){k=100*b+Math.floor((a-Math.round((c.frames[b]+c.frames[b+1])/2))/2);amp=[46,30,14][k%100];}
 }
 if(!amp) return children;
 let y=0,i=0;const s=[];
 while(y<1080){const h=28+random(id+k+'h'+i)*170,d=random(id+k+'d'+i)<.55?(random(id+k+'v'+i)-.5)*2*amp:0;s.push([y,Math.min(1080,y+h),d]);y+=h;i++;}
 return <div style={{...fill,background:C.schwarz}}><div style={fill}>{children}</div>{s.map(([a,b,d],i)=><div key={i} style={{...fill,clipPath:`inset(${a}px 0 ${1080-b}px 0)`}}><div style={{...fill,transform:`translateX(${d}px)`}}>{children}</div></div>)}</div>;
}
