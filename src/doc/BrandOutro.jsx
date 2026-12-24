import React from 'react';
import {Img,staticFile,useCurrentFrame} from 'remotion';
import {ease,fill,lin,usePuls} from './look.jsx';
// Markenoutro der Reihe. Haengt immer hinter dem Informationsteil und zaehlt nie zu dessen Laenge.
// Ablauf: rote Linie schiesst durch, das Originallogo klappt an ihr auf, steht ruhig und pulst auf dem Beat mit.
// Gesprochen wird das feste Asset assets/brand/outro/folgt-redline.mp3, gemischt in scripts/narration.py.
export function BrandOutro({frames}){
 const f=useCurrentFrame(),{e}=usePuls(),weg=ease(lin(f,-9,7,0,1)),auf=ease(lin(f,3,17,0,1)),z=1+.05*f/frames+.022*e,aus=lin(f,frames-7,frames-1,1,.86);
 const W=760,H=W*691/754;
 return <div style={{...fill,background:'#000',overflow:'hidden'}}>
 <div style={{...fill,background:'radial-gradient(ellipse 60% 70% at 50% 50%,#2a0507,#000 72%)',opacity:auf}}/>
 <div style={{position:'absolute',left:(1920-W)/2,top:(1080-H)/2,width:W,height:H,transform:`scale(${z})`,opacity:aus}}>
  <div style={{position:'absolute',left:0,top:0,width:W,height:H,clipPath:`inset(${50-50*auf}% 0 ${50-50*auf}% 0)`}}><Img src={staticFile('redline-logo.png')} style={{width:W,height:H}}/></div>
 </div>
 <div style={{position:'absolute',left:0,top:534,width:1920*weg,height:12,background:'#f60f12',opacity:1-auf}}/>
 </div>;
}
