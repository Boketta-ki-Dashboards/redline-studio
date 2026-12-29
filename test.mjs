import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {at,beatAt} from './src/grid.mjs';
import {cue,resolve} from './src/doc/timeline.mjs';
import {checkCinema,checkCover} from './src/doc/cinema-check.mjs';
import {load} from './scripts/build-episode.mjs';
import {alle,naechste,nummer,waehle} from './scripts/folgen.mjs';
import {caption,pruefe} from './scripts/caption.mjs';
import {ZONE,bandkante,titelblock} from './src/doc/cover-layout.mjs';
import {breite} from './src/doc/satz.mjs';
import {FORMATE,stil} from './scripts/formate.mjs';
for(let n=0;n<1000;n++){
 assert.equal(beatAt(at(n)),n);
 assert.equal(beatAt(at(n+1)-1),n);
 assert.ok(Math.abs(at(n)-3600*n/145)<=.5);
}
console.log('1000 Beats geprüft');

// Dokumentationsformat: jede Folge muss sich vollstaendig aufloesen lassen
for(const d of readdirSync('episodes')){
 const dir='episodes/'+d,ep=load(dir),b=ep.beatmap,S=resolve(ep);
 if(ep.stil?.cinematic)checkCinema(ep,S);
 b.times.forEach((t,k)=>assert.ok(Math.abs(t-k*60/b.bpm)<1e-4&&Math.abs(b.frames[k]-t*b.fps)<=.51,'Beat '+k));
 assert.ok(Math.abs(b.musicOffset-b.firstBeat-b.startBeat*60/b.bpm)<1e-5,'Offset genau einmal');
 assert.equal(S[0].from,0);assert.equal(S.at(-1).to,b.durationInFrames);
 S.forEach((s,i)=>{if(i) assert.equal(S[i-1].to,s.from);
  for(const k of [s.img,s.left,s.right,s.links&&s.rechts&&s.type==='gegen'&&s.links,s.type==='gegen'&&s.rechts,s.type==='gegen'&&s.mitte,s.ball0,s.ball?.img,...(s.figuren||[]).map(g=>g.img),...s.cuts.flatMap(c=>(c.figuren||[]).map(g=>g.img)),s.type==='bruch'&&s.hinten,...(s.shots||[]).map(q=>q[0])].filter(Boolean)){assert.ok(ep.media[k],s.id+': '+k+' ohne Nachweis');assert.ok(existsSync(`${dir}/media/${k}.jpg`),k);}});
 S.slice(1).forEach((s,i)=>assert.ok(!(s.type==='card'&&S[i].type==='card'&&!!s.dark===!!S[i].dark),'Zwei gleiche Schriftkarten hintereinander: '+s.id));
 for(const s of S) for(const c of s.cuts) if(c.img) assert.ok(ep.media[c.img],s.id+': '+c.img+' ohne Nachweis');
 // Tempo: hoechstens 1,5 s ohne Schnitt, neues Wort oder Hintergrundwechsel (Karten wechseln alle zwei Beats selbst)
 for(const s of S.slice(0,-1)) if(!['card','map','list','flag','route','fall','bruch','lauf','tage','wochen','punkte','drei','datum','tv','dach','gericht','bilanz','gegen','front','strahl','teile','region','tafel','kette','anteil','orbit','flug'].includes(s.type)){const e=[0,...s.cuts.map(c=>c.f),...Object.values(s.cues),...(s.shots||[]).slice(1).map(q=>Math.round(cue(q[1],ep)*b.fps)-s.from),s.frames].sort((x,y)=>x-y);
  e.slice(1).forEach((x,i)=>assert.ok(x-e[i]<=1.5*b.fps,s.id+': '+((x-e[i])/b.fps).toFixed(2)+' s ohne Wechsel'));}
 // Format: Laenge passt zum gewaehlten Format, das Outro ist nie mitgezaehlt. Ab Folge 4 steht ab Bild 1 ein Motiv, und in den ersten zwei Sekunden passiert etwas
 const st=stil(dir);assert.ok(b.duration>=st.vorgabe.von&&b.duration<=st.vorgabe.bis,`${d}: ${b.duration} s passt nicht zu ${st.vorgabe.name}`);
 if(nummer(d)>=4){assert.ok(existsSync(dir+'/stil.json'),'stil.json fehlt: '+d);assert.ok(!['card','datum','tage','wochen','list'].includes(S[0].type),'Einstieg braucht ein Motiv, keine Texttafel: '+d);assert.ok(ep.words[0].t<.6,'Sprache setzt zu spaet ein: '+d);assert.ok(S[0].cuts.some(c=>c.f<=2*b.fps)||S[0].frames<=2*b.fps||['gegen'].includes(S[0].type),'Kein Wechsel in den ersten zwei Sekunden: '+d);}
 // Watchtime 2.0 ab Folge 6: Schlagzeile ab Bild 0, lesbar trotz Ruck, dichter Einstieg, drei Hook-Varianten, spaetestens alle sieben Sekunden ein Fortschritt
 if(nummer(d)>=6){
  assert.ok(st.klar>=5,'stil.json braucht "klar": 5, sonst zerschneidet der Ruck die erste Schlagzeile: '+d);assert.ok((S[0].texts||[]).some(t=>!t.von),'Schlagzeile ab Bild 0 fehlt: '+d);
  const e=[...new Set([0,5*b.fps,...S.flatMap(s=>[s.from,...s.cuts.map(c=>s.from+c.f),...Object.values(s.cues).map(f=>s.from+f)]).filter(f=>f<5*b.fps)])].sort((x,y)=>x-y);e.slice(1).forEach((x,i)=>assert.ok(x-e[i]<=1.5*b.fps,'Einstieg steht zu lange: '+d));
  const D=readFileSync(dir+'/DRAMATURGIE.md','utf8'),hooks=D.split('## Hook-Varianten')[1]?.split('\n## ')[0]??'',z=[...D.matchAll(/^\| ([\d,]+)–([\d,]+) s \|/gm)].map(m=>[m[1],m[2]].map(v=>+v.replace(',','.')));
  assert.ok((hooks.match(/^\|.*\| \d+ \|$/gm)||[]).length>=3&&hooks.includes('(gewählt)'),'Drei bewertete Hook-Varianten fehlen: '+d);
  assert.ok(z.length>=6&&z[0][0]===0&&z.at(-1)[1]>=b.duration-1,'Dramaturgie deckt den Film nicht ab: '+d);z.forEach(([a,c],i)=>{assert.ok(c-a<=7.5,`Abschnitt ${a} bis ${c} s ohne Fortschritt: `+d);if(i) assert.ok(Math.abs(a-z[i-1][1])<.05,'Luecke in der Dramaturgie: '+d);});
 }
 // Hook 3.0 ab Folge 8: erster Satz ist die staerkste Information und nach hoechstens rund 3 s gesagt, der Jahrestag folgt danach und beginnt vor Sekunde 5
 if(nummer(d)>=8){const W=JSON.parse(readFileSync(dir+'/words.json')).sentences,j=W.findIndex(s=>/^Heute vor/.test(s.text));
  if(st.einstieg==='jahrestag'){
   assert.equal(j,0,'Jahrestag im ersten Satz erwartet');
   assert.ok(ep.words.slice(0,5).some(w=>/^Jahren/.test(w.w)&&w.e<=3.1),'Jahrestag zu spät');
   assert.ok(S[0].texts.some(t=>!t.von&&t.lines.some(l=>/\d+ JAHREN/.test(l))),'Zahl ab Bild null einblenden');
  }else{
  assert.ok(j!==0,'Hook 3.0: nicht mit dem Jahrestag beginnen: '+d);assert.ok(W[0].e<=3.1,'Hook 3.0: erster Satz zu lang: '+d);if(j>0) assert.ok(W[j].t<=5,'Hook 3.0: Jahrestag kommt zu spaet: '+d);}}
 for(const m of Object.values(ep.media)) assert.ok(m.urheber&&m.lizenz&&m.datum,'Nachweis unvollstaendig');
 const last=ep.words.at(-1);
 if(b.outroBeats){ // Informationsteil und Outro getrennt: Sprache endet im Informationsteil, das Outro dauert 1,5 bis 2,5 s und kommt obendrauf
  const o=(b.totalFrames-b.durationInFrames)/b.fps,A=JSON.parse(readFileSync('assets/brand/outro/folgt-redline.json')),P=JSON.parse(readFileSync('voices/erzaehler-doku.json'));
  assert.ok(o>=1.5&&o<=2.51,'Outrodauer '+o);assert.ok(last.e<=b.duration,'Sprache muss vor dem Outro enden');
  assert.equal(A.text,'Folgt Redline für mehr!');assert.ok(A.start+A.b-A.a<=o-.1,'Outrosatz passt nicht');assert.ok(JSON.stringify(P).includes(A.voice_id),'Outro muss die Dokumentationsstimme haben');
  assert.ok(!/folg/i.test(ep.words.map(w=>w.w).filter(w=>/^folgt?$/i.test(w)).join(' ')),'Keine Aufforderung zum Folgen im Informationsteil');
 } else {assert.equal(nummer(d),1,'Nur Folge 1 hat kein Markenoutro');assert.ok(!last||last.e<S.at(-1).from/b.fps,'Sprache muss vor dem Schlussbild enden');}
 console.log(d,S.length,'Szenen,',ep.words.length,'Woerter geprueft');
}
// Reihe: eindeutige Folgennummern (geplante Nummern duerfen vorgezogen werden), jede Folge mit Titelbild, Nachweis und Beschreibung
assert.equal(new Set(alle().map(nummer)).size,readdirSync('episodes').length,'Folgennummern muessen eindeutig sein und dem Muster 002-kurzname folgen');
for(const d of alle()){
 const c=JSON.parse(readFileSync(`episodes/${d}/cover.json`)),m=JSON.parse(readFileSync(`episodes/${d}/media.json`));
 if(stil("episodes/"+d).cinematic)checkCover(c,m);
 assert.ok(c.titel.length&&m[c.bild]?.urheber,'cover.json '+d);assert.ok(existsSync(`episodes/${d}/cover.png`),'Titelbild fehlt: '+d);
 // Sicherheitszonen: Titel frei von Aufrufanzeige, Rand und Band
 const T=titelblock(c.titel,nummer(d)),band=c.figur.band??T.band;
 for(const x of c.extra||[]) assert.ok(m[x.bild]?.urheber&&existsSync(`episodes/${d}/media/${x.bild}.cut.webp`),'Cover-Motiv ohne Nachweis: '+x.bild);
 assert.ok(T.unten<=(nummer(d)>=4?1380:1470)&&T.unten<ZONE.anzeige.y-60,'Titel zu tief '+d);
 for(const z of T.zeilen){assert.ok(z.H<=230.01,'Zeile zu hoch '+d);assert.ok(ZONE.links+breite(z.t)*z.q<=ZONE.links+ZONE.breite+1,'Zeile zu breit '+d);}
 assert.ok(bandkante(band,ZONE.links,true)<T.oben,'Band beruehrt den Titel '+d);assert.ok(bandkante(band,1010,false)>474,'Band beruehrt das Logo '+d);
 if(nummer(d)>1){const t=caption('episodes/'+d);assert.equal(readFileSync(`episodes/${d}/caption.txt`,'utf8'),t,'caption.txt weicht ab: npm run caption');assert.deepEqual(pruefe(t).fehler,[],'Beschreibung '+d);
  for(const f of ['QUELLEN.md','MEDIEN.md','DRAMATURGIE.md']) assert.ok(existsSync(`episodes/${d}/${f}`),f+' fehlt: '+d);}
}
assert.equal(waehle('2'),'episodes/002-juliane-koepcke');assert.equal(waehle('episodes/001-letzter-tag/'),'episodes/001-letzter-tag');assert.equal(waehle(),'episodes/'+alle().at(-1));assert.equal(Number(naechste()),Math.max(...alle().map(nummer))+1);
assert.throws(()=>waehle('99'));assert.throws(()=>waehle('../x'));
assert.throws(()=>cue('w:Nirgends',{words:[]}));
assert.ok(!JSON.parse(readFileSync('voices/erzaehler-doku.json')).name.includes('Adam'));
// Drei Formate, Folge 1 bis 3 laufen ohne stil.json weiter wie bisher
assert.deepEqual(Object.values(FORMATE).map(f=>f.sekunden),[30,45,60]);for(const f of Object.values(FORMATE)) assert.ok(Math.abs(f.beats*60/145.02-f.sekunden)<.5,f.name);
for(const n of [1,2,3]){const s=stil(waehle(String(n)));assert.equal(s.format,'doku');assert.equal(s.akzent,null);assert.equal(s.linie,false);assert.equal(titelblock(['A'],n).unten,1470);}
assert.equal(stil(waehle('4')).format,'story');assert.equal(titelblock(['A'],4).unten,1380);
await import('./tests/cinema.mjs');
