import naskah from '../../naskah.json';
import gsap from 'gsap';
export const FPS=30, DUR=naskah.durasi*FPS, B=60/naskah.bpm;
export type Ucap={t:number;k:number;baris:[string,number,number?][];jeda?:number};
export const UCAP=naskah.ucap as unknown as Ucap[];
/** semua kata + waktu munculnya; tiap kata jatuh di pecahan ketukan */
export const KATA=UCAP.flatMap(q=>q.baris.flatMap(b=>b[0].split(' ')).map((w,i)=>({a:q.t+i*(q.jeda??naskah.ketuk_kata),d:Math.min(q.jeda??naskah.ketuk_kata,.3)+.04,w})));
export type Langkah<T>=[number,number,Partial<T>,string?];
/** GSAP timeline yang di-seek dari frame: tidak memakai jam sendiri. */
export function jalur<T extends Record<string,number>>(awal:T,langkah:Langkah<T>[]){
  const o={...awal},tl=gsap.timeline({paused:true});
  langkah.forEach(([t,d,p,e])=>tl.to(o,{...p,duration:Math.max(d,.001),ease:e||'power3.inOut'},t));
  tl.progress(1).progress(0);let last=-1;
  return (t:number):T=>{t=Math.max(0,t);if(t!==last){if(t<last)tl.seek(0,true);tl.seek(t,true);last=t}return {...o}};
}
export const c01=(x:number)=>Math.max(0,Math.min(1,x));
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
/** 0..1 dari detik a selama d dengan ease */
export const u=(t:number,a:number,d:number,e='power3.out')=>gsap.parseEase(e)(c01((t-a)/d));
export const acak=(i:number)=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
/** denyut kecil di tiap ketukan */
export const denyut=(t:number,k=6)=>Math.exp(-((t%B)/B)*k);
export const rp=(n:number)=>'Rp'+Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'.');
