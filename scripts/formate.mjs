// Erzaehlformat und Stil einer Folge. Eine Stelle fuer Film, Tests und Zeitleiste.
import {existsSync,readFileSync} from 'node:fs';
import {cinematic} from '../src/doc/cinema.mjs';
import {nummer} from './folgen.mjs';
const K=JSON.parse(readFileSync('config/formate.json','utf8'));
export const FORMATE=K.formate;
export function stil(dir){
 const p=`${dir}/stil.json`,s={format:K.standard,akzent:null,linie:false,...(existsSync(p)?JSON.parse(readFileSync(p,'utf8')):{})};
 if(!K.formate[s.format]) throw Error(`${dir}: unbekanntes Format ${s.format}, erlaubt sind ${Object.keys(K.formate).join(', ')}`);
 if(s.akzent&&!/^#[0-9a-f]{6}$/i.test(s.akzent)) throw Error(dir+': akzent muss eine Farbe wie #FFD600 sein');
 return {...s,cinematic:cinematic(nummer(dir),s),vorgabe:K.formate[s.format]};
}
