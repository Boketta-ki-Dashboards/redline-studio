import React,{useContext} from 'react';
import {Img,random,staticFile,useCurrentFrame} from 'remotion';
import {Bg,Big,C,Credit,HEAD,PULS,Sub,Takt,ease,fill,lin,mixCam,place,usePuls,useStil} from './look.jsx';
import {Gitter,Regen,Shade,Texte,note,src,take} from './scenes.jsx';
import {RedLine,drehlinie} from './RedLine.jsx';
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
 const f=useCurrentFrame(),{e}=usePuls(),nur=f>=(s.cues.nur??1e9),sp=s.spalten||23,dx=s.dx||76,r=Math.ceil(s.n/sp),held=Math.floor(s.n*.62);
 return <div style={fill}><Bg dark kind="leer"/><svg width="1920" height="1080" style={{...fill,transform:`scale(${(1+.03*f/s.frames)*(1+.012*e)})`}}>{Array.from({length:s.n},(_,i)=>{const x=122+i%sp*dx,y=606+Math.floor(i/sp)*112,an=!s.cues.voll||f>=Math.floor(i/s.n*s.cues.voll),h=i===held;return an&&<Mensch key={i} x={x} y={y} g={h&&nur?1.5+.12*e:1.12} farbe={nur?(h?C.weiss:'#2a080b'):C.rot} rand={nur&&!h?'#6d0d10':null}/>;})}</svg><Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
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
// Lage im Beat: 0 auf dem Schlag, gegen 1 kurz vor dem naechsten
function usePhase(){const c=useContext(Takt),a=c.from+useCurrentFrame();let k=0;while(k+1<c.frames.length&&c.frames[k+1]<=a) k++;const n=c.frames[k+1]??c.frames[k]+25;return Math.max(0,Math.min(1,(a-c.frames[k])/(n-c.frames[k])));}
// Freigestellter Ball aus media.json. Liegt x, y in Bildmitte des Balls, g ist der Durchmesser.
const Ball=({ep,img,x,y,g,r=0,druck=0})=>{const m=ep.media[img],h=g*m.h/m.w;return <><div style={{position:'absolute',left:x-g*.42,top:y+h*.36,width:g*.84,height:g*.2,borderRadius:'50%',background:'radial-gradient(ellipse,#000c,#0000 70%)'}}/><Img src={src(ep,img,true)} style={{position:'absolute',left:x-g/2,top:y-h/2,width:g,maxWidth:'none',transform:`scale(${1+druck*.1},${1-druck*.12}) rotate(${r}deg)`,transformOrigin:'50% 60%',filter:'drop-shadow(0 0 26px #0a0304)'}}/></>;};
// Ball ueber jeder beliebigen Szene: "ball":{"img":"ball","von":[x,y],"nach":[x,y],"g":300,"bogen":300,"dreh":400,"ab":"cue","dauer":40}
export function BallFlug({s,ep}){
 const f=useCurrentFrame(),b=s.ball,a=b.ab?s.cues[b.ab]:0,p=lin(f,a,a+(b.dauer||s.frames),0,1),q=b.rollt?1-Math.pow(1-p,2):p;if(f<a) return null;
 return <div style={fill}><Ball ep={ep} img={b.img} x={b.von[0]+(b.nach[0]-b.von[0])*q} y={b.von[1]+(b.nach[1]-b.von[1])*q-(b.bogen||0)*4*p*(1-p)} g={(b.g||300)*(1+((b.g2||b.g||300)/(b.g||300)-1)*q)} r={(b.dreh??360)*q}/></div>;
}
// gegen: zwei Seiten, dazwischen die rote Linie. ball springt auf dem Beat (still: liegt). Ab cue auf oeffnen sich die Seiten, die Linie dreht sich zur Verbindung und gibt s.mitte frei.
export function Gegen({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),ph=usePhase(),c=take(s,f),st=useStil(),p=s.cues.auf===undefined?0:ease(lin(f,s.cues.auf,s.cues.auf+(s.dauer||26),0,1)),z=1+PULS.foto*e,seite=(k,cam,cp,dx,X0)=>{const m=ep.media[k],q=mixCam(cam[0],cam[1],c.p),B=1040,g=Math.max(B/m.w,1080/m.h)*q[2]*z,bw=m.w*g,bh=m.h*g,kl=(v,lo)=>Math.min(0,Math.max(lo,v)),a={position:'absolute',maxWidth:'none',width:bw,height:bh,left:X0+kl(B/2-q[0]*bw,B-bw),top:kl(540-q[1]*bh,1080-bh)};return <div style={{...fill,clipPath:cp,transform:`translateX(${dx}px)`}}><Img src={src(ep,k)} style={a}/></div>;};
 const mm=s.mitte&&ep.media[s.mitte],mq=mm&&mixCam(s.mcam[0],s.mcam[1],f/s.frames),y0=s.bally||560,hub=s.still?0:(s.hub||150),yb=y0-hub*4*ph*(1-ph),dr=s.still?-12:f*3.1;
 return <div style={{...fill,background:C.schwarz}}>{mm&&p>0&&<Img src={src(ep,s.mitte)} style={place(mm.w,mm.h,[mq[0],mq[1],mq[2]*z])}/>}
 {p<1&&seite(c.links,c.lcam,'polygon(0 0,53.75% 0,46.4% 100%,0 100%)',-p*1080,0)}{p<1&&seite(c.rechts,c.rcam,'polygon(53.75% 0,100% 0,100% 100%,46.4% 100%)',p*1080,880)}
 <div style={{...fill,background:'linear-gradient(180deg,#0a0304c8,#0a030433 40%,#0a030422 58%,#0a0304dd)',opacity:1-.35*p}}/>{s.shade&&<Shade k={s.shade}/>}
 {st.linie&&<svg width="1920" height="1080" style={fill}><RedLine d={drehlinie(p,{y:p>0?560+p*(s.liniey?s.liniey-560:380):560})} w={18}/></svg>}
 {(s.marken||[]).map(([t,x,y],i)=><Zeichen key={i} t={t} style={{left:x,top:y}}/>)}{s.ball0&&<Ball ep={ep} img={s.ball0} x={960+p*(s.ballx||0)} y={yb} g={s.ballg||330} r={dr} druck={s.still?0:Math.max(0,1-ph*7)}/>}
 <Texte s={s} f={f}/><Credit m={p>.5&&mm?mm:{...ep.media[c.links],motiv:'Montage'+(s.ball0?', Ball: '+ep.media[s.ball0].urheber+', '+ep.media[s.ball0].lizenz:'')+'. '+ep.media[c.links].motiv+(s.beide?`, ${ep.media[c.links].datum} / ${ep.media[c.rechts].motiv}`:''),...(s.beide?{datum:ep.media[c.rechts].datum}:{})}}/></div>;
}
// front: Karte aus scripts/map-front.py. sicht nennt Anfangs- und Endausschnitt, cues: los, da (Kamera), linie (Front zeichnet sich), abschnitt (hervorgehobener Teil), aus (Abschnitt erlischt)
export function Front({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),st=useStil(),k=ep.karte,[A,B]=s.sicht.map(n=>k.sicht[n]),p=ease(lin(f,s.cues.los??0,s.cues.da,0,1)),q=mixCam(A,B,p),z=q[2]*(1+.03*f/s.frames)*(1+.012*e),X=s.x||1180,Y=540,T=([x,y])=>[X+(x-q[0])*z,Y+(y-q[1])*z],P=a=>'M'+a.map(o=>T(o).map(v=>v.toFixed(1)).join(' ')).join('L');
 const l=ease(lin(f,s.cues.linie??0,(s.cues.linie??0)+(s.ldauer||44),0,1)),ab=s.cues.abschnitt===undefined?0:ease(lin(f,s.cues.abschnitt,s.cues.abschnitt+16,0,1)),aus=s.cues.aus===undefined?0:lin(f,s.cues.aus,s.cues.aus+14,0,1);
 return <div style={{...fill,background:'#100406'}}><svg width="1920" height="1080" style={fill}><g transform={`translate(${X-q[0]*z} ${Y-q[1]*z}) scale(${z})`}><path d={k.land} fill="#5d0b0e" stroke="#c81613" strokeWidth={3/z}/></g>
 {s.fertig?<RedLine d={P(k.front)} w={12} puls={false}/>:<RedLine d={P(k.front)} p={l} w={12} puls={false}/>}{ab>0&&aus<1&&<g opacity={1-aus}><RedLine d={P(k.abschnitt)} p={ab} w={26} farbe={st.akzent||C.weiss}/></g>}
 {(s.orte||[]).map(n=>{const o=T(k.orte[n]);return <g key={n} opacity={p>.55?1:0}><circle cx={o[0]} cy={o[1]} r={12*(1+.1*e)} fill={C.weiss} stroke={C.schwarz} strokeWidth="5"/><text x={o[0]+26} y={o[1]+16} fontFamily={HEAD} fontWeight="900" fontSize="62" fill={C.weiss} stroke="#0a0304" strokeWidth="9" paintOrder="stroke">{n}</text></g>;})}
 {(s.laender||[]).map(n=>{const o=T(k.laender[n]);return <text key={n} x={o[0]} y={o[1]} textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize="58" letterSpacing="5" fill="#e98b78" opacity={.8*Math.min(1,p*2)}>{n}</text>;})}</svg>
 <div style={{...fill,background:'linear-gradient(90deg,#0a0304d8,#0a030455 42%,transparent 60%)'}}/><Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
// strahl: die rote Linie als Zeitstrahl von s.von bis s.bis (Jahre), Beschriftung links und rechts
export function Strahl({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),J=Array.from({length:s.bis-s.von+1},(_,i)=>s.von+i),a=[200,1720],p=ease(lin(f,s.cues.los??0,s.cues.da,0,1)),x=i=>a[0]+(a[1]-a[0])*i/(J.length-1),m=s.img&&ep.media[s.img],q=m&&mixCam(s.cam[0],s.cam[1],f/s.frames);
 return <div style={{...fill,background:C.schwarz}}>{m?<Img src={src(ep,s.img)} style={{...place(m.w,m.h,[q[0],q[1],q[2]*(1+PULS.foto*e)]),filter:'brightness(.27) saturate(1.7)'}}/>:<Bg dark kind="leer"/>}
 <svg width="1920" height="1080" style={{...fill,transform:`scale(${1+.02*f/s.frames})`}}><path d={`M${a[0]} 800H${a[1]}`} stroke="#6d0d10" strokeWidth="10"/><RedLine d={`M${a[0]} 800H${a[1]}`} p={p} w={18}/>{J.map((j,i)=>{const an=p>=i/(J.length-1)-.01,ends=i===0||i===J.length-1;return <g key={j}><circle cx={x(i)} cy="800" r={(ends?24:15)*(1+(an?.12*e:0))} fill={an?C.weiss:'#6d0d10'} stroke={C.schwarz} strokeWidth="6"/>{(J.length<=8||ends)&&<text x={x(i)} y={ends?905:890} textAnchor="middle" fontFamily={HEAD} fontWeight="900" fontSize={ends?104:70} fill={an?C.weiss:'#8f0c0f'}>{j}</text>}</g>;})}</svg>
 {s.links&&<Sub t={s.links} x={200} y={690} size={62} style={{transform:'translateX(-24px)'}}/>}{s.rechts&&p>.97&&<Sub t={s.rechts} x={1120} y={690} size={62} style={{width:624,textAlign:'right'}}/>}<Texte s={s} f={f}/>{m?<Credit m={m}/>:<div style={note}>{s.note}</div>}</div>;
}
// Gut lesbarer Hinweis im Bild, z. B. SYMBOLBILD
export const Zeichen=({t,style})=><div style={{position:'absolute',background:'#0a0304d0',color:C.weiss,fontFamily:HEAD,fontWeight:700,fontSize:44,lineHeight:1,letterSpacing:1,padding:'7px 14px 10px',...style}}>{t}</div>;
// buehne: Hintergrundbild oder Schraffur, davor beliebig viele Freisteller. figuren: [{img,x,y,w,von,dx,dunkel}], dx verschiebt waehrend der Szene. hinten-Texte liegen zwischen Hintergrund und Figuren.
export function Buehne({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),c=take(s,f),b=c.img&&ep.media[c.img],z=1+PULS.foto*e,q=b&&mixCam(c.cam[0],c.cam[1],c.p);
 return <div style={{...fill,background:C.schwarz}}>{b?<Img src={src(ep,c.img)} style={{...place(b.w,b.h,[q[0],q[1],q[2]*z]),filter:`blur(${c.unscharf||0}px) brightness(${c.licht||.7})`}}/>:<Bg kind={s.redbg||'linien'} dark={!s.redbg}/>}
 {c.glut&&<div style={{...fill,background:`radial-gradient(ellipse 46% 62% at ${c.glut}% 46%,#ff2a20cc,#b0140f66 48%,transparent 74%)`,mixBlendMode:'screen'}}/>}<Texte s={s} f={f} hinten/>
 {c.figuren.map((g,i)=>{const a=g.von?s.cues[g.von]:0;if(f<a) return null;const p=(f-a)/Math.max(1,s.frames-a),rein=Math.exp(-(f-a)/3.4);return <Img key={i} src={src(ep,g.img,true)} style={{position:'absolute',left:g.x+(g.dx||0)*p+(g.von?(g.seite||0)*rein*160:0),top:g.y,width:g.w,maxWidth:'none',transform:`scale(${(1+(g.grow??.07)*p)*(1+PULS.foto*1.3*e)})`,transformOrigin:'50% 40%',filter:`drop-shadow(0 0 30px #0a0304) brightness(${g.licht||1})`}}/>;})}
 {c.gitter&&<Gitter x={c.gitter} weg={c.gitterWeg} f={f}/>}<Shade k={s.shade}/><Texte s={s} f={f}/>{s.zeichen&&<Zeichen t={s.zeichen} style={{right:70,bottom:32}}/>}<Credit m={ep.media[(c.nachweis||c.figuren[0]?.img)??c.img]}/></div>;
}
// teile: Bundesstaat aus scripts/map-teile.py. sicht [[x,y,zoom],[x,y,zoom]] in Kartenmass. teile {Name: cue} baut auf, ohne Angabe sind alle da. strecke [Ort,Ort] mit cues los und da. weg [Namen] loest sich ab cue bruch.
export function Teile({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),k=ep.karte,g=s.weg?lin(f,s.cues.bruch,s.frames,0,1):0,ruck=s.weg?ease(lin(f,s.cues.bruch,s.cues.bruch+12,0,1)):0,p=f/s.frames,q=mixCam(s.sicht[0],s.sicht[1],s.cues.da?ease(lin(f,s.cues.los??0,s.cues.da,0,1)):p),z=q[2]*(1+.014*e),X=s.x??1230,Y=s.y??540,T=([a,b])=>[X+(a-q[0])*z,Y+(b-q[1])*z];
 const zeile={'Bosnien und Herzegowina':['BOSNIEN UND','HERZEGOWINA']},gr=s.schrift||34;
 return <div style={{...fill,background:'#0b0405'}}><svg width="1920" height="1080" style={fill}><g transform={`translate(${X-q[0]*z} ${Y-q[1]*z}) scale(${z})`}><path d={k.land} fill="#250709" stroke="#3f0b0d" strokeWidth={2/z}/>
 {Object.entries(k.teile).map(([n,t])=>{const a=s.teile?s.cues[s.teile[n]]:0;if(a===undefined||f<a) return null;const w=s.weg?.includes(n),neu=s.teile?Math.exp(-(f-a)/9):0,dx=w?-(16*ruck+26*g):0,dy=w?-(10*ruck+16*g):0;return <g key={n} transform={`translate(${dx} ${dy})`}><path d={t.d} fill={s.hervor?(s.hervor.includes(n)?'#e3231b':'#3d0a0c'):s.matt||(w&&ruck>0)?'#4b0b0d':'#c81613'} stroke="#f3e6d2" strokeWidth={(w&&ruck>0?4.6:3)/z}/>{neu>.02&&<path d={t.d} fill="#fff3df" opacity={neu*.9}/>}</g>;})}</g>
 {s.umriss&&<RedLine d={k.teile[s.umriss].d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,b)=>T([+a,+b]).map(v=>v.toFixed(1)).join(' '))} p={ease(lin(f,s.cues.umriss??0,(s.cues.umriss??0)+(s.udauer||30),0,1))} w={12}/>}
 {s.namen!==false&&Object.entries(k.teile).map(([n,t])=>{const a=s.teile?s.cues[s.teile[n]]:0;if(a===undefined||f<a) return null;const w=s.weg?.includes(n),o=T([t.mitte[0]-(w?16*ruck+26*g:0),t.mitte[1]-(w?10*ruck+16*g:0)]),L=zeile[n]||[n.toUpperCase()];return <g key={n}>{L.map((l,i)=><text key={i} x={o[0]+(s.versatz?.[n]?.[0]||0)} y={o[1]+(s.versatz?.[n]?.[1]||0)+i*gr*.98} textAnchor="middle" fontFamily={HEAD} fontWeight="900" fontSize={gr} fill={C.weiss} stroke="#0a0304" strokeWidth="7" paintOrder="stroke">{l}</text>)}</g>;})}
 {s.strecke&&(()=>{const [a,b]=s.strecke.map(o=>T(k.orte[o])),r=ease(lin(f,s.cues.los??0,s.cues.da,0,1));return <RedLine d={`M${a[0]} ${a[1]}Q${(a[0]+b[0])/2-40} ${(a[1]+b[1])/2-150} ${b[0]} ${b[1]}`} p={r} w={13}/>;})()}
 {(s.orte||[]).map(n=>{const o=T(k.orte[n]);return <g key={n}><circle cx={o[0]} cy={o[1]} r={14*(1+.12*e)} fill={C.weiss} stroke={C.schwarz} strokeWidth="6"/><text x={o[0]+(s.links?.includes(n)?-28:28)} y={o[1]+20} textAnchor={s.links?.includes(n)?'end':'start'} fontFamily={HEAD} fontWeight="900" fontSize="74" fill={C.weiss} stroke="#0a0304" strokeWidth="10" paintOrder="stroke">{n.toUpperCase()}</text></g>;})}</svg>
 {s.schatten!==false&&<div style={{...fill,background:'linear-gradient(90deg,#0a0304e0,#0a030466 36%,transparent 54%)'}}/>}<Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
