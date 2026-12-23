import React from 'react';
import {Img,random,staticFile,useCurrentFrame} from 'remotion';
import {Bg,Big,C,Credit,HEAD,MONO,Sub,Tag,ease,fill,lin,mixCam,place} from './look.jsx';
import map from './ussr-map.json';
import emblem from './emblem.json';
const src=(ep,k,cut)=>staticFile(`${ep.name}/media/${k}${cut?'.cut.webp':'.jpg'}`);
const after=(s,k,f)=>!k||f>=(s.cues[k]??0);
const beat=ep=>3600/ep.beatmap.bpm;
const Shade=({k})=>k==='oben'?<div style={{...fill,background:'linear-gradient(0deg,#0a0304d0,transparent 14%),linear-gradient(180deg,#0a0304f0 8%,#0a0304b8 38%,transparent 62%)'}}/>:k==='unten'?<div style={{...fill,background:'linear-gradient(0deg,#0a0304f2 4%,#0a0304c8 26%,transparent 62%)'}}/>:<div style={{...fill,background:'linear-gradient(0deg,#0a0304b0,transparent 22%)'}}/>;
function camera(s,f){
 if(!s.path) return mixCam(s.cam[0],s.cam[1],f/s.frames);
 // Fahrt mit Haltepunkten: jede Station wird 14 Frames nach ihrem Wort erreicht, dazwischen treibt die Kamera weiter.
 let c=s.path[0].slice(1);
 for(let i=1;i<s.path.length;i++){const a=s.cues[s.path[i][0]]-10;if(f>=a) c=mixCam(c,s.path[i].slice(1),ease(lin(f,a,a+30,0,1)));}
 return [c[0]+f*.00006,c[1],c[2]*(1+f*.00025)];
}
const Behind=({s,f})=>s.behind&&after(s,s.behind.from,f)?<Big {...s.behind} frames={s.frames}/>:null;
export function Photo({s,ep}){
 const f=useCurrentFrame(),m=ep.media[s.img];
 if(s.solo){const p=s.place,k=1+p.grow*f/s.frames;return <div style={fill}>{s.redbg?<Bg kind={s.redbg}/>:<Bg dark/>}<Behind s={s} f={f}/><Img src={src(ep,s.img,true)} style={{position:'absolute',left:p.x,top:p.y,width:p.w,maxWidth:'none',transform:`scale(${k})`,transformOrigin:'45% 30%',filter:'drop-shadow(0 0 34px #0a0304)'}}/><Shade/>{s.tag&&<Tag t={s.tag}/>}<Credit m={m}/></div>;}
 const st=place(m.w,m.h,camera(s,f)),name=[...(s.names||[])].reverse().find(([k])=>f>=s.cues[k]);
 return <div style={{...fill,background:C.schwarz}}>
 {s.flat?<Bg kind="schraffur"/>:<Img src={src(ep,s.img)} style={st}/>}
 <Behind s={s} f={f}/>
 {(s.behind||s.flat)&&<Img src={src(ep,s.img,true)} style={st}/>}
 <Shade k={s.shade}/>
 {s.text&&after(s,s.text.from,f)&&!(s.text.until&&after(s,s.text.until,f))&&<Big {...s.text} frames={s.frames}/>}
 {s.text2&&after(s,s.text2.from,f)&&<Big {...s.text2} frames={s.frames}/>}
 {s.tag2&&after(s,s.tag2.from,f)&&<Sub t={s.tag2.t} y={s.text.y-92} size={96}/>}
 {name&&<Big lines={[name[1]]} size={430} x={90} y={628} color="rot" frames={s.frames}/>}
 {s.sub&&after(s,s.sub.from,f)&&<Sub {...s.sub} size={s.sub.size||96}/>}
 {s.tag&&!s.text&&<Tag t={s.tag}/>}{s.tag&&s.text&&after(s,s.tagFrom,f)&&<Sub t={s.tag} x={96} y={s.tagY||(s.shade==='unten'?name?556:s.text.y-68:950)} size={s.tagY?96:66}/>}
 <Credit m={m}/>
 </div>;
}
export function Doc({s,ep}){
 const f=useCurrentFrame(),m=ep.media[s.img],st=place(m.w,m.h,mixCam(s.cam[0],s.cam[1],f/s.frames)),on=f>=s.cues[s.marks[0].at];
 return <div style={{...fill,background:C.schwarz}}><div style={st}><Img src={src(ep,s.img)} style={{width:'100%',height:'100%'}}/>
 {s.marks.map((k,i)=>{const [a,b,c,d]=k.box,p=lin(f,s.cues[k.at],s.cues[k.at]+16,0,1);return <div key={i} style={{position:'absolute',left:a*st.width,top:b*st.height,width:(c-a)*st.width*p,height:(d-b)*st.height,background:'#ff1f18',mixBlendMode:'multiply',transform:'rotate(-.6deg)'}}/>;})}</div>
 <div style={{...fill,background:'linear-gradient(0deg,#0a0304f5 16%,#0a0304b5 36%,transparent 52%)'}}/>
 {on&&<Big lines={[s.label.big]} size={330} y={640} color="rot" frames={s.frames}/>}{on&&<Sub t={s.label.small} y={902} size={84}/>}
 <Credit m={m}/></div>;
}
export function Dates({s}){
 const f=useCurrentFrame(),r=f>=s.cues.rechts,g=1+.03*f/s.frames;
 const num=t=>({position:'absolute',top:150,fontFamily:HEAD,fontWeight:900,fontSize:760,lineHeight:.83,letterSpacing:-12,transform:`scale(${g})`,transformOrigin:'50% 60%',left:0,width:960,textAlign:'center',color:t});
 return <div style={fill}><Bg dark kind="linien"/><div style={{...fill,width:960,overflow:'hidden'}}><div style={num(C.rot)}>25.</div><Sub t="Dezember: die Flagge" x={0} y={850} size={92} style={{width:960,textAlign:'center'}}/></div>
 <div style={{position:'absolute',left:960,top:0,width:960,height:1080,overflow:'hidden'}}>{r?<><div style={{position:'absolute',left:-960,top:0,width:1920,height:1080}}><Bg kind="linien"/></div><div style={num(C.schwarz)}>26.</div><Sub t="Dezember: das Ende" x={0} y={850} size={92} color="schwarz" style={{width:960,textAlign:'center'}}/></>:<div style={{...num('transparent'),WebkitTextStroke:f>=s.cues.ahnung?'9px #f3201b':'5px #7d1013'}}>26.</div>}</div></div>;
}
export function Card({s,ep}){
 const f=useCurrentFrame(),k=s.bg[Math.floor(f/(2*beat(ep)))%s.bg.length];
 return <div style={fill}><Bg kind={k} ghost={s.ghost} dark={s.dark}/><Big {...s.text} y={540-s.text.size*.47-(s.sub?70:0)} color={s.dark?'rot':'schwarz'} frames={s.frames}/>{s.sub&&(!s.cues.sub||f>=s.cues.sub)&&<Sub t={s.sub} x={0} y={850} size={130} color={s.dark?'weiss':'schwarz'} style={{width:1920,textAlign:'center'}}/>}</div>;
}
export function List({s,ep}){
 const f=useCurrentFrame(),st=s.step*beat(ep);
 return <div style={fill}><Bg paper kind="papier"/>{s.rows.map(([a,b],i)=>f>=Math.round(i*st)&&<React.Fragment key={i}><div style={{position:'absolute',left:90,top:44+i*226,fontFamily:HEAD,fontWeight:900,fontSize:246,lineHeight:.83,letterSpacing:-3,color:f<Math.round((i+1)*st)||i===s.rows.length-1?C.rot:C.schwarz}}>{a}</div><div style={{position:'absolute',right:84,top:92+i*226,fontFamily:HEAD,fontWeight:700,fontSize:104,color:'#7a1a14'}}>{b}</div></React.Fragment>)}
 <div style={{position:'absolute',left:92,bottom:30,fontFamily:HEAD,fontWeight:700,fontSize:56,color:C.schwarz}}>{s.note}</div></div>;
}
const start=['RU','UA','BY','GE','AM','AZ'],rest=['UZ','TM','TJ','KZ','KG','MD','LV','LT','EE'];
const off=[['LT','Litauen'],['GE','Georgien'],['EE','Estland'],['LV','Lettland'],['UA','Ukraine'],['BY','Belarus'],['MD','Moldau'],['AZ','Aserbaidschan'],['KG','Kirgisistan'],['UZ','Usbekistan'],['TJ','Tadschikistan'],['AM','Armenien'],['TM','Turkmenistan'],['KZ','Kasachstan']];
export function MapScene({s}){
 const f=useCurrentFrame(),an=s.mode==='an',z=(an?.85:.67)+.03*f/s.frames;
 const t=k=>{if(an){const i=rest.indexOf(k);return i<0?-99:i*(s.cues.zahl/8.2);}const i=off.findIndex(o=>o[0]===k);return i<0?1e9:i<2?-99:s.cues.los+(i-2)*(s.frames-s.cues.los-10)/12;};
 return <div style={fill}><Bg dark kind="leer"/><svg width="1920" height="1080" style={fill}><g transform={`translate(${an?150:70} ${an?-72:-50}) scale(${z})`}>
 {Object.entries(map.republics).map(([k,r])=>{const d=t(k),hot=f>=d&&f<d+9,lit=an?f>=d:f<d;return <path key={k} d={r.d} fill={hot?'#ffb59c':lit?(k==='RU'?'#c81613':'#ee211b'):'#21070a'} stroke={lit||hot?'#2a0507':'#8c1215'} strokeWidth={lit?2.2:2.6} strokeLinejoin="round"/>;})}</g></svg>
 {an&&f>=s.cues.zahl&&<><Big lines={[s.big]} size={540} x={1140} y={500} color="weiss" frames={s.frames}/><Sub t={s.small} x={1150} y={925} size={118}/></>}
 {!an&&<Sub t="Schon zuvor: Litauen, Georgien" x={832} y={560} size={50} style={{opacity:.7}}/>}
 {!an&&off.slice(2).map(([k,n],i)=>f>=t(k)&&<div key={k} style={{position:'absolute',left:830+Math.floor(i/6)*430,top:618+i%6*66,fontFamily:HEAD,fontWeight:900,fontSize:80,lineHeight:.9,color:f<t(k)+9?C.weiss:C.rot}}>{n}</div>)}
 <div style={{position:'absolute',left:92,bottom:34,fontFamily:MONO,fontWeight:500,fontSize:21,color:C.weiss,opacity:.72}}>{s.note}. Karte: eigene Grafik, Natural Earth</div></div>;
}
export function Quote({s}){
 const f=useCurrentFrame(),on=f>=s.cues.mark,p=lin(f,s.cues.mark-26,s.cues.mark-6,0,1),ink=s.paper?C.schwarz:C.weiss;
 return <div style={fill}><Bg paper={s.paper} dark={!s.paper} kind={s.paper?'papier':'schraffur'}/>
 <div style={{position:'absolute',left:92,top:56,fontFamily:HEAD,fontWeight:700,fontSize:108,lineHeight:1.06,transform:`scale(${1+.02*f/s.frames})`,transformOrigin:'0 0'}}>{s.ru.map((l,i)=><div key={i} style={{color:i===s.mark?(p>.5?C.weiss:ink):ink,opacity:i===s.mark?1:.82}}><span style={i===s.mark?{background:`linear-gradient(90deg,${s.paper?'#d3160f':'#e01813'} ${p*100}%,transparent ${p*100}%)`,padding:'0 14px 6px',marginLeft:-14}:{}}>{l}</span></div>)}</div>
 {on&&<Big lines={s.de} size={262} y={566} color="rot" frames={s.frames}/>}
 <div style={{position:'absolute',left:92,bottom:28,fontFamily:MONO,fontWeight:500,fontSize:21,color:ink,opacity:.8}}>{s.note}</div></div>;
}
// Das Foto endet an den Schultern. Fuer die Silhouette laufen sie unterhalb der Bildkante weiter.
const Figure=({ep,k,x,y,w,scale,black})=>{const m=ep.media[k],h=w*m.h/m.w;return <div style={{position:'absolute',left:x,top:y,width:w,height:h,transform:`scale(${scale})`,transformOrigin:'52% 34%'}}>
 <svg width={w*2} height={h} style={{position:'absolute',left:-w/2,top:0}}><path fill={black?'#000':'#0b0506'} d={`M${w*.5+3} ${h*.636}C${w*.36} ${h*.665} ${w*.2} ${h*.72} ${w*.08} ${h}H${w*.5+3}zM${w*1.5-3} ${h*.655}C${w*1.62} ${h*.69} ${w*1.78} ${h*.75} ${w*1.9} ${h}H${w*1.5-3}z`}/></svg>
 <Img src={src(ep,k,true)} style={{position:'absolute',left:0,top:0,width:w,maxWidth:'none',filter:black?'brightness(0)':'none'}}/></div>;};
