// "TERBANG KELILING MAJALENGKA": 9 lokasi, 60 detik, 30 fps, satu perjalanan drone. Jarak antarlokasi dipadatkan.
import {THREE,V,C,Engine,GB,mt,rng,lit,inst,fbm,ridge,vn,lerp,clamp,smooth,Path,STD,U} from './mesin.js';
import * as M from './model.js';import * as T_ from './tengara.js';
const {treeGeo,palmGeo,tuftGeo,terrain,petak,tint,jalan,cincin,dinding,Lalin,bendera,ciremai,puffs,rumah,kotaMat}=M;
import * as D_ from './rinci.js';const {keramaian,arus,bangunan,mobilGeo,motorGeo}=D_;
import {Kota} from './kota.js';
const Q=new URLSearchParams(location.search);const W=+(Q.get('w')||1280),HH=+(Q.get('h')||720);
const eng=new Engine(W,HH);const FPS=30;
// kurva halus lewat titik kunci [t, x,y,z] atau [t, angka]
function key(ks){const v=ks[0].length>2;const K=ks.map(k=>[k[0],v?V(k[1],k[2],k[3]):k[1]]);return t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const n=K.length,g=k=>K[clamp(k,0,n-1)];const [t0,p0]=g(i-1),[t1,p1]=g(i),[t2,p2]=g(i+1),[t3,p3]=g(i+2);const h=t2-t1,u=clamp((t-t1)/h,v?-.3:0,v?1.3:1);
  const f=(a,b,c,d)=>{const m1=i>0?(c-a)/(t2-t0)*h:(c-b),m2=i<n-2?(d-b)/(t3-t1)*h:(c-b);const u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*b+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c+(u3-u2)*m2;};
  return v?V(f(p0.x,p1.x,p2.x,p3.x),f(p0.y,p1.y,p2.y,p3.y),f(p0.z,p1.z,p2.z,p3.z)):f(p0,p1,p2,p3);};}
// kamera drone: badan ikut miring ke arah belokan
function drone(o){const p=key(o.p),q=key(o.q),f=key(o.f||[[0,58],[9,58]]);return(t,cam)=>{const a=p(t);const s=o.gt??.05;a.x+=s*(Math.sin(t*2.1)+.5*Math.sin(t*4.7+1));a.y+=s*(Math.sin(t*1.7+2)+.4*Math.sin(t*5.3));cam.position.copy(a);cam.fov=f(t);cam.lookAt(q(t));
  const h=.28,ac=p(t+h).add(p(t-h)).addScaledVector(p(t),-2).multiplyScalar(1/h/h);const rt=V(1,0,0).applyQuaternion(cam.quaternion);cam.rotateZ(clamp(-ac.dot(rt)*(o.bk??.010),-.30,.30));};}
