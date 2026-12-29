// Loest Zeitmarken einer Szenenliste auf. Alle Zeiten in Sekunden ab Folgenbeginn.
//   "w:Panzer"  Beginn des naechsten gesprochenen Wortes "Panzer" nach der vorigen Marke
//   "w:die#2"   das zweite Vorkommen nach der vorigen Marke
//   "b:132.5"   Beat laut Beat-Map (halbe Beats erlaubt)
//   "s:12.3"    Sekunde        zusaetzlich "+0.1" oder "-0.1" am Ende als Versatz
import {direct} from './cinema.mjs';
export const beatTime=(bm,b)=>b*60/bm.bpm;
export function cue(mark,ctx,after=-1){
 const m=/^([wbs]):(.+?)(?:#(\d))?([+-]\d*\.?\d+)?$/.exec(mark);
 if(!m) throw Error('Unlesbare Zeitmarke '+mark);
 const d=m[4]?Number(m[4]):0;
 if(m[1]==='s') return Number(m[2])+d;
 if(m[1]==='b') return beatTime(ctx.beatmap,Number(m[2]))+d;
 const n=s=>s.toLowerCase().replace(/[^\p{L}\p{N}-]/gu,'');
 const w=(ctx.words||[]).filter(w=>w.t>after+1e-4&&n(w.w)===n(m[2]))[Number(m[3]||1)-1];
 if(!w) throw Error('Wort nicht gefunden: '+mark+' nach '+after.toFixed(2)+' s');
 return w.t+d;
}
// Schnitte liegen genau ein Frame vor dem Wortanfang, damit das Bild schon steht, wenn das Wort klingt.
export function resolve(ep){
 const fps=ep.beatmap.fps,total=ep.beatmap.durationInFrames,fr=t=>Math.max(0,Math.round(t*fps));
 let last=-1;
 const s=ep.scenes.map(x=>{const t=cue(x.at,ep,last);if(t<last) throw Error('Szene '+x.id+' liegt vor ihrer Vorgaengerin');last=t;return {...x,t,from:Math.max(0,fr(t)-(x.at[0]==='w'?1:0))};});
 s.forEach((x,i)=>{
  x.to=i+1<s.length?s[i+1].from:total;x.frames=x.to-x.from;
  if(x.frames<6) throw Error('Szene '+x.id+' ist kuerzer als 6 Frames');
  // Schnitte innerhalb einer Szene: anderer Ausschnitt, anderes Bild oder anderer Text
  let z=x.t-.05;x.cuts=(x.cuts||[]).map(c=>{const t=cue(c.at,ep,c.at[0]==='w'?z:-1);if(c.at[0]==='w')z=t;const f=fr(t)-x.from-(c.at[0]==='w'?1:0);if(f<3||f>=x.frames) throw Error('Schnitt '+c.at+' liegt ausserhalb von '+x.id);return {...c,f};});
  let a=x.t-.05;
  x.cues=Object.fromEntries(Object.entries(x.cues||{}).map(([k,v])=>{const t=cue(v,ep,v[0]==='w'?a:-1);if(v[0]==='w')a=t;const f=fr(t)-x.from;if(f<0||f>=x.frames) throw Error('Marke '+k+' liegt ausserhalb von '+x.id);return [k,f];}));
 });
 return ep.stil?.cinematic?s.map(x=>direct(x,ep.stil.beatLayout)):s;
}
