// TikTok-Beschreibung. Quelle ist immer VEROEFFENTLICHUNG.md, caption.txt wird daraus erzeugt: node scripts/caption.mjs [folge]
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {nummer,waehle} from './folgen.mjs';
export const REGEL={min:1500,max:1900,hashtags:5,emojis:15};
export function caption(dir){
 const s=readFileSync(`${dir}/VEROEFFENTLICHUNG.md`,'utf8'),m=/\*\*Beschreibung für TikTok:\*\*\s*\n([\s\S]*?)(?:\n---|$)/.exec(s);
 if(!m) throw Error(dir+': Abschnitt "Beschreibung für TikTok" fehlt');
 return m[1].trim()+'\n';
}
export function pruefe(t){
 const x=t.trim(),r={zeichen:[...x].length,hashtags:(x.match(/#[\p{L}\p{N}_]+/gu)||[]).length,emojis:(x.match(/\p{Extended_Pictographic}/gu)||[]).length,frage:/\?/.test(x),ki:/KI-/.test(x),musik:/Musik/.test(x)};
 r.fehler=[r.zeichen<REGEL.min||r.zeichen>REGEL.max?`${r.zeichen} Zeichen statt ${REGEL.min} bis ${REGEL.max}`:0,r.hashtags!==REGEL.hashtags?r.hashtags+' Hashtags statt 5':0,r.emojis<REGEL.emojis?'zu wenige Emojis':0,!r.frage?'Frage fehlt':0,!r.ki?'Hinweis auf KI-Stimme fehlt':0,!r.musik?'Musikangabe fehlt':0].filter(Boolean);
 return r;
}
if(process.argv[1]?.endsWith('caption.mjs')){const d=waehle(process.argv[2]),t=caption(d),r=pruefe(t);if(nummer(d)>1||existsSync(d+'/caption.txt')) writeFileSync(d+'/caption.txt',t);console.log(d,JSON.stringify(r));if(nummer(d)>1&&r.fehler.length) process.exit(1);}
