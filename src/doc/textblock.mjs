import {satz} from './satz.mjs';
import {PULS,SPITZE} from './puls.mjs';

export const hub=1+PULS.titel*SPITZE;

// Die später aufgedeckten Zeilen schon beim ersten Bild reservieren.
// Ein Wechsel ersetzt den ganzen Absatz an derselben Oberkante.
export function setzeBloecke(s,texts,creme){
 const {zone=s.shade==='bottom'?'bottom':'top',x=80,width=1640}=s.anchor||{};
 const fail=msg=>{throw Error(s.id+': '+msg);};
 const w=Math.min(width,(1860-x)/hub);
 if(x<64||w<160||!Number.isFinite(w))fail('Ungültiger Textanker');
 const blocks=[];
 let last=-1;
 for(const t of texts){
  const a=t.von?s.cues[t.von]:0,b=t.bis?s.cues[t.bis]:s.frames;
  if(!(b>a&&a>=last))fail('Textmarken in Leserichtung anordnen');
  last=a;
  if(!blocks.length||a>=blocks.at(-1).end)blocks.push({end:b,rows:[]});
  const block=blocks.at(-1);
  if(block.end!==b)fail('Zusammengehörige Zeilen gemeinsam ausblenden');
  const lines=t.lines.map(l=>l.trim().toLocaleUpperCase('de'));
  if(!lines.length||lines.some(l=>!l))fail('Leere Textzeile');
  if(t.accent&&!(lines.length===1&&lines[0].startsWith(t.accent+' ')))fail('Akzent muss am Zeilenanfang stehen');
  block.rows.push({lines,accent:t.accent,von:t.von,bis:t.bis,color:t.color,size:t.size??220});
 }
 if(!blocks.length)return [];
 for(const b of blocks){
  const lines=b.rows.flatMap(r=>r.lines);
  if(lines.length>3)fail('Maximal drei Zeilen je Textblock');
  if(new Set(b.rows.map(r=>r.color).filter(c=>c!==creme)).size>1)fail('Mehrere Akzentfarben im selben Textblock');
  // Einheitliche Laufweite und Schriftgröße für zusammengehörige Zeilen.
  const layout=satz({lines,w,h:590,size:Math.min(...b.rows.map(r=>r.size))});
  if(!(layout.q>=84))fail('Text kürzen oder umbrechen');
  Object.assign(b,layout);
 }
 const height=Math.max(...blocks.map(b=>b.H))*hub;
 const origin={top:74,middle:(1030-height)/2,bottom:946-height}[zone];
 if(!Number.isFinite(origin))fail('Unbekannte Ankerzone');
 return blocks.flatMap(b=>{
  let row=0;
  return b.rows.map(r=>{
   const size=b.q,y=origin+b.base[row]-satz({lines:r.lines,size,w}).base[0];
   row+=r.lines.length;
   return {...r,x,y,w,size,origin,align:'left',hinten:false};
  });
 });
}
