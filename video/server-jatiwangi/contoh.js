// Gambar contoh gaya "SERVER JATIWANGI" (tegak). T=0 kamar "Hah?!", T=1 uang kabur.
import {THREE,V,C,Engine,GB,mt,rng,lit,inst,lerp,clamp,smooth,STD} from './mesin.js';
import {pekerja,uang,bola,ruas} from './tokoh.js';
import {kota,raya,BESAR,pabrik,motor} from './kota.js';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||540),HH=+(Q.get('h')||960),eng=new Engine(W,HH),K=W/1080;
const sunv=(az,el)=>{const a=az*Math.PI/180,e=el*Math.PI/180;return V(Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e));};
const env=o=>({u:{uStar:0,uCir:.6,uDisc:1,uLN:0,uSpotC:V(0,0,0),uWind:1,uSun:sunv(o.az,o.el),uSunCol:C(o.sc||'#ffd9a4').multiplyScalar(o.sun),uZen:C(o.zen||'#5f9fe0'),uHor:C(o.hor||'#ffe6c4'),uAmb:C(o.ac||'#b9c8ea').multiplyScalar(o.amb),uGnd:C(o.gc||'#b08a62').multiplyScalar(.8),uGlow:C('#ffc98a').multiplyScalar(.6),uFogCol:C('#e9dfd2').multiplyScalar(.85),uFog:new THREE.Vector4(...(o.fog||[.0006,.01,0,.9]))},grade:{ex:o.ex||1.25,bl:.10,ray:.05,sat:1.12,con:.24,th:V(1.02,1,.97),tl:V(.97,.99,1.03)}});
const S=[()=>{const sc=new THREE.Scene(),g=new GB(),kk=[.8,0,0,0];
  // kamar kos 2,6 x 3 m: dinding belakang & kiri, jendela terang, kasur di lantai
  const dd='#8fc4b7';g.box(0,-.03,0,5,.06,5,'#d9cdb6',[.35,.03,0,0]);for(let i=-6;i<7;i++){g.box(i*.4,.002,0,.008,.004,5,'#b8a98e',kk);g.box(0,.002,i*.4,5,.004,.008,'#b8a98e',kk);}
  const zb=-1.05,wx=.62,wy=1.62,ww=.92,wh=.98;g.box(wx-ww/2-1.2,1.4,zb,2.4,2.9,.1,dd,kk);g.box(wx+ww/2+1.2,1.4,zb,2.4,2.9,.1,dd,kk);g.box(wx,(wy-wh/2)/2,zb,ww,wy-wh/2,.1,dd,kk);g.box(wx,(wy+wh/2+2.85)/2,zb,ww,2.85-wy-wh/2,.1,dd,kk);
  g.box(0,.05,zb+.06,5,.1,.02,'#6b4a34',kk);for(const s of [-1,1])g.box(wx+s*ww/2,wy,zb+.02,.06,wh+.1,.14,'#f0ece0',kk);for(const s of [-1,0,1])g.box(wx,wy+s*wh/2,zb+.02,ww+.1,.05,.14,'#f0ece0',kk);g.box(wx,wy,zb+.02,.04,wh,.1,'#f0ece0',kk);
  for(let i=0;i<9;i++)for(const s of [-1,1])g.cyl(wx+s*(.60+(i%5)*.036),wy-.02,zb+.13+.02*Math.sin(i*2),.03,1.16,i%2?'#e8963f':'#f1ab55',kk,0,0,0,10);g.cyl(wx,wy+.58,zb+.14,.015,1.8,'#8a5a3a',kk,0,0,Math.PI/2,8);
  // kos tetangga di luar jendela
  for(let i=0;i<3;i++){const x=-2.2+i*3.6,z=-9;g.box(x,1.0,z,3.3,3.4,2.5,['#f0c98a','#e79a8a','#9cc7d8'][i],kk);g.box(x,2.85,z,3.7,.28,3,'#b1553a',kk);for(let k=0;k<3;k++)g.box(x-1+k,1.6,z+1.27,.55,.7,.05,'#35505e',[.2,.05,0,0]);}
  // jam dinding: jarum ngebut
  const jx=-.60,jy=2.10;g.cyl(jx,jy,zb+.09,.23,.06,'#e2473a',[.35,.03,0,0],Math.PI/2,0,0,40);g.cyl(jx,jy,zb+.105,.195,.06,'#fdfaf0',[.4,.02,0,0],Math.PI/2,0,0,40);for(let i=0;i<12;i++){const a=i*Math.PI/6;g.box(jx+Math.sin(a)*.165,jy+Math.cos(a)*.165,zb+.138,.012,.032,.006,'#222',kk,0,0,-a);}
  for(const [a,l,w] of [[-.9,.10,.022],[2.5,.15,.014]])g.box(jx+Math.sin(a)*l/2,jy+Math.cos(a)*l/2,zb+.143,w,l,.008,'#1c1c1c',kk,0,0,-a);
  // seragam cadangan digantung, helm di paku
  g.box(-1.12,1.50,zb+.12,.42,.50,.06,'#3b6fb2',kk);for(const s of [-1,1])g.box(-1.12+s*.25,1.60,zb+.12,.16,.30,.06,'#3b6fb2',kk,0,0,s*.35);g.box(-1.12,1.79,zb+.13,.012,.12,.012,'#777',kk);
  // kasur, bantal, selimut
  g.add(new THREE.BoxGeometry(1.5,.20,1.9,1,1,1),mt(0,.12,-.05),C('#e8e2f2'),kk);for(let i=0;i<7;i++)g.box(-.66+i*.22,.225,-.05,.09,.006,1.88,'#a991cf',kk);bola(g,mt(0,0,0),-.38,.33,-.72,.34,.13,.20,'#fdf7ea');bola(g,mt(0,0,0),.02,.24,.52,.74,.17,.46,'#f08a4b');bola(g,mt(0,0,0),.30,.24,.70,.40,.15,.30,'#f7a765');
  pekerja(g,mt(0,-.18,-.10,0,0,.02),{kaget:1,dongak:-.06,miring:.07,tangan:[[V(-.34,.86,.12),V(-.27,1.14,.20)],[V(.34,.86,.12),V(.27,1.14,.20)]],kaki:[[V(-.16,.50,.34),V(-.20,.44,.62)],[V(.16,.50,.34),V(.20,.44,.62)]]});
  // alarm: jam weker bergetar di depan
  const ax=.46,ay=.60,az=.98,A=mt(ax,ay,az,0,-.25,.16),P=(ge,x,y,z,c,m=[.3,.05,0,0],rx=0,rz=0)=>g.add(ge,A.clone().multiply(mt(x,y,z,rx,0,rz)),C(c),m);P(new THREE.CylinderGeometry(.135,.135,.09,36),0,0,0,'#ffc531',undefined,Math.PI/2);P(new THREE.CylinderGeometry(.112,.112,.095,36),0,0,.004,'#fffdf4',undefined,Math.PI/2);P(new THREE.BoxGeometry(.014,.075,.01),0,.035,.056,'#222',kk);P(new THREE.BoxGeometry(.012,.06,.01),.026,-.012,.056,'#222',kk,0,1.1);
  for(const s of [-1,1]){P(new THREE.SphereGeometry(.055,18,12),s*.085,.145,0,'#e2473a');P(new THREE.CylinderGeometry(.012,.012,.08,8),s*.08,-.15,0,'#8a5a20',undefined,0,s*.4);}
  sc.add(g.mesh());return{scene:sc,env:env({az:142,el:33,sun:3.3,amb:1.5,sc:'#ffd6a0',ac:'#d9d3ea',ex:.92}),shadow:{c:()=>V(0,.8,0),e0:3.2,e1:14,c1:()=>V(0,0,-4)},lens:0,camera(t,c){c.fov=44;c.position.set(.12,1.16,2.75);c.lookAt(.05,1.02,-.2);c.rotateZ(.05);}};}
,()=>{const sc=new THREE.Scene(),g=new GB(),kk=[.85,0,0,0];
  g.box(0,-.05,-40,7,.1,120,'#55565c',kk);for(let i=0;i<30;i++)g.box(0,.004,6-i*3.2,.12,.01,1.5,'#f2eee0',kk);for(const s of [-1,1]){g.box(s*4.6,.02,-40,2.3,.2,120,'#c4b49a',kk);g.box(s*3.4,.06,-40,.16,.22,120,'#e5dfcf',kk);}
  // deretan warung kartun
  const wr=['#f2b34c','#e8705a','#58b5a6','#6d8fd6','#ef9ab0','#b7cf5b'],jd=['#d94a3c','#2f7fb8','#e58a24','#3f9a5f'];for(let i=0;i<9;i++)for(const s of [-1,1]){const z=1-i*5.2,h=3.0+((i*3+(s>0?1:0))%3)*1.1,c=wr[(i*2+(s>0?1:0))%6],x=s*8.2;g.box(x,h/2,z,5,h,4.9,c,kk);g.box(x,h+.1,z,5.3,.24,5.2,'#f5efe0',kk);g.box(s*5.66,1.15,z,.06,2.0,3.6,'#33424c',[.25,.05,0,0]);for(let k=0;k<8;k++)g.box(s*5.15,2.45,z-1.9+k*.54,1.2,.06,.54,k%2?'#fff8ea':jd[(i+(s>0?2:0))%4],kk,0,0,s*.28);if(h>3.5)for(const k of [-1,0,1])g.box(s*5.68,h-.8,z+k*1.4,.06,.8,.8,'#3d5563',[.2,.05,0,0]);}
  // gerobak & galon di depan
  g.box(-4.3,.75,-2.3,.9,.9,1.4,'#f4efe2',kk);g.box(-4.3,1.95,-2.3,1.1,.08,1.7,'#e2473a',kk);for(const a of [-1,1])for(const b of [-1,1])g.cyl(-4.3+a*.42,1.55,-2.3+b*.65,.025,.8,'#8a8f94',kk);
  // HP raksasa rebah: uang keluar dari layar
  const H=mt(1.45,1.35,-4.3,-.16,-.30,.05),P=(ge,x,y,z,c,m=[.25,.05,0,0])=>g.add(ge,H.clone().multiply(mt(x,y,z)),C(c),m);P(new THREE.BoxGeometry(1.24,2.3,.14),0,0,0,'#23262e');P(new THREE.BoxGeometry(1.12,2.12,.02),0,0,.072,'#a9cfe0');P(new THREE.BoxGeometry(1.0,.42,.02),0,.70,.080,'#2f8f5b');P(new THREE.BoxGeometry(.62,.08,.02),-.12,.78,.092,'#ffffff');P(new THREE.BoxGeometry(.38,.08,.02),-.24,.62,.092,'#bfe8cd');for(let i=0;i<3;i++){P(new THREE.BoxGeometry(1.0,.24,.02),0,.26-i*.32,.080,'#ffffff');P(new THREE.BoxGeometry(.16,.16,.02),-.38,.26-i*.32,.092,['#e8705a','#f2b34c','#6d8fd6'][i]);P(new THREE.BoxGeometry(.5,.06,.02),.02,.29-i*.32,.092,'#9aa7b5');}
  const r=rng(4),U_=[[.52,1.9,-.15,0],[-.55,1.45,.15,1.4],[1.25,.75,-.3,2.4],[.32,.35,.0,3.6],[-1.35,.25,.35,.7],[-.45,-.55,.1,5.0],[.85,-.95,-.1,2.0],[1.55,-1.9,-.2,1.1],[.55,-2.5,.1,4.2],[-1.75,-1.2,.3,3.0],[1.2,-3.3,0,.3]];U_.forEach(([x,z,a,p],i)=>uang(g,mt(x,i%3===1?.08:0,z,0,a,0,.86),{ph:p,dadah:i===0}));
  pekerja(g,mt(-.62,.10,-2.5,.20,.10,0,1.30),{kaget:.9,dongak:-.12,lihat:[.1,-.4],alis:.6,tangan:[[V(-.34,.98,.22),V(-.36,1.10,.52)],[V(.33,.96,.24),V(.30,1.06,.56)]],kaki:[[V(-.10,.36,.28),V(-.10,.10,.12)],[V(.10,.30,-.10),V(.10,.24,-.42)]]});
  sc.add(g.mesh());return{scene:sc,env:env({az:140,el:46,sun:3.9,amb:1.15,ex:1.16,hor:'#fdeed6',zen:'#4c97e6'}),shadow:{c:()=>V(0,.5,-1),e0:5,e1:34,c1:()=>V(0,0,-12)},lens:0,camera(t,c){c.fov=48;c.position.set(-.25,1.55,4.6);c.lookAt(.05,.98,-1.6);c.rotateZ(-.045);}};}
,()=>{ // T=2: gelombang motor di Jalan Raya Majalengka–Cirebon (Burujul -> Jatiwangi)
  const sc=new THREE.Scene(),s0=(()=>{let s=0;while(raya.at(s).x<TX)s+=5;return s;})();const p0=raya.at(s0),t0=raya.tan(s0);const g=kota(sc,p0.x+t0.x*500,p0.z+t0.z*500,1500,{lewat:(x,z)=>{const d=(x-p0.x)*t0.x+(z-p0.z)*t0.z;return Math.abs(d)<34&&Math.hypot(x-p0.x,z-p0.z)<40;}});BESAR.forEach((b,i)=>pabrik(g,b,i));sc.add(g.mesh());
  const r=rng(21),M=[],K=[],cl=['#e2473a','#2f7fd0','#ffc531','#3fae6a','#f28a2e','#f6f3ea','#8a5bd0','#ef6fa0'];for(let s=s0-10;s<s0+1150;s+=1.9){const p=raya.at(s),d=raya.tan(s),a=Math.atan2(-d.z,d.x);for(let l=-5.4;l<=5.5;l+=1.35){if(r()<.09)continue;const o=l+(r()-.5)*.35,q=(r()-.5)*.8;M.push(mt(p.x-d.z*o+d.x*q,.2,p.z+d.x*o+d.z*q,0,a+(r()-.5)*.16,0,1.12));K.push(C(cl[Math.floor(r()*8)]));}}console.log('motor',M.length);sc.add(inst(motor(),STD(),M,K));
  const n=V(-t0.z,0,t0.x);return{scene:sc,env:env({az:75,el:27,sun:4.1,amb:1.1,ex:1.12,sc:'#ffd296',hor:'#f3e3cf',zen:'#3d8ee8',fog:[.00016,.004,0,.7]}),shadow:{c:()=>p0.clone().addScaledVector(t0,45),e0:62,e1:520,c1:()=>p0.clone().addScaledVector(t0,430)},camera(t,c){const a=p0.clone().addScaledVector(t0,-7).addScaledVector(n,1.5).setY(9.5),b=raya.at(s0+95);c.fov=56;c.position.copy(a);c.lookAt(b.x,6,b.z);}};}
,()=>{ // T=3: pabrik tumbuh dari sawah di Sinarjati (Kasokandel)
  const sc=new THREE.Scene(),g=kota(sc,-1500,300,1700),L=BESAR.filter(b=>b[0]<-900);console.log('pabrik',JSON.stringify(L));L.forEach((b,i)=>pabrik(g,b,i,Math.abs(b[0]+1490)<90?[.72,.5,.6][i%3]:1));BESAR.filter(b=>b[0]>=-900).forEach((b,i)=>pabrik(g,b,i));sc.add(g.mesh());
  return{scene:sc,env:env({az:75,el:36,sun:4.1,amb:1.1,ex:1.12,hor:'#cfe6fb',zen:'#2f86ea',fog:[.00014,.004,0,.7]}),shadow:{c:()=>V(-1650,0,60),e0:190,e1:900,c1:()=>V(-1400,0,350)},camera(t,c){c.fov=50;c.position.set(CP[0],CP[1],CP[2]);c.lookAt(CP[3],CP[4],CP[5]);}};}];
