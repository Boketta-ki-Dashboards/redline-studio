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
 const mx=(ax+bx)/2,my=(ay+by)/2,z=((s.weit||1.02)+((s.nah||2.35)-(s.weit||1.02))*q+.05*f/s.frames)*(1+.018*e),cx=k.breite/2+(mx-k.breite/2)*q,cy=500+(my-500)*q,X=1290-80*q,Y=540;
 const px=ax+(bx-ax)*p,py=ay+(by-ay)*p,r=Math.atan2(by-ay,bx-ax)*180/Math.PI,T=(x,y)=>[X+(x-cx)*z,Y+(y-cy)*z],A=T(ax,ay),B=T(bx,by),P=T(px,py);
 return <div style={fill}><Bg dark kind="leer"/><svg width="1920" height="1080" style={fill}><g transform={`translate(${X-cx*z} ${Y-cy*z}) scale(${z})`}>
 {Object.entries(k.nachbarn).map(([n,d])=><path key={n} d={d} fill={NB} stroke="#4a0c0f" strokeWidth={2/z}/>)}<path d={k.land} fill={LAND} stroke="#2a0507" strokeWidth={3/z}/></g>
 <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.schwarz} strokeWidth="7" strokeDasharray="4 20" strokeLinecap="round"/><line x1={A[0]} y1={A[1]} x2={P[0]} y2={P[1]} stroke={C.weiss} strokeWidth="11"/>
 {[[A,1],[B,p>.98]].map(([o,an],i)=><circle key={i} cx={o[0]} cy={o[1]} r={(an?20:14)*(1+.12*e)} fill={an?C.weiss:C.schwarz} stroke={C.schwarz} strokeWidth="6"/>)}{q>0&&p<1&&!s.ohne&&<Flieger x={P[0]} y={P[1]} r={r} w={190}/>}</svg>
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
// datum: Abreisskalender, springt Tag fuer Tag von s.von nach s.nach (auch rueckwaerts). cues: ziel
export function Datum({s}){
 const f=useCurrentFrame(),{e}=usePuls(),N=Math.abs(s.nach-s.von),d=Math.sign(s.nach-s.von),p=lin(f,s.ab??6,s.cues.ziel,0,N),i=Math.min(N,Math.floor(p+1e-6)),t=p-i,da=i===N,num=s.von+d*i,W=1180,H=820,z=(1+.03*f/s.frames)*(1+PULS.karte*e*(da?1:.4));
 const blatt=(n,st)=><div style={{position:'absolute',left:0,top:0,width:W,height:H,background:'#f3e7d3',...st}}><div style={{height:150,background:da?C.rot:C.schwarz,color:'#f3e7d3',textAlign:'center',fontFamily:HEAD,fontWeight:900,fontSize:142,lineHeight:'158px'}}>{s.kopf}</div><div style={{textAlign:'center',fontFamily:HEAD,fontWeight:900,fontSize:860,lineHeight:'690px',letterSpacing:-18,color:da?C.rot:C.schwarz}}>{n}</div></div>;
 // Mehrere Tage: Zahlenband rollt weich mit Bewegungsunschaerfe durch. Einzelne schnelle Blaetter wuerden die Blitzgrenze ueberschreiten.
 const r=ease(lin(f,s.ab??4,s.cues.ziel,0,1)),v=Math.abs(ease(lin(f+1,s.ab??4,s.cues.ziel,0,1))-r)*N,rolle=()=><div style={{position:'absolute',left:0,top:0,width:W,height:H,background:'#f3e7d3',overflow:'hidden'}}><div style={{position:'absolute',left:0,top:150,width:W,filter:v>.02?`blur(${Math.min(80,v*700)}px)`:'none',opacity:1-.9*Math.min(1,v*9),transform:`translateY(${-r*N*690}px)`}}>{Array.from({length:N+1},(_,n)=><div key={n} style={{height:690,textAlign:'center',fontFamily:HEAD,fontWeight:900,fontSize:860,lineHeight:'690px',letterSpacing:-18,color:da&&n===N?C.rot:C.schwarz}}>{s.von+d*n}</div>)}</div><div style={{position:'absolute',left:0,top:0,width:W,height:150,background:da?C.rot:C.schwarz,color:'#f3e7d3',textAlign:'center',fontFamily:HEAD,fontWeight:900,fontSize:142,lineHeight:'158px'}}>{s.kopf}</div></div>;
 return <div style={fill}><Bg dark kind={da?'stern':'linien'}/><div style={{position:'absolute',left:(1920-W)/2,top:110,width:W,height:H,transform:`scale(${z}) rotate(${da?-1.2:0}deg)`,boxShadow:'0 0 60px #000'}}>{N>1?rolle():<>{!da&&blatt(num+d)}{blatt(num,!da&&t>.35?{transform:`translate(${(t-.35)*900*-d}px,${(t-.35)*1500}px) rotate(${(t-.35)*38*-d}deg)`}:{})}</>}</div><Texte s={s} f={f}/><div style={note}>Grafik</div></div>;
}
// tv: Foto im Fernsehrahmen mit Zeilen. Ab cue stoer rauscht und reisst das Bild, ab cue aus ist die Uebertragung weg.
export function Tv({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),c=take(s,f),m=ep.media[c.img],q=mixCam(c.cam[0],c.cam[1],c.p),st=f>=(s.cues.stoer??1e9),aus=f>=(s.cues.aus??1e9),g=f-(s.cues.stoer??0),k=Math.floor(f/2),X=150,Y=70,W=1620,H=940,sc=1+.02*e+.02*f/s.frames;
 const bild=dx=><Img src={src(ep,c.img)} style={{...place(m.w,m.h,[q[0],q[1],q[2]*(1+PULS.foto*e)]),filter:'contrast(1.1) brightness(1.05)',marginLeft:dx}}/>;
 return <div style={{...fill,background:'#080203'}}><div style={{position:'absolute',left:X,top:Y,width:W,height:H,overflow:'hidden',borderRadius:'70px/90px',transform:`scale(${sc})`,background:'#120405',boxShadow:'0 0 90px #b3151288, inset 0 0 0 10px #000'}}>
 <div style={{position:'absolute',left:-X,top:-Y,width:1920,height:1080}}>{!aus&&bild(0)}{st&&!aus&&Array.from({length:9},(_,i)=>{const y=random('ty'+k+i)*1000,h=20+random('th'+k+i)*110,d=(random('td'+k+i)-.5)*Math.min(520,120+g*9);return <div key={i} style={{...fill,clipPath:`inset(${y}px 0 ${Math.max(0,1080-y-h)}px 0)`}}>{bild(d)}</div>;})}</div>
 {(st||aus)&&<div style={{position:'absolute',left:-600,top:-600,width:3000,height:2200,backgroundImage:`url(${staticFile('grain.png')})`,backgroundSize:'900px 900px',backgroundPosition:`${random('nx'+k)*900}px ${random('ny'+k)*900}px`,filter:'contrast(5) brightness(1.1)',opacity:aus?.62:Math.min(.42,.1+g*.012),mixBlendMode:'screen'}}/>}
 <div style={{...fill,background:'repeating-linear-gradient(0deg,#0000 0 4px,#0007 4px 7px)'}}/><div style={{position:'absolute',left:0,width:W,height:130,top:(f*7)%(H+260)-130,background:'linear-gradient(180deg,transparent,#ffb59c22,transparent)'}}/><div style={{...fill,background:'radial-gradient(ellipse at 50% 45%,transparent 55%,#0009)'}}/></div>
 {s.schild&&!aus&&<div style={{position:'absolute',right:240,top:130,background:C.schwarz,color:C.hell,fontFamily:HEAD,fontWeight:700,fontSize:66,lineHeight:1,padding:'8px 22px 12px'}}>{s.schild}</div>}
 <Shade k="unten"/><Texte s={s} f={f}/><Credit m={{...m,motiv:(s.zusatz?s.zusatz+' ':'')+m.motiv}}/></div>;
}
const Heli=({x,y,g=1,f,farbe='#050102'})=>{const r=Math.cos(f*1.9);return <g transform={`translate(${x} ${y}) scale(${-g} ${g}) rotate(${-4})`} fill={farbe}>
 <path d="M-250 18C-262 -40 -210 -86 -138 -96L-60 -104C0 -108 60 -98 104 -72L330 -44L366 -118H414L404 -32C402 -8 386 6 360 6L120 40C60 66 -60 74 -150 66C-206 60 -244 46 -250 18Z"/><circle cx="380" cy="-22" r="42"/><circle cx="380" cy="-22" r="24" fill="#7d1013"/><path d="M300 -56H356V-44H300ZM-40 -104L-20 -138H64L88 -92Z"/><path d="M-228 4C-226 -34 -190 -64 -138 -72L-128 -72V6ZM-108 -74L-34 -80V2H-108ZM-14 -80L54 -76V-2H-14Z" fill="#a3120f"/>
 <rect x="10" y="-166" width="22" height="34"/><rect x={21-360*Math.abs(r)} y="-176" width={720*Math.abs(r)} height="9" rx="4"/><ellipse cx="21" cy="-172" rx="360" ry="13" opacity=".28"/><path d="M-120 64V96M70 60V96" stroke={farbe} strokeWidth="12"/><circle cx="-120" cy="102" r="15"/><circle cx="70" cy="102" r="15"/></g>;};
