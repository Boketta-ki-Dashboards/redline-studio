import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C,ease,fill,lin,usePuls,useStil} from './look.jsx';
// Die rote Linie, Markenelement ab Folge 4. Sie zeichnet sich und hat immer eine Aufgabe: trennen, verbinden, Front, Route, Zeitstrahl, Unterstreichung.
// Abschaltbar ueber "linie": false in episodes/<folge>/stil.json. Folgen ohne stil.json kennen sie nicht.
// d: SVG-Pfad in 1920 x 1080, p: wie viel gezeichnet ist (0 bis 1), ab: ab welchem Anteil sie beginnt (fuer das Wegziehen)
export function RedLine({d,p=1,ab=0,w=14,farbe=C.hell,schein=true,puls=true}){
 const {e}=usePuls(),b=w*(1+(puls?.22*e:0)),L=Math.max(0,p-ab);if(L<=0) return null;
 const q={d,pathLength:1,fill:'none',strokeLinecap:'round',strokeLinejoin:'round',strokeDasharray:`${L} 2`,strokeDashoffset:-ab};
 return <g>{schein&&<path {...q} stroke={farbe} strokeWidth={b*3.4} opacity=".2"/>}<path {...q} stroke="#0a0304" strokeWidth={b+10} opacity=".55"/><path {...q} stroke={farbe} strokeWidth={b}/></g>;
}
// Trennlinie, die sich zur Verbindung dreht. p 0 = senkrecht zwischen den Seiten, p 1 = waagerecht von einer Seite zur anderen.
export function drehlinie(p,{x=960,y=560,schraeg=70}={}){
 const a=(90-90*p)*Math.PI/180+(1-p)*Math.atan(schraeg/540),R=1300,dx=Math.cos(a)*R,dy=Math.sin(a)*R;
 return `M${(x-dx).toFixed(1)} ${(y+dy).toFixed(1)}L${(x+dx).toFixed(1)} ${(y-dy).toFixed(1)}`;
}
// Linien aus der Schnittliste, liegen ueber jeder beliebigen Szene:
// "linien":[{"d":"M84 940H1200","von":"cue","dauer":16,"w":12,"weg":"cue"}] oder kurz {"unter":[x,y,breite],"von":"cue"}; farbe "akzent" nimmt die Akzentfarbe
export function Linien({s}){
 const f=useCurrentFrame(),st=useStil();if(!s.linien||!st.linie) return null;
 return <svg width="1920" height="1080" style={fill}>{s.linien.map((l,i)=>{const a=l.von?s.cues[l.von]:0,z=l.weg?s.cues[l.weg]:1e9,D=l.dauer||16;return f>=a&&<RedLine key={i} d={l.d||`M${l.unter[0]} ${l.unter[1]}h${l.unter[2]}`} p={ease(lin(f,a,a+D,0,1))} ab={ease(lin(f,z,z+D,0,1))} w={l.w} farbe={l.farbe==='akzent'?(st.akzent||C.hell):l.farbe} schein={l.schein!==false}/>;})}</svg>;
}
