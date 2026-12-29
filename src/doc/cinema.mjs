import {setzeBloecke} from './textblock.mjs';
// Die Ausgaben bis einschließlich 012 behalten ihren historischen Satz und Schnitt.
export const cinematic=(nr,style={})=>nr>12 || style.cinematic===true;
export const ink={info:'#EFE6D4',detail:'#FFD500',turn:'#F51C20'};
const roles={
 info:'info',name:'info',date:'info',event:'info',
 number:'detail',place:'detail',discovery:'detail',
 conflict:'turn',emotion:'turn',decision:'turn'
};
export function textColor(role='info',red=false){
 if(!Object.hasOwn(roles,role)) throw Error('Unbekannte Textrolle '+role);
 return ink[red?'info':roles[role]];
}
export const filmTypes=['cinePortrait','closeup','archive','geography','document','crowd','contrast','payoff'];
const functional=new Set(['route','border','timeline','connection','front']);
export function direct(s,beatLayout=false){
 const type=((s.type==='photo'&&!s.solo)||(s.type==='card'&&s.img))?'archive':s.type;
 if(type==='card') throw Error(s.id+': Archivmotiv für die Textkarte wählen');
 const shade=({oben:'top',unten:'bottom'})[s.shade]||s.shade;
 let texts=(s.texts||[]).map(t=>({...t,hinten:false,color:textColor(t.role,s.redField||!!s.redbg)}));
 if(beatLayout)texts=setzeBloecke({...s,shade},texts,ink.info);
 const linien=(s.linien||[]).filter(l=>l.d&&!l.unter&&functional.has(l.purpose));
 return {...s,type,...(filmTypes.includes(type)?{shade}:{}),texts,linien,ruhig:true,klar:true,glitch:s.glitch===true&&s.turn===true&&s.from>0};
}
// Nur ein tatsächlicher Bildschnitt startet einen neuen Kamerapfad.
// Wortmarken und reine Textwechsel lassen die Bildzeit weiterlaufen.
const paths={
 archive:[[.5,.5,1.02],[.5,.48,1.09]],
 crowd:[[.37,.52,1.33],[.63,.48,1.21]],
 closeup:[[.5,.4,1.45],[.5,.42,1.63]],
 contrast:[[.45,.5,1.08],[.53,.5,1.12]]
};
export const progress=(f,frames)=>{
 const t=Math.max(0,Math.min(1,f/Math.max(1,frames-1)));
 return t*t*(3-2*t);
};
export function shot(s,f){
 let c=s,start=0,end=s.frames;
 for(const cut of s.cuts||[]){
  if(!cut.img&&!cut.cam) continue;
  if(cut.f>f){end=cut.f;break;}
  c={...c,...cut,cam:cut.cam};start=cut.f;
 }
 return {...c,p:progress(f-start,end-start),cam:c.cam||paths[c.type]||paths.archive};
}
export function camera([a,b],p){
 return a.map((v,i)=>i===2?v*Math.pow(b[i]/v,p):v+(b[i]-v)*p);
}
