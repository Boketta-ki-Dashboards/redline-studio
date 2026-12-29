import React from 'react';
import {Img,random,staticFile,useCurrentFrame} from 'remotion';
import {Bg,Big,C,Credit,HEAD,MONO,PULS,Sub,Tag,ease,fill,lin,mixCam,place,usePuls,useWechsel} from './look.jsx';
import map from './ussr-map.json';
import emblem from './emblem.json';
export const src=(ep,k,cut)=>staticFile(`${ep.name}/media/${k}${cut?'.cut.webp':'.jpg'}`);
const beat=ep=>3600/ep.beatmap.bpm;
export const note={position:'absolute',left:84,bottom:34,fontFamily:MONO,fontWeight:500,fontSize:21,color:C.weiss,opacity:.75};
const SH={voll:'linear-gradient(90deg,#0a0304d8,#0a030488)',unten:'linear-gradient(0deg,#0a0304f0 6%,#0a0304b8 34%,transparent 66%)',oben:'linear-gradient(0deg,#0a0304c0,transparent 14%),linear-gradient(180deg,#0a0304f0 8%,#0a0304b0 40%,transparent 64%)'};
export const Shade=({k})=><div style={{...fill,background:SH[k]||'linear-gradient(0deg,#0a0304b0,transparent 20%)'}}/>;
// aktueller Schnitt innerhalb der Szene, samt Start und Laenge
export function take(s,f){let c=s,a=0,n=s.frames;s.cuts.forEach((q,i)=>{if(f>=q.f){c={...s,...q};a=q.f;}else n=Math.min(n,q.f);});return {...c,a,p:(f-a)/Math.max(1,n-a)};}
export const Texte=({s,f,hinten})=>(s.texts||[]).filter(t=>!!t.hinten===!!hinten).map((t,i)=>{const a=t.von?s.cues[t.von]:0,b=t.bis?s.cues[t.bis]:1e9;return f>=a&&f<b?<Big key={i} {...t} ab={a}/>:null;});
// Regen als Grafik ueber einem Foto
export const Regen=({f,n=150})=><svg width="1920" height="1080" style={fill}>{Array.from({length:n},(_,i)=>{const v=34+random('rv'+i)*26,L=60+random('rl'+i)*90,y=(random('ry'+i)*1300+f*v)%1300-150,x=random('rx'+i)*2100-60-y*.12;return <line key={i} x1={x} y1={y} x2={x-L*.12} y2={y+L} stroke={C.weiss} strokeWidth={1.5+random('rw'+i)*2} opacity={.14+random('ro'+i)*.3}/>;})}</svg>;
// gitter (ab Folge 12): gezeichnete Gefaengnisstaebe an den x-Positionen, immer als Montage beschriftet. weg laesst sie nach unten fallen.
export const Gitter=({x,weg,f})=>{const y=weg?Math.pow(Math.min(1,f/14),2)*1180:0,a=Math.min(...x)-70,b=Math.max(...x)+70;return <svg width="1920" height="1080" style={{...fill,transform:`translateY(${y}px)`}}>{[150,905].map(h=><rect key={h} x={a} y={h} width={b-a} height="30" fill="#0a0304" stroke="#7a1a17" strokeWidth="3"/>)}{x.map(q=><g key={q}><rect x={q-20} y="-20" width="40" height="1120" rx="18" fill="#0a0304"/><rect x={q-11} y="-20" width="7" height="1120" fill="#7a1a17" opacity=".75"/></g>)}</svg>;};
export function Photo({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),c=take(s,f),m=ep.media[c.img],z=1+PULS.foto*e;
 if(s.solo){const p=c.place,k=(1+(p.grow||.07)*c.p)*z;return <div style={fill}><Bg kind={s.redbg||'linien'} dark={!s.redbg}/><Texte s={s} f={f} hinten/><Img src={src(ep,c.img,true)} style={{position:'absolute',left:p.x,top:p.y,width:p.w,maxWidth:'none',transform:`scale(${k})`,transformOrigin:'45% 40%',filter:c.schwarz?'brightness(0)':'drop-shadow(0 0 34px #0a0304)'}}/><Shade/><Texte s={s} f={f}/>{s.tag&&<Tag t={s.tag}/>}<Credit m={m}/></div>;}
 const q=mixCam(c.cam[0],c.cam[1],c.p),st=place(m.w,m.h,[q[0],q[1],q[2]*z]),cut=(s.texts||[]).some(t=>t.hinten);
 return <div style={{...fill,background:C.schwarz}}><Img src={src(ep,c.img)} style={{...st,...(c.unscharf||c.licht?{filter:`${c.unscharf?`blur(${c.unscharf}px) `:''}brightness(${c.licht||1})`}:{})}}/>{c.regen&&<Regen f={f}/>}<Texte s={s} f={f} hinten/>{cut&&<Img src={src(ep,c.img,true)} style={st}/>}
 {c.gitter&&<Gitter x={c.gitter} weg={c.gitterWeg} f={f}/>}<Shade k={s.shade}/><Texte s={s} f={f}/>{s.tag&&<Tag t={s.tag}/>}<Credit m={m}/></div>;
}
export function Doc({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),m=ep.media[s.img],q=mixCam(s.cam[0],s.cam[1],f/s.frames),st=place(m.w,m.h,[q[0],q[1],q[2]*(1+PULS.foto*e)]);
 return <div style={{...fill,background:C.schwarz}}><div style={st}><Img src={src(ep,s.img)} style={{width:'100%',height:'100%'}}/>
 {s.marks.map(({box:[a,b,c,d],at},i)=>{const p=lin(f,at,at+10,0,1);return <div key={i} style={{position:'absolute',left:a*st.width,top:b*st.height,width:(c-a)*st.width*p,height:(d-b)*st.height,background:'#ff1f18',mixBlendMode:'multiply',transform:'rotate(-.6deg)'}}/>;})}</div>
 <div style={{...fill,background:'linear-gradient(0deg,#0a0304 24%,#0a0304d8 44%,transparent 62%)'}}/><Texte s={s} f={f}/><Credit m={m}/></div>;
}
export function Dates({s}){
 const f=useCurrentFrame(),{e}=usePuls(),r=f>=s.cues.rechts,g=(1+.03*f/s.frames)*(1+PULS.karte*e);
 const num=t=>({position:'absolute',top:120,fontFamily:HEAD,fontWeight:900,fontSize:880,lineHeight:.83,letterSpacing:-20,transform:`scale(${g})`,transformOrigin:'50% 55%',left:-30,width:1020,textAlign:'center',color:t}),lab={width:960,textAlign:'center'};
 return <div style={fill}><Bg dark kind="linien"/><div style={{...fill,width:960,overflow:'hidden'}}><div style={num(C.rot)}>25.</div><Sub t="Die Flagge" x={0} y={872} size={128} style={lab}/></div>
 <div style={{position:'absolute',left:960,top:0,width:960,height:1080,overflow:'hidden'}}>{r?<><div style={{position:'absolute',left:-960,top:0,width:1920,height:1080}}><Bg kind="schraffur"/></div><div style={num(C.schwarz)}>26.</div><Sub t="Das Ende" x={0} y={872} size={128} color="schwarz" style={lab}/></>:<div style={{...num('transparent'),WebkitTextStroke:'9px #f3201b'}}>26.</div>}</div></div>;
}
export function Card({s}){
 const f=useCurrentFrame(),i=useWechsel(),k=s.bg[((i%s.bg.length)+s.bg.length)%s.bg.length];
 return <div style={fill}><Bg kind={k} ghost={s.ghost} dark={s.dark}/><Texte s={{...s,texts:s.texts.map(t=>({color:s.dark?'rot':'schwarz',align:'center',pos:'m',puls:'karte',w:1600,...t}))}} f={f}/>{s.sub&&<Sub t={s.sub} x={0} y={900} size={120} color={s.dark?'weiss':'schwarz'} style={{width:1920,textAlign:'center'}}/>}</div>;
}
export function List({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),st=s.step*beat(ep);
 return <div style={fill}><Bg paper kind="papier"/><div style={{...fill,transform:`scale(${1+.03*e})`,transformOrigin:'40% 50%'}}>{s.rows.map(([a,b],i)=>f>=Math.round(i*st)&&<React.Fragment key={i}><div style={{position:'absolute',left:80,top:42+i*236,fontFamily:HEAD,fontWeight:900,fontSize:276,lineHeight:.83,letterSpacing:-3,color:f<Math.round((i+1)*st)||i===s.rows.length-1?C.rot:C.schwarz}}>{a}</div>{i<3&&<div style={{position:'absolute',right:230,top:82+i*236,fontFamily:HEAD,fontWeight:700,fontSize:132,color:'#7a1a14'}}>{b}</div>}</React.Fragment>)}</div>
 <div style={{...note,color:C.schwarz}}>{s.note}</div></div>;
}
const rest=['UZ','TM','TJ','KZ','KG','MD','LV','LT','EE'];
const off=[['LT','Litauen'],['GE','Georgien'],['EE','Estland'],['LV','Lettland'],['UA','Ukraine'],['BY','Belarus'],['MD','Moldau'],['AZ','Aserbaidschan'],['KG','Kirgisistan'],['UZ','Usbekistan'],['TJ','Tadschikistan'],['AM','Armenien'],['TM','Turkmenistan'],['KZ','Kasachstan']];
export function MapScene({s}){
 const f=useCurrentFrame(),{e}=usePuls(),an=s.mode==='an',z=((an?.85:.67)+.04*f/s.frames)*(1+.018*e);
 const t=k=>{if(an){const i=rest.indexOf(k);return i<0?-99:i*(s.cues.zahl/8.2);}const i=off.findIndex(o=>o[0]===k);return i<0?1e9:i<2?-99:s.cues.los+(i-2)*(s.frames-s.cues.los-10)/12;};
 const last=[...off].reverse().find(([k])=>f>=t(k)&&t(k)>0);
 return <div style={fill}><Bg dark kind="leer"/><svg width="1920" height="1080" style={fill}><g transform={`translate(${an?150:70} ${an?-72:-50}) scale(${z})`}>
 {Object.entries(map.republics).map(([k,r])=>{const d=t(k),hot=f>=d&&f<d+9,lit=an?f>=d:f<d;return <path key={k} d={r.d} fill={hot?'#ffb59c':lit?(k==='RU'?'#c81613':'#ee211b'):'#21070a'} stroke={lit||hot?'#2a0507':'#8c1215'} strokeWidth={lit?2.2:2.6} strokeLinejoin="round"/>;})}</g></svg>
 {an&&f>=s.cues.zahl&&<><Big lines={[s.big]} size={860} x={1010} y={330} w={700} color="weiss" ab={s.cues.zahl} puls="karte"/><Sub t={s.small} x={1030} y={918} size={124}/></>}
 {!an&&<Sub t="Schon zuvor: Litauen, Georgien" x={1290} y={60} size={56} style={{opacity:.75}}/>}
 {!an&&off.slice(2).map(([k,n],i)=>f>=t(k)&&<div key={k} style={{position:'absolute',left:1290,top:132+i*50,fontFamily:HEAD,fontWeight:900,fontSize:58,lineHeight:.9,color:last[0]===k?C.weiss:C.rot}}>{n}</div>)}
 {!an&&last&&<Big key={last[0]} lines={[last[1].toUpperCase()]} size={430} w={1560} pos="u" color="rot" ab={Math.ceil(t(last[0]))}/>}
 <div style={note}>{s.note}. Karte: eigene Grafik, Natural Earth</div></div>;
}
export function Quote({s}){
 const f=useCurrentFrame(),{e}=usePuls(),i=useWechsel(),on=f>=s.cues.mark,p=lin(f,s.cues.mark-22,s.cues.mark-4,0,1),ink=s.paper?C.schwarz:C.weiss;
 return <div style={fill}><Bg paper={s.paper} dark={!s.paper} kind={s.paper?'papier':i%2?'linien':'schraffur'}/>
 <div style={{position:'absolute',left:84,top:44,fontFamily:HEAD,fontWeight:700,fontSize:on?98:128,lineHeight:1.06,transform:`scale(${(1+.03*f/s.frames)*(1+.02*e)})`,transformOrigin:'0 0'}}>{s.ru.map((l,i)=><div key={i} style={{color:i===s.mark&&p>.5?C.weiss:ink,opacity:i===s.mark?1:.82}}><span style={i===s.mark?{background:`linear-gradient(90deg,${s.paper?'#d3160f':'#e01813'} ${p*100}%,transparent ${p*100}%)`,padding:'0 14px 6px',marginLeft:-14}:{}}>{l}</span></div>)}</div>
 {on&&<Big lines={s.de} size={420} h={440} pos="u" color="rot" ab={s.cues.mark} puls="karte"/>}
 <div style={{...note,color:ink}}>{s.note}</div></div>;
}
// Das Foto endet an den Schultern. Fuer die Silhouette laufen sie unterhalb der Bildkante weiter.
const Figure=({ep,k,x,y,w,scale,black})=>{const m=ep.media[k],h=w*m.h/m.w;return <div style={{position:'absolute',left:x,top:y,width:w,height:h,transform:`scale(${scale})`,transformOrigin:'52% 34%'}}>
 <svg width={w*2} height={h} style={{position:'absolute',left:-w/2,top:0}}><path fill={black?'#000':'#0b0506'} d={`M${w*.5+3} ${h*.636}C${w*.36} ${h*.665} ${w*.2} ${h*.72} ${w*.08} ${h}H${w*.5+3}zM${w*1.5-3} ${h*.655}C${w*1.62} ${h*.69} ${w*1.78} ${h*.75} ${w*1.9} ${h}H${w*1.5-3}z`}/></svg>
 <Img src={src(ep,k,true)} style={{position:'absolute',left:0,top:0,width:w,maxWidth:'none',filter:black?'brightness(0)':'none'}}/></div>;};
