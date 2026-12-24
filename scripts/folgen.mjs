// Eine Stelle, die bestimmt, welche Folge gemeint ist. Alle Skripte und der Workflow benutzen sie.
// Erlaubt sind: nichts (hoechste vorhandene Nummer), "2", "002", "002-juliane-koepcke" oder "episodes/002-juliane-koepcke".
import {existsSync,readdirSync} from 'node:fs';
import {basename} from 'node:path';
export const alle=()=>readdirSync('episodes').filter(d=>/^\d{3}-[a-z0-9-]+$/.test(d)).sort();
export const nummer=d=>Number(basename(d).slice(0,3));
export function waehle(angabe){
 const L=alle(),a=String(angabe??'').trim().replace(/\/$/,'').replace(/^episodes\//,'');
 if(!L.length) throw Error('Keine Folge unter episodes/');
 const T=!a?[L.at(-1)]:/^\d{1,3}$/.test(a)?L.filter(d=>nummer(d)===Number(a)):L.filter(d=>d===a);
 if(T.length!==1) throw Error(`Folge "${a}" ist ${T.length?'mehrdeutig: '+T.join(', '):'nicht vorhanden. Vorhanden: '+L.join(', ')}`);
 return 'episodes/'+T[0];
}
// naechste freie Nummer, falls der Auftrag keine vorgibt
export const naechste=()=>String(Math.max(0,...alle().map(nummer))+1).padStart(3,'0');
if(process.argv[1]?.endsWith('folgen.mjs')){const d=process.argv[2]==='--naechste'?naechste():waehle(process.argv[2]);console.log(d);}
