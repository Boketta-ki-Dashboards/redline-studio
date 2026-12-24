// Einpassen der Schlagzeilenschrift anhand der echten Vorschubbreiten. Reines Modul, auch fuer Tests.
import font from './advance.json' with {type:'json'};
export const breite=t=>[...t].reduce((n,c)=>n+(font.adv[c]??.45)-.012,0),UML=/[ÄÖÜ]/;
export function satz({lines,size=9999,w=1640,h=880}){
 const pitch=lines.map((l,i)=>i?(UML.test(l)?.91:.8):font.cap+(UML.test(l)?.14:0)),H=pitch.reduce((a,b)=>a+b,0),q=Math.min(size,w/Math.max(...lines.map(breite)),h/H);
 return {q,H:H*q,base:pitch.map((_,i)=>pitch.slice(0,i+1).reduce((a,b)=>a+b,0)*q)};
}
