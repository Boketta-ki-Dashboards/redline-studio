import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {load} from '../scripts/build-episode.mjs';
import {checkCinema,checkCover} from '../src/doc/cinema-check.mjs';
import {ink,textColor,direct,filmTypes,cinematic,camera,shot} from '../src/doc/cinema.mjs';
import {resolve} from '../src/doc/timeline.mjs';
import {titelblock,bandkante,ZONE} from '../src/doc/cover-layout.mjs';

assert.equal(cinematic(12),false);
assert.equal(cinematic(13),true);
assert.equal(cinematic(100,{cinematic:false}),true);
for(const role of ['name','date','event',undefined])assert.equal(textColor(role),'#EFE6D4');
for(const role of ['number','discovery','place'])assert.equal(textColor(role),'#FFD500');
for(const role of ['conflict','emotion','decision'])assert.equal(textColor(role),'#F51C20');
for(const role of ['place','decision'])assert.equal(textColor(role,true),ink.info);
assert.throws(()=>textColor('red'));
const raw={type:'photo',from:0,img:'key',glitch:true,turn:true,texts:[{color:'rot'}],
 linien:[{unter:[1,2,3]},{d:'M0 0H890'},{d:'M0 0L42 42',purpose:'route'}]};
const first=direct(raw);
assert.equal(first.type,'archive');
assert.equal(first.glitch,false);
assert.equal(first.texts[0].color,ink.info);
assert.deepEqual(first.linien,[raw.linien[2]]);
assert.equal(direct({...raw,from:25,turn:false}).glitch,false);
assert.throws(()=>direct({type:'card'}),/Archivmotiv/);
const cam=[[.28,.6,1.3],[.58,.4,1.1]],scene={cam,frames:101,cuts:[{f:30},{f:75}]};
for(let f=0;f<=100;f++){
 const q=shot(scene,f);
 assert.deepEqual(q,shot(scene,f));
 assert.equal(q.p,shot({...scene,cuts:[]},f).p);
 if(f)assert.ok(Math.abs(q.p-shot(scene,f-1).p)<.016);
}
assert.deepEqual(camera(cam,0),cam[0]);
assert.deepEqual(camera(cam,1),cam[1]);
const base='episodes/012-havel',edit='edits/012-havel';
const json=file=>JSON.parse(readFileSync(file+'.json'));
const original=load(base);
assert.equal(original.stil.cinematic,undefined);
assert.ok(resolve(original)[0].linien[0].unter);
const ep={...original,scenes:json(edit+'/scenes'),karte:json(edit+'/karte'),stil:json(edit+'/stil'),
 media:{...original.media,...json(edit+'/media')}};
const S=resolve(ep),weights=checkCinema(ep,S);
assert.deepEqual(new Set(S.map(s=>s.type)),new Set(filmTypes));
assert.equal(S.at(-1).subject,S[0].subject);
assert.equal(S.at(-1).to,original.beatmap.durationInFrames);
assert.equal(S.filter(s=>s.glitch).length,1);
assert.ok(S.every(s=>!s.linien.length));
assert.ok(S.every(s=>s.klar&&s.ruhig));
assert.throws(()=>checkCinema(ep,S.map(s=>({...s,texts:s.texts.map(t=>({...t,color:ink.detail}))}))),/Cremeweiß/);
for(const s of S){
 for(const key of [s.img,s.right,s.subject].filter(Boolean)){
  assert.ok([base,edit].some(d=>existsSync(d+'/media/'+key+'.jpg')),key);
 }
 if(s.subject)assert.ok(existsSync(base+'/media/'+s.subject+'.cut.webp'));
 const motion=Array.from({length:s.frames},(_,i)=>shot(s,i));
 assert.ok(motion.every((q,i)=>!i||q.p>=motion[i-1].p));
}
const c=json(edit+'/cover'),T=titelblock(c.titel,12);
assert.equal(T.unten,1380);
assert.ok(T.unten<ZONE.anzeige.y-60&&bandkante(T.band,ZONE.links,true)<T.oben&&bandkante(T.band,1010,false)>474);
assert.deepEqual(checkCover(c,ep.media),[ink.detail,ink.info,ink.turn]);
const total=Object.values(weights).reduce((a,b)=>a+b,0);
console.log('Cinema · 8 Typen, 16 Szenen · gewichtete Satzfläche',Object.fromEntries(Object.entries(weights).map(([k,v])=>[k,(100*v/total).toFixed(1)+' %'])));

