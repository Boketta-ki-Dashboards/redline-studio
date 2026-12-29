// Produziert eine Folge komplett. Alle Schritte benutzen dieselbe, einmal ausgewaehlte Folge.
//   npm run folge                hoechste vorhandene Nummer
//   npm run folge -- 2           Folge 002 (auch 002 oder 002-juliane-koepcke)
//   npm run folge -- 2 --nur=cover,paket     nur einzelne Schritte: ton, szenen, film, cover, caption, pruefung, paket
import {spawnSync} from 'node:child_process';
import {copyFileSync,existsSync,mkdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {basename} from 'node:path';
import {nummer,waehle} from './folgen.mjs';
import {caption} from './caption.mjs';
const arg=process.argv.slice(2),dir=waehle(arg.find(a=>!a.startsWith('--'))),name=basename(dir),nur=arg.find(a=>a.startsWith('--nur='))?.slice(6).split(','),film=`out/${name}.mp4`;
const los=(c,...a)=>{const r=spawnSync(c,a,{stdio:'inherit'});if(r.error||r.status) throw Error(`${c} ${a.join(' ')} ist fehlgeschlagen`);};
const browser=process.env.REMOTION_BROWSER?['--browser-executable='+process.env.REMOTION_BROWSER]:[];
const S={
 ton:()=>los('python3','scripts/narration.py',dir),
 szenen:()=>los('node','scripts/build-episode.mjs',dir),
 film:()=>{
  los('node','scripts/build-episode.mjs',dir);
  const bm=JSON.parse(readFileSync(dir+'/beatmap.json','utf8'));
  const target=bm.fixedDuration?`out/${name}-bild.mp4`:film;
  los('npx','remotion','render','src/index.jsx','Doku',target,'--concurrency='+(process.env.JOBS||4),'--crf=17','--color-space=bt709',bm.fixedDuration?'--muted':'--audio-bitrate=320k','--log=error',...browser);
  if(bm.fixedDuration){
   // AAC einmal direkt aus der samplegenauen Mischung kodieren. Kein Audio-Padding aus Teilrendern.
   los('ffmpeg','-v','error','-y','-i',target,'-i',`public/${name}/mix.wav`,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','320k','-t',String(bm.totalDuration),'-movflags','+faststart',film);
   rmSync(target);
  }
 },
 cover:()=>los('node','scripts/cover.mjs',dir),
 caption:()=>los('node','scripts/caption.mjs',dir),
 pruefung:()=>los('python3','scripts/pruefung.py',dir,film),
 paket:()=>{
  const z=`out/redline-${name}`;rmSync(z,{recursive:true,force:true});mkdirSync(z,{recursive:true});
  for(const [von,nach] of [[film,name+'.mp4'],[`${dir}/cover.png`,'cover.png'],[`${dir}/VEROEFFENTLICHUNG.md`,'VEROEFFENTLICHUNG.md'],[`${dir}/QUELLEN.md`,'QUELLEN.md']]){if(!existsSync(von)) throw Error('Fehlt: '+von);copyFileSync(von,`${z}/${nach}`);}
  if(existsSync(dir+'/MEDIEN.md')) copyFileSync(dir+'/MEDIEN.md',z+'/MEDIEN.md');
  if(existsSync(dir+'/untertitel.srt')) copyFileSync(dir+'/untertitel.srt',z+'/untertitel.srt');
  writeFileSync(z+'/caption.txt',caption(dir));mkdirSync(`out/kontrolle/${name}`,{recursive:true});if(existsSync(dir+'/DRAMATURGIE.md')) copyFileSync(dir+'/DRAMATURGIE.md',`out/kontrolle/${name}/DRAMATURGIE.md`);console.log('Paket fertig:',z);
 }};
console.log(`Folge ${nummer(dir)}: ${name}`);
for(const k of Object.keys(S)) if(!nur||nur.includes(k)){console.log('\n==',k);S[k]();}