export function Portrait({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),c=take(s,f),m=ep.media[s.img],[x,y,w]=c.view,k=(1+.07*c.p)*(1+PULS.foto*1.3*e);
 return <div style={fill}><Bg dark={!c.flip} kind={c.flip?'linien':'leer'}/>{c.flip&&<Texte s={s} f={f} hinten/>}<Figure ep={ep} k={s.img} x={x} y={y} w={w} scale={k} black={c.flip}/>
 {!c.flip&&<><Shade k={c.shade}/>{c.rahmen&&<svg style={fill} width="1920" height="1080">{[[300,70,1,1],[1620,70,-1,1],[300,1010,1,-1],[1620,1010,-1,-1]].map(([x,y,a,b],i)=><path key={i} d={`M${x} ${y+b*110}V${y}H${x+a*110}`} stroke={C.weiss} strokeWidth="9" fill="none" opacity=".9"/>)}</svg>}</>}
 <Texte s={s} f={f}/>{c.sub&&<Sub {...c.sub}/>}<Credit m={m} dark={c.flip}/></div>;
}
// open = 0 eingerollt am Mast, 1 ganz entfaltet
function Cloth({f,x,y,W=780,H=390,sowjet,open=1,n=130,hub=24}){
 const w=W/n,u=H/390;
 return <g transform={`translate(${x} ${y}) scale(${Math.max(.015,open)} 1)`} opacity={open<=0?0:1}><defs><g id={sowjet?'su':'ru'}>{sowjet?<><rect width={W} height={H} fill="#f3201b"/><g transform={`scale(${u})`}><g transform="translate(70 178) scale(1.5)" fill="#ffc65a"><path d={emblem.d}/></g><polygon transform="translate(132 38)" fill="none" stroke="#ffc65a" strokeWidth="5" points={Array.from({length:10},(_,i)=>{const a=Math.PI*(i/5-.5),q=i%2?10:26;return Math.cos(a)*q+','+Math.sin(a)*q;}).join(' ')}/></g></>:<><rect width={W} height={H/3+1} fill="#f0e8dc"/><rect y={H/3} width={W} height={H/3+1} fill="#2d5aa8"/><rect y={2*H/3} width={W} height={H/3} fill="#e2231c"/></>}</g>
 {Array.from({length:n},(_,i)=><clipPath key={i} id={(sowjet?'s':'r')+i}><rect x={i*w-.6} width={w+1.2} height={H}/></clipPath>)}</defs>
 {Array.from({length:n},(_,i)=>{const q=i/n,ph=q*8.2-f*.105,dy=Math.sin(ph)*hub*Math.pow(q,.75)+q*14,sh=Math.cos(ph)*.3*Math.min(1,q*3);return <g key={i} transform={`translate(0 ${dy})`}><g clipPath={`url(#${(sowjet?'s':'r')+i})`}><use href={sowjet?'#su':'#ru'}/><rect x={i*w-.6} width={w+1.2} height={H} fill={sh>0?'#000':'#fff'} opacity={Math.abs(sh)*(sh>0?1.2:.55)}/></g></g>;})}</g>;
}
export function ClothClose({s}){
 const f=useCurrentFrame(),{e}=usePuls();
 return <div style={{...fill,background:'#5c0a0c'}}><svg width="1920" height="1080" style={{...fill,transform:`scale(${(1+.05*f/s.frames)*(1+.025*e)})`}}><Cloth f={f*1.6+40} x={-260} y={-230} W={2700} H={1500} sowjet n={180} hub={95}/></svg><Texte s={s} f={f}/><div style={note}>Grafik</div></div>;
}
export function Flag({s}){
 const f=useCurrentFrame(),{e}=usePuls(),{sinkt,unten,steigt,oben}=s.cues,top=128,low=440,X=1130;
 const down=ease(lin(f,sinkt,unten-26,0,1)),zu=1-ease(lin(f,unten-30,unten-6,0,1)),auf=ease(lin(f,steigt-10,steigt+12,0,1)),up=ease(lin(f,steigt+4,oben,0,1)),ru=f>=unten,neu=f>=steigt-6,z=(1.03+.06*f/s.frames)*(1+PULS.foto*e);
 return <div style={{...fill,background:'radial-gradient(ellipse 80% 90% at 66% 42%,#560b0f,#1d0608 60%,#090304)'}}>
 <svg width="1920" height="1080" style={{...fill,transform:`scale(${z})`,transformOrigin:'60% 55%'}}>
 {Array.from({length:90},(_,i)=>{const d=.5+random('d'+i),x=(random('x'+i)*2100+f*(.5+d)*1.1)%2100-90,y=(random('y'+i)*1200+f*d*2.4)%1200-60;return <circle key={i} cx={x} cy={y} r={1.4+d*2.1} fill={C.weiss} opacity={.12+d*.22}/>;})}
 <rect x={X-13} y="40" width="13" height="800" fill="#c9a78f"/><circle cx={X-6.5} cy="36" r="17" fill="#e9c9a5"/>
 <g fill="#0b0405" stroke="#7d1013" strokeWidth="3"><path d={`M${X-70} 838h127v-46h-127z M${X-52} 792q45 -34 91 0z`}/><path d={`M${X-440} 1000C${X-420} 890 ${X-250} 836 ${X-6} 836S${X+408} 890 ${X+428} 1000z`}/><rect x="-60" y="998" width="2060" height="160"/></g>
 {Array.from({length:41},(_,i)=><rect key={i} x={-40+i*50} y="1018" width="22" height="90" fill="#3d0a0c"/>)}
 {!ru&&<Cloth f={f} x={X} y={top+(low-top)*down} W={720} H={380} open={zu} sowjet/>}{ru&&<Cloth f={f} x={X} y={low+(top-low)*up} W={720} H={380} open={auf}/>}</svg>
 <Big key={neu} lines={[neu?'19:45':'19:35']} w={960} x={70} y={250} color={neu?'weiss':'rot'} ab={neu?steigt-6:0}/><Sub t={neu?'Russische Flagge gehisst':'Flagge der UdSSR eingeholt'} x={78} y={668} size={104}/>
 <div style={note}>Grafik. Uhrzeiten laut Akte der Kremlkommandantur, 25.12.1991</div></div>;
}
export function Split({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),weg=f>=s.cues.weg,k=(1+.06*f/s.frames)*(1+PULS.foto*1.3*e),half={position:'absolute',top:0,width:960,height:1080,overflow:'hidden'};
 return <div style={fill}><div style={{...half,left:0}}><div style={{...fill,background:'radial-gradient(ellipse 90% 90% at 60% 45%,'+(weg?'#b91512,#5d0a0d':'#3c080b,#0c0405')+')'}}/><Figure ep={ep} k={s.left} x={250} y={-30} w={720} scale={k} black={weg}/><Big lines={['25.']} w={500} x={44} pos="u" color={weg?'weiss':'rot'}/></div>
 <div style={{...half,left:960}}><div style={{position:'absolute',left:-960,top:0,width:1920,height:1080}}><Bg kind="schraffur"/></div><Img src={src(ep,s.right,true)} style={{position:'absolute',left:-20,top:-240,width:1000,maxWidth:'none',transform:`scale(${k})`,transformOrigin:'50% 50%',filter:'brightness(.62) contrast(1.35)'}}/><Big lines={['26.']} w={500} x={44} pos="u" color="schwarz"/></div>
 <div style={{position:'absolute',left:957,top:0,width:6,height:1080,background:C.schwarz}}/><Credit m={ep.media[s.left]}/></div>;
}
export function Montage({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),i=s.shots.findLastIndex(q=>f>=q.f),q=s.shots[i],n=(s.shots[i+1]?.f??s.frames)-q.f,m=ep.media[q[0]],c=mixCam(q[2],q[3],(f-q.f)/n);
 return <div style={{...fill,background:C.schwarz}}><Img key={i} src={src(ep,q[0])} style={place(m.w,m.h,[c[0],c[1],c[2]*(1+PULS.foto*1.6*e)])}/><div style={{...fill,background:'linear-gradient(75deg,#0a0304f0 6%,#0a030499 34%,transparent 60%)'}}/><Texte s={s} f={f}/><Credit m={m}/></div>;
}
export function End({s}){
 return <div style={{...fill,background:'radial-gradient(ellipse 70% 80% at 50% 48%,#26070a,#0b0405 70%)'}}><Big lines={[s.big]} w={1560} align="center" y={150} color="rot"/><Sub t={s.small} x={0} y={800} size={176} style={{width:1920,textAlign:'center'}}/><div style={{position:'absolute',left:0,width:1920,textAlign:'center',bottom:34,fontFamily:MONO,fontWeight:500,fontSize:24,color:C.weiss,opacity:.6}}>{s.note}</div></div>;
}