const TX=700,CP=(Q.get('c')||'-1750,74,-285,-1455,24,-48').split(',').map(Number);
const out=document.getElementById('o');out.width=W;out.height=HH;const cx=out.getContext('2d',{willReadFrequently:true});
const kotak=(x,y,w,h,r,f,s)=>{cx.beginPath();cx.roundRect(x*K,y*K,w*K,h*K,r*K);if(f){cx.fillStyle=f;cx.fill();}if(s){cx.strokeStyle=s;cx.lineWidth=5*K;cx.stroke();}};
const tx=(s,x,y,z,c,al='left',f='BarB')=>{cx.font=`700 ${z*K}px ${f}`;cx.textAlign=al;cx.fillStyle=c;cx.fillText(s,x*K,y*K);};
export function hud(o){cx.save();cx.textBaseline='middle';
  kotak(70,215,430,84,42,'rgba(14,22,34,.78)');tx('TENAGA',104,258,30,'#fff');kotak(226,240,240,34,17,'rgba(255,255,255,.2)');kotak(226,240,240*o.t,34,17,o.t<.3?'#ff5a4a':'#ffd23f');
  kotak(520,215,200,84,42,'rgba(14,22,34,.78)');tx(o.j,620,259,40,'#fff','center');kotak(740,215,230,84,42,'rgba(14,22,34,.78)');tx('SALDO',772,258,30,'#fff');for(let i=0;i<3;i++)kotak(882+i*26,240,18,34,5,i<o.s?'#7fe08a':'rgba(255,255,255,.22)');
  if(o.misi){kotak(110,330,860,120,26,'rgba(255,205,60,.96)','#7a4a00');tx(o.misi[0],540,368,30,'#7a4a00','center');tx(o.misi[1],540,414,48,'#2a1a00','center');}
  if(o.sub){cx.font=`700 ${64*K}px BarB`;cx.textAlign='center';cx.lineJoin='round';cx.lineWidth=16*K;cx.strokeStyle='rgba(12,16,24,.92)';o.sub.forEach((s,i)=>{cx.strokeText(s,540*K,(1380+i*76)*K);cx.fillStyle=o.warna||'#ffe14d';cx.fillText(s,540*K,(1380+i*76)*K);});}cx.restore();}
const HD=[{t:.06,j:'05.00',s:0,sub:['Hah?!']},{t:.55,j:'12.10',s:1,misi:['PERINGATAN','SALDO MELARIKAN DIRI'],sub:['Lah, tunggu!','Kan baru gajian!']},{t:.8,j:'06.00',s:3,misi:['ACHIEVEMENT UNLOCKED','BERGERAK 5 METER'],sub:['Seluruh pemain mengunduh','strategi yang sama.'],warna:'#ffffff'},{t:.68,j:'09.00',s:2,misi:['PANEN BERHASIL','+3 PABRIK, +12 KAMAR KOS'],sub:['Dulu ditanami padi.','Sekarang ditanami properti.'],warna:'#ffffff'}];
const cache=[];window.frame=(T,o={})=>{const i=Math.floor(T),s=cache[i]||(cache[i]=S[i]());eng.render(s,0,o.n||8,0,{});cx.drawImage(eng.r.domElement,0,0);if(!o.nt)hud(HD[i]);};
Promise.all(['700 20px BarB','500 20px Bar'].map(f=>document.fonts.load(f))).then(()=>window.siap=true);
