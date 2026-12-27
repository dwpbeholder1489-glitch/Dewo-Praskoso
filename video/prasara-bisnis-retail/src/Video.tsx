import React from 'react';
import {AbsoluteFill,Audio,staticFile,useCurrentFrame,delayRender,continueRender} from 'remotion';
import './gaya.css';
import {Teks,Ket} from './mesin/Teks';
import {Malam} from './adegan/1-Malam';
import {Rapi} from './adegan/2-Rapi';
import {Kasir} from './adegan/3-Kasir';
import {Stok} from './adegan/4-Stok';
import {Uang} from './adegan/5-Uang';
import {Tutup,Penutup} from './adegan/6-Tutup';
export const Video:React.FC<{suara?:boolean}>=({suara})=>{const t=useCurrentFrame()/30;
  const [h]=React.useState(()=>delayRender('font'));React.useEffect(()=>{Promise.all(['800 40px In','600 40px In'].map(f=>document.fonts.load(f))).then(()=>continueRender(h))},[h]);
  return <AbsoluteFill style={{background:'#0A2823',overflow:'hidden'}}>
    {t<24&&<Malam t={t}/>}{t>=24&&t<32&&<Rapi t={t}/>}{t>=32&&t<44&&<Kasir t={t}/>}{t>=44&&t<54&&<Stok t={t}/>}{t>=54&&t<66&&<Uang t={t}/>}{t>=66&&t<72.5&&<Tutup t={t}/>}
    <Teks t={t}/><Ket t={t} a={5} b={11.6} s="Angka simulasi"/><Ket t={t} a={33} b={39.4} s="Ilustrasi harga"/><Ket t={t} a={59.6} b={62.5} s="Angka simulasi"/><Ket t={t} x={560} a={68.1} b={69.8} s="Angka simulasi"/>
    <Penutup t={t}/><div style={{position:'absolute',inset:0,background:`url(${staticFile('tekstur/kertas.jpg')}) center/600px`,mixBlendMode:'multiply',opacity:.12,pointerEvents:'none'}}/>{suara&&<Audio src={staticFile('campur.wav')}/>}</AbsoluteFill>};
