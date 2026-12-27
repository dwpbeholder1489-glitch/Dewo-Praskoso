// Medan Himeji dari peta + bukit kastel (kontur bukit = tafsiran, tidak ada di peta).
import {THREE,V,C,GB,mt,rng,lit,inst,fbm,ridge,lerp,clamp,smooth,U,COMMON} from './mesin.js';
import {treeGeo,terrain,petak,tint,rumah} from './model.js';
import {PETA} from './peta.js';import * as J from './himeji.js';
lit.clip=true; // semua bahan bisa dipotong di garis air untuk cermin
export const T1=[[-47,6],[-38,40],[-29,62],[21,73],[45,25],[59,0],[56,-25],[21,-44],[-24,-50],[-36,-19]];
export const luar=(P,d)=>{const n=P.length,c=P.reduce((a,p)=>[a[0]+p[0]/n,a[1]+p[1]/n],[0,0]);return P.map((p,i)=>{const N=(a,b)=>{const x=b[1]-a[1],z=-(b[0]-a[0]),l=Math.hypot(x,z);const s=(x*((a[0]+b[0])/2-c[0])+z*((a[1]+b[1])/2-c[1]))<0?-1:1;return[x/l*s,z/l*s];};const u=N(P[(i+n-1)%n],p),v=N(p,P[(i+1)%n]);let x=u[0]+v[0],z=u[1]+v[1];const l=x*x+z*z;return[p[0]+x*2*d/Math.max(l,1.2),p[1]+z*2*d/Math.max(l,1.2)];});};
export const T2=luar(T1,14),T3=luar(T1,30);
export const NISHI=[[-266,56],[-240,26],[-185,9],[-147,-6],[-140,20],[-160,137],[-238,140],[-243,95]];
export const DALAM=[[-266,282],[-215,304],[-209,296],[-179,314],[-161,330],[-162,336],[-98,353],[-97.6,372],[-97.2,394],[-94,397],[-78,395.5],[-41,407],[10,342],[62,340],[66,240],[88,214],[100,196],[52,110],[120,70],[150,20],[140,0],[60,-85],[-60,-110],[-170,-20],[-275,20],[-290,60],[-250,140]];
export const YT=[30,20.5,11.5,11];
/* raster 1 meter */
const X0=-600,Z0=-360,NX=1000,NZ=900;
const cv=()=>{const c=document.createElement('canvas');c.width=NX;c.height=NZ;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,NX,NZ);x.fillStyle='#fff';x.strokeStyle='#fff';x.lineJoin='round';return x;};
const jl=(x,p,tutup=true)=>{x.beginPath();p.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a-X0,b-Z0));if(tutup)x.closePath();};
const ambil=x=>{const d=x.getImageData(0,0,NX,NZ).data,o=new Float32Array(NX*NZ);for(let i=0;i<o.length;i++)o[i]=d[i*4]/255;return o;};
const ras=(polys,kikis=0)=>{const x=cv();for(const p of polys){jl(x,p);x.fill();if(kikis){x.strokeStyle='#000';x.lineWidth=kikis*2;x.stroke();}}return ambil(x);};
const bl=(A,x,z,luarv=0)=>{const u=x-X0,v=z-Z0;if(u<0||v<0||u>=NX-1||v>=NZ-1)return luarv;const i=u|0,j=v|0,f=u-i,g=v-j,k=j*NX+i;return (A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+NX]*(1-f)+A[k+NX+1]*f)*g;};
const mAir=(()=>{const x=cv();for(const p of PETA.air){jl(x,p);x.fill();}x.fillStyle='#000';for(const p of PETA.pulau){jl(x,p);x.fill();}return ambil(x);})();
const mD=ras([DALAM],1),m3=ras([T3],1),m2=ras([T2],1),m1=ras([T1],1),mN=ras([NISHI],1);
const mJ=(()=>{const x=cv();x.lineCap='round';for(const [w,p] of PETA.jalan){jl(x,p,false);x.lineWidth=w;x.stroke();}return ambil(x);})();
const mB=(()=>{const x=cv();for(const b of PETA.b){x.save();x.translate(b[0]-X0,b[1]-Z0);x.rotate(-b[4]);x.fillRect(-b[2]/2-1.5,-b[3]/2-1.5,b[2]+3,b[3]+3);x.restore();}jl(x,[[-16,-9],[29,-6],[27,22],[-22,20],[-26,-38],[30,-38],[29,-6]]);x.fill();return ambil(x);})();
export const air=(x,z)=>bl(mAir,x,z),jalanM=(x,z)=>bl(mJ,x,z),bangun=(x,z)=>bl(mB,x,z),dlm=(x,z)=>bl(mD,x,z),bukitM=(x,z)=>bl(m3,x,z);
export const hf=(x,z)=>{let y=2.1+.5*(fbm(x*.03,z*.03,3)-.5);const d=bl(mD,x,z);y=lerp(y,3.3+.4*(fbm(x*.04,z*.04,3)-.5),d);
  y=lerp(y,YT[3],bl(mN,x,z));y=lerp(y,YT[2],bl(m3,x,z));y=lerp(y,YT[1],bl(m2,x,z));y=lerp(y,YT[0],bl(m1,x,z));
  if(x>-460&&x<-296&&z>20&&z<215)y=lerp(y,.8+.9*fbm(x*.05,z*.05,3),smooth(-296,-303,x)*(1-bl(mD,x,z)));const a=bl(mAir,x,z);y=lerp(y,-2.4,smooth(.15,.85,a));const D=Math.hypot(x,z);if(D>620){const u=clamp(.55-z/D*.75);y+=smooth(620,2600,D)*u*215*smooth(.22,.95,fbm(x*.0011+2.3,z*.0011+5,6))*1.25;}return y;};
