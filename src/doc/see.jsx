import React from 'react';
import {Img,random,staticFile,useCurrentFrame} from 'remotion';
import {C,PULS,fill,mixCam,usePuls} from './look.jsx';
import {Texte,note} from './scenes.jsx';
// see (ab Folge 11): gezeichnete Sturmnacht auf See, im Bild immer als Montage oder Illustration beschriftet. cuts [{at,sicht}] schneidet auf einen anderen Ausschnitt.
// schiff {img,x,y,w,brand:[[x,y,groesse],...]} freigestelltes Schiff, brand in Anteilen seiner Breite und Hoehe.
// heli {img,x,y,w,licht:[x,y],winde} freigestellter Hubschrauber mit Suchscheinwerfer. sicht [[x,y,zoom],[x,y,zoom]].
const Welle=({f,y,a,k,v,oben,unten,schaum,i})=>{const P=[];for(let x=-400;x<=2320;x+=20)P.push([x,y+a*Math.sin(x*k+f*v+i*2.1)+a*.45*Math.sin(x*k*2.3-f*v*1.4+i)+a*.2*Math.sin(x*k*5.1+f*v*2)+a*.08*Math.sin(x*k*13+f*v*4)]);
 const d=P.map((p,n)=>`${n?'L':'M'}${p[0]} ${p[1].toFixed(1)}`).join(''),id='w'+i;
 return <g><defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={y-a*1.4} x2="0" y2={y+170}><stop offset="0" stopColor={oben}/><stop offset="1" stopColor={unten}/></linearGradient></defs>
  <path d={d+'L2320 1500L-400 1500Z'} fill={`url(#${id})`}/><path d={d} fill="none" stroke="#f0ded2" strokeWidth={schaum*.5} opacity=".32" strokeLinejoin="round"/>
  {P.map((p,n)=>{if(n<2||n>P.length-3||p[1]>P[n-2][1]||p[1]>P[n+2][1]||p[1]>P[n-1][1]||p[1]>P[n+1][1]) return null;const x=p[0],h=p[1],g=schaum*(.8+random(id+n)*.5);
   return <g key={n}><path d={`M${x-g*13} ${h+g*3.4}Q${x-g*4} ${h-g*1.8} ${x+g*3} ${h-g*.6}Q${x+g*10} ${h+g*1.2} ${x+g*15} ${h+g*5}Q${x+g*5} ${h+g*2} ${x} ${h+g*2.6}Q${x-g*6} ${h+g*1.6} ${x-g*13} ${h+g*3.4}Z`} fill="#f4e6da" opacity=".62"/>
    {[0,1,2,3,4].map(j=><circle key={j} cx={x+random(id+n+'x'+j)*g*22-g*6+((f*2+j*9)%22)} cy={h-random(id+n+'y'+j)*g*5-((f+j*7)%14)*.7} r={1+random(id+n+'r'+j)*g*.45} fill="#f4e6da" opacity=".5"/>)}</g>;})}</g>;};
const Rauch=({f,x,y,g,i})=><g>{Array.from({length:16},(_,k)=>{const n='r'+i+'-'+k,t=((f*.0085+k/16+random(n)*.04)%1);
 return <circle key={k} cx={x+t*t*900*g+t*160+Math.sin(f*.05+k)*22} cy={y-t*470*g-90*g} r={(44+t*230)*g} fill="url(#rauch)" opacity={Math.min(1,t*6)*(1-t*t)}/>;})}</g>;
const Zunge=({x,y,b,h,f,i,farbe})=>{const w=Math.sin(f*.37+i*1.9)*b*.28,u=1+.2*Math.sin(f*.53+i*3.3)+.1*Math.sin(f*.91+i);
 return <path d={`M${x-b/2} ${y}C${x-b*.62} ${y-h*.34*u} ${x-b*.1+w*.4} ${y-h*.46*u} ${x+w} ${y-h*u}C${x+b*.06+w*.5} ${y-h*.56*u} ${x+b*.66} ${y-h*.36*u} ${x+b/2} ${y}Q${x} ${y+b*.16} ${x-b/2} ${y}Z`} fill={farbe}/>;};
const Feuer=({f,x,y,g,i})=><g><circle cx={x} cy={y-50*g} r={(190+10*Math.sin(f*.23+i))*g} fill="url(#glut)"/>
 <g filter="url(#zittern)">{[-86,-44,0,40,82].map((d,k)=><Zunge key={k} x={x+d*g} y={y} b={(70-Math.abs(d)*.25)*g} h={(170-Math.abs(d)*.9+random('h'+i+k)*60)*g} f={f} i={i*5+k} farbe="#c41a0c"/>)}
 {[-56,-6,46].map((d,k)=><Zunge key={k} x={x+d*g} y={y+4} b={50*g} h={(98+random('m'+i+k)*40)*g} f={f+7} i={i*3+k} farbe="#ff5f17"/>)}{[-24,22].map((d,k)=><Zunge key={k} x={x+d*g} y={y+6} b={30*g} h={58*g} f={f+13} i={i+k} farbe="#ffc247"/>)}</g></g>;