// region: Weltgegend aus scripts/map-region.py. orte [[Name, cue oder null, 'links' optional]], ringe {ort, von, tempo} breiten sich ab der Marke aus, strecke [Ort,Ort] mit cues los und da.
export function Region({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),k=ep.karte,q=mixCam(s.sicht[0],s.sicht[1],ease(lin(f,s.cues.fahrt??0,s.cues.ziel??s.frames,0,1))),z=q[2]*(1+.012*e),X=s.x??960,Y=s.y??540,T=([a,b])=>[X+(a-q[0])*z,Y+(b-q[1])*z],r=s.ringe,ra=r?s.cues[r.von]??0:0,c=r&&T(k.orte[r.ort]);
 return <div style={{...fill,background:'#0b0405'}}><svg width="1920" height="1080" style={fill}>
 {r&&f>=ra&&Array.from({length:r.n||6},(_,i)=>{const R=((f-ra)*(r.tempo||9)-i*(r.abstand||120))*(z/ (r.bezug||z));return R>4&&<g key={i}><circle cx={c[0]} cy={c[1]} r={R} fill="none" stroke="#0a0304" strokeWidth="16" opacity=".5"/><circle cx={c[0]} cy={c[1]} r={R} fill="none" stroke={C.hell} strokeWidth={Math.max(3,11-i*1.2)} opacity={Math.max(.12,1-R/(r.weit||1500))}/></g>;})}
 <g transform={`translate(${X-q[0]*z} ${Y-q[1]*z}) scale(${z})`}><path d={k.land} fill="#6d0d10" stroke="#e98b78" strokeWidth={2/z}/></g>
 {s.strecke&&f>=(s.cues.los??0)&&(()=>{const [a,b]=s.strecke.map(o=>T(k.orte[o]));return <RedLine d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} p={ease(lin(f,s.cues.los??0,s.cues.da,0,1))} w={14}/>;})()}
 {(s.orte||[]).map(([n,von,li])=>{if(von&&f<s.cues[von]) return null;const o=T(k.orte[n]),l=li==='links';return <g key={n}><circle cx={o[0]} cy={o[1]} r={15*(1+.14*e)} fill={C.weiss} stroke={C.schwarz} strokeWidth="6"/><text x={o[0]+(l?-30:30)} y={o[1]+22} textAnchor={l?'end':'start'} fontFamily={HEAD} fontWeight="900" fontSize={s.schrift||76} fill={C.weiss} stroke="#0a0304" strokeWidth="11" paintOrder="stroke">{n.toUpperCase()}</text></g>;})}</svg>
 {s.schatten&&<div style={{...fill,background:s.schatten==='unten'?'linear-gradient(0deg,#0a0304ee,#0a030488 26%,transparent 46%)':'linear-gradient(90deg,#0a0304e0,#0a030466 36%,transparent 54%)'}}/>}<Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
