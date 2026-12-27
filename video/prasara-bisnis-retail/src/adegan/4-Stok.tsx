import React from 'react';
import {jalur,u,c01,mix,acak,denyut} from '../mesin/waktu';
import {CameraRig,CAM0,Cam,Bidang,G3} from '../mesin/Kamera';
import {buatGerak,bicara,kedip,Pemain} from '../mesin/Pemain';
import {C,Lantai,Dinding,Jendela,Dus,Barang,Suasana,Jenis,Tanaman,Rak,Label,Kartu,Debu,Lampu} from '../mesin/Benda';
/** 44-54: stok berkurang sendiri, dus dihitung per botol, peringatan menipis. */
const LT=1560,XA=440,XD=1750,XM=3040,PAP=[860,1130,1400],SX=[-245,0,245];
const cam=jalur<Cam>({...CAM0,x:-500,y:960,zoom:1.02,ry:16},[[44,.5,{x:590,ry:-6,zoom:.93},'power3.out'],[44.6,.8,{ry:-2},'sine.inOut'],[45.4,.5,{x:575,y:1010,zoom:1.0,ry:7},'power3.inOut'],[46,1.0,{ry:4},'sine.inOut'],[46.9,.5,{ry:-5,zoom:.94,y:980,x:590},'power3.inOut'],[47.55,.55,{x:XD,ry:11,zoom:1.12,y:1010},'power3.inOut'],[48.2,.5,{ry:5},'sine.inOut'],[48.75,.5,{zoom:.97,y:930,ry:-6},'power3.inOut'],[49.3,1.0,{ry:2},'sine.inOut'],[50.3,.5,{ry:7,zoom:1.03},'power3.inOut'],[51.1,.5,{x:XM+85,ry:-10,zoom:.93,y:960},'power3.inOut'],[51.7,.6,{ry:-5},'sine.inOut'],[52.3,.5,{ry:3,zoom:.93,y:975},'power3.inOut'],[52.9,.7,{ry:2},'sine.inOut'],[53.5,.55,{y:-700,zoom:1.0,ry:0},'power3.in']]);
const JL=[44.5,45,45.5,46,46.5,47];
const gA=buatGerak([{g:'diam',a:43,b:44.4,x:885,y:LT,tg:'santai'},{g:'diam',a:44.4,b:48.4,x:885,y:LT,hadap:-.55,tg:(b:number)=>b%1<.5?[-150,-10,-176,-60,130,40,110,90]:[-140,10,-170,-20,130,40,110,90]}],t=>({kedip:kedip(t),lx:-.9,ly:-.2,...(bicara(t)||{})}));
const gB=buatGerak([{g:'lari',a:47.2,b:48,x:1100,x2:2085,y:LT,n:6},{g:'diam',a:48,b:48.9,x:2085,y:LT,hadap:-.5,tg:'pinggang'},{g:'lompat',a:48.9,b:49.5,x:2085,x2:2085,y:LT,y2:LT,h:110,siap:.12},{g:'joget',a:49.5,b:51.8,x:2085,y:LT,bt:.5}],t=>({kedip:kedip(t),lx:-.7,ly:t>49?-.8:0,mata:t>49.6&&t<50.2?'senang':'biasa',mulut:t>49.4?'lebar':'senyum',...(bicara(t)||{})}));
const LON=(t:number)=>Math.sin(t*22)*26*c01((t-51.7)*4);
const gC=buatGerak([{g:'diam',a:50.8,b:51.5,x:3400,y:LT,hadap:-.4,tg:'santai'},{g:'diam',a:51.5,b:54.4,x:3400,y:LT,hadap:-.4,tg:(b:number)=>[-140,0,-150+Math.sin(b*22)*14,-86,130,50,100,98],rem:1}],t=>({kedip:kedip(t),lx:-.8,ly:-.2,alis:1,mulut:'o',...(bicara(t)||{})}));
const Isi:React.FC<{x:number;m:Jenis[][];st:string[][];tanpa?:number}>=({x,m,st,tanpa})=><>{m.map((b,r)=>b.map((j,i)=>{const n=r*3+i;return n===tanpa?null:<React.Fragment key={n}>{[-1,1].map(q=><Barang key={q} j={j} x={x+SX[i]+q*46} y={PAP[r]} z={-262+(q>0?14:0)} s={1.42}/>)}<Label x={x+SX[i]} y={PAP[r]-12} z={-152} k={st[r][i]}/></React.Fragment>}))}</>;
export const Stok:React.FC<{t:number}>=({t})=>{const sisa=24-JL.filter(a=>t>=a).length;const bk=u(t,48.85,.3,'power2.out'),jt=u(t,47.85,.3,'power2.in');const nt=u(t,51.75,.4,'back.out(1.5)'),pc=t>53&&t<53.3?Math.sin((t-53)/.3*3.14):0;
  return <div style={{position:'absolute',inset:0,background:'#CDEBF5'}}><CameraRig cam={cam} t={t} id="a4">
   <Dinding y={LT} bg="linear-gradient(180deg,#A5DAEC,#CFEEF4 60%,#ECFAF3)" kaki="linear-gradient(180deg,#5FAFC9,#4596B2)"/><Lantai y={LT} a="#BFE0E4" b="#E3F4EE" garis="rgba(10,70,90,.1)"/>
   {[930,2280].map(x=><Jendela key={x} x={x} y={340} w={440} h={600} t={t}/>)}<Lampu x={XA} y={-170} z={-300} t={t} nyala={.4}/><Lampu x={XD} y={-170} z={-300} t={t} nyala={.4}/>
   <Tanaman x={1230} y={LT} z={-520} t={t} s={1.9}/><Tanaman x={2500} y={LT} z={-520} t={t} s={1.9}/><Dus x={-160} y={LT} z={-240} w={260} h={220} k={'mi\nisi 40'}/><Dus x={3640} y={LT} z={-420} w={300} h={260} k={'gula\nisi 20'}/>
   <Rak x={XA} w={790} atas={600} lt={LT} z={-160} papan={PAP}/><Isi x={XA} m={[['beras','kopi','gula'],['mi','minyak','kaleng'],['sabun','telur','beras']]} st={[['12','30','18'],['40','','22'],['15','9','8']]} tanpa={4}/>
   {/* minyak: satu botol pergi di tiap ketukan, angkanya ikut turun */}
   {[-1,1].map(q=><Barang key={q} j="minyak" x={XA+q*46} y={PAP[1]} z={-262} s={1.42}/>)}
   {JL.map((a,i)=>{const p=u(t,a-.05,.62,'power1.in');return p>0&&p<1?<Barang key={i} j="minyak" x={mix(XA,XA+(i%2?560:-620),p)} y={mix(PAP[1],1500,p)-Math.sin(p*3.14)*330} z={mix(-150,420,p)} s={mix(1.42,2,p)} r={p*(i%2?200:-200)}/>:null})}
   {(()=>{const l=JL.filter(a=>t>=a).pop();const e=l?Math.exp(-(t-l)*7):0;return <Label x={XA} y={PAP[1]-22} z={-146} w={128} k={String(sisa)} s={1.25+.5*e} c={C.hijau} warna="#fff"/>})()}
   {t<48.4&&<Pemain g={gA} t={t} z={110} s={1.12}/>}
   {/* satu dus = 24 botol */}
   {jt>0&&t>47&&<Dus x={XD-60} y={mix(300,LT,jt)} z={60} w={440} h={300} d={280} buka={bk} k={'1 dus\nminyak'} sy={t>48.15?1-.2*Math.exp(-(t-48.15)*9)*Math.cos((t-48.15)*26):1}/>}
   {t>48.9&&t<52&&Array.from({length:24},(_,i)=>{const c=i%6,r=Math.floor(i/6),a=48.95+i*.045,p=u(t,a,.42,'back.out(1.2)');if(p<=0)return null;const gx=XD-60+(c-2.5)*128,gy=670+r*156;return <Barang key={i} j="minyak" x={mix(XD-60+(acak(i)-.5)*220,gx,p)} y={mix(LT-240,gy,p)+Math.sin(t*3.2+c*.6+r)*5} z={mix(-60,-40,p)} s={.4+.72*p} r={(1-p)*(acak(i+3)-.5)*300+denyut(t)*3*(c%2?1:-1)}/>})}
   {(()=>{const k=u(t,50.1,.35,'back.out(2)');return k>0&&t<52&&<Bidang x={XD-60-120} y={1376} z={200} w={240} h={110} t={`scale(${k*(1+.05*denyut(t))}) rotate(-4deg)`} s={{background:C.hijau,color:'#fff',borderRadius:30,font:'800 72px/104px In',letterSpacing:-3,textAlign:'center',boxShadow:'0 0 0 9px #FFFEFA,0 18px 26px rgba(4,50,60,.3)'}}>× 24</Bidang>})()}
   {t>47&&t<51.8&&<Pemain g={gB} t={t} z={150} s={1.02}/>}
   {/* menipis */}
   {t>50.8&&<><Rak x={XM-60} w={790} atas={600} lt={LT} z={-160} papan={PAP}/><Isi x={XM-60} m={[['kopi','beras','mi'],['kaleng','gula','minyak'],['telur','sabun','kopi']]} st={[['30','12','40'],['22','','18'],['9','15','26']]} tanpa={4}/><Barang j="gula" x={XM-60} y={PAP[1]} z={-250} s={1.42}/><Label x={XM-60} y={PAP[1]-22} z={-146} w={176} k="sisa 4" s={1.2+.22*denyut(t,4)} c={C.bata} warna="#fff"/>
    {nt>0&&<Kartu x={XM-140} y={mix(200,1328,nt)} z={110} w={610} h={236} t={`rotateZ(${mix(-14,-2,nt)}deg)`} garis={C.kuning} s={{padding:'38px 40px'}}><div style={{font:'600 34px/1 In',color:C.abu}}>Stok menipis</div><div style={{font:'800 56px/1 In',letterSpacing:-2.6,marginTop:20}}>Gula 1 kg</div><div style={{font:'600 34px/1 In',marginTop:16,color:C.bataT}}>sisa 4</div><div style={{position:'absolute',right:32,top:78,width:206,height:92,borderRadius:26,background:C.hijau,color:'#fff',font:'800 38px/88px In',textAlign:'center',transform:`scale(${1-.12*pc+.03*denyut(t)})`}}>Belanja</div></Kartu>}
    <Pemain g={gC} t={t} z={170} s={1.05}/>{(()=>{const G=gC.gambar(t);return <G3 t={`translate3d(${G.x+(-150+Math.sin(t*22)*14)*1.05}px,${LT-(176+86)*1.05-118}px,178px) rotateZ(${LON(t)}deg)`}><svg width="1" height="1" style={{overflow:'visible',display:'block'}}><g transform="translate(0 122)"><path d="M-46 -36Q-40 -110 0 -112Q40 -110 46 -36L58 -20H-58Z" fill={C.kuning}/><path d="M20 -106Q38 -98 46 -36L58 -20H26Q34 -60 20 -106Z" fill={C.kuningT} opacity=".6"/><circle cy="-10" r="15" fill={C.kuningT}/><rect x="-9" y="-134" width="18" height="26" rx="8" fill={C.kuningT}/></g></svg></G3>})()}</>}
   <Debu t={t} x={-200} w={4200} y={200} h={1100} z={-200} n={22} c="#fff"/>
  </CameraRig><Suasana hangat="rgba(255,255,240,.45)" gelap="rgba(0,70,95,.28)"/></div>};
