import {hub} from './textblock.mjs';
import {breite,satz} from './satz.mjs';
import {filmTypes,ink,textColor} from './cinema.mjs';

// Satzfläche × Einblenddauer. Misst die Hierarchie, keine vermeintliche Farbquote
// aus den roten Archivbildern. Credits und Logo zählen nicht als Schlagzeilen.
export function checkCinema(ep,scenes){
 const weights={[ink.info]:0,[ink.detail]:0,[ink.turn]:0};
 const require=(ok,id,msg)=>{if(!ok)throw Error(id+': '+msg);};
 const image=(k,id)=>require(ep.media[k]?.urheber&&ep.media[k]?.lizenz&&ep.media[k]?.datum,id,'Bildbeleg fehlt für '+k);
 require(scenes[0].texts.some(t=>!t.von&&t.lines.some(v=>v.trim())),scenes[0].id,'Schlagzeile ab Bild null fehlt');
 for(const s of scenes){
  const {id}=s;
  if(filmTypes.includes(s.type)){
   if(s.type==='geography'){
    require(ep.karte?.land&&ep.karte?.gesamt&&ep.karte?.orte?.[s.city]&&s.note,id,'Karte, Ort oder Quelle fehlt');
    require(s.view?.length===2,id,'Kartenfahrt fehlt');
   }else image(s.img,id);
   if(['cinePortrait','payoff'].includes(s.type)){
    image(s.subject,id);
    require(s.figure?.w>0&&Number.isFinite(s.figure.x)&&Number.isFinite(s.figure.y),id,'Position des Freistellers fehlt');
   }
   if(s.type==='document'){
    require(s.sheet?.w>0&&Number.isFinite(s.sheet.x)&&Number.isFinite(s.sheet.y),id,'Blattposition fehlt');
    for(const mark of s.marks||[])require(Number.isFinite(s.cues[mark.cue]),id,'Markierungszeit fehlt');
   }
   if(s.type==='contrast'){
    image(s.right,id);
    require(s.rcam?.length===2,id,'Zweite Kamera fehlt');
   }
   for(const c of [s,...s.cuts]){
    if(c.img)image(c.img,id);
    for(const cam of [c.cam,c.rcam].filter(Boolean)){
     require(cam.length===2&&cam.every(q=>q.length===3&&q.every(Number.isFinite)&&q[2]>=1),id,'Ungültige Kamera');
    }
   }
  }
  for(const t of s.texts){
   const start=t.von?s.cues[t.von]:0,end=t.bis?s.cues[t.bis]:s.frames;
   require(end>start,id,'Textmarken fehlen oder sind vertauscht');
   const {q,H}=satz(t),W=Math.max(...t.lines.map(breite))*q;
   const x=t.align==='center'?(1920-W)/2:t.x??80;
   const y=t.y??(t.pos==='u'?988-H:t.pos==='m'?(1080-H)/2:74);
   require(x>=48&&x+W<=1872&&y>=32&&y+H<=988,id,'Schlagzeile verlässt den Satzspiegel');
   if(t.origin!=null)require(x+W*hub<=1872&&t.origin+(y+H-t.origin)*hub<=947,id,'Beatspitze verlässt den Satzspiegel');
   const accent=t.accent?breite(t.accent)*q:W;
   weights[t.color]+=accent*H*(end-start);
   weights[ink.info]+=(W-accent)*H*(end-start);
  }
 }
 const total=Object.values(weights).reduce((a,b)=>a+b,0);
 require(weights[ink.info]>total/2,ep.name,'Cremeweiß muss bei den Schlagzeilen überwiegen');
 return weights;
}
export function checkCover(c,media){
 if(c.kulisse&&!media[c.kulisse]?.urheber)throw Error('Bildbeleg für Kulisse fehlt');
 if(c.rollen&&c.rollen.length!==c.titel.length)throw Error('Titel und Farbrollen passen nicht zusammen');
 return c.titel.map((_,i)=>textColor(c.rollen?.[i]));
}
