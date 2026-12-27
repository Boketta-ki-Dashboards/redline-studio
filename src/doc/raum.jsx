import React from 'react';
import {Img,random,useCurrentFrame} from 'remotion';
import {C,HEAD,PULS,ease,fill,lin,mixCam,usePuls} from './look.jsx';
import {Texte,note,src} from './scenes.jsx';
import {RedLine} from './RedLine.jsx';
// Weltraumszenen ab Folge 8. Mond und Erde sind echte Fotos (Freisteller aus media.json), Umlaufbahn und Raumschiff sind gezeichnet und im Bild als Schema beschriftet.
const Sterne=({f=0,n=130})=><g>{Array.from({length:n},(_,i)=><circle key={i} cx={(random('sx'+i)*2100+f*(.1+random('sv'+i)*.35))%2000-40} cy={random('sy'+i)*1080} r={.8+random('sr'+i)*2} fill={C.weiss} opacity={.2+random('so'+i)*.55}/>)}</g>;
// Apollo-Raumschiff von der Seite: Kommandokapsel vorn, Versorgungsteil, Triebwerk. Bewegt sich nach rechts.
export const Schiff=({x,y,r=0,g=1})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${g})`} stroke="#0a0304" strokeWidth="5" strokeLinejoin="round"><path d="M-104 -20L-142 -42V42L-104 20Z" fill="#8f7f6c"/><rect x="-106" y="-46" width="150" height="92" fill={C.weiss}/><path d="M-106 -14H44M-106 18H44" stroke="#b9a88f" strokeWidth="4"/><path d="M44 -46L112 -15Q122 0 112 15L44 46Z" fill="#d8c7ab"/><path d="M66 -22l22 10v10l-22 -4z" fill="#0a0304" stroke="none"/><path d="M-70 -46l-10 -34M-70 46l-10 34" strokeWidth="7" stroke={C.weiss}/></g>;
// orbit: Mond mit Umlaufbahn im Raum. mond [x, y, Durchmesser] fuer Anfang und Ende, bahn [Halbachse x, Halbachse y, Neigung] in Mondradien und Grad,
// runden: so viele Bahnen, zwischen den cues los und voll gezeichnet, ab: schon im ersten Bild vorhandene. umlauf: Bilder je Runde des Raumschiffs. erde [x, y, Breite] blendet die Erde klein ein.
export function Orbit({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),p=f/s.frames,m=mixCam(s.mond[0],s.mond[1],p),R=m[2]/2*(1+PULS.foto*1.4*e),[bx,by,nei]=s.bahn||[1.42,.34,-16],n=s.runden||10,ab=s.ab??3,z=lin(f,s.cues.los??0,s.cues.voll??s.frames*.8,ab,n),M=ep.media[s.img];
 const P=(t,i)=>{const k=1+(i-(n-1)/2)*(s.dicht??.024),w=(nei+(i-(n-1)/2)*(s.faecher??1.1))*Math.PI/180,x=Math.cos(t)*bx*R*k,y=Math.sin(t)*by*R*k;return [m[0]+x*Math.cos(w)-y*Math.sin(w),m[1]+x*Math.sin(w)+y*Math.cos(w)];};
 const bogen=(i,a,b)=>'M'+Array.from({length:41},(_,k)=>P(a+(b-a)*k/40,i).map(v=>v.toFixed(1)).join(' ')).join('L'),T=2*Math.PI*(f/(s.umlauf||52)+(s.start??.02)),si=Math.min(n-1,Math.max(0,Math.ceil(z)-1)),[sx,sy]=P(T,si),[ux,uy]=P(T+.02,si),vorn=Math.sin(T)>0,g=(s.schiff??1)*(.72+.34*Math.sin(T));
 const Bahnen=({v})=>Array.from({length:n},(_,i)=>{const q=Math.max(0,Math.min(1,z-i));if(!q) return null;const h=v?Math.min(1,q*2):Math.max(0,q*2-1);return <RedLine key={i} d={v?bogen(i,0,Math.PI):bogen(i,Math.PI,2*Math.PI)} p={h} w={s.strich||6} schein={i%3===0} puls={false}/>;});
 const S=<Schiff x={sx} y={sy} r={Math.atan2(uy-sy,ux-sx)*180/Math.PI} g={g}/>;
 return <div style={{...fill,background:'radial-gradient(ellipse 70% 80% at '+(m[0]/19.2).toFixed(1)+'% 50%,#4a090c,#17050799 55%,#0a0304 85%),#0a0304'}}><svg width="1920" height="1080" style={fill}><Sterne f={f}/><Bahnen v={false}/>{!vorn&&S}</svg>
 {s.erde&&<Img src={src(ep,'erde',true)} style={{position:'absolute',left:s.erde[0]-s.erde[2]/2,top:s.erde[1]-s.erde[2]/2,width:s.erde[2],maxWidth:'none'}}/>}
 <Img src={src(ep,s.img,true)} style={{position:'absolute',left:m[0]-R,top:m[1]-R*M.h/M.w,width:2*R,maxWidth:'none',filter:'drop-shadow(0 0 60px #0a0304)'}}/>
 <svg width="1920" height="1080" style={fill}><Bahnen v/>{vorn&&S}</svg><Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
// flug: Erde und Mond von oben, Schema. bahn "hin" zeichnet die Reise (cues los, da), "rund" kreist um den Mond und faerbt ab cue seite die erdabgewandte Haelfte.
export function Flug({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),p=f/s.frames,z=1+(s.zoom??.05)*p+.012*e,E=s.erde,M=s.mond,R=M[2]/2,hin=s.bahn!=='rund',q=ease(lin(f,s.cues.los??0,s.cues.da??s.frames-6,0,1));
 const A=[E[0]+E[2]*.42,E[1]-E[2]*.3],K=[[A[0]+(M[0]-A[0])*.42,A[1]-270],[M[0]-R*.6,M[1]-R*2.5]],B=[M[0]+R*.5,M[1]-R*1.42],bz=t=>[0,1].map(i=>(1-t)**3*A[i]+3*(1-t)**2*t*K[0][i]+3*(1-t)*t*t*K[1][i]+t**3*B[i]);
 const u=2*Math.PI*(f/(s.umlauf||70)+(s.start||0)),rr=R*(s.abstand||1.42),pos=hin?bz(q):[M[0]+Math.cos(u)*rr,M[1]+Math.sin(u)*rr],vor=hin?bz(Math.min(1,q+.01)):[M[0]+Math.cos(u+.03)*rr,M[1]+Math.sin(u+.03)*rr],r=Math.atan2(vor[1]-pos[1],vor[0]-pos[0])*180/Math.PI,sd=s.cues.seite!==undefined?ease(lin(f,s.cues.seite,s.cues.seite+10,0,1)):0;
 return <div style={{...fill,background:'radial-gradient(ellipse 60% 80% at 72% 50%,#3d080b,#150507 60%,#0a0304)'}}><div style={{...fill,transform:`scale(${z})`,transformOrigin:`${(s.fokus||[1300,540])[0]}px ${(s.fokus||[1300,540])[1]}px`}}><svg width="1920" height="1080" style={fill}><Sterne f={f}/></svg>
 {[['erde',E],[s.img,M]].map(([k,o])=><Img key={k} src={src(ep,k,true)} style={{position:'absolute',left:o[0]-o[2]/2,top:o[1]-o[2]/2*ep.media[k].h/ep.media[k].w,width:o[2],maxWidth:'none'}}/>)}
 <svg width="1920" height="1080" style={fill}>{hin?<><path d={`M${A}C${K[0]} ${K[1]} ${B}`} fill="none" stroke={C.weiss} strokeWidth="5" strokeDasharray="4 20" strokeLinecap="round" opacity=".5"/><RedLine d={'M'+Array.from({length:61},(_,i)=>bz(q*i/60).map(v=>v.toFixed(1)).join(' ')).join('L')} w={14}/></>:<><RedLine d={`M${M[0]+rr} ${M[1]}A${rr} ${rr} 0 1 1 ${M[0]-rr} ${M[1]}A${rr} ${rr} 0 1 1 ${M[0]+rr} ${M[1]}`} w={11}/>
 {sd>0&&<><path d={`M${M[0]} ${M[1]-R}A${R} ${R} 0 0 1 ${M[0]} ${M[1]+R}Z`} fill={C.rot} opacity={.62*sd} style={{mixBlendMode:'multiply'}}/><path d={`M${M[0]} ${M[1]-R*1.06}V${M[1]+R*1.06}`} stroke={C.weiss} strokeWidth="6" strokeDasharray="18 14" opacity={sd}/></>}</>}
 {(s.namen||[]).map(([t,x,y,von])=>von&&f<s.cues[von]?null:<text key={t} x={x} y={y} textAnchor="middle" fontFamily={HEAD} fontWeight="900" fontSize="62" letterSpacing="1" fill={C.weiss} stroke="#0a0304" strokeWidth="11" paintOrder="stroke">{t}</text>)}<Schiff x={pos[0]} y={pos[1]} r={r} g={s.schiff??.62}/></svg></div><Texte s={s} f={f}/><div style={note}>{s.note}</div></div>;
}
