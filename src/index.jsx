import React from 'react';
import {AbsoluteFill,Audio,Composition,Img,OffthreadVideo,Sequence,Still,registerRoot,staticFile,useCurrentFrame} from 'remotion';
import '@fontsource/oswald/700.css';
import '@fontsource/ibm-plex-mono/500.css';
import {at,beatAt} from './grid.mjs';
import data from './cut.json';
import {Doku,frames as dokuFrames} from './doc/Doku.jsx';
import {Cover} from './doc/Cover.jsx';
import {CoverKontrolle} from './doc/CoverKontrolle.jsx';
const red='#f31331', ink='#10080b', paper='#ffe7c8';
const range=n=>Array.from({length:n},(_,i)=>i);
const fill={position:'absolute',inset:0};
const mono={fontFamily:'IBM Plex Mono',fontWeight:500,letterSpacing:3,fontSize:25};
const demo=['УЗНАЁШЬ?','ERKENNST DU','DEN BEAT?','МАТРЁШКА','145 BPM','32 BEATS','EIN TRACK.','MATRYOSHKA II'];
function Disc({f,b}){
 const x=[1520,1460,1580,1420][b%4],r=535+(b%3)*36;
 return <svg style={fill} width="1920" height="1080">
 <defs><linearGradient id="shine" x2="1" y2="1"><stop stopColor="#000"/><stop offset=".47" stopColor="#39131a"/><stop offset=".52" stopColor="#10060a"/><stop offset="1" stopColor="#040303"/></linearGradient></defs>
 <g transform={'translate('+x+' 528) rotate('+f*.96+')'}>
 <circle r={r} fill="url(#shine)" stroke={ink} strokeWidth="10"/>
 {range(54).map(i=><circle key={i} r={r-14-i*6} fill="none" stroke={red} opacity={i%8===0?.34:.12} strokeWidth="2"/>)}
 <circle r="206" fill={red}/><circle r="190" fill="none" stroke={ink} strokeWidth="3"/>
 <text y="-70" textAnchor="middle" fontFamily="Oswald" fontWeight="700" fontSize="62" fill={ink}>МЕЛОДИЯ</text>
 <text y="110" textAnchor="middle" style={mono}>СТОРОНА А</text>
 <circle r="16" fill={paper}/><circle r="29" fill="none" stroke={ink}/></g>
 <path d="M1830 0 L1810 280 L1620 583" stroke={ink} strokeWidth="37" fill="none"/>
 <path d="M1830 0 L1810 280 L1620 583" stroke={paper} strokeWidth="13" fill="none"/>
 <path d="M1650 540 l-66 90" stroke={paper} strokeWidth="46"/>
 </svg>
}
function Film(){
 const f=useCurrentFrame(),b=beatAt(f),t=f-at(b),pulse=Math.exp(-t/4);
 const {media=[],beats=32,speech,track,source,lines}=data;
 const n=Math.floor(b/(data.hold||4)),dark=n%2===1,fg=dark?red:ink;
 const caption=data.captions?.find(w=>w.start<=f/60&&w.end+.06>=f/60);
 const title=data.captions?(caption?.text||'').toUpperCase():(lines?.length?lines[n%lines.length]:demo[n%demo.length]).toUpperCase();
 const j=Math.floor(b/(data.step||1)),asset=media[j%media.length];
 const size=Math.min(300,1550/Math.max(1,title.length));
 const art=!!(speech||asset);
 const style={width:'100%',height:'100%',objectFit:'cover',objectPosition:data.focus||'center',filter:'grayscale(1) contrast(1.38)',transform:'scale('+[1,1.14,1.07,1.22][b%4]+')'};
 return <AbsoluteFill style={{background:dark?ink:red,color:fg,overflow:'hidden',fontFamily:'Oswald',fontWeight:700}}>
 {track&&<Audio src={staticFile(track)} volume={speech?.14:.88}/>}
 <div style={{...fill,background:'repeating-linear-gradient(117deg,transparent 0 34px,currentColor 35px 36px)',opacity:.12,transform:'scale(1.3) translateX('+(-f%100)+'px)'}}/>
 {art?<div style={{...fill,left:775,background:red,maskImage:'linear-gradient(90deg,transparent,#000 26%)'}}>
 {speech?<OffthreadVideo src={staticFile(speech)} style={style}/>:<Sequence key={j} from={at(j*(data.step||1))}>
 {asset.endsWith('.mp4')?<OffthreadVideo muted src={staticFile(asset)} style={style}/>:<Img src={staticFile(asset)} style={style}/>}</Sequence>}
 <div style={{...fill,background:red,mixBlendMode:'multiply'}}/>
 </div>:<Disc f={f} b={b}/>}
 <div style={{position:'absolute',left:85,top:74,...mono,borderTop:'5px solid',paddingTop:14,width:880}}>R/L　 ●　 {data.label||'ЗВУКОВОЙ АРХИВ'}　 /　 {String(n+1).padStart(2,'0')}</div>
 <div style={{position:'absolute',top:270,left:75,width:1070,height:480,display:'flex',alignItems:'center',lineHeight:1.04,fontSize:size,letterSpacing:-size*.04,transformOrigin:'left',transform:'translateX('+(-40*pulse)+'px) scaleX(.84)',overflowWrap:'anywhere',textShadow: t<3?'14px 0 #ffca9955':'none'}}>{title}</div>
 {range(66).map(i=><div key={i} style={{position:'absolute',left:90+i*13,top:810,width:8,background:fg,transform:'translateY(-50%)',height:6+Math.abs(Math.sin(i*13.4+b*.6)*Math.sin(i*.18+f*.02))*(110+pulse*94)}}/>)}
 <div style={{position:'absolute',left:90,top:937,...mono,maxWidth:1400,background:dark?ink:red,padding:6}}>{source??'МУЗЫКА   /   DRENCHROME   +   MATRYOSHKA II'}</div>
 <div style={{...fill,background:'radial-gradient(ellipse at center,transparent 44%,#16000777),repeating-linear-gradient(0deg,#0001 0 1px,transparent 1px 5px)'}}/>
 {t<3&&[272,590,765].map((y,i)=><div key={i} style={{position:'absolute',left:(b*107+i*250)%1300,top:y,width:510,height:7+i*8,background:fg,opacity:.65}}/>)}
 <div style={{position:'absolute',bottom:0,height:10,background:paper,width:100*f/at(beats)+'%'}}/>
 </AbsoluteFill>
}
registerRoot(()=> <><Composition id="Doku" component={Doku} width={1920} height={1080} fps={60} durationInFrames={dokuFrames}/><Still id="Cover" component={Cover} width={1080} height={1920} defaultProps={{nr:1,titel:["TITEL"],bild:"grain.png",figur:{x:100,y:155,w:760,hw:1.4},nachweis:""}}/><Still id="CoverKontrolle" component={CoverKontrolle} width={2160} height={1200} defaultProps={{bild:"grain.png",name:""}}/><Composition id="Redline" component={Film} width={1920} height={1080} fps={60} durationInFrames={data.frames||at(data.beats||32)}/></>);
