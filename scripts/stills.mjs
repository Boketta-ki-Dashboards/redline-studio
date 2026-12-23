// Einzelbilder und Kontaktbogen ohne Videorender: node scripts/stills.mjs <bundle|src/index.jsx> <ausgabeordner> [frame,frame,...|szene:0.5,...]
import {openBrowser,renderStill,selectComposition} from '@remotion/renderer';
import {mkdirSync} from 'node:fs';
import {resolve} from '../src/doc/timeline.mjs';
import {readFileSync} from 'node:fs';
const [,,serveUrl,out,list]=process.argv,ep=JSON.parse(readFileSync('src/doc/current.json','utf8')),S=resolve(ep);
const F=list?list.split(',').map(x=>{const [a,b]=x.split(':');if(b===undefined) return [Number(a),a.padStart(4,'0')];const s=S.find(s=>s.id===a);const f=s.from+Math.min(s.frames-1,Math.round(Number(b)*s.frames));return [f,String(f).padStart(4,'0')+'-'+a];}):S.flatMap(s=>[.12,.55,.93].map(p=>{const f=s.from+Math.floor(p*s.frames);return [f,String(f).padStart(4,'0')+'-'+s.id];}));
mkdirSync(out,{recursive:true});
const browserExecutable=process.env.REMOTION_BROWSER||null,n=Number(process.env.JOBS||3);
const puppeteerInstance=await openBrowser('chrome',{browserExecutable}),composition=await selectComposition({serveUrl,id:'Doku',browserExecutable,puppeteerInstance});
let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<F.length){const [frame,name]=F[i++];await renderStill({serveUrl,composition,frame,output:`${out}/${name}.jpg`,imageFormat:'jpeg',jpegQuality:85,scale:Number(process.env.SCALE||.5),browserExecutable,puppeteerInstance});}}));
await puppeteerInstance.close({silent:true});console.log(F.length,'Bilder');
