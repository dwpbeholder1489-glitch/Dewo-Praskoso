import React from 'react';
import {UCAP,c01,u} from './waktu';
import {C} from './Benda';
import naskah from '../../naskah.json';
/** Teks di atas layar: kata jatuh satu-satu tepat di ketukan, di atas label kertas. */
export const Teks:React.FC<{t:number}>=({t})=><>{UCAP.map((q,n)=>{if(t<q.t-.05||t>q.k+.2)return null;const j=q.jeda??naskah.ketuk_kata;let i0=0;const out=u(t,q.k,.12,'power1.in'),ay=Math.sin((t-q.t)*1.7+n)*.8,pt=n%2?1.4:-1.8;
  return <div key={n} style={{position:'absolute',left:0,top:190,width:1080,textAlign:'center',transform:`perspective(1400px) rotate(${pt+ay}deg) rotateY(${ay*3}deg) translateY(${-out*150}px) scale(${1-out*.15})`,opacity:1-out}}>
    {q.baris.map(([s,z,sorot],b)=>{const w=s.split(' '),i=i0;i0+=w.length;const tot=s.length;let lewat=0;const mulai=q.t+i*j;let lebar=0;w.forEach((k,x)=>{const m=u(t,mulai+x*j-.06,.2,'power3.out');lebar+=(k.length+(x?1:0))*m});const p=lebar/tot;if(p<=0)return <div key={b} style={{height:z*1.24}}/>;
      return <div key={b} style={{display:'table',margin:'0 auto',marginTop:b?-z*.05:0,background:sorot?C.hijau:C.putih,color:sorot?'#fff':C.tinta,padding:'.12em .34em .14em',borderRadius:z*.2,font:`800 ${z}px/1 In`,letterSpacing:-z*.04,whiteSpace:'nowrap',boxShadow:'0 16px 28px rgba(4,40,28,.28)',clipPath:p<.999?`inset(-30% ${(1-p)*92}% -40% -10%)`:undefined}}>
        {w.map((k,x)=>{const a=mulai+x*j,m=u(t,a-.06,.32,'back.out(2)');lewat+=k.length;return <span key={x} style={{display:'inline-block',marginRight:x<w.length-1?z*.24:0,opacity:c01((t-a+.07)/.07),transform:`translateY(${(1-m)*z*.7}px) rotate(${(1-m)*(x%2?12:-12)}deg)`}}>{k}</span>})}</div>})}</div>})}</>;
/** keterangan jujur untuk angka contoh */
export const Ket:React.FC<{t:number;a:number;b:number;s:string;x?:number}>=({t,a,b,s,x=64})=>{const k=c01((t-a)/.3)*(1-c01((t-b)/.2));return k>0?<div style={{position:'absolute',left:x,top:1590,padding:'9px 20px 11px',borderRadius:30,background:'rgba(6,40,30,.62)',color:'#E9FFF3',font:'600 30px/1 In',opacity:k}}>{s}</div>:null};