// Eine zukünftige Nummer ohne Opt-in durch den realen Lader schicken.
// Nur temporäre Testdaten, kein neuer Eintrag im Folgenverzeichnis.
const {mkdtempSync,mkdirSync,symlinkSync,writeFileSync,rmSync}=await import('node:fs');
const {tmpdir}=await import('node:os');
const {join,resolve:absolute}=await import('node:path');
const tmp=mkdtempSync(join(tmpdir(),'redline-profile-'));
try{
 const path=join(tmp,'013-test');
 mkdirSync(path);
 for(const file of ['beatmap.json','words.json','media.json','media'])symlinkSync(absolute(base,file),join(path,file));
 writeFileSync(path+'/stil.json',JSON.stringify({format:'short',klar:5}));
 writeFileSync(path+'/scenes.json',JSON.stringify([{...raw,id:'start',at:'s:0',img:'letna',texts:[{lines:['BEISPIEL'],color:'rot'}]}]));
 const future=load(path);
 assert.equal(future.stil.cinematic,true);
 assert.equal(future.stil.beatLayout,true);
 assert.equal(resolve(future)[0].texts[0].origin,74);
 assert.equal(resolve(future)[0].type,'archive');
 assert.equal(resolve(future)[0].texts[0].color,ink.info);
 checkCinema(future,resolve(future));
}finally{rmSync(tmp,{recursive:true,force:true});}

// Gewichtung der Eins, Phasenvorlauf, Abklingen und kontinuierliches Raster.
const {puls,VOR,PULS}=await import('../src/doc/puls.mjs');
const beats=original.beatmap.frames;
assert.deepEqual(PULS,{karte:.055,titel:.036,foto:.014});
assert.equal(VOR,2);
for(let k=1;k<beats.length;k++){
 const f=beats[k]-2,peak=puls(beats,f);
 assert.deepEqual(peak,{k,e:k%4===0?1.35:1});
 assert.equal(puls(beats,f-1).k,k-1);
 assert.ok(Math.abs(puls(beats,f+8).e-peak.e*Math.exp(-8/4.2))<1e-8);
}
const block={type:'archive',frames:180,shade:'bottom',cues:{next:30,turn:90},texts:[
 {lines:['erste'],bis:'turn'},{lines:['zweite'],role:'number',von:'next',bis:'turn'},
 {lines:['Auflösung'],role:'decision',von:'turn',align:'center',x:700}
]};
const [a,b,c2]=direct(block,true).texts;
assert.equal(a.x,c2.x);
assert.equal(a.y,c2.y);
assert.equal(a.origin,b.origin);
assert.ok(a.y<b.y&&a.size===b.size);
assert.equal(c2.align,'left');
assert.deepEqual(c2.lines,['AUFLÖSUNG']);
assert.throws(()=>direct({...block,texts:[{lines:['A'],role:'number'},{lines:['B'],role:'decision'}]},true),/Akzent/);
assert.throws(()=>direct({...block,texts:[{lines:['A','B','C','D']}]},true),/drei/);
assert.throws(()=>direct({...block,texts:block.texts.slice().reverse()},true),/Leserichtung/);

const anniversary=direct({...block,texts:[{lines:['HEUTE VOR']},{lines:['35 Jahren'],accent:'35',role:'number'}]},true);
assert.equal(anniversary.texts[1].color,ink.detail);
assert.equal(anniversary.texts[1].accent,'35');
assert.throws(()=>direct({...block,texts:[{lines:['35 JAHREN'],accent:'25'}]},true),/Akzent/);
assert.throws(()=>direct({...block,texts:[{lines:['A']},{lines:['B'],von:'next',bis:'turn'}]},true),/gemeinsam/);
