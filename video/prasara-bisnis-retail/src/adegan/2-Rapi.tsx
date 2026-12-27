import React from 'react';
import {jalur,u,c01,mix,acak} from '../mesin/waktu';
import {CameraRig,CAM0,Cam,Bidang,G3} from '../mesin/Kamera';
import {buatGerak,bicara,kedip,Pemain} from '../mesin/Pemain';
import {C,Lantai,Dinding,Jendela,Lampu,Lembar,Rak,Label,Barang,Suasana,Jenis,Tanaman,Ponsel,Debu,Logo} from '../mesin/Benda';
/** 24-32: lampu menyala, maskot memperkenalkan diri, nota tersedot ke satu ponsel, rak terisi sendiri. */
const LT=1560,HP=[822,1168],S=1.5;
const cam=jalur<Cam>({...CAM0,x:540,y:1200,zoom:1.9,rz:-6},[[24,1.0,{y:985,zoom:1.12,rz:0,ry:-7},'power3.out'],[25,1.1,{ry:3},'sine.inOut'],[26.05,.5,{zoom:1.25,y:1060,ry:7},'power3.inOut'],[26.6,.8,{ry:3},'sine.inOut'],[27.25,.5,{zoom:.98,y:930,ry:-9,x:560},'power3.inOut'],[27.8,1.1,{ry:-3},'sine.inOut'],[28.9,.55,{ry:7,zoom:1.04,x:590},'power3.inOut'],[29.5,.9,{ry:3},'sine.inOut'],[30.45,1.12,{x:HP[0],y:HP[1]-190,zoom:6.4,ry:0},'power3.in']]);
const g=buatGerak([{g:'jalur',a:23.8,b:24.6,f:(k:number)=>[360,1040,0,0,-.1],tg:'angkat'},{g:'diam',a:24.6,b:27.4,x:360,y:1040,tg:'lambai'},{g:'diam',a:27.4,b:32.2,x:360,y:1040,hadap:.35,tg:[-160,60,-100,98,118,-4,162,-50]}].map(k=>({...k,x:360,y:LT})).map(k=>k.g==='jalur'?{...k,f:(q:number)=>{const h=Math.sin(Math.PI*Math.min(1,q*1.1));return[360,LT-h*210,(1-q)*-14,0,q>.92?.16:-.08*h]}}:k),
 t=>({kedip:kedip(t),lx:t>27.4?.8:0,ly:t>27.4?-.4:0,mata:t<24.9||(t>26.9&&t<27.4)||t>30.2?'senang':'biasa',mulut:t>30?'lebar':'senyum',...(bicara(t)||{})}),[24.5]);
const ISI:Jenis[][]=[['beras','minyak','gula','kopi'],['mi','sabun','telur','kaleng'],['kaleng','beras','minyak','mi']];
const ST=['12','24','18','30','40','15','9','22','16','8','20','36'],PAP=[920,1180,1440],SX=[-345,-115,115,345];
export const Rapi:React.FC<{t:number}>=({t})=>{const pl=u(t,29,.5,'bounce.out');
  return <div style={{position:'absolute',inset:0,background:'#CFF3DF'}}><CameraRig cam={cam} t={t} id="a2">
   <Dinding y={LT} bg="linear-gradient(180deg,#B9ECCF,#DDF8E8 60%,#F1FCEB)" kaki="linear-gradient(180deg,#5CC08A,#3FA873)"/><Lantai y={LT} a="#BFE7CC" b="#E4F7E4"/>
   <Jendela x={-620} y={330} w={440} h={640} t={t}/><Jendela x={1280} y={330} w={440} h={640} t={t}/>
   <Lampu x={150} y={-140} z={-300} t={t} nyala={.35}/><Lampu x={960} y={-140} z={-300} t={t} nyala={.35}/><Tanaman x={-250} y={LT} z={-420} t={t} s={1.8}/><Tanaman x={1330} y={LT} z={-420} t={t} s={1.8}/>
   <Rak x={540} w={960} atas={690} lt={LT} z={-460} papan={PAP}/>
   {pl>0&&<Bidang x={250} y={mix(-600,536,pl)} z={-440} w={580} h={124} t={`rotateZ(${Math.sin((t-29)*9)*3*Math.exp(-(t-29)*2.4)}deg)`} o="50% 0" s={{background:C.hutan,borderRadius:26,boxShadow:'inset 0 0 0 8px #F7C04A,0 16px 24px rgba(4,60,42,.3)',color:'#fff',font:'800 52px/120px In',letterSpacing:-2,textAlign:'center'}}>Toko Sumber Rejeki</Bidang>}
   {ISI.map((b,r)=>b.map((j,i)=>{const n=r*4+i,a=27.5+((n*5)%12)*.25,p=u(t,a-.12,.36,'back.out(1.4)'),x=540+SX[i],y=PAP[r];return <React.Fragment key={n}><Barang j={j} x={mix(540+(acak(n)-.5)*1500,x,p)} y={mix(LT-20,y,p)-Math.sin(p*3.14)*260} z={mix(-300,-530,p)} s={1.42} r={mix((acak(n+7)-.5)*200,0,p)}/><Label x={x} y={y-12} z={-452} k={ST[n]} s={u(t,a+.18,.25,'back.out(2.4)')}/></React.Fragment>}))}
   {/* nota: meledak ke luar, lalu tersedot ke ponsel */}
   {Array.from({length:40},(_,i)=>{const a=acak(i)*6.283,q=t-24,s=28+i*.055,p=u(t,s,.75,'power2.in');if(p>=1)return null;const R=180+u(t,24,1.1,'expo.out')*(330+acak(i+5)*520),w=a+q*.5;const x0=540+Math.cos(w)*R,y0=960+Math.sin(w)*R*1.25+Math.sin(t*2+i)*16,z0=-120+acak(i+11)*340;const sp=(1-p)*p*4;return <Lembar key={i} x={mix(x0,HP[0],p)+Math.sin(p*7)*90*sp} y={mix(y0,HP[1]-190,p)-sp*110} z={mix(z0,170,p)} w={mix(150,26,p)} r={i*37+q*50+p*400} t={`rotateY(${Math.sin(t*1.5+i)*40}deg)`} n={4}/>})}
   <Pemain g={{gambar:(q:number)=>g.gambar(q)}} t={t} z={120} s={S}/>
   {t>27.3&&(()=>{const k=u(t,27.35,.35,'back.out(1.8)'),d=t>28.4&&t<30.9?Math.sin(t*50)*2:0;return <G3 t={`translate3d(${HP[0]+d}px,${HP[1]}px,170px) scale(${k*.5*(1+(d?.03*Math.sin(t*25):0))}) rotateZ(${mix(8,0,u(t,30.4,.8))}deg)`}><Ponsel w={400} h={740} layar={C.hutan}><div style={{position:'absolute',left:115,top:255}}><Logo s={170} c={['#3DD68C','#D6FBE6','#22A86A']}/></div></Ponsel></G3>})()}
   <Debu t={t} x={-200} w={1500} y={200} h={1200} z={-100}/>
  </CameraRig><Suasana/>{t<24.5&&<div style={{position:'absolute',inset:0,background:'#FFFBEA',opacity:1-u(t,24,.5)}}/>}{t>31.6&&<div style={{position:'absolute',inset:0,background:C.hutan,opacity:u(t,31.6,.35)}}/>}</div>};
