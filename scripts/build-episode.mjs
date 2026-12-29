// Fuehrt Beat-Map, Wortzeiten, Szenen und Mediennachweise zu src/doc/current.json zusammen und legt die Medien nach public/.
// node scripts/build-episode.mjs episodes/001-letzter-tag
import {readFileSync,writeFileSync,cpSync,mkdirSync,existsSync} from 'node:fs';
import {basename} from 'node:path';
import {checkCinema} from '../src/doc/cinema-check.mjs';
import {stil} from './formate.mjs';
import {resolve} from '../src/doc/timeline.mjs';
import {nummer,waehle} from './folgen.mjs';
// Bildmasse aus dem JPEG-Kopf
export function jpegSize(p){const b=readFileSync(p);let i=2;while(i<b.length){const m=b[i+1],l=b.readUInt16BE(i+2);if(m>=0xc0&&m<=0xc3) return {h:b.readUInt16BE(i+5),w:b.readUInt16BE(i+7)};i+=2+l;}throw Error('Kein JPEG: '+p);}
export function load(dir){
 const j=n=>JSON.parse(readFileSync(`${dir}/${n}.json`,'utf8'));
 const profile=stil(dir);
 const style=existsSync(dir+'/stil.json')?j('stil'):{};
 if(profile.cinematic)style.cinematic=true;
 if(nummer(dir)>=13)style.beatLayout=true;
 const w=existsSync(`${dir}/words.json`)?j('words'):{words:[],sentences:[]};
 return {name:basename(dir),beatmap:j('beatmap'),words:w.words,sentences:w.sentences,scenes:j('scenes'),...(existsSync(`${dir}/karte.json`)?{karte:j('karte')}:{}),...(Object.keys(style).length?{stil:style}:{}),media:Object.fromEntries(Object.entries(j('media')).map(([k,m])=>[k,{motiv:m.motiv,datum:m.datum,urheber:m.urheber,lizenz:m.lizenz,...jpegSize(`${dir}/media/${k}.jpg`)}]))};
}
if(process.argv[1]?.endsWith('build-episode.mjs')&&process.argv[2]){
 const dir=waehle(process.argv[2]),ep=load(dir),s=resolve(ep);
 if(ep.stil?.cinematic){
  checkCinema(ep,s);
  for(const scene of s)if(scene.subject&&!existsSync(dir+'/media/'+scene.subject+'.cut.webp'))throw Error('Freisteller fehlt: '+scene.subject);
 }
 mkdirSync(`public/${ep.name}/media`,{recursive:true});cpSync(`${dir}/media`,`public/${ep.name}/media`,{recursive:true});
 cpSync('assets/textures/grain.png','public/grain.png');cpSync('assets/brand/redline-logo.png','public/redline-logo.png');
 writeFileSync('src/doc/current.json',JSON.stringify(ep,null,1)+'\n');
 for(const x of s) console.log(String((x.from/60).toFixed(2)).padStart(6),'s  Beat',String((x.from/60*ep.beatmap.bpm/60).toFixed(1)).padStart(5),' ',String((x.frames/60).toFixed(2)).padStart(5),'s ',x.type.padEnd(9),x.id);
}
