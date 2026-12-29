// Schreibt ZEITLEISTE.md, SPRECHERTEXT.md und untertitel.srt aus den fertigen Daten: node scripts/zeitleiste.mjs [folge]
import {readFileSync,writeFileSync} from 'node:fs';
import {load} from './build-episode.mjs';
import {resolve} from '../src/doc/timeline.mjs';
import {nummer,waehle} from './folgen.mjs';
const d=waehle(process.argv[2]),ep=load(d),S=resolve(ep),b=ep.beatmap,W=JSON.parse(readFileSync(d+'/words.json','utf8')).sentences,N=JSON.parse(readFileSync(d+'/narration/narration.json','utf8')).sentences,k=(x,n=2)=>x.toFixed(n).replace('.',',');
if(nummer(d)===1) throw Error('Folge 1 ist veroeffentlicht und bleibt unveraendert');
const outro=(b.totalFrames??b.durationInFrames)-b.durationInFrames;
writeFileSync(d+'/ZEITLEISTE.md',`# Zeitleiste · Folge ${String(nummer(d)).padStart(3,'0')}\n\nInformationsteil ${b.beats} Beats, ${k(b.duration)} s, ${b.durationInFrames} Frames. Markenoutro ${b.fixedDuration?outro+" Frames":(b.outroBeats||0)+" Beats"}, ${k(outro/b.fps)} s. Gesamt ${k((b.totalFrames??b.durationInFrames)/b.fps)} s bei ${b.fps} fps, ${k(b.bpm)} BPM.\n\n| Start | Beat | Dauer | Typ | Szene |\n|---|---|---|---|---|\n${S.map(s=>`| ${k(s.from/b.fps)} s | ${k(s.from/b.fps*b.bpm/60,1)} | ${k(s.frames/b.fps)} s | ${s.type} | ${s.id} |`).join('\n')}\n| ${k(b.duration)} s | ${b.beats},0 | ${k(outro/b.fps)} s | outro | Markenoutro |\n`);
const abs=[];N.forEach((s,i)=>{if(s.snap||!i) abs.push([]);abs.at(-1).push(s.text);});const text=N.map(s=>s.text).join(' ');
writeFileSync(d+'/SPRECHERTEXT.md',`# Sprechertext · Folge ${nummer(d)}\n\nStimme: voices/erzaehler-doku.json, natürliches Tempo. ${text.split(/\s+/).length} Wörter.\n\n${abs.map(a=>a.join(' ')).join('\n\n')}\n\n**Markenoutro (festes Asset, eigene Zeit):** Folgt Redline für mehr!\n`);
const z=t=>{const m=Math.round(t*1000);return `00:${String(Math.floor(m/60000)).padStart(2,'0')}:${String(Math.floor(m/1000)%60).padStart(2,'0')},${String(m%1000).padStart(3,'0')}`;};
const L=W.map((s,i)=>[s.t,Math.min(W[i+1]?.t??b.duration,s.t+N[i].b-N[i].a+.35),s.text]);if(outro){const o=JSON.parse(readFileSync('assets/brand/outro/folgt-redline.json','utf8'));L.push([b.duration+o.start,b.duration+o.start+o.b-o.a,o.text]);}
writeFileSync(d+'/untertitel.srt',L.map(([a,e,t],i)=>`${i+1}\n${z(a)} --> ${z(e)}\n${t}\n`).join('\n'));console.log(d,S.length,'Szenen,',L.length,'Untertitel');
