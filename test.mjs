import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {at,beatAt} from './src/grid.mjs';
import {cue,resolve} from './src/doc/timeline.mjs';
import {load} from './scripts/build-episode.mjs';
for(let n=0;n<1000;n++){
 assert.equal(beatAt(at(n)),n);
 assert.equal(beatAt(at(n+1)-1),n);
 assert.ok(Math.abs(at(n)-3600*n/145)<=.5);
}
console.log('1000 Beats geprüft');

// Dokumentationsformat: jede Folge muss sich vollstaendig aufloesen lassen
for(const d of readdirSync('episodes')){
 const dir='episodes/'+d,ep=load(dir),b=ep.beatmap,S=resolve(ep);
 b.times.forEach((t,k)=>assert.ok(Math.abs(t-k*60/b.bpm)<1e-4&&Math.abs(b.frames[k]-t*b.fps)<=.51,'Beat '+k));
 assert.ok(Math.abs(b.musicOffset-b.firstBeat-b.startBeat*60/b.bpm)<1e-5,'Offset genau einmal');
 assert.equal(S[0].from,0);assert.equal(S.at(-1).to,b.durationInFrames);
 S.forEach((s,i)=>{if(i) assert.equal(S[i-1].to,s.from);
  for(const k of [s.img,s.left,s.right,...(s.shots||[]).map(q=>q[0])].filter(Boolean)){assert.ok(ep.media[k],s.id+': '+k+' ohne Nachweis');assert.ok(existsSync(`${dir}/media/${k}.jpg`),k);}});
 S.slice(1).forEach((s,i)=>assert.ok(!(s.type==='card'&&S[i].type==='card'),'Zwei Schriftkarten hintereinander: '+s.id));
 for(const m of Object.values(ep.media)) assert.ok(m.urheber&&m.lizenz&&m.datum,'Nachweis unvollstaendig');
 const last=ep.words.at(-1);assert.ok(!last||last.e<S.at(-1).from/b.fps,'Sprache muss vor dem Schlussbild enden');
 console.log(d,S.length,'Szenen,',ep.words.length,'Woerter geprueft');
}
assert.throws(()=>cue('w:Nirgends',{words:[]}));
assert.ok(!JSON.parse(readFileSync('voices/erzaehler-doku.json')).name.includes('Adam'));