export function Portrait({s,ep}){
 const f=useCurrentFrame(),flip=f>=s.cues.flip,m=ep.media[s.img],k=1+.13*f/s.frames;
 return <div style={fill}><Bg dark={!flip} kind="leer"/>{flip&&<Big {...s.flipText} color="schwarz" frames={s.frames}/>}
 <Figure ep={ep} k={s.img} x={860} y={-40} w={960} scale={k} black={flip}/>
 {!flip&&<><div style={{...fill,background:'linear-gradient(90deg,#0a0304e0 8%,transparent 50%)'}}/><Big {...s.text} color="rot" frames={s.frames}/><Sub t={s.sub} y={735} size={92}/>
 {f>=41&&[[900,50,1,1],[1790,50,-1,1],[900,1010,1,-1],[1790,1010,-1,-1]].map(([x,y,a,b],i)=><svg key={i} style={{position:'absolute',left:0,top:0}} width="1920" height="1080"><path d={`M${x} ${y+b*84}V${y}H${x+a*84}`} stroke={C.weiss} strokeWidth="6" fill="none" opacity=".85"/></svg>)}</>}
 <Credit m={m} dark={flip}/></div>;
}
// open = 0 eingerollt am Mast, 1 ganz entfaltet
function Cloth({f,x,y,W=780,H=390,sowjet,open=1}){
 const n=130,w=W/n;
 return <g transform={`translate(${x} ${y}) scale(${Math.max(.015,open)} 1)`} opacity={open<=0?0:1}><defs><g id={sowjet?'su':'ru'}>{sowjet?<><rect width={W} height={H} fill="#f3201b"/><g transform="translate(70 178) scale(1.5)" fill="#ffc65a"><path d={emblem.d}/></g><polygon transform="translate(132 38)" fill="none" stroke="#ffc65a" strokeWidth="5" points={Array.from({length:10},(_,i)=>{const a=Math.PI*(i/5-.5),q=i%2?10:26;return Math.cos(a)*q+','+Math.sin(a)*q;}).join(' ')}/></>:<><rect width={W} height={H/3+1} fill="#f0e8dc"/><rect y={H/3} width={W} height={H/3+1} fill="#2d5aa8"/><rect y={2*H/3} width={W} height={H/3} fill="#e2231c"/></>}</g>
 {Array.from({length:n},(_,i)=><clipPath key={i} id={(sowjet?'s':'r')+i}><rect x={i*w-.6} width={w+1.2} height={H}/></clipPath>)}</defs>
 {Array.from({length:n},(_,i)=>{const q=i/n,ph=q*8.2-f*.105,dy=Math.sin(ph)*24*Math.pow(q,.75)+q*14,sh=Math.cos(ph)*.3*Math.min(1,q*3);return <g key={i} transform={`translate(0 ${dy})`}><g clipPath={`url(#${(sowjet?'s':'r')+i})`}><use href={sowjet?'#su':'#ru'}/><rect x={i*w-.6} width={w+1.2} height={H} fill={sh>0?'#000':'#fff'} opacity={Math.abs(sh)*(sh>0?1:.55)}/></g></g>;})}</g>;
}
export function Flag({s}){
 const f=useCurrentFrame(),{sinkt,unten,steigt,oben}=s.cues,top=96,low=424,X=1000;
 const down=ease(lin(f,sinkt,unten-26,0,1)),zu=1-ease(lin(f,unten-30,unten-6,0,1)),auf=ease(lin(f,steigt-10,steigt+12,0,1)),up=ease(lin(f,steigt+4,oben,0,1)),ru=f>=unten,neu=f>=steigt-6,z=1.03+.05*f/s.frames;
 return <div style={{...fill,background:'radial-gradient(ellipse 80% 90% at 62% 42%,#4a0a0d,#1d0608 60%,#090304)'}}>
 <svg width="1920" height="1080" style={{...fill,transform:`scale(${z})`,transformOrigin:'55% 60%'}}>
 {Array.from({length:90},(_,i)=>{const d=.5+random('d'+i),x=(random('x'+i)*2100+f*(.5+d)*1.1)%2100-90,y=(random('y'+i)*1200+f*d*2.4)%1200-60;return <circle key={i} cx={x} cy={y} r={1.4+d*2.1} fill={C.weiss} opacity={.12+d*.22}/>;})}
 <rect x={X-13} y="40" width="13" height="800" fill="#c9a78f"/><circle cx={X-6.5} cy="36" r="17" fill="#e9c9a5"/>
 <g fill="#0b0405" stroke="#7d1013" strokeWidth="3"><path d={`M${X-70} 838h127v-46h-127z M${X-52} 792q45 -34 91 0z`}/><path d={`M${X-440} 1000C${X-420} 890 ${X-250} 836 ${X-6} 836S${X+408} 890 ${X+428} 1000z`}/><rect x="-60" y="998" width="2060" height="160"/></g>
 {Array.from({length:41},(_,i)=><rect key={i} x={-40+i*50} y="1018" width="22" height="90" fill="#3d0a0c"/>)}
 {!ru&&<Cloth f={f} x={X} y={top+(low-top)*down} open={zu} sowjet/>}{ru&&<Cloth f={f} x={X} y={low+(top-low)*up} open={auf}/>}</svg>
 <Big lines={[neu?'19:45':'19:35']} size={430} x={84} y={270} color={neu?'weiss':'rot'} frames={s.frames}/><Sub t={neu?'Russische Flagge gehisst':'Flagge der UdSSR eingeholt'} y={645} size={92}/>
 <div style={{position:'absolute',left:92,bottom:34,fontFamily:MONO,fontWeight:500,fontSize:21,color:C.weiss,opacity:.75}}>Grafik. Uhrzeiten laut Akte der Kremlkommandantur, 25.12.1991</div></div>;
}
export function Split({s,ep}){
 const f=useCurrentFrame(),weg=f>=s.cues.weg,k=1+.06*f/s.frames,half={position:'absolute',top:0,width:960,height:1080,overflow:'hidden'};
 return <div style={fill}><div style={{...half,left:0}}><div style={{...fill,background:'radial-gradient(ellipse 90% 90% at 60% 45%,'+(weg?'#8f1013,#4d090c':'#3c080b,#0c0405')+')'}}/><Figure ep={ep} k={s.left} x={200} y={30} w={700} scale={k} black={weg}/><Big lines={['25.']} size={430} x={60} y={680} color="rot" frames={s.frames}/></div>
 <div style={{...half,left:960}}><div style={{position:'absolute',left:-960,top:0,width:1920,height:1080}}><Bg kind="leer"/></div><Img src={src(ep,s.right,true)} style={{position:'absolute',left:30,top:-190,width:900,maxWidth:'none',transform:`scale(${k})`,transformOrigin:'50% 50%',filter:'brightness(.62) contrast(1.35)'}}/><Big lines={['26.']} size={430} x={60} y={680} color="schwarz" frames={s.frames}/></div>
 <div style={{position:'absolute',left:957,top:0,width:6,height:1080,background:C.schwarz}}/><Credit m={ep.media[s.left]}/></div>;
}
export function Montage({s,ep}){
 const f=useCurrentFrame(),i=s.shots.findLastIndex(q=>f>=q.f),q=s.shots[i],n=(s.shots[i+1]?.f??s.frames)-q.f,m=ep.media[q[0]],p=q[0]==='banner92';
 return <div style={{...fill,background:C.schwarz}}><Img key={i} src={src(ep,q[0])} style={place(m.w,m.h,mixCam(q[2],q[3],(f-q.f)/n))}/><div style={{...fill,background:'linear-gradient(75deg,#0a0304f0 6%,#0a030499 30%,transparent 56%)'}}/><Big {...s.text} color="rot" frames={s.frames}/><Sub t={s.sub} y={925} size={96}/><Credit m={m}/></div>;
}
export function End({s}){
 const f=useCurrentFrame();
 return <div style={{...fill,background:'radial-gradient(ellipse 70% 80% at 50% 48%,#26070a,#0b0405 70%)'}}><Big lines={[s.big]} size={760} align="center" y={130} color="rot" frames={s.frames}/><Sub t={s.small} x={0} y={790} size={150} style={{width:1920,textAlign:'center'}}/><div style={{position:'absolute',left:0,width:1920,textAlign:'center',bottom:40,fontFamily:MONO,fontWeight:500,fontSize:24,color:C.weiss,opacity:.6}}>{s.note}</div></div>;
}
