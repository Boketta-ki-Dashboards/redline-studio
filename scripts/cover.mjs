// Titelbild einer Folge samt Kontrollvorschau: npm run cover [-- 2]   (Auswahl siehe scripts/folgen.mjs, ohne Angabe die hoechste Nummer)
// "FOLGE n" kommt immer aus dem Ordnernamen. Steht in cover.json "veroeffentlicht": true, bleibt cover.png unberuehrt und die neue Fassung heisst cover-optimiert.png.
import {bundle} from '@remotion/bundler';
import {renderStill,selectComposition} from '@remotion/renderer';
import {copyFileSync,cpSync,existsSync,mkdirSync,readFileSync} from 'node:fs';
import {basename,resolve} from 'node:path';
import {jpegSize} from './build-episode.mjs';
import {alle,nummer,waehle} from './folgen.mjs';
import {checkCover} from '../src/doc/cinema-check.mjs';
import {stil} from './formate.mjs';
const dir=waehle(process.argv[2]),name=basename(dir),nr=nummer(dir);
const c=JSON.parse(readFileSync(`${dir}/cover.json`,'utf8')),M=JSON.parse(readFileSync(`${dir}/media.json`,'utf8')),m=M[c.bild],st=stil(dir);
if(!m?.urheber||!m.lizenz) throw Error(c.bild+' hat keinen vollstaendigen Nachweis');
const cut=existsSync(`${dir}/media/${c.bild}.cut.webp`),ziel=`${dir}/${c.veroeffentlicht?'cover-optimiert':'cover'}.png`,pruef=`out/kontrolle/${name}`;
mkdirSync(`public/${name}/media`,{recursive:true});mkdirSync(pruef,{recursive:true});cpSync(`${dir}/media`,`public/${name}/media`,{recursive:true});copyFileSync('assets/brand/redline-logo.png','public/redline-logo.png');copyFileSync('assets/textures/grain.png','public/grain.png');
const {w,h}=jpegSize(`${dir}/media/${c.bild}.jpg`);
for(const x of c.extra||[]) if(!M[x.bild]?.urheber||!M[x.bild].lizenz) throw Error(x.bild+' hat keinen vollstaendigen Nachweis');
const zusatz=(c.extra||[]).filter(x=>M[x.bild].lizenz!=='Public domain').map(x=>`${x.name||x.bild}: ${M[x.bild].urheber}, ${M[x.bild].lizenz}, bearbeitet`);
if(st.cinematic)checkCover(c,M);
const bg=c.kulisse&&M[c.kulisse];
if(c.kulisse&&(!bg?.urheber||!bg.lizenz||!existsSync(dir+'/media/'+c.kulisse+'.jpg')))throw Error('Kulisse oder Bildnachweis fehlt');
if(bg)zusatz.push(bg.urheber+', '+bg.lizenz+', bearbeitet');
const cinema=st.cinematic?{cinematic:true,rollen:c.rollen,sternmotiv:c.sternmotiv,gitter:c.gitter,
 ...(bg?{kulisse:name+'/media/'+c.kulisse+'.jpg'}:{})}:{};
const inputProps={nr,...cinema,...(c.extra?{extra:c.extra.map(x=>({...x,bild:`${name}/media/${x.bild}.cut.webp`}))}:{}),...(c.akzent!==undefined&&st.akzent?{akzent:{zeile:c.akzent,farbe:st.akzent}}:{}),titel:c.titel,figur:{...c.figur,hw:h/w},bild:`${name}/media/${c.bild}${cut?'.cut.webp':'.jpg'}`,nachweis:c.nachweis?c.nachweis:m.lizenz==='Public domain'?['Bild gemeinfrei',...zusatz].join('. '):`${c.zusatz?c.zusatz+' ':''}Foto: ${m.urheber}, ${m.lizenz}, bearbeitet`};
const browserExecutable=process.env.REMOTION_BROWSER||null,entryPoint=resolve('src/index.jsx');
const still=async(id,props,output)=>{const serveUrl=await bundle({entryPoint}),composition=await selectComposition({serveUrl,id,inputProps:props,browserExecutable});await renderStill({serveUrl,composition,inputProps:props,output,browserExecutable});};
await still('Cover',inputProps,ziel);
// Vorschau aus dem fertigen Bild, daneben alle frueheren Titelbilder der Reihe (optimierte Fassung, falls vorhanden)
copyFileSync(ziel,`public/${name}/cover.png`);
const reihe=alle().filter(d=>nummer(d)<nr).map(d=>['cover-optimiert.png','cover.png'].map(f=>`episodes/${d}/${f}`).find(existsSync)).filter(Boolean).map((f,i)=>{const z=`${name}/reihe-${i}.png`;copyFileSync(f,'public/'+z);return z;});
await still('CoverKontrolle',{bild:`${name}/cover.png`,name:`Folge ${nr}`,nr,reihe},`${pruef}/cover-vorschau.png`);
console.log(ziel,'Folge',nr,'| Vorschau',`${pruef}/cover-vorschau.png`);
