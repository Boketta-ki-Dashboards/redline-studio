// Originalkurve der Dokus. Der Tonversatz steckt bereits im Anschnitt der WAV.
// Immer die absolute Bildnummer verwenden, auch unmittelbar nach einem Schnitt.
export const PULS={karte:.055,titel:.036,foto:.014};
export const VOR=2,SPITZE=1.35;
export function puls(frames,frame,masse=1){
 let k=0;
 while(k+1<frames.length&&frames[k+1]-VOR<=frame) k++;
 return {k,e:Math.exp(-(frame-frames[k]+VOR)/4.2)*(k%4===0?SPITZE:1)*masse};
}