const D_=(x,z)=>Math.hypot(x,z);const lapang=(x,z)=>x>-108&&x<-2&&z>178&&z<300;
const warna=(x,y,z,n)=>{const c=C('#50652f').lerp(C('#7d8a45'),fbm(x*.03+3,z*.03,4));const j=jalanM(x,z);if(lapang(x,z))c.lerp(C('#8f9a55'),.6);if(dlm(x,z)>.5&&!lapang(x,z))c.lerp(C('#a89c82'),.35);c.lerp(C('#b3a892'),j*.92);if(bukitM(x,z)>.5||bl(mN,x,z)>.5)c.lerp(C('#a49a84'),.35);if(y<.6)c.copy(C('#26352a'));if(D_(x,z)>700)c.lerp(C('#46655f'),.8);if(n.y<.7&&D_(x,z)<700)c.lerp(C('#6b604c'),.5);return c;};
/* dinding batu mengikuti poligon: bibir atas tepat di garis, kaki melebar ke luar */
export function batuKeliling(g,P,yt,yb,o={}){const n=P.length,h=yt-yb,B=luar(P,h*(o.m??.34)),I=luar(P,-2);let u0=0;for(let i=0;i<n;i++){if(o.lewat&&o.lewat(P[i],P[(i+1)%n]))continue;const a=P[i],b=P[(i+1)%n],A=B[i],D=B[(i+1)%n],L=Math.hypot(a[0]-b[0],a[1]-b[1]);const u=u0;
    J.patch(g,(s,t)=>{const k=Math.pow(1-t,1.5);return V(lerp(lerp(a[0],b[0],s),lerp(A[0],D[0],s),k),yb+h*t,lerp(lerp(a[1],b[1],s),lerp(A[1],D[1],s),k));},Math.max(2,Math.round(L/5)),6,'#8c877b',J.BT,(s,t)=>[u+s*L,t*h]);
    const p=V(a[0],yt+.04,a[1]),q=V(b[0],yt+.04,b[1]),r=V(I[(i+1)%n][0],yt+.04,I[(i+1)%n][1]),s=V(I[i][0],yt+.04,I[i][1]);g.tri(p,q,r,V(0,1,0),C('#9b9482'),[.9,0,0,0]);g.tri(p,r,s,V(0,1,0),C('#9b9482'),[.9,0,0,0]);u0+=L;}return g;}
