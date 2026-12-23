import React from 'react';
import {Img,staticFile} from 'remotion';
import {C,HEAD,MONO,fill,satz} from './look.jsx';
// Titelbild der Reihe, 1080 x 1920. Alles Wichtige liegt zwischen y 260 und 1660, damit es auch im 3:4-Raster des Profils ganz zu sehen ist.
// Das schraege Band mit Filmperforation ist das Erkennungszeichen der Reihe und traegt die Folgennummer.
const ROT='#f60f12',WINKEL=-13.3;
const stern=(r,x,y)=>Array.from({length:10},(_,i)=>{const a=Math.PI*(i/5-.5),q=i%2?r*.42:r;return (x+Math.cos(a)*q).toFixed(1)+','+(y+Math.sin(a)*q).toFixed(1);}).join(' ');
export function Cover({nr,titel,bild,figur,nachweis}){
 const w=952,luecke=26,z=titel.map(t=>({t,...satz({lines:[t],w,h:260})})),H=z.reduce((n,l)=>n+l.H+luecke,-luecke);let y=1638-H;const fh=figur.w*figur.hw;
 return <div style={{...fill,background:'radial-gradient(ellipse 95% 62% at 50% 33%,#a80f10,#4d090c 52%,#0c0405 88%)',overflow:'hidden'}}>
 <svg width="1080" height="1920" style={fill}>{[0,1,2,3,4,5,6].map(i=><polygon key={i} points={stern(300+i*165,figur.x+figur.w*.52,590)} fill="none" stroke="#ff2a20" strokeWidth={7} opacity={.5-i*.055}/>)}</svg>
 <svg width="1080" height="1920" style={fill}><path fill="#0b0506" d={`M-60 ${figur.y+fh*.86}Q${figur.x*.4} ${figur.y+fh*.68} ${figur.x+4} ${figur.y+fh*.636}H${figur.x+figur.w-4}Q${figur.x+figur.w+(1080-figur.x-figur.w)*.6} ${figur.y+fh*.69} 1140 ${figur.y+fh*.86}V1920H-60z`}/></svg>
 <Img src={staticFile(bild)} style={{position:'absolute',left:figur.x,top:figur.y,width:figur.w,maxWidth:'none'}}/>
 <div style={{position:'absolute',left:0,top:figur.band+60,width:1080,height:1920,background:'linear-gradient(180deg,transparent,#0a0304 190px)'}}/>
 <div style={{position:'absolute',left:-200,top:figur.band,width:1480,height:124,background:ROT,transform:`rotate(${WINKEL}deg)`,boxShadow:`0 -18px 0 ${C.schwarz}, 0 18px 0 ${C.schwarz}`}}>
  {[0,1,2,3,4].map(i=><div key={i} style={{position:'absolute',left:262+i*62,top:43,width:38,height:38,background:C.schwarz}}/>)}
  <div style={{position:'absolute',left:610,top:0,height:124,fontFamily:HEAD,fontWeight:900,fontSize:150,lineHeight:'124px',letterSpacing:0,color:C.schwarz,whiteSpace:'pre'}}>FOLGE {nr}</div>
 </div>
 {z.map((l,i)=>{const top=y+l.base[0]-l.q*.8;y+=l.H+luecke;return <div key={i} style={{position:'absolute',left:64,top,fontFamily:HEAD,fontWeight:900,fontSize:l.q,lineHeight:1,letterSpacing:-l.q*.012,whiteSpace:'pre',color:i===z.length-1?C.hell:C.weiss}}>{l.t}</div>;})}
 <div style={{position:'absolute',right:56,top:284,width:212,height:212,background:'#000'}}><Img src={staticFile('redline-logo.png')} style={{position:'absolute',left:19,top:26,width:174}}/></div>
 <div style={{position:'absolute',left:66,bottom:36,fontFamily:MONO,fontWeight:500,fontSize:20,color:C.weiss,opacity:.7}}>{nachweis}</div>
 <div style={{...fill,backgroundImage:`url(${staticFile('grain.png')})`,opacity:.16,mixBlendMode:'overlay'}}/>
 </div>;
}
