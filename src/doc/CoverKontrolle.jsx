import React from 'react';
import {Img,staticFile} from 'remotion';
import {HEAD,MONO,fill} from './look.jsx';
import {ZONE,zone} from './cover-layout.mjs';
// Nur zur internen Kontrolle. Zeigt das fertige Titelbild so, wie es im TikTok-Profil liegt. Nichts davon kommt ins Titelbild selbst.
const Kachel=({bild,w,zahl,zonen,nr})=>{const k=w/1080,[a,b]=ZONE.raster;return <div style={{position:'relative',width:w,height:(b-a)*k,overflow:'hidden',background:'#222'}}><Img src={staticFile(bild)} style={{position:'absolute',left:0,top:-a*k,width:w}}/>
 {zonen&&<div style={{position:'absolute',left:ZONE.links*k,top:0,width:ZONE.breite*k,height:(zone(nr).unten-a)*k,border:'2px dashed #45e0ff'}}/>}
 <div style={{position:'absolute',left:26*k,bottom:26*k,display:'flex',alignItems:'center',gap:14*k,color:'#fff',fontFamily:'Arial,Liberation Sans,sans-serif',fontWeight:700,fontSize:58*k,textShadow:'0 1px 4px #000c'}}><svg width={52*k} height={58*k} viewBox="0 0 26 29"><path d="M3 2L24 14.5L3 27Z" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinejoin="round"/></svg>{zahl}</div></div>;};
// Videoliste und Analyse: kleine Kachel mit der Videodauer am unteren Rand, einmal mittig und einmal rechts
const Dauer=({bild,w,mitte})=>{const k=w/1080,[a,b]=ZONE.raster;return <div style={{position:'relative',width:w,height:(b-a)*k,overflow:'hidden',borderRadius:8,background:'#222'}}><Img src={staticFile(bild)} style={{position:'absolute',left:0,top:-a*k,width:w}}/><div style={{position:'absolute',left:0,right:mitte?0:8,bottom:6,textAlign:mitte?'center':'right',fontFamily:'Arial,Liberation Sans,sans-serif'}}><span style={{background:'#000a',color:'#fff',fontWeight:700,fontSize:w*.125,lineHeight:1,padding:'3px 7px',borderRadius:5}}>00:48</span></div></div>;};
const Titel=({x,y=34,t})=><div style={{position:'absolute',left:x,top:y,fontFamily:MONO,fontSize:22,color:'#bbb'}}>{t}</div>;
export function CoverKontrolle({bild,name,nr=1,reihe=[]}){
 const B=(x,y,c)=><div style={{position:'absolute',left:x,top:y}}>{c}</div>,G=['1.284','12,4 Mio.','98','1,2 Mio.','347,8 Tsd.','5.021','10,6 Mio.','873','21 Tsd.'];
 return <div style={{...fill,background:'#121212',fontFamily:HEAD}}><Titel x={40} t={`${name}  9:16`}/>{B(40,80,<Img src={staticFile(bild)} style={{width:606}}/>)}
 <Titel x={700} t="3:4 im Profil, kurze Zahl"/>{B(700,80,<Kachel bild={bild} w={420} zahl="1.284" zonen nr={nr}/>)}<Titel x={1150} t="3:4 im Profil, lange Zahl"/>{B(1150,80,<Kachel bild={bild} w={420} zahl="112,4 Mio."/>)}
 <Titel x={700} y={702} t="Die Reihe nebeneinander"/>{[...reihe.slice(-3),bild].slice(-4).map((b,i)=><React.Fragment key={i}>{B(700+i*330,745,<Kachel bild={b} w={315} zahl={G[i*2+1]}/>)}</React.Fragment>)}
 <Titel x={1640} t="Profilraster am Handy"/>{B(1640,80,<div style={{width:480,display:'grid',gridTemplateColumns:'repeat(3,158px)',gap:3}}>{G.map((z,i)=><Kachel key={i} bild={[bild,...[...reihe].reverse()][i%(reihe.length+1)]} w={158} zahl={z}/>)}</div>)}
 {nr>=4&&<><Titel x={2028} y={724} t="Dauer"/>{B(2028,760,<Dauer bild={bild} w={118} mitte/>)}{B(2028,935,<Dauer bild={bild} w={84}/>)}</>}</div>;
}
