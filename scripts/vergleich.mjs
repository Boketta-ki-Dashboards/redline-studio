// Getrennter Arbeitsordner: Auch current.json, Kontrollbilder und Ton gehören zur Kopie.
import {copyFileSync,cpSync,existsSync,mkdirSync,readFileSync,symlinkSync,writeFileSync} from 'node:fs';
import {basename,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import {alle,nummer,waehle} from './folgen.mjs';
const dir=waehle(process.argv[2]),name=basename(dir),edit='edits/'+name;
if(!existsSync(edit+'/scenes.json'))throw Error('Kein Vergleichsschnitt für '+name);
const cwd=resolve('out/vergleich',name);
mkdirSync(cwd,{recursive:true});
for(const k of ['node_modules','assets','config','voices']){
 if(!existsSync(cwd+'/'+k))symlinkSync(resolve(k),cwd+'/'+k,'dir');
}
for(const k of ['scripts','src','package.json'])cpSync(k,cwd+'/'+k,{recursive:true});
// Nur die Bildregie überlagern. Sprachdateien und Beats stammen immer aus dem Original.
const target=cwd+'/'+dir;
cpSync(dir,target,{recursive:true,filter:f=>!(f===dir+'/cover.png'&&existsSync(target+'/cover.png'))});
for(const k of ['scenes.json','stil.json','cover.json','karte.json','media']){
 if(existsSync(edit+'/'+k))cpSync(edit+'/'+k,target+'/'+k,{recursive:true});
}
for(const other of alle().filter(d=>nummer(d)<nummer(name))){
 const dest=cwd+'/episodes/'+other;
 mkdirSync(dest,{recursive:true});
 copyFileSync('episodes/'+other+'/cover.png',dest+'/cover.png');
}
const media=path=>existsSync(path+'/media.json')?JSON.parse(readFileSync(path+'/media.json')):{};
writeFileSync(cwd+'/'+dir+'/media.json',JSON.stringify({...media(dir),...media(edit)},null,2));
execFileSync(process.execPath,['scripts/folge.mjs',name,...process.argv.slice(3)],{cwd,stdio:'inherit'});
const pkg=cwd+'/out/redline-'+name;
if(existsSync(pkg)){
 execFileSync(process.execPath,['scripts/zeitleiste.mjs',name],{cwd,stdio:'inherit'});
 for(const file of ['MEDIEN.md','media.json','untertitel.srt','ZEITLEISTE.md','SPRECHERTEXT.md'])copyFileSync(target+'/'+file,pkg+'/'+file);
 for(const file of ['vergleich.jpg','kontaktbogen.jpg'])if(existsSync(edit+'/'+file))copyFileSync(edit+'/'+file,pkg+'/'+file);
 if(existsSync(edit+'/README.md')){
  const notes=readFileSync(edit+'/README.md','utf8').replaceAll('../../'+dir+'/MEDIEN.md','MEDIEN.md')
   .replaceAll('../../'+dir+'/','https://github.com/Boketta-ki-Dashboards/redline-studio/tree/codex/produktion-elevenlabs/'+dir+'/');
  writeFileSync(pkg+'/VERGLEICH.md',notes);
 }
 const report=cwd+'/out/kontrolle/'+name+'/pruefung.md';
 if(existsSync(report))copyFileSync(report,pkg+'/pruefung.md');
}
console.log(cwd+'/out');