const M4=(b,y)=>mt(b[0],y,b[1],0,b[4],0);
/* seluruh kompleks kastel */
export function kastel(sc,o={}){const T=o.terang||0,m=J.bahan();const g=new GB();
  const u=new GB();J.tenshu(u,{terang:T});J.gabung(g,u,mt(10.9,45,6.5,0,-.093,0));
  const ko=(x,z,w,d,y,tk,h,r=-.093,p=y-30)=>J.yagura(g,mt(x,y,z,0,r,0),{w,d,tk,h,p,fl:2.2,terang:T});
  ko(-17,5.5,9.5,9,40,3,3.7);ko(-18.5,-26,11,11.5,40.5,3,4.3);ko(20,-28,9,8,39.5,3,3.5);ko(-17.6,-10,5,22,39.6,2,3.0);ko(1,-29,28,5,39.4,2,2.9);ko(-7.5,8,9,5,39.6,2,2.9);sc.add(g.mesh(m));
  const w=new GB();batuKeliling(w,T1,YT[0],YT[1]-1);batuKeliling(w,T2,YT[1],YT[2]-1);batuKeliling(w,T3,YT[2],2.5);batuKeliling(w,NISHI,YT[3],2.5);
  batuKeliling(w,DALAM,3.5,-2.6,{m:.22,lewat:(a,b)=>(a[1]+b[1])/2<140});sc.add(w.mesh(m));
  const d=new GB();const kel=(P,y,s=.75)=>J.dobei(d,[...luar(P,-s),luar(P,-s)[0]],()=>y);kel(T1,YT[0]);kel(T2,YT[1]);kel(T3,YT[2]);kel(NISHI,YT[3]);sc.add(d.mesh(m));
  // yagura & rumah menurut tapak peta
  const y=new GB();for(const b of PETA.b){const D=Math.hypot(b[0],b[1]);const dl=dlm(b[0],b[1])>.5;if(!dl||D<34||(Math.abs(b[0])<26&&Math.abs(b[1])<42)||b[2]*b[3]>900||Math.min(b[2],b[3])<3.2)continue;if(Math.abs(b[0]+73.7)<2&&Math.abs(b[1]-369)<2)continue;
    const hb=Math.max(hf(b[0],b[1]),2.5),kas=D<150||bl(mN,b[0],b[1])>.3;if(o.saring&&!o.saring(b))continue;J.yagura(y,M4(b,hb),{w:b[2],d:b[3],tk:kas&&Math.min(b[2],b[3])>8?2:1,h:kas?3.4:3.0,terang:T});}
  for(const [x,z,t] of [[-36,58,2],[42,28,2],[-60,8,2],[-160,130,2],[60,-22,2]])J.yagura(y,mt(x,Math.max(hf(x,z),11),z,0,.1,0),{w:9,d:7.5,tk:t,h:3.4,terang:T});sc.add(y.mesh(m));return sc;}
/* kota di luar parit: tapak dari peta, tinggi/atap tafsiran */
export function kota(sc,o={}){const g=new GB(),r=rng(4);const rf=['#565b60','#63676b','#4c5156','#6f6a64','#5a5350'],wl=['#d9d3c6','#c9c0b0','#e2ddd2','#b9ad9a','#a8a59e'];
  const bk=b=>{const L=b[2]*b[3];const M=[b[0],Math.max(hf(b[0],b[1]),2)-.3,b[1],b[4]];if(L<700)rumah(g,...M,{jenis:r()<.5?'pelana':'limas',w:Math.max(b[2],3.4),d:Math.max(b[3],3.4),h:L<60?3.2:5.4+r()*1.4,rh:1.5+Math.min(b[2],b[3])*.12,ov:.5,wall:wl[Math.floor(r()*5)],roof:rf[Math.floor(r()*5)]});else{const h=9+r()*5;g.box(M[0],M[1]+h/2,M[2],b[2],h,b[3],wl[Math.floor(r()*5)],[.86,0,0,0],b[4]);}};
  for(const b of PETA.b)if(dlm(b[0],b[1])<.5&&Math.min(b[2],b[3])>2)bk(b);
  for(let i=0;i<(o.n??1500);i++){const a=r()*6.283,D=560+r()*1500,x=Math.cos(a)*D,z=Math.sin(a)*D;if(x>-540&&x<330&&z>-300&&z<490||hf(x,z)>16||z<-280&&Math.abs(x)<700)continue;bk([x,z,7+r()*9,7+r()*8,-.26+(r()<.5?0:1.57)]);}
  sc.add(g.mesh(J.bahan()));}
/* pohon: titik dari peta; jenis sakura/hijau dipilih kreatif */
export function pohon(sc,cam,o={}){const r=rng(21),L=[[[],[],[]],[[],[]],[[],[]],[[]]];const S=[];const ok=(x,z)=>air(x,z)<.1&&bangun(x,z)<.2;
  for(const [x,z] of PETA.pohon)S.push([x,z,r()<(o.sak??.72),.85+r()*.45]);
  let n=0,g=0;while(n<(o.bukit??900)&&g++<30000){const x=-300+r()*480,z=-150+r()*330;const b=bukitM(x,z)>.5,ni=bl(mN,x,z)>.5,lereng=dlm(x,z)>.5&&z<60;if(!(b||ni||lereng)||!ok(x,z)||bl(m1,x,z)>.5||jalanM(x,z)>.2&&r()<.8)continue;S.push([x,z,r()<(b?.55:.35),.7+r()*.5]);n++;}
  n=0;g=0;while(n<(o.kota??700)&&g++<20000){const x=-600+r()*1000,z=-400+r()*950;if(dlm(x,z)>.3||!ok(x,z)||jalanM(x,z)>.1)continue;S.push([x,z,r()<.25,.7+r()*.6]);n++;}
  for(const q of o.tambah||[])S.push(q);
  const hij=[],hijJ=[];for(const [x,z,sk,s] of S){if(o.bebas&&o.bebas(x,z))continue;const d=Math.hypot(x-cam.x,z-cam.z);if(o.maks&&d>o.maks)continue;const M=mt(x,hf(x,z)-.15,z,0,r()*6.3,0,s);if(sk){const k=d<24?3:d<(o.dekat??46)?0:d<(o.tengah??170)?1:2;const l=L[k];l[Math.floor(r()*l.length)].push(M);}else (d<130?hij:hijJ).push(M);}
  const W=w=>lit({wind:w});[[13000,.135],[2300,.32],[420,.72],[42000,.082]].forEach(([q,z],k)=>L[k].forEach((l,i)=>{if(l.length)sc.add(petak(J.sakura(11+k*7+i*3,q,z,{h:7.2,leb:k?1.05:1}),lit({code:J.BUNGA}),l,tint(l.length,5+k+i,'#f6dbe3','#ffffff'),90));}));
  const tg=(q,l,a)=>l.length&&sc.add(petak(treeGeo(61,q,{h:8,leaf:a,blobs:11,c1:'#1f3d18',c2:'#5e7f33'}),W(.03),l,tint(l.length,9,'#a9b690','#fff6dc'),110));tg(1100,hij,.42);tg(170,hijJ,1.05);
  console.log('pohon',L.map(l=>l.map(a=>a.length).join('+')).join(' / '),'hijau',hij.length,hijJ.length);}
