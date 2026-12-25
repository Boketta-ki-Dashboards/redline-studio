// Sicherheitszonen des Titelbilds, 1080 x 1920. Eine Stelle fuer Vorlage, Kontrollvorschau und Tests.
// Im Profil zeigt TikTok nur die mittleren 3:4 (y 240 bis 1680) und legt unten links die Aufrufanzeige darueber.
import {satz} from './satz.mjs';
export const ZONE={breite:880,links:100,unten:1470,zeile:230,block:560,luecke:23,raster:[240,1680],anzeige:{x:24,y:1572,w:420,h:84}};
// Ab Folge 4 endet der Titel hoeher: In der Analyse- und Videoliste legt TikTok zusaetzlich die Videodauer unten ueber die Kachel, bei Folge 3 lag sie auf der letzten Zeile. Folge 1 bis 3 behalten ihre Masse.
export const zone=nr=>nr>=4?{...ZONE,unten:1380,block:505,dauer:{y:1440}}:ZONE;
export const BAND={hoehe:124,winkel:-13.3,rand:18};
// Unter- und Oberkante des schraegen Bandes an der Stelle x, wenn es bei y=band sitzt (Drehpunkt x 540)
export const bandkante=(band,x,unten)=>{const a=BAND.winkel*Math.PI/180;return band+BAND.hoehe/2+(x-540)*Math.tan(a)+(unten?1:-1)*(BAND.hoehe/2+BAND.rand)/Math.cos(a);};
// J und Q ragen unter die Grundlinie, danach bekommt die naechste Zeile etwas mehr Abstand
const luecke=(titel,i)=>i<titel.length-1?ZONE.luecke+(/[JQ]/.test(titel[i])?22:0):0;
export function titelblock(titel,nr=1){
 const Z=zone(nr);let h=Z.zeile,z,H;
 do{z=titel.map(t=>({t,...satz({lines:[t],w:ZONE.breite,h})}));H=z.reduce((n,l,i)=>n+l.H+luecke(titel,i),0);h-=2;}while(H>Z.block&&h>80);
 let y=Z.unten-H;const oben=y,zeilen=z.map((l,i)=>{const r={...l,y};y+=l.H+luecke(titel,i);return r;});
 return {zeilen,oben,unten:Z.unten,band:Math.round(oben-266)};
}