export function See({s,ep}){
 const f=useCurrentFrame(),{e}=usePuls(),C2=s.cuts||[],n=C2.findIndex(c=>f<c.f),i=(n<0?C2.length:n)-1,c=C2[i],von=c?c.f:0,bis=C2[i+1]?.f??s.frames,sicht=c?.sicht||s.sicht||[[960,540,1],[960,540,1.08]],q=mixCam(sicht[0],sicht[1],(f-von)/Math.max(1,bis-von)),z=q[2]*(1+PULS.foto*1.2*e),a=s.welle||1;
 const S=s.schiff,H=s.heli,mS=S&&ep.media[S.img],hS=S?S.w*mS.h/mS.w:0,roll=S?Math.sin(f*.045)*(S.roll??1.7):0,hub=S?Math.sin(f*.06)*11*a:0;
 const hx=H?H.x+Math.sin(f*.033)*16:0,hy=H?H.y+Math.sin(f*.071)*9:0,hh=H?H.w*ep.media[H.img].h/ep.media[H.img].w:0;
 return <div style={{...fill,background:'#070203',overflow:'hidden'}}><div style={{...fill,transform:`translate(${960-q[0]*z}px,${540-q[1]*z}px) scale(${z})`,transformOrigin:'0 0'}}>
 <svg width="1920" height="1080" style={{...fill,overflow:'visible'}}><defs><linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#090304"/><stop offset=".62" stopColor="#2b090b"/><stop offset="1" stopColor="#6c1512"/></linearGradient>
  <radialGradient id="wolke"><stop offset="0" stopColor="#050102" stopOpacity=".85"/><stop offset="1" stopColor="#050102" stopOpacity="0"/></radialGradient><radialGradient id="schein"><stop offset="0" stopColor="#ff5320" stopOpacity=".62"/><stop offset="1" stopColor="#ff2a10" stopOpacity="0"/></radialGradient></defs>
  <rect x="-400" y="-400" width="2720" height="1500" fill="url(#himmel)"/>{S&&<ellipse cx={S.x+S.w/2} cy={S.y+hS*.4} rx={S.w*.72} ry={S.w*.46} fill="url(#schein)"/>}
  {Array.from({length:11},(_,i)=><ellipse key={i} cx={((random('wx'+i)*2600+f*(.5+random('wv'+i)))%2600)-340} cy={random('wy'+i)*380-40} rx={260+random('wr'+i)*300} ry={80+random('wh'+i)*90} fill="url(#wolke)"/>)}
  <Welle f={f} y={S?S.y+hS*.86:700} a={28*a} k={.0062} v={.052} oben="#5a2224" unten="#200709" schaum={3.4} i={1}/></svg>
 {S&&<div style={{position:'absolute',left:S.x,top:S.y+hub,width:S.w,height:hS,transform:`rotate(${roll}deg)`,transformOrigin:'50% 85%'}}>
  <svg width={S.w} height={hS} style={{position:'absolute',overflow:'visible'}}><defs><radialGradient id="rauch" cx=".5" cy=".62"><stop offset="0" stopColor="#0d0708" stopOpacity="1"/><stop offset=".55" stopColor="#231617" stopOpacity=".9"/><stop offset=".8" stopColor="#6b4038" stopOpacity=".5"/><stop offset="1" stopColor="#6b4038" stopOpacity="0"/></radialGradient></defs>{(S.brand||[]).map((p,i)=><Rauch key={i} f={f+i*31} x={p[0]*S.w} y={p[1]*hS} g={p[2]*S.w/1200} i={i}/>)}</svg>
  <Img src={staticFile(`${ep.name}/media/${S.img}.cut.webp`)} style={{width:'100%',height:'100%',filter:'brightness(.78) contrast(1.08)'}}/>
  <svg width={S.w} height={hS} style={{position:'absolute',left:0,top:0,overflow:'visible'}}><defs><filter id="zittern" filterUnits="userSpaceOnUse" x="-200" y="-500" width={S.w+400} height={hS+700}><feTurbulence type="fractalNoise" baseFrequency={`${.021+.002*Math.sin(f*.11)} ${.034+.006*Math.sin(f*.17)}`} numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="42" xChannelSelector="R" yChannelSelector="G"/></filter><radialGradient id="glut"><stop offset="0" stopColor="#ff7a22" stopOpacity=".85"/><stop offset=".55" stopColor="#e8250f" stopOpacity=".32"/><stop offset="1" stopColor="#e8250f" stopOpacity="0"/></radialGradient></defs>
   {(S.brand||[]).map((p,i)=><Feuer key={i} f={f+i*11} x={p[0]*S.w} y={p[1]*hS} g={p[2]*S.w/1200} i={i}/>)}
   {Array.from({length:46},(_,i)=>{const p=(S.brand||[[.5,.5,1]])[i%(S.brand||[1]).length],t=(f*.017+random('fk'+i))%1;return <circle key={i} cx={p[0]*S.w+(random('fx'+i)-.5)*150+t*t*330} cy={p[1]*hS-40-t*(230+random('fh'+i)*200)} r={2+random('fr'+i)*3.5} fill="#ffb53a" opacity={(1-t)*.95}/>;})}</svg></div>}
 <svg width="1920" height="1080" style={{...fill,overflow:'visible'}}>
  {S&&<Welle f={f} y={S.y+hS*.93+hub*.4} a={22*a} k={.009} v={.08} oben="#451a1e" unten="#140406" schaum={4} i={2}/>}
  <Welle f={f} y={S?Math.min(1010,S.y+hS*1.12):790} a={46*a} k={.0052} v={.093} oben="#361418" unten="#0f0304" schaum={5} i={3}/><Welle f={f} y={S?Math.min(1105,S.y+hS*1.36):940} a={62*a} k={.0041} v={.118} oben="#260e11" unten="#070102" schaum={6.2} i={4}/></svg>
 {H&&<><svg width="1920" height="1080" style={{...fill,overflow:'visible'}}><defs><linearGradient id="kegel" gradientUnits="userSpaceOnUse" x1={hx+H.w*.45} y1={hy+hh*.7} x2={H.licht[0]} y2={H.licht[1]}><stop offset="0" stopColor="#fff3d8" stopOpacity=".62"/><stop offset="1" stopColor="#fff3d8" stopOpacity=".06"/></linearGradient></defs>
   <path d={`M${hx+H.w*.42} ${hy+hh*.72}L${H.licht[0]-170+Math.sin(f*.05)*60} ${H.licht[1]}Q${H.licht[0]+Math.sin(f*.05)*60} ${H.licht[1]+55} ${H.licht[0]+170+Math.sin(f*.05)*60} ${H.licht[1]}L${hx+H.w*.5} ${hy+hh*.72}Z`} fill="url(#kegel)"/>
   {H.winde&&(()=>{const x0=hx+H.w*.52,y0=hy+hh*.68,l=Math.max(90,330-f*2.4),sx=x0+Math.sin(f*.07)*14;return <g><line x1={x0} y1={y0} x2={sx} y2={y0+l} stroke="#e8d9c4" strokeWidth="4"/><g transform={`translate(${sx} ${y0+l}) scale(1.15)`} fill="#ff8a2e" stroke="#1a0809" strokeWidth="2.5"><circle cy="9" r="11"/><path d="M-13 22H13L10 56H-10ZM-10 56L-18 86H-7L0 62L7 86H18L10 56Z"/></g></g>;})()}</svg>
  <Img src={staticFile(`${ep.name}/media/${H.img}.cut.webp`)} style={{position:'absolute',left:hx,top:hy,width:H.w,height:hh,filter:'brightness(.92)'}}/></>}
 <svg width="1920" height="1080" style={{...fill,overflow:'visible'}}>{Array.from({length:a>1.2?260:170},(_,i)=>{const v=34+random('rv'+i)*22,y=((random('ry'+i)*1300+f*v)%1300)-140,x=((random('rx'+i)*2400-f*v*.42)%2400+2400)%2400-240,l=38+random('rl'+i)*46;return <line key={i} x1={x} y1={y} x2={x-l*.42} y2={y+l} stroke="#f1e6d2" strokeWidth={1+random('rw'+i)*1.6} opacity={.14+random('ro'+i)*.3}/>;})}</svg></div>
 <div style={{...fill,background:s.oben?'linear-gradient(180deg,#0a0304d8,#0a030450 40%,transparent 56%)':'linear-gradient(0deg,#0a0304ee 4%,#0a030490 26%,transparent 50%)'}}/><Texte s={s} f={f}/><div style={{...note,left:92,right:'auto',bottom:34,fontSize:21}}>{[s.note||'Montage',S&&`Fähre: ${mS.urheber}, ${mS.lizenz}`,H&&`Hubschrauber: ${ep.media[H.img].urheber}, ${ep.media[H.img].lizenz}`].filter(Boolean).join(' · ')}</div></div>;
}
