import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const base=new URL('../assets/audio/',import.meta.url);
const dest=new URL('matryoshka-ii.wav',base);
const expected='cbb78669b568ac66fd8e01506b611ab5cc946d664a6263bc94bf0a29d50af7ad';
const check=buf=>createHash('sha256').update(buf).digest('hex')===expected;
if(!existsSync(dest)){
  const wav=Buffer.concat(['00','01'].map(n=>readFileSync(new URL('parts/wav.'+n,base))));
  if(!check(wav)) throw Error('WAV-Teile prüfen. SHA-256 stimmt nicht.');
  writeFileSync(dest,wav,{flag:'wx'});
}
if(!check(readFileSync(dest))) throw Error('Abweichende lokale WAV. Datei wurde nicht überschrieben.');
console.log('Matryoshka II • Original-WAV geprüft');
