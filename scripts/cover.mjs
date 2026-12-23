// Titelbild einer Folge: node scripts/cover.mjs [episodes/<nr>-<name>]
// Ohne Angabe wird die Folge mit der hoechsten Nummer genommen. "FOLGE n" kommt immer aus dem Ordnernamen (001 -> 1).
import {bundle} from '@remotion/bundler';
import {renderStill,selectComposition} from '@remotion/renderer';
import {copyFileSync,cpSync,existsSync,mkdirSync,readFileSync,readdirSync} from 'node:fs';
import {basename,resolve} from 'node:path';
import {jpegSize} from './build-episode.mjs';
const dir=(process.argv[2]||'episodes/'+readdirSync('episodes').filter(d=>/^\d{3}-/.test(d)).sort().at(-1)).replace(/\/$/,''),name=basename(dir),nr=Number(/^(\d{3})-/.exec(name)?.[1]);
if(!nr) throw Error('Ordnername muss mit der Folgennummer beginnen, z. B. 002-titel');
const c=JSON.parse(readFileSync(`${dir}/cover.json`,'utf8')),m=JSON.parse(readFileSync(`${dir}/media.json`,'utf8'))[c.bild];
if(!m?.urheber||!m.lizenz) throw Error(c.bild+' hat keinen vollstaendigen Nachweis');
const cut=existsSync(`${dir}/media/${c.bild}.cut.webp`);
mkdirSync(`public/${name}/media`,{recursive:true});cpSync(`${dir}/media`,`public/${name}/media`,{recursive:true});copyFileSync('assets/brand/redline-logo.png','public/redline-logo.png');copyFileSync('assets/textures/grain.png','public/grain.png');
const {w,h}=jpegSize(`${dir}/media/${c.bild}.jpg`);
const inputProps={nr,titel:c.titel,figur:{...c.figur,hw:h/w},bild:`${name}/media/${c.bild}${cut?'.cut.webp':'.jpg'}`,nachweis:m.lizenz==='Public domain'?'Bild gemeinfrei':`Foto: ${m.urheber}, ${m.lizenz}, bearbeitet`};
const browserExecutable=process.env.REMOTION_BROWSER||null,serveUrl=await bundle({entryPoint:resolve('src/index.jsx')}),composition=await selectComposition({serveUrl,id:'Cover',inputProps,browserExecutable});
await renderStill({serveUrl,composition,inputProps,output:`${dir}/cover.png`,browserExecutable});console.log(`${dir}/cover.png`,'Folge',nr);