const sunv=(az,el)=>{const a=az*Math.PI/180,e=el*Math.PI/180;return V(Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e));}; // az 0 = -z, 90 = +x
const env=(o={})=>({u:{uStar:0,uCir:.42,uDisc:1,uLN:0,uSpotC:V(0,0,0),uWind:1.1,uSun:sunv(o.az??70,(o.el??14)+(o.el>35?0:7)),uSunCol:C('#ffe3bd').multiplyScalar((o.sun??4.9)*.80),uZen:C('#6c9fd0').multiplyScalar(1.02),uHor:C('#e3e4e0').multiplyScalar(1.02),uAmb:C('#aebfd4').multiplyScalar((o.amb??.92)*1.12),uGnd:C('#8a7a55').multiplyScalar(.7),uGlow:C('#ffcf9a').multiplyScalar((o.glow??.8)*.55),uFogCol:C('#c9d0d4').multiplyScalar((o.fogk??.80)*1.02),uFog:new THREE.Vector4(...(o.fog||[.0011,.010,0,.96])),...(o.u||{})},cloud:o.cloud,grade:{ex:1.34,bl:.05,ray:.05,sat:.86,con:.22,th:V(1.015,1,.975),tl:V(.985,.995,1.015),...(o.grade||{})}});
// jalur kamera harus bebas dari pohon & rumah
let DEKAT=()=>true;const jalur=(ks,ym=15)=>{const p=key(ks),a=[];{const b=[];for(let t=ks[0][0];t<=ks.at(-1)[0];t+=.15){const q=p(t);if(q.y<140)b.push(q);}DEKAT=(x,z,d)=>b.some(q=>(q.x-x)**2+(q.z-z)**2<d*d);}for(let t=ks[0][0];t<=ks.at(-1)[0]+.4;t+=.05){const q=p(t);if(q.y<ym)a.push(q);}return(x,z,d=9)=>a.some(q=>(q.x-x)**2+(q.z-z)**2<d*d);};
const noSh=m=>{m.userData.noShadow=true;return m;};
const scat=(n,seed,fn)=>{const r=rng(seed),o=[];let g=0;while(o.length<n&&g++<n*30){const m=fn(r);if(m)o.push(m);}return o;};
const hijau=(g,a='#4a6a28',b='#7f9438',c='#8a7550')=>{const A=C(a),B=C(b),D=C(c);return(x,y,z)=>A.clone().lerp(B,fbm(x*.02+3,z*.02,4)).lerp(D,smooth(.52,.68,fbm(x*.045+9,z*.045,3))*.55);};
const bukit=(x,z,r0=700,h=120)=>{const d=Math.hypot(x,z);return d<r0?0:h*1.7*(.55*ridge(x*.0009+2,z*.0009+7,3)+.45*fbm(x*.0016,z*.0016,4))*smooth(r0,r0*2.6,d);};
const pohon=(sc,list,seed,ok,n,o={})=>{const gj=treeGeo(list[0]+40,64,{leaf:1.15,blobs:6,c1:'#2f5a1e',c2:'#7da23a'}),jh=[];const g=list.map((s,k)=>treeGeo(s,o.lv||200,{leaf:o.leaf||.62,blobs:o.bl||8,c1:['#2f5a1e','#38601f','#27501f'][k%3],c2:['#7da23a','#93a83e','#5f8f36'][k%3]}));g.forEach((q,k)=>{const m=scat(n/g.length|0,seed+k,r=>{const p=ok(r);return p?mt(p[0],p[1]??0,p[2],0,r()*6.3,0,(p[3]||1)*(.8+r()*.6)):null;});const mj=m.filter(z=>!DEKAT(z.elements[12],z.elements[14],110));jh.push(...mj);m.splice(0,m.length,...m.filter(z=>DEKAT(z.elements[12],z.elements[14],110)));if(m.length)sc.add(petak(q,lit({wind:.07}),m,tint(m.length,seed+k+50,'#b7bf94','#fffbe6'),o.s||90));});if(jh.length)sc.add(petak(gj,lit({wind:.07}),jh,tint(jh.length,seed+77,'#b7bf94','#fffbe6'),160));};
const S=[];
// kota nyata: jalan, tapak bangunan, pepohonan pekarangan
const kota=(sc,k,o)=>{const K=new Kota(k,{...o,bahan:kotaMat});K.jalan(sc);const dk=jalur(o.KP,o.yd||42);K.L=K.rumah(o);bangunan(sc,K.L,(x,z)=>dk(x,z,o.dk||62),o.seed||1);
  K.kosong=(x,z,q=4)=>K.dj(x,z)[0]>1.6&&!K.L.some(b=>Math.abs(b.x-x)<30&&Math.abs(b.z-z)<30&&(b.w*b.w+b.d*b.d)*.115+q*q*.4>(b.x-x)**2+(b.z-z)**2);
  // tepi jalan hidup: motor parkir di depan ruko, pejalan kaki, pedagang bertenda
  const r=rng((o.seed||1)*7),pm=[[],[],[]],ps=[];const tn=new GB();for(const b of K.L)if(b.ruko&&dk(b.x,b.z,75)){const n=1+Math.floor(r()*4);for(let i=0;i<n;i++){const u=(i-(n-1)/2)*.85+(r()-.5),v=7.0+r()*.5;const x=b.x+Math.sin(b.a)*v+Math.cos(b.a)*u,z=b.z+Math.cos(b.a)*v-Math.sin(b.a)*u;if(K.dj(x,z)[0]>.1)pm[i%3].push(mt(x,.12,z,0,b.a-Math.PI/2+(r()-.5)*.3,0));}
      for(let i=0;i<2;i++)if(r()<.8){const u=(r()-.5)*6,v=6.6+r()*1.6;ps.push({x:b.x+Math.sin(b.a)*v+Math.cos(b.a)*u,z:b.z+Math.cos(b.a)*v-Math.sin(b.a)*u,y:.15,a:b.a+(r()<.5?1.57:-1.57)+(r()-.5)*.4,v:r()<.6?.8:0});}
      if(r()<.3){const v=8,x=b.x+Math.sin(b.a)*v+Math.cos(b.a)*2.4,z=b.z+Math.cos(b.a)*v-Math.sin(b.a)*2.4;if(K.dj(x,z)[0]>.4){tn.box(x,.75,z,1.5,.8,.75,['#8a5a3a','#5f7f8a','#a08a4a'][Math.floor(r()*3)],[.8,0,0,0],b.a);tn.box(x,1.35,z,1.4,.45,.6,'#3a4448',[.1,.1,0,0],b.a);for(const s of [-.7,.7])tn.cyl(x+Math.cos(b.a)*s,1.5,z-Math.sin(b.a)*s,.03,2,'#777',[.5,.4,0,0],0,0,0,6);tn.box(x,2.45,z,1.9,.08,1.5,['#94473a','#46706a','#b08a45','#4d6787'][Math.floor(r()*4)],[.8,0,0,0],b.a,.1);}}}
  pm.forEach((l,i)=>l.length&&sc.add(petak(motorGeo(['#a83a30','#2f5d8a','#d8d4c8'][i],'',{kosong:1}),STD(),l)));if(tn.p.length)sc.add(tn.mesh());// tiang listrik & kabel di satu sisi jalan utama
  const kp=key(o.KP),lk=[];for(let t=o.KP[0][0]-.3;t<=o.KP.at(-1)[0]+.3;t+=.03)lk.push(kp(t));const lintas=(a,b)=>{for(let k=0;k<=12;k++){const q=a.clone().lerp(b,k/12);q.y-=.4;if(lk.some(c=>Math.abs(c.y-q.y)<9&&(c.x-q.x)**2+(c.z-q.z)**2<49))return true;}return false;};
  {const tg=new GB();[...K.rantai(7,90).slice(0,16).map((p,i)=>[p,i%2?1:-1]),...K.rantai(6,80,1).slice(0,14).map(p=>[p,-1])].forEach(([ph,sd],pi)=>{let last=null;for(let s=12;s<ph.L-6;s+=36){const a=ph.at(s),t=ph.tan(s);const nx=-t.z*sd,nz_=t.x*sd;let w=3.5;while(w<13&&K.dj(a.x+nx*w,a.z+nz_*w)[0]<.9)w+=.4;const x=a.x+nx*w,z=a.z+nz_*w;if(w>=13||dk(x,z,4.5)){last=null;continue;}
    const an=Math.atan2(t.x,t.z);tg.cyl(x,4.4,z,.15,8.8,'#8f8b84',[.9,0,0,0],0,0,0,8,.10);tg.box(x,8.2,z,1.7,.10,.10,'#6b6258',[.9,0,0,0],an);tg.box(x,7.4,z,1.1,.08,.08,'#6b6258',[.9,0,0,0],an);if((pi+Math.round(s/36))%4===0)tg.cyl(x+nx*-.5,6.6,z+nz_*-.5,.27,.8,'#77807e',[.6,.3,0,0],0,0,0,10);
    const now=[-.75,0,.75].map(k=>V(x+nx*k,8.3,z+nz_*k)).concat([V(x-nx*.4,7.45,z-nz_*.4)]);if(last&&last[1].distanceTo(now[1])<48&&!lintas(last[1],now[1]))now.forEach((q,i)=>{const p=last[i];const f=u=>p.clone().lerp(q,u).add(V(0,-.75*4*u*(1-u),0));for(let k=0;k<6;k++){const A=f(k/6),B=f((k+1)/6),h=.022;for(const e of [V(0,h,0),V(nx*h,0,nz_*h)]){const n=e.x||e.z?V(0,1,0):V(nx,0,nz_);tg.tri(A.clone().sub(e),B.clone().sub(e),B.clone().add(e),n,C('#191919'),[.8,0,0,0]);tg.tri(A.clone().sub(e),B.clone().add(e),A.clone().add(e),n,C('#191919'),[.8,0,0,0]);}}});last=now;}});if(tg.p.length){const m=tg.mesh(lit({side:THREE.DoubleSide}));sc.add(m);}}
  // semak & rumput tinggi di pekarangan sekitar jalur
  {const q=treeGeo(o.seed+300,46,{leaf:.9,blobs:5,c1:'#2c4f1c',c2:'#86a040'}),l=[];for(let i=0;i<9000&&l.length<1500;i++){const b=K.L[Math.floor(r()*K.L.length)];if(!DEKAT(b.x,b.z,95))continue;const e=r()*6.28,d=Math.hypot(b.w,b.d)*.5+.4+r()*4,x=b.x+Math.cos(e)*d,z=b.z+Math.sin(e)*d;if(K.dj(x,z)[0]<1.4||!K.kosong(x,z,.6)||dk(x,z,3))continue;const k=.13+.17*r();l.push(mt(x,-3.1*k,z,0,r()*6.3,0,k*1.25));}if(l.length)sc.add(petak(q,lit({wind:.03}),l,tint(l.length,o.seed+9,'#a9b388','#fff4d8'),60));}
  K.orang=ps.length?keramaian(sc,ps.length,o.seed||1,(q,i)=>ps[i]):()=>{};return K;};
