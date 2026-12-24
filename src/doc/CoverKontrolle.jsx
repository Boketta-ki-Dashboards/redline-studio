import React from 'react';
import {Img,staticFile} from 'remotion';
import {HEAD,MONO,fill} from './look.jsx';
import {ZONE} from './cover-layout.mjs';
// Nur zur internen Kontrolle. Zeigt das fertige Titelbild so, wie es im TikTok-Profil liegt. Nichts davon kommt ins Titelbild selbst.
const Kachel=({bild,w,zahl,zonen})=>{const k=w/1080,[a,b]=ZONE.raster;return <div style={{position:'relative',width:w,height:(b-a)*k,overflow:'hidden',background:'#222'}}><Img src={staticFile(bild)} style={{position:'absolute',left:0,top:-a*k,width:w}}/>
 {zonen&&<div style={{position:'absolute',left:ZONE.links*k,top:0,width:ZONE.breite*k,height:(ZONE.unten-a)*k,border:'2px dashed #45e0ff'}}/>}
 <div style={{position:'absolute',left:26*k,bottom:26*k,display:'flex',alignItems:'center',gap:14*k,color:'#fff',fontFamily:'Arial,Liberation Sans,sans-serif',fontWeight:700,fontSize:58*k,textShadow:'0 1px 4px #000c'}}><svg width={52*k} height={58*k} viewBox="0 0 26 29"><path d="M3 2L24 14.5L3 27Z" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinejoin="round"/></svg>{zahl}</div></div>;};
const Titel=({x,y=34,t})=><div style={{position:'absolute',left:x,top:y,fontFamily:MONO,fontSize:22,color:'#bbb'}}>{t}</div>;
export function CoverKontrolle({bild,name,vergleich}){
 const B=(x,y,c)=><div style={{position:'absolute',left:x,top:y}}>{c}</div>,G=['1.284','12,4 Mio.','98','1,2 Mio.','347,8 Tsd.','5.021','10,6 Mio.','873','21 Tsd.'];
 return <div style={{...fill,background:'#121212',fontFamily:HEAD}}><Titel x={40} t={`${name}  9:16`}/>{B(40,80,<Img src={staticFile(bild)} style={{width:606}}/>)}
 <Titel x={700} t="3:4 im Profil, kurze Zahl"/>{B(700,80,<Kachel bild={bild} w={420} zahl="1.284" zonen/>)}<Titel x={1150} t="3:4 im Profil, lange Zahl"/>{B(1150,80,<Kachel bild={bild} w={420} zahl="112,4 Mio."/>)}
 <Titel x={700} y={672} t={vergleich?'Vergleich mit Folge 1':'klein'}/>{B(700,712,<Kachel bild={vergleich||bild} w={330} zahl="347,8 Tsd."/>)}{B(1050,712,<Kachel bild={bild} w={330} zahl="12,4 Mio."/>)}
 <Titel x={1640} t="Profilraster am Handy"/>{B(1640,80,<div style={{width:480,display:'grid',gridTemplateColumns:'repeat(3,158px)',gap:3}}>{G.map((z,i)=><Kachel key={i} bild={vergleich&&i%2?vergleich:bild} w={158} zahl={z}/>)}</div>)}</div>;
}