// tafel: Kreidezeichnung an der Schultafel. Seebeben hebt den Meeresboden (cue beben), die Welle laeuft zur Kueste (cue welle). Die rote Linie ist der Wasserspiegel.
export function Tafel({s}){
 const f=useCurrentFrame(),{e}=usePuls(),st=useStil(),b=s.cues.beben??1e9,w=s.cues.welle??1e9,u=ease(lin(f,b,b+7,0,1)),p=lin(f,w,w+(s.lauf||80),0,1),zi=ease(lin(f,-6,12,0,1)),kr='#f3e7d3',cx=560+p*900,am=f<w?0:46+120*Math.pow(p,2.2),br=210-70*p,W=[];
 for(let x=150;x<=1560;x+=15) W.push([x,400+7*Math.sin(x/42+f/9)-am*Math.exp(-Math.pow((x-cx)/br,2))]);
 const d='M'+W.map(o=>o.map(v=>v.toFixed(1)).join(' ')).join('L'),rau={filter:'url(#kreide)'};
 return <div style={{...fill,background:'#2b1214'}}><div style={{position:'absolute',left:34,top:30,width:1852,height:1020,background:'radial-gradient(ellipse at 40% 35%,#231a1a,#120c0d 75%)',boxShadow:'inset 0 0 0 10px #5a1d17,inset 0 0 90px #000'}}/>
 <svg width="1920" height="1080" style={{...fill,transform:`scale(${(1+.035*f/s.frames)*(1+.016*e)})`}}><defs><filter id="kreide"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs>
 <g transform="translate(60 178) scale(.94 .84)"><g style={rau} fill="none" stroke={kr} strokeLinecap="round" strokeLinejoin="round" opacity=".92"><path pathLength="1" strokeDasharray={`${zi} 2`} strokeWidth="9" d={`M620 760L900 742L1180 690L1400 560L1560 400L1800 330`}/><path pathLength="1" strokeDasharray={`${zi} 2`} strokeWidth="9" d={`M150 ${775-u*46}L590 ${768-u*46}`}/><path strokeWidth="6" strokeDasharray="4 20" d="M600 640L560 960"/>
 {u>0&&<><path strokeWidth="9" d={`M420 ${880-u*20}V800M390 830L420 ${796}L450 830`}/><path strokeWidth="7" d="M640 830l34 26-40 18 46 30M500 900l-30 28 44 14-30 34"/></>}
 <path strokeWidth="8" opacity={zi} d="M1720 345v-92m0 0c-46-31-77-8-86 18m86-18c-20-46-62-54-92-40m92 40c31-40 71-35 89-9m-89 9c48-14 77 6 83 37"/></g>
 {st.linie?<RedLine d={d} p={zi} w={15} puls={false}/>:<path d={d} fill="none" stroke={kr} strokeWidth="12"/>}
 <g style={rau} fill={kr} fontFamily={HEAD} fontWeight="700" fontSize="64" letterSpacing="2">{u>.5&&<text x="170" y="920">SEEBEBEN</text>}{f>=w&&<text x={Math.min(1180,cx-90)} y={400-am-46}>WELLE</text>}{zi>.9&&<text x="1600" y="470">KÜSTE</text>}</g></g></svg>
 <Texte s={s} f={f}/><div style={note}>{s.note||'Schema, nicht maßstäblich'}</div></div>;
}
// kette: Weitergabe einer Nachricht ueber einem Foto. knoten [[Beschriftung, x, y, cue, Groesse]], die rote Linie laeuft von einem zum naechsten.
export function Kette({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),c=take(s,f),m=ep.media[c.img],q=mixCam(c.cam[0],c.cam[1],c.p),K=s.knoten;
 return <div style={{...fill,background:C.schwarz}}><Img src={src(ep,c.img)} style={{...place(m.w,m.h,[q[0],q[1],q[2]*(1+PULS.foto*e)]),filter:`brightness(${s.licht||.5})`}}/><svg width="1920" height="1080" style={fill}>
 {K.slice(1).map((n,i)=>{const a=s.cues[n[3]]-12,v=K[i];return f>=a&&<RedLine key={i} d={`M${v[1]} ${v[2]}L${n[1]} ${n[2]}`} p={ease(lin(f,a,a+14,0,1))} w={15}/>;})}
 {K.map((n,i)=>{const a=n[3]?s.cues[n[3]]:0;if(f<a) return null;const g=(n[4]||3)*(1+.5*Math.exp(-(f-a)/4))*(1+.05*e);return <g key={i}><circle cx={n[1]} cy={n[2]} r={g*34} fill="#0a0304" stroke={C.hell} strokeWidth="9"/><Mensch x={n[1]} y={n[2]+g*21} g={g*.55} farbe={C.weiss}/><text x={n[1]} y={n[2]+g*34+78} textAnchor="middle" fontFamily={HEAD} fontWeight="900" fontSize="74" fill={C.weiss} stroke="#0a0304" strokeWidth="11" paintOrder="stroke">{n[0]}</text></g>;})}</svg><Shade k={s.shade}/><Texte s={s} f={f}/><Credit m={m}/></div>;
}
// anteil: Raster aus n Feldern, davon anteil Prozent gefuellt. legende [gefuellt, Rest]. Der Rest wird nie als Nein bezeichnet, wenn er auch Nichtwaehler enthaelt.
export function Anteil({s}){
 const f=useCurrentFrame(),{e}=usePuls(),n=s.n||200,sp=s.spalten||40,voll=n*s.anteil/100,p=lin(f,s.cues.los??0,s.cues.voll,0,n),w=1752/sp;
 return <div style={fill}><Bg dark kind="leer"/><svg width="1920" height="1080" style={{...fill,transform:`scale(${(1+.03*f/s.frames)*(1+.012*e)})`}}>{Array.from({length:n},(_,i)=>{const sN=Math.ceil(n/sp),x=84+Math.floor(i/sN)*w,y=(s.y||500)+i%sN*w,an=i<voll,da=i<p;return <rect key={i} x={x} y={y} width={w-7} height={w-7} fill={an&&da?C.rot:'#1d0608'} stroke={an&&da?'none':'#6d0d10'} strokeWidth="2.5"/>;})}
 {(s.legende||[]).map((t,i)=>{const y=(s.y||500)+Math.ceil(n/sp)*w+62+i*66;return <g key={i}><rect x="84" y={y-34} width="38" height="38" fill={i?'#1d0608':C.rot} stroke={i?'#6d0d10':'none'} strokeWidth="2.5"/><text x="142" y={y} fontFamily={HEAD} fontWeight="700" fontSize="52" fill={C.weiss}>{t}</text></g>;})}</svg><Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