/* air: cermin + riak halus */
export function muka(sc,o={}){const uR={value:null},uRes={value:new THREE.Vector2(1,1)};const w=new THREE.PlaneGeometry(1100,1000);w.rotateX(-Math.PI/2);w.translate(-100,0,90);
  const m=new THREE.Mesh(w,new THREE.ShaderMaterial({uniforms:{...U,uR,uRes},vertexShader:'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
    fragmentShader:COMMON+`varying vec3 vW;uniform sampler2D uR;uniform vec2 uRes;float hh(vec2 p){float t=uT;return nz(p*.9+vec2(t*.4,t*.25))*.6+nz(p*2.3-vec2(t*.5,-t*.35))*.27+nz(p*5.5+vec2(-t*.7,t*.6))*.11;}
    void main(){vec2 p=vW.xz;float e=.10,h=hh(p);vec3 v=normalize(cameraPosition-vW);float d=length(cameraPosition-vW);float am=${(o.riak??.10).toFixed(3)}/(1.+d*.012);vec2 g=vec2(hh(p+vec2(e,0.))-h,hh(p+vec2(0.,e))-h)/e*am;vec3 N=normalize(vec3(-g.x,1.,-g.y));
     vec2 uv=gl_FragCoord.xy/uRes+vec2(g.x*.09,-abs(g.y)*.14);vec4 q4=texture2D(uR,clamp(uv,.002,.998));vec3 R=reflect(-v,N);vec3 rf=mix(sky(normalize(vec3(R.x,abs(R.y)+.01,R.z))),q4.rgb,clamp(q4.a,0.,1.));float F=.05+.95*pow(1.-max(dot(v,N),0.),3.6);
     vec3 bd=mix(vec3(.016,.045,.036),vec3(.05,.105,.07),smoothstep(.25,.75,fb(p*.05)));vec3 c=mix(bd*(.5+uSun.y),rf,clamp(F*1.1+.16,0.,.95));vec3 H=normalize(v+uSun);c+=uSunCol*pow(max(dot(N,H),0.),700.)*.8;gl_FragColor=vec4(fogc(c,vW),1.);}`}));
  m.userData.noShadow=m.userData.noMirror=true;m.frustumCulled=false;sc.add(m);return(e,c)=>{uRes.value.set(e.w,e.h);uR.value=e.mirror(sc,c,0);};}
export const tanah=(sc,cx,cz,o={})=>sc.add(terrain(hf,{R:o.R||4200,n:o.n||520,p:o.p||2.7,cx,cz,col:warna}));
/* kelopak beterbangan & terapung */
export function kelopak(sc,n,fn,s=.045){const g=new GB();const c=C('#ffd9e4');const k=[[0,-1],[.62,-.35],[.7,.35],[.18,.95],[0,.75],[-.18,.95],[-.7,.35],[-.62,-.35]].map(([a,b])=>V(a,.22*a*a,b));for(let i=1;i<7;i++)g.tri(k[0],k[i],k[i+1],V(0,1,0),c,[.7,0,.12,2],[0,0],[0,0],[0,0]);const r=rng(77),m=[];for(let i=0;i<n;i++){const p=fn(r,i);if(p)m.push(mt(p[0],p[1],p[2],p[3]?0:r()*6,r()*6,p[3]?0:r()*6,s*(.7+r()*.7)));}const q=inst(g.geo(),lit(),m);q.userData.noShadow=true;sc.add(q);}