// tanah kota: semen & tanah padat di tepi jalan, rumput di lahan terbuka
const tanahKota=k=>{const K=new Kota(k),a=C('#8d8170'),b=C('#847a50');return(c,x,z,d)=>{const e=K.dj(x,z)[0];const n=vn(x*.21,z*.21);if(e<13)c.lerp(a,(.55+.4*n)*smooth(14,8,e));else c.lerp(b,d*(.45+.5*n));return c;};};
const lalu=(sc,lal,K,o={})=>{K.rantai(8,120).slice(0,o.n||14).forEach((p,i)=>arus(lal,p,{jarak:o.j||26,v:9.5,seed:20+i}));K.rantai(7,90,1).slice(0,12).forEach((p,i)=>arus(lal,p,{jarak:20,v:9.5,satu:1,off0:i%2?1.7:-1.7,sama:1,seed:60+i}));};
/* ===== A. BUNDARAN MUNJUL + TAMAN RAHARJA (0-10) ===== */
S[0]=()=>{const sc=new THREE.Scene();const KP=[[0,34,44,-52],[1.2,-10,37,-52],[2.4,-42,27,-22],[3.5,-38,18,20],[4.5,-4,13,37],[5.5,36,8.6,14],[6.3,55,5.4,-20],[6.9,64,5.0,-33],[7.6,84,6.4,-35],[8.3,112,9,-16],[9,146,13,12],[10,214,15,36]];const jl=jalur(KP);const TR=V(71.5,0,-43);const PS=.80;
  const h0=hijau(),tk=tanahKota('A');sc.add(terrain((x,z)=>bukit(x,z)-.02,{R:5200,n:300,p:2.6,col:(x,y,z)=>{const c=h0(x,y,z);const e=Math.hypot(x-TR.x,z-TR.z);if(e<40)c.lerp(C('#a9764a'),.75);else if(Math.hypot(x,z)<620)tk(c,x,z,vn(x*.012+4,z*.012)>.36?.8:.1);return c;}}));
  const g=new GB();cincin(g,0,0,16.2,26.5,.115,'#5b5a58',[.81,0,0,0],96);const ring=g.mesh(lit({code:'al*=.62+.5*fb(vW.xz*.23)+.16*nz(vW.xz*7.);ro=.8;'}));sc.add(noSh(ring));
  const bola=T_.bolaDunia(sc,.70);
  // Taman Raharja
  const t=new GB(),bm=[.85,0,0,0];cincin(t,TR.x,TR.z,0,25,.12,'#b98a7c',bm,80);dinding(t,TR.x,TR.z,17.2,0,1.0,'#b87f72',[.9,0,0,0],80);dinding(t,TR.x,TR.z,18.4,0,.5,'#c99a8c',[.9,0,0,0],80);cincin(t,TR.x,TR.z,17.2,18.4,.5,'#c99a8c',bm,80);
  for(let i=0;i<12;i++)cincin(t,TR.x,TR.z,0,17.2,1.0,['#d9d5cc','#7e7f80','#8d3a44'][i%3],bm,10,i/12*6.2832,(i+1)/12*6.2832);
  const an=.62;const loc=(x,z)=>[TR.x+x*Math.cos(an)+z*Math.sin(an),TR.z-x*Math.sin(an)+z*Math.cos(an)];t.box(TR.x,1.02,TR.z,33,.06,8,'#2c2d30',[.9,0,0,0],an);for(let i=-3;i<=3;i++){const [x,z]=loc(i*4.4,0);t.box(x,1.06,z,2.2,.04,.3,'#e8e6de',[.9,0,0,0],an);}
  for(let i=0;i<72;i++){const a=i/72*6.2832;t.cyl(TR.x+Math.cos(a)*16.9,1.55,TR.z+Math.sin(a)*16.9,.05,1.1,'#eceae4',[.5,0,0,0],0,0,0,6);}for(const y of [1.4,2.05])t.add(new THREE.TorusGeometry(16.9,.05,5,90),mt(TR.x,y,TR.z,Math.PI/2),C('#eceae4'),[.5,0,0,0]);
  {const m=t.mesh(kotaMat());m.position.set(TR.x*(1-PS),0,TR.z*(1-PS));m.scale.set(PS,1,PS);sc.add(m);}const jet=T_.pesawatTempur();jet.position.set(TR.x,3.1,TR.z);jet.rotation.set(0,an,.10,'YZX');jet.scale.setScalar(1.1);sc.add(jet);
  const hd=[];{const r=rng(5);for(let i=0;i<900;i++){const a=r()*6.283,q=i<300?21.5+r()*1.4:27+Math.floor(r()*3)*3.4+r();if(Math.abs(Math.sin(a*2))<.07||(i>=300&&vn(a*4,q)<.45))continue;hd.push(mt(TR.x+Math.cos(a)*q,-.1,TR.z+Math.sin(a)*q,0,r()*6,0,.28+r()*.1));}}sc.add(petak(treeGeo(77,120,{h:4,leaf:.9,blobs:5}),lit({wind:.02}),hd,tint(hd.length,3)));
  // rumah & pohon
  const K=kota(sc,'A',{KP,seed:2,R:640,cz:-40,tanpa:(x,z)=>Math.hypot(x,z)<27,ok:(x,z,q)=>Math.hypot(x,z)>30+q&&Math.hypot(x-TR.x,z-TR.z)>50+q&&!(q>9&&jl(x,z,q+34))&&!(x>40&&x<190&&z<-60&&z>-190)&&!jl(x,z,q+5),isi:(x,z,e,u)=>vn(x*.012+4,z*.012)>.36&&(x<0||e<60||z<-190)&&u<.86});
  const bebas=(x,z,q)=>Math.hypot(x,z)>29&&K.kosong(x,z,q)&&!jl(x,z,9);
  pohon(sc,[1,2,3],10,r=>{const x=-600+r()*1200,z=-760+r()*1240,e=Math.hypot(x-TR.x,z-TR.z);if(e<56||!bebas(x,z,2.5)||(vn(x*.012+4,z*.012)<.36&&r()>.12))return null;return[x,0,z,.85+.3*r()];},3600);
  pohon(sc,[6,7],30,r=>{const a=-1.5+r()*2.5,q=34+r()*26;const x=TR.x+Math.cos(a)*q,z=TR.z+Math.sin(a)*q;return z<8&&bebas(x,z,4)&&!jl(x,z,11)?[x,0,z,1.15]:null;},120,{lv:460,leaf:.5});
  pohon(sc,[8],33,r=>{const a=r()*6.283,q=24+r()*9;const x=TR.x+Math.cos(a)*q,z=TR.z+Math.sin(a)*q;return !jl(x,z,8)&&bebas(x,z,1)?[x,0,z,.55]:null;},26,{lv:420,leaf:.5});
  const cam=drone({p:KP,q:[[0,0,9,0],[3.4,0,9,0],[4.5,24,7,-14],[5.6,66,3.8,-40],[6.5,72,3.6,-43],[7.1,86,4.2,-41],[7.7,122,6,-24],[8.4,170,8,12],[9,235,11,42],[10,360,16,70]],f:[[0,50],[3,54],[5.5,60],[10,64]],bk:.007});
  const lal=new Lalin(sc);const rp=new Path(Array.from({length:12},(_,i)=>V(Math.cos(i/12*6.2832)*21.3,0,Math.sin(i/12*6.2832)*21.3)),true);arus(lal,rp,{jarak:15,v:8,satu:1,off0:1.5,sama:1,seed:3});arus(lal,rp,{jarak:40,v:7,satu:1,off0:-2.4,sama:1,seed:8});lalu(sc,lal,K);
  const rang=keramaian(sc,60,4,(r,i)=>{const a=r()*6.283,q=i<34?15.4+r()*4:22+r()*10;return{x:TR.x+Math.cos(a)*q,z:TR.z+Math.sin(a)*q,y:i<34?.12:0,a:a+(i%2?1.57:-1.57),v:i%4?.8:0};});
  const fg=new GB(),fb_=new GB();bendera(fg,fb_,TR.x-20,0,TR.z-20,11,1.4);for(let i=0;i<10;i++){const a=i/10*6.28;bendera(fg,fb_,Math.cos(a)*15,0,Math.sin(a)*15,5,.7);}sc.add(fg.mesh(),fb_.mesh(lit({wind:.16})));
  sc.add(ciremai(13800,4400,6200,2900));
  return{scene:sc,env:env({az:168,el:18}),shadow:{c:t=>key([[0,0,5,0],[4,6,3,0],[6,60,2,-30],[8,120,2,-10],[10,240,2,45]])(t),e0:58,e1:320,c1:()=>V(60,0,-10)},update(t){bola.userData.up(t);lal.up(t);rang(t);K.orang(t);},camera:cam};};