// dach: ein Gebaeude, zwei Orte. Kamera steht auf s.unten, schwenkt bei cue schwenk zu s.oben, ab cue heli hebt der Hubschrauber (Silhouette) ab.
export function Dach({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),m=ep.media[s.img],p=ease(lin(f,s.cues.schwenk-4,s.cues.schwenk+22,0,1)),h=f>=s.cues.heli,k=lin(f,s.cues.heli-6,s.frames,0,1),q=mixCam(s.unten,s.oben,p),z=q[2]*(1+.05*f/s.frames)*(1+PULS.foto*e),st=place(m.w,m.h,[q[0],q[1],z]);
 const o=/translate3d\((-?[\d.]+)px,(-?[\d.]+)px/.exec(st.transform),P=([x,y])=>[Number(o[1])+x*st.width,Number(o[2])+y*st.height],a=P(s.balkon),b=P(s.dach),ring=(c,on)=>on&&<g><circle cx={c[0]} cy={c[1]} r={104*(1+.1*e)} fill="none" stroke={C.hell} strokeWidth="14"/><circle cx={c[0]} cy={c[1]} r={104+((f*3)%90)} fill="none" stroke={C.hell} strokeWidth="5" opacity={1-((f*3)%90)/90}/></g>;
 const u=Math.sin(Math.min(1,Math.max(0,p))*Math.PI)*16;
 return <div style={{...fill,background:C.schwarz,overflow:'hidden'}}><Img src={src(ep,s.img)} style={{...st,filter:u>1?`blur(${u*1.7}px)`:'none'}}/><Shade k="unten"/><svg width="1920" height="1080" style={fill}>{ring(a,p<.35&&f>6)}{ring(b,p>.9&&!h)}
 {h&&<Heli x={b[0]+40+k*k*620} y={b[1]-90-k*190-Math.sin(f*.12)*8} g={.55+.55*k} f={f}/>}</svg><Texte s={s} f={f}/><Credit m={{...m,motiv:(h?'Hubschrauber: Grafik. ':'')+m.motiv}}/></div>;
}
// gericht: Schema eines Verhandlungsraums. Zwei Gestalten hinter einem Tisch, ab cue leer sind die Stuehle leer und das Licht geht aus.
export function Gericht({s}){
 const f=useCurrentFrame(),{e}=usePuls(),weg=lin(f,s.cues.leer??1e9,(s.cues.leer??1e9)+16,0,1),z=(1.02+.06*f/s.frames)*(1+.014*e),L=1-.72*weg;
 const Mann=({x,g})=><g transform={`translate(${x} 640) scale(${g})`}><ellipse cx="0" cy="-196" rx="54" ry="68"/><path d="M-26 -140H26V-112Q126 -96 140 -14L150 140H-150L-140 -14Q-126 -96 -26 -112Z"/></g>,Stuhl=({x})=><path d={`M${x-78} 575H${x+78}V760H${x+58}V665H${x-58}V760H${x-78}ZM${x-58} 595V645H${x+58}V595Z`} fillRule="evenodd"/>;
 return <div style={{...fill,background:'#0a0304'}}><svg width="1920" height="1080" style={{...fill,transform:`scale(${z})`,transformOrigin:'66% 45%'}}><defs><radialGradient id="lampe" cx="50%" cy="8%" r="80%"><stop offset="0" stopColor="#ff5a42" stopOpacity={.95*L}/><stop offset=".5" stopColor="#a3120f" stopOpacity={.6*L}/><stop offset="1" stopColor="#0a0304" stopOpacity="0"/></radialGradient></defs>
 <path d="M1230 120L560 1080H1960L1410 120Z" fill="url(#lampe)"/><rect x="1315" y="0" width="10" height="70" fill="#000"/><path d="M1240 124L1282 66H1358L1400 124Z" fill="#000"/><ellipse cx="1320" cy="126" rx="80" ry="12" fill="#ffd9c4" opacity={L}/>
 <g fill="#050102"><Stuhl x={1130}/><Stuhl x={1510}/><g opacity={1-weg}><Mann x={1130} g={1.02}/><Mann x={1510} g={.93}/></g><rect x="880" y="752" width="880" height="34"/><rect x="920" y="786" width="800" height="300"/></g><rect x="880" y="752" width="880" height="5" fill={C.hell} opacity={.75*L}/></svg><Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
// bilanz: lange Zeit gegen kurze Zeit. n Felder oben, ab cue unten m Felder in der zweiten Reihe
export function Bilanz({s}){
 const f=useCurrentFrame(),{e}=usePuls(),a=s.cues.voll<3?s.n:lin(f,2,s.cues.voll,0,s.n),u=s.cues.unten??1e9,b=f>=u?Math.min(s.m,1+Math.floor((f-u)/7)):0,w=1752/s.n;
 return <div style={fill}><Bg dark kind="leer"/><div style={{...fill,transform:`scale(${(1+.025*f/s.frames)*(1+.012*e)})`}}>{Array.from({length:s.n},(_,i)=>i<a&&<div key={i} style={{position:'absolute',left:84+i*w,top:430,width:w-10,height:96,background:f>=u?'#6d0d10':C.rot}}/>)}{Array.from({length:b},(_,i)=><div key={'b'+i} style={{position:'absolute',left:84+i*w,top:900,width:w-10,height:96,background:C.weiss,transform:`scale(${i===b-1?1+.14*e:1})`}}/>)}</div><Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
