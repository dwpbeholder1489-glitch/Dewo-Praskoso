import React from 'react';
import {jalur,u,c01,mix,acak,denyut} from '../mesin/waktu';
import {CameraRig,CAM0,Cam,Bidang} from '../mesin/Kamera';
import {buatGerak,bicara,kedip,Pemain} from '../mesin/Pemain';
import {C,Lantai,Dinding,Jendela,Barang,Suasana,Jenis,Tanaman,Roda,rantai,BalokKata,Kartu,Debu} from '../mesin/Benda';
/** 54-66: kasir-stok-kas-laba bertaut, laba naik, barang terlaris. */
const LT=1560,XB=1990,XP=3500;
const cam=jalur<Cam>({...CAM0,x:540,y:-300,zoom:1.0},[[54,.55,{y:960,ry:-8},'power3.out'],[54.6,.9,{ry:-2},'sine.inOut'],[55.4,.5,{ry:7,zoom:1.08,y:1010},'power3.inOut'],[56.4,.5,{ry:-6,zoom:1.0,y:980},'power3.inOut'],[56.95,.05,{gc:10},'none'],[57,.3,{gc:0},'none'],[57.4,.5,{ry:6,zoom:1.05},'power3.inOut'],[58.7,.6,{x:XB-120,ry:12,zoom:1.05,y:1040},'power3.inOut'],[59.4,.6,{ry:4},'sine.inOut'],[60,2.5,{x:XB+60,y:960,zoom:.98,ry:-5},'sine.inOut'],[62.55,.5,{x:XP-55,ry:-10,y:965,zoom:.92},'power3.inOut'],[63.15,.6,{ry:-4},'sine.inOut'],[64.0,.5,{ry:6},'power3.inOut'],[64.5,.04,{gc:14},'none'],[64.55,.35,{gc:0},'none'],[64.6,.9,{zoom:.97,ry:1},'sine.inOut'],[65.6,.45,{zoom:1.5,ry:-12,x:XP+700},'power3.in']]);
const RD=rantai(300,770,9,0,[[8,24],[7,128],[10,18]]),AR=[54.5,55,55.5,57],NM=['kasir','stok','kas','laba'],WR=[[C.zamrud,C.hutan],[C.biru,C.biruT],[C.bata,C.bataT],[C.kuning,C.kuningT]];
const gA=buatGerak([{g:'diam',a:53,b:54.4,x:255,y:LT,tg:'santai'},{g:'diam',a:54.4,b:57,x:255,y:LT,hadap:.4,tg:(b:number)=>{const q=b*6.28;return[-126,36,-112,92,126+Math.cos(q)*14,-6+Math.sin(q)*20,132+Math.cos(q)*34,-60+Math.sin(q)*34]}},{g:'joget',a:57,b:59.6,x:255,y:LT,bt:.5}],t=>({kedip:kedip(t),lx:.7,ly:-.7,mata:t>57&&t<57.7?'senang':'biasa',mulut:t>57?'lebar':'senyum',...(bicara(t)||{})}));
const TB=[130,215,300,400,500,620],BX=(i:number)=>XB-395+i*158,TA=59.5;
const gB=buatGerak([{g:'diam',a:58.4,b:60,x:BX(0),y:LT-TB[0],hadap:.4,tg:'pinggang'},...[0,1,2,3,4].map(i=>({g:'lompat',a:60+i*.5,b:60.5+i*.5,x:BX(i),x2:BX(i+1),y:LT-TB[i],y2:LT-TB[i+1],h:90,siap:.06})),{g:'diam',a:62.5,b:63.4,x:BX(5),y:LT-TB[5],tg:'angkat'}],t=>({kedip:kedip(t),lx:.6,ly:-.6,mata:t>62.4?'senang':'biasa',mulut:'lebar',...(bicara(t)||{})}));
const gC=buatGerak([{g:'diam',a:62.4,b:63.4,x:XP-345,y:LT,hadap:.4,tg:'santai'},{g:'diam',a:63.4,b:64.5,x:XP-345,y:LT,hadap:.5,tg:[-126,40,-106,96,150,-10,150,-90]},{g:'joget',a:64.5,b:66.4,x:XP-345,y:LT,bt:.5}],t=>({kedip:kedip(t),lx:.8,ly:-.6,mata:t>64.5&&t<65.2?'senang':'biasa',mulut:'lebar',...(bicara(t)||{})}));
const PD:[number,number,Jenis,string,string,number,number][]=[[-150,270,'minyak',C.biru,C.biruT,64,2],[90,400,'beras',C.kuning,C.kuningT,64.5,1],[330,180,'gula',C.bata,C.bataT,63.5,3]];
export const Uang:React.FC<{t:number}>=({t})=>{const jl=(i:number)=>{let s=0;const a=AR[i]+.1;s=Math.max(0,t-Math.max(a,55.1));return s};const put=Math.max(0,t-55.05)*52+(t>57?(t-57)*40:0);const LB=u(t,60,2.3,'sine.inOut')*7.4;
  return <div style={{position:'absolute',inset:0,background:'#D8F5E3'}}><CameraRig cam={cam} t={t} id="a5">
   <Dinding y={LT} bg="linear-gradient(180deg,#A9E6C4,#D3F6E0 60%,#F0FCEC)" kaki="linear-gradient(180deg,#2FA36B,#1F8A56)"/><Lantai y={LT} a="#BCE7CB" b="#E2F7E3"/>
   {[960,2560].map(x=><Jendela key={x} x={x} y={330} w={460} h={640} t={t}/>)}<Tanaman x={1290} y={LT} z={-520} t={t} s={2}/><Tanaman x={2790} y={LT} z={-520} t={t} s={2}/>
   {RD.map((r,i)=>{const p=u(t,AR[i]-.05,.4,'back.out(1.7)');const ar=i%2?-1:1;return p>0?<Roda key={i} x={r.x} y={r.y} z={-60+(i%2)*0} n={r.n} a={r.a+ar*put*9/r.n+(1-p)*-120} c={WR[i][0]} c2={WR[i][1]} s={p*(1+(i===3?.03*denyut(t):0))} k={NM[i]} warna={i===3?C.tinta:'#fff'}/>:null})}
   {/* tiap penjualan mengalir: satu butir cahaya melewati semua roda */}
   {t>57&&[0,.33,.66].map(q=>{const k=((t-57)*.7+q)%1*3,i=Math.min(2,Math.floor(k)),f=k-i,a=RD[i],b=RD[i+1];return <Bidang key={q} x={mix(a.x,b.x,f)-15} y={mix(a.y,b.y,f)-85-Math.sin(f*3.14)*30} z={40} w={30} h={30} s={{borderRadius:30,background:'#FFFBE0',boxShadow:'0 0 24px 10px rgba(255,235,150,.9)'}}/>})}
   {t<59.4&&<Pemain g={gA} t={t} z={150} s={1.02}/>}
   {/* tangga laba */}
   {t>58&&t<63.3&&<>{TB.map((h,i)=>{const p=i?u(t,TA+i*.25-.25,.42,'back.out(1.3)'):1;return p>0?<BalokKata key={i} x={BX(i)} y={LT} z={40} w={142} h={Math.max(2,h*p)} d={170} c={i===5?C.kuning:`hsl(${152-i*2} ${50+i*3}% ${56-i*6}%)`} c2={i===5?C.kuningT:C.hutan} k="" f={10}/>:null})}
    <Kartu x={XB-225} y={690} z={-120} w={620} h={270} t={`scale(${u(t,59.7,.4,'back.out(1.5)')}) rotateZ(-2deg)`} s={{padding:'44px 48px'}}><div style={{font:'600 40px/1 In',color:C.abu}}>Laba bulan ini</div><div style={{font:'800 100px/1 In',letterSpacing:-3.5,marginTop:24,color:C.hijau}}>Rp{LB.toFixed(1).replace('.',',')} jt</div></Kartu>
    <Pemain g={gB} t={t} z={-40} s={1} bayang={.5}/></>}
   {/* podium */}
   {t>62.4&&<>{PD.map(([x,h,j,c,c2,a,n],i)=>{const p=u(t,a-1.0,.4,'back.out(1.3)'),q=u(t,a-.24,.24,'power2.in'),e=t>a?Math.exp(-(t-a)*8)*Math.sin((t-a)*28)*5:0;return <React.Fragment key={i}>{p>0&&<BalokKata x={XP+x} y={LT} z={0} w={232} h={Math.max(2,h*p)} d={220} c={c} c2={c2} k={p>.6?n:''} f={130} warna={n===1?C.tinta:'#fff'}/>}{q>0&&<Barang j={j} x={XP+x} y={mix(100,LT-h,q)} z={-80} s={2.05} r={e}/>}</React.Fragment>})}
     {t>64.5&&Array.from({length:46},(_,i)=>{const q=t-64.5-acak(i+2)*.12,a=-Math.PI*acak(i),v=500+acak(i+20)*900;if(q<0)return null;return <Bidang key={i} x={XP+90+Math.cos(a)*q*v*.8} y={900+Math.sin(a)*q*v+q*q*900} z={-140+acak(i+7)*300} w={18} h={30} t={`rotate(${i*40+q*400}deg) rotateX(${q*600+i*50}deg)`} s={{borderRadius:5,background:[C.zamrud,C.kuning,C.bata,C.biru][i%4]}}/>})}
     <Pemain g={gC} t={t} z={170} s={.98}/></>}
   <Debu t={t} x={-200} w={4300} y={200} h={1100} z={-200} n={22}/>
  </CameraRig><Suasana/></div>};
