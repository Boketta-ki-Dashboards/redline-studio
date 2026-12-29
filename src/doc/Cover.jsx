import React from 'react';
import {Img,staticFile} from 'remotion';
import {C,HEAD,MONO,fill} from './look.jsx';
import {Bars} from './Cinema.jsx';
import {textColor} from './cinema.mjs';
import {BAND,ZONE,titelblock} from './cover-layout.mjs';
// Titelbild der Reihe, 1080 x 1920. Die Sicherheitszonen stehen in cover-layout.mjs: Titel endet bei y 1470, damit die Aufrufanzeige im Profil nichts verdeckt.
// figur: x, y, w der freigestellten Hauptfigur. Optional dreh (Grad), schultern false (kein Portraet) und band (sonst automatisch ueber dem Titel).
// Das schraege Band mit Filmperforation ist das Erkennungszeichen der Reihe und traegt die Folgennummer.
const ROT='#f60f12';
const stern=(r,x,y)=>Array.from({length:10},(_,i)=>{const a=Math.PI*(i/5-.5),q=i%2?r*.42:r;return (x+Math.cos(a)*q).toFixed(1)+','+(y+Math.sin(a)*q).toFixed(1);}).join(' ');
// extra: weitere Freisteller vor dem Titelgrund, z. B. der Ball in Folge 4. akzent: {zeile, farbe} faerbt eine Titelzeile. figur.schnitt ist ein clip-path, die rechte Bildkante laeuft dann weich aus.
export function Cover({nr,titel,bild,figur,nachweis,extra=[],akzent,cinematic,kulisse,gitter,rollen=[],sternmotiv}){
 const T=titelblock(titel,nr),band=figur.band??T.band,fh=figur.w*figur.hw;
 return <div style={{...fill,background:'radial-gradient(ellipse 95% 62% at 50% 33%,#a80f10,#4d090c 52%,#0c0405 88%)',overflow:'hidden'}}>
 {cinematic&&<>
  <Img src={staticFile(kulisse||bild)} style={{position:'absolute',top:0,width:1080,height:1040,objectFit:'cover',objectPosition:'50% 58%',opacity:kulisse ? .9 : .38}}/>
  <div style={{...fill,background:'linear-gradient(180deg,#18030791,transparent 25%,#170305 58%),radial-gradient(ellipse at 42% 16%,transparent 12%,#32030599 62%)'}}/>
  {gitter&&<Bars positions={gitter} width={66}/>}
 </>}
 {(!cinematic||sternmotiv)&&<svg width="1080" height="1920" style={fill}>{[0,1,2,3,4,5,6].map(i=><polygon key={i} points={stern(300+i*165,(figur.stern??figur.x+figur.w*.52),500)} fill="none" stroke="#ff2a20" strokeWidth={7} opacity={.5-i*.055}/>)}</svg>}
 {figur.schultern!==false&&<svg width="1080" height="1920" style={fill}><path fill="#0b0506" d={`M-60 ${figur.y+fh*.86}Q${figur.x*.4} ${figur.y+fh*.68} ${figur.x+4} ${figur.y+fh*.636}H${figur.x+figur.w-4}Q${figur.x+figur.w+(1080-figur.x-figur.w)*.6} ${figur.y+fh*.69} 1140 ${figur.y+fh*.86}V1920H-60z`}/></svg>}
 <Img src={staticFile(bild)} style={{position:'absolute',left:figur.x,top:figur.y,width:figur.w,maxWidth:'none',transform:`rotate(${figur.dreh||0}deg)`,...(cinematic?{filter:'drop-shadow(-5px 0 2px #ffcfa966) drop-shadow(16px 3px 22px #090203de)'}:{}),...(figur.schnitt?{clipPath:figur.schnitt,maskImage:'linear-gradient(90deg,#000 89%,transparent 99%)'}:{})}}/>
 <div style={{position:'absolute',left:0,top:band+60,width:1080,height:1920,background:'linear-gradient(180deg,transparent,#0a0304 190px)'}}/>
 <div style={{position:'absolute',left:-200,top:band,width:1480,height:BAND.hoehe,background:ROT,transform:`rotate(${BAND.winkel}deg)`,boxShadow:`0 -18px 0 ${C.schwarz}, 0 18px 0 ${C.schwarz}`}}>
  {[0,1,2,3,4].map(i=><div key={i} style={{position:'absolute',left:262+i*62,top:43,width:38,height:38,background:C.schwarz}}/>)}
  <div style={{position:'absolute',left:610,top:0,height:124,fontFamily:HEAD,fontWeight:900,fontSize:150,lineHeight:'124px',letterSpacing:0,color:C.schwarz,whiteSpace:'pre'}}>FOLGE {nr}</div>
 </div>
 {cinematic&&<div style={{position:'absolute',top:1435,bottom:0,width:1080,background:'linear-gradient(0deg,#090305 7%,transparent),linear-gradient(90deg,#090305,transparent)'}}><Img src={staticFile(kulisse||bild)} style={{...fill,width:1080,height:485,objectFit:'cover',opacity:.25,maskImage:'linear-gradient(180deg,transparent 2%,black 63%,transparent 98%)'}}/></div>}
 {extra.map((x,i)=><Img key={i} src={staticFile(x.bild)} style={{position:'absolute',left:x.x,top:x.y,width:x.w,maxWidth:'none',transform:`rotate(${x.dreh||0}deg)`,filter:'drop-shadow(0 18px 34px #000)'}}/>)}
 {T.zeilen.map((l,i)=>{const top=l.y+l.base[0]-l.q*.8;return <div key={i} style={{position:'absolute',left:ZONE.links-4,top,fontFamily:HEAD,fontWeight:900,fontSize:l.q,lineHeight:1,letterSpacing:-l.q*.012,whiteSpace:'pre',color:cinematic?textColor(rollen[i]):akzent&&i===akzent.zeile?akzent.farbe:i===T.zeilen.length-1?C.hell:C.weiss}}>{l.t}</div>;})}
 <div style={{position:'absolute',right:70,top:262,width:212,height:212,background:'#000'}}><Img src={staticFile('redline-logo.png')} style={{position:'absolute',left:19,top:26,width:174}}/></div>
 <div style={{position:'absolute',left:ZONE.links,bottom:36,fontFamily:MONO,fontWeight:500,fontSize:20,color:C.weiss,opacity:.7}}>{nachweis}</div>
 <div style={{...fill,backgroundImage:`url(${staticFile('grain.png')})`,opacity:.16,mixBlendMode:'overlay'}}/>
 </div>;
}
