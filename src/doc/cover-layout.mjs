// Sicherheitszonen des Titelbilds, 1080 x 1920. Eine Stelle fuer Vorlage, Kontrollvorschau und Tests.
// Im Profil zeigt TikTok nur die mittleren 3:4 (y 240 bis 1680) und legt unten links die Aufrufanzeige darueber.
import {satz} from './satz.mjs';
export const ZONE={breite:880,links:100,unten:1470,zeile:230,block:560,luecke:23,raster:[240,1680],anzeige:{x:24,y:1572,w:420,h:84}};
export const BAND={hoehe:124,winkel:-13.3,rand:18};
// Unter- und Oberkante des schraegen Bandes an der Stelle x, wenn es bei y=band sitzt (Drehpunkt x 540)
export const bandkante=(band,x,unten)=>{const a=BAND.winkel*Math.PI/180;return band+BAND.hoehe/2+(x-540)*Math.tan(a)+(unten?1:-1)*(BAND.hoehe/2+BAND.rand)/Math.cos(a);};
export function titelblock(titel){
 let h=ZONE.zeile,z,H;
 do{z=titel.map(t=>({t,...satz({lines:[t],w:ZONE.breite,h})}));H=z.reduce((n,l)=>n+l.H+ZONE.luecke,-ZONE.luecke);h-=2;}while(H>ZONE.block&&h>80);
 let y=ZONE.unten-H;const oben=y,zeilen=z.map(l=>{const r={...l,y};y+=l.H+ZONE.luecke;return r;});
 return {zeilen,oben,unten:ZONE.unten,band:Math.round(oben-266)};
}
