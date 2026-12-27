import React from 'react';
import {Gerak} from './maskot.js';
import {KATA,c01} from './waktu';
import {Bayang} from './Kamera';
const BUKA:Record<string,[number,number]>={a:[1,18],i:[.35,21],e:[.6,19],u:[.5,9],o:[.8,12]};
/** Mulut mengikuti huruf vokal kata yang sedang tampil. */
export function bicara(t:number){const k=KATA.find(k=>t>=k.a&&t<k.a+k.d);if(!k)return null;const v=k.w.toLowerCase().match(/[aiueo]/g)||['a'];const p=c01((t-k.a)/k.d)*v.length,i=Math.min(v.length-1,Math.floor(p));const [b,w]=BUKA[v[i]];return{mulut:'bicara',buka:b*(.3+.7*Math.sin(Math.PI*c01((p-i)*.9+.05))),lebarMulut:w}}
export const kedip=(t:number)=>{const p=(t*.37)%1,q=(t*.21+.4)%1;return p<.045?Math.sin(Math.PI*p/.045):q<.035?Math.sin(Math.PI*q/.035):0};
export type G={gambar:(t:number)=>{svg:string;x:number;y:number;naik:number}};
export const buatGerak=(kl:any[],muka:(t:number)=>Record<string,unknown>,pukul:number[]=[]):G=>(Gerak as any)(kl,muka,pukul,60);
/** Maskot di ruang 3D, lengkap dengan bayangan. x,y dari gerak; z = kedalaman. */
export const Pemain:React.FC<{g:G;t:number;z?:number;s?:number;bayang?:number;lantai?:number;rim?:string}>=({g,t,z=150,s=1,bayang=1,lantai,rim='rgba(255,255,255,.55)'})=>{const o=g.gambar(t);return <>
  {bayang>0&&<Bayang x={o.x*s} y={(lantai??o.y)} z={z} naik={o.naik} w={250*s} o={.42*bayang}/>}
  <div style={{position:'absolute',left:0,top:0,width:0,height:0,transform:`translate3d(${o.x*s}px,${o.y-3}px,${z}px)`,filter:`drop-shadow(-3px -2px 0 ${rim})`}}>
    <svg style={{position:'absolute',left:0,top:0,width:1,height:1,overflow:'visible'}}><g transform={`scale(${s}) translate(${-o.x} ${-o.y})`} dangerouslySetInnerHTML={{__html:o.svg}}/></svg></div></>};
