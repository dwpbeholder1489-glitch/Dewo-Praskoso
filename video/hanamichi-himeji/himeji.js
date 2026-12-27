// Kastel Himeji & benda Jepang, dimodelkan dari kode. Letak dari peta (peta.js); bentuk = tafsiran, bukan salinan foto.
import {THREE,V,C,GB,mt,rng,lit,lerp,clamp,smooth} from './mesin.js';
const PI=Math.PI;
/* tanda bahan di aM.x: .89 genting kawara, .77 plester putih, .75 batu ishigaki, .73 kayu, .71 tatami/kerikil */
export const BAHAN=`
 if(vM.x>.885&&vM.x<.895){vec2 q=vU/vec2(.36,.62);float fw=max(fwidth(q.x),fwidth(q.y)*.6);float k=1.-smoothstep(.35,1.1,fw);float a=fract(q.x)-.5;
   vec3 dx=dFdx(vW),dy=dFdy(vW);vec3 T=normalize(dx*dFdy(vU.y)-dy*dFdx(vU.y)+1e-6);float rib=smoothstep(.30,.0,abs(a));float s=sign(a)*smoothstep(0.,.12,abs(a))*smoothstep(.34,.2,abs(a));
   float jt=smoothstep(.13,.03,abs(fract(q.y)-.5));al*=.80+.35*h21(floor(q));al*=mix(1.,.50+.62*rib,k);al=mix(al,vec3(.80,.79,.76),jt*rib*.75*k+.14*(1.-k));al*=.80+.42*fb(vW.xz*.35+vW.y*.2);N=normalize(N+T*s*.75*k);ro=.55;}
 else if(vM.x>.765&&vM.x<.775){al*=.90+.13*fb(vec2(vU.x*.5+vW.y*.3,vU.y*.5));al*=1.-.16*smoothstep(.52,.8,fb(vec2(vU.x*1.7,vU.y*.16)));}
 else if(vM.x>.745&&vM.x<.755){vec2 p=vU*vec2(1.35,1.8);p+=.22*vec2(nz(p*1.3),nz(p*1.3+7.));vec2 g=floor(p),f=fract(p);float d1=9.,d2=9.;vec2 id=g;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(i,j);vec2 c=g+o;vec2 r=o+.5+.42*(vec2(h21(c),h21(c+17.))-.5)*2.*vec2(1.,.6)-f;float d=max(abs(r.x)*.9,abs(r.y)*1.15)+.25*length(r);if(d<d1){d2=d1;d1=d;id=c;}else if(d<d2)d2=d;}
   float e=d2-d1;float far=smoothstep(.25,.9,max(fwidth(p.x),fwidth(p.y)));float h=h21(id+3.);vec3 st=mix(vec3(.30,.285,.25),vec3(.56,.53,.46),h);st=mix(st,vec3(.40,.33,.25),step(.8,h21(id+9.))*.6);al=st*(.72+.5*fb(vU*2.3));al*=mix(mix(.16,1.,smoothstep(.0,.16,e)),.85,far);
   al=mix(al,vec3(.12,.17,.06),smoothstep(.56,.75,fb(vU*.35+3.))*.45);vec3 dx=dFdx(vW),dy=dFdy(vW);vec3 T=normalize(dx*dFdy(vU.y)-dy*dFdx(vU.y)+1e-6);N=normalize(N+(1.-far)*(T*(h21(id+5.)-.5)*.5+vec3(0.,(h21(id+6.)-.5)*.6,0.)));}
 else if(vM.x>.725&&vM.x<.735){al*=.62+.6*nz(vec2(vU.x*26.,vU.y*1.1)+vR*9.)+.12*nz(vW.xz*4.);}
 else if(vM.x>.705&&vM.x<.715){float n=nz(vW.xz*9.),m=nz(vW.xz*31.);float dk=1.-smoothstep(20.,90.,length(cameraPosition-vW));al*=.78+.25*fb(vW.xz*.4)+dk*(.28*(n-.5)+.45*(m-.5));}`;
let _b;export const bahan=()=>_b||(_b=lit({code:BAHAN}));
export const TL=[.89,0,0,0],PL=[.77,0,0,0],BT=[.75,0,0,0],KY=[.73,0,0,0],KR=[.71,0,0,0];
const PUTIH=C('#efece4'),ABU=C('#83888c'),GELAP=C('#1a1a1c'),KAYU=C('#3a2a1e');
export const gabung=(g0,g,M)=>{const n=new THREE.Matrix3().getNormalMatrix(M),v=V(0,0,0);for(let i=0;i<g.p.length;i+=3){v.set(g.p[i],g.p[i+1],g.p[i+2]).applyMatrix4(M);g0.p.push(v.x,v.y,v.z);v.set(g.n[i],g.n[i+1],g.n[i+2]).applyMatrix3(n).normalize();g0.n.push(v.x,v.y,v.z);}for(const k of ['c','m','u'])for(const q of g[k])g0[k].push(q);return g0;};
/* permukaan lengkung f(s,t)->V, s,t 0..1 */
export function patch(g,f,nu,nv,col,m,uv){const c=col.isColor?col:C(col),P=[],e=1e-3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu,t=j/nv,p=f(s,t);const a=f(Math.min(1,s+e),t).sub(f(Math.max(0,s-e),t)),b=f(s,Math.min(1,t+e)).sub(f(s,Math.max(0,t-e)));P.push([p,a.cross(b).normalize(),uv?uv(s,t,p):[s,t]]);}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=P[j*(nu+1)+i],b=P[j*(nu+1)+i+1],d=P[(j+1)*(nu+1)+i],e2=P[(j+1)*(nu+1)+i+1];g.tri(a[0],b[0],e2[0],[a[1],b[1],e2[1]],c,m,a[2],b[2],e2[2]);g.tri(a[0],e2[0],d[0],[a[1],e2[1],d[1]],c,m,a[2],e2[2],d[2]);}return g;}
/* pita tebal mengikuti titik-titik (bubungan, lis atap) */
const pita=(g,pts,w,h,col,m=[.7,0,0,0])=>{for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=b.clone().sub(a),L=d.length();const M=new THREE.Matrix4().lookAt(V(0,0,0),d,V(0,1,0));const p=a.clone().add(b).multiplyScalar(.5);M.setPosition(p);g.add(new THREE.BoxGeometry(w,h,L*1.06),M,col,m);}};
/* atap keliling (koshiyane): dari bibir X,Z ke badan lantai di atasnya x,z */
export function atap(g,o){const {X,Z,x,z,y0,y1}=o,lf=o.lift??.75,tb=o.tb??.34;
  for(let k=0;k<4;k++){const q=k%2,Lo=q?Z:X,Li=q?z:x,Do=q?X:Z,Di=q?x:z;const R=new THREE.Matrix4().makeRotationY(k*PI/2);const F=(dy,ov=0)=>(s,t)=>{const u=s*2-1,l=u*lerp(Lo,Li,t),d=lerp(Do,Di,t);const y=y0+(y1-y0)*(.62*t+.38*t*t)+lf*Math.pow(Math.abs(u),4)*Math.pow(1-t,1.6)+dy;return V(l,y,d).applyMatrix4(R);};
    const sl=Math.hypot(Do-Di,y1-y0);const n=o.n||18;patch(g,F(0),n,5,ABU,TL,(s,t)=>[(s*2-1)*lerp(Lo,Li,t),t*sl]);
    const f0=F(0),U_=(s,t)=>{const p=f0(s,0);const u=s*2-1;const w=V(u*lerp(Lo,Li,Math.min(1,t)),0,lerp(Do,Di,t)).applyMatrix4(R);return V(w.x,lerp(p.y-tb,y0-.05,t),w.z);};patch(g,U_,n,2,PUTIH,PL);
    patch(g,(s,t)=>{const p=f0(s,0);p.y-=t*tb;return p;},n,1,C('#b9b7b0'),[.8,0,0,0]);
    // bulatan ujung genting di bibir atap
    if(o.dot!==0){const nd=Math.round(2*Lo/.72);for(let i=0;i<=nd;i++){const p=f0(i/nd,0);g.cyl(p.x,p.y-.06,p.z,.12,.12,'#6b6f72',[.7,0,0,0],PI/2,k*PI/2,0,6);}}
    const c=[];for(let i=0;i<=6;i++)c.push(f0(1,i/6).add(V(0,.14,0)));pita(g,c,.42,.36,C('#a7aaab'));const e=c[0];g.box(e.x,e.y+.18,e.z,.5,.62,.5,'#73777a',[.7,0,0,0],PI/4+k*PI/2);}
  return g;}
/* atap pelana berlengkung (irimoya / chidori-hafu): bubungan sepanjang x dari -a..b */
export function pelana(g0,M,o){const g=new GB(),{a,b,w,h}=o,ov=o.ov??.55,n=8;const pr=q=>h*(1-q)*(1-.34*q);const L=Math.hypot(w,h);
  for(const s of [-1,1])patch(g,(u,t)=>V(lerp(-a-(o.mati?0:ov),b+ov,u),pr(t)+(t>.8?(t-.8)*.5:0),s*t*w),Math.max(2,Math.round((a+b)/1.5)),n,ABU,TL,(u,t)=>[lerp(-a,b,u),t*L]);
  const ujung=(x,d)=>{for(const s of [-1,1]){const p=[];for(let i=0;i<=n;i++)p.push(V(x+d*ov,pr(i/n)-.12,s*i/n*w));pita(g,p,.30,o.lis??.52,PUTIH,PL);for(let i=0;i<n;i++){const q=i/n,r=(i+1)/n;g.tri(V(x,0,s*q*w),V(x,pr(q),s*q*w),V(x,pr(r),s*r*w),V(d,0,0),PUTIH,PL,[q*w,0],[q*w,pr(q)],[r*w,pr(r)]);g.tri(V(x,0,s*q*w),V(x,pr(r),s*r*w),V(x,0,s*r*w),V(d,0,0),PUTIH,PL,[q*w,0],[r*w,pr(r)],[r*w,0]);}}
    // gegyo (hiasan ujung) + kisi
    g.add(new THREE.ConeGeometry(.42*h/3,.9*h/3,6),mt(x+d*(ov+.16),h-.55*h/3-.35,0,PI,0,0,[.35,1,1]),C('#d8d3c6'),PL);if(h>2.6){const nb=Math.floor(w*1.1);for(let i=-nb;i<=nb;i++){const zz=i/nb*w*.52,t=Math.abs(zz)/w;const hh=(pr(t)-.9)*.55;if(hh>.3)g.box(x+d*.05,.15+hh/2,zz,.07,hh,.10,'#55524c',[.8,0,0,0]);}}};
  ujung(b,1);if(!o.mati)ujung(-a,-1);
  const r=[V(-a-(o.mati?0:ov),h+.18,0),V((b-a)/2,h+.10,0),V(b+ov,h+.18,0)];pita(g,r,.5,o.bub??.62,C('#9a9d9f'));pita(g,r.map(p=>p.clone().add(V(0,(o.bub??.62)/2+.06,0))),.62,.14,C('#c9c8c2'));for(const [x,on] of [[b+ov,1],[-a-ov,!o.mati]])if(on)g.box(x,h+.28,0,.28,.95,.85,'#6d7174',[.7,0,0,0]);
  return gabung(g0,g,M);}
/* kara-hafu: lengkung genta di bibir atap; menghadap +x */
export function karahafu(g0,M,o){const g=new GB(),{w,h,d}=o;const f=u=>{const a=Math.abs(u);return h*(a<.55?.5+.5*Math.cos(a/.55*PI*.82):.5+.5*Math.cos(.82*PI))+(a>.55?.10*h*Math.pow((a-.55)/.45,2):0);};
  patch(g,(s,t)=>V(lerp(-d,.5,t),f(s*2-1),(s*2-1)*w),28,3,ABU,TL,(s,t)=>[t*d,(s*2-1)*w*1.1]);const p=[];for(let i=0;i<=28;i++){const u=i/14-1;p.push(V(.5,f(u)-.18,u*w));}pita(g,p,.26,.44,PUTIH,PL);patch(g,(s,t)=>V(.1,lerp(-.35,f(s*2-1),t),(s*2-1)*w),24,1,PUTIH,PL);
  g.add(new THREE.ConeGeometry(.4,.9,6),mt(.7,h-.75,0,PI,0,0,[.35,1,1]),C('#cfc7b2'),PL);pita(g,[V(-d,h+.16,0),V(.6,h+.16,0)],.36,.42,C('#9a9d9f'));return gabung(g0,g,M);}
/* jendela berkisi plester */
export function jendela(g,M,w,h,o={}){const k=new GB();k.box(0,0,.02,w+.3,h+.3,.10,'#dedad0',PL);k.box(0,0,.06,w,h,.08,o.terang?'#ffb565':'#26272a',[.5,0,o.terang||0,0]);const n=Math.max(2,Math.round(w/(o.r||.34)));for(let i=1;i<n;i++)k.box(-w/2+i*w/n,0,.13,.11,h,.10,o.kis||'#e9e5da',PL);return gabung(g,k,M);}
export function shachi(g0,M){const g=new GB();for(let i=0;i<9;i++){const t=i/8;const x=-.55*Math.sin(t*2.2),y=t*1.9;g.add(new THREE.SphereGeometry(.50*(1-t*.55),8,6),mt(x,y,0,0,0,0,[1,1,.8]),C('#6f7579'),[.45,.3,0,0]);}for(const s of [-1,1])g.box(-.52,2.15,s*.26,.16,.95,.55,'#6f7579',[.45,.3,0,0],0,s*.5,.3);g.box(.28,.25,0,.4,.34,.42,'#6f7579',[.45,.3,0,0]);return gabung(g0,g,M);}
/* dinding batu melandai melengkung untuk badan persegi */
export function pondasi(g,X,Z,h,fl=4.4){for(let k=0;k<4;k++){const q=k%2,L=q?Z:X,D=q?X:Z,R=new THREE.Matrix4().makeRotationY(k*PI/2);const F=(s,t)=>{const o=fl*Math.pow(1-t,1.7);return V((s*2-1)*(L+o),-h*(1-t),D+o).applyMatrix4(R);};patch(g,F,12,8,C('#8c877b'),BT,(s,t)=>[(s*2-1)*(L+2)+k*31,h*t]);}return g;}
const sisi=(k,x,y,D)=>new THREE.Matrix4().makeRotationY(k*PI/2).multiply(mt(x,y,D));      // bidang menghadap +z diputar
const hadap=(k,l,y,d)=>new THREE.Matrix4().makeRotationY(k*PI/2).multiply(mt(l,y,d,0,-PI/2,0)); // sumbu +x lokal menghadap luar
const badan=(g,X,Z,y0,y1)=>{for(let k=0;k<4;k++){const q=k%2,L=q?Z:X,D=q?X:Z,R=new THREE.Matrix4().makeRotationY(k*PI/2);patch(g,(s,t)=>V((s*2-1)*L,lerp(y0,y1,t),D).applyMatrix4(R),1,1,PUTIH,PL,(s,t)=>[(s*2-1)*L+k*40,lerp(y0,y1,t)]);}};
/* menara utama: 5 atap; y=0 di puncak pondasi batu */
export function tenshu(g,o={}){const T=o.terang||0;
  const B=[[13.6,10.2,0,4.3],[13.0,9.6,5.4,9.8],[10.6,7.4,12.4,16.4],[8.6,5.9,18.2,21.4],[6.7,4.8,22.7,26.4]];
  pondasi(g,13.7,10.3,14.85);for(const b of B)badan(g,...b);
  atap(g,{X:15.6,Z:12.2,x:13,z:9.6,y0:4.1,y1:6.0,n:24});atap(g,{X:15.3,Z:11.9,x:10.6,z:7.4,y0:9.5,y1:13.0,lift:.9,n:24});atap(g,{X:12.7,Z:9.5,x:8.6,z:5.9,y0:16.1,y1:18.8,lift:.85});atap(g,{X:10.5,Z:7.8,x:6.7,z:4.8,y0:21.1,y1:23.3,lift:.8});
  atap(g,{X:9.0,Z:7.1,x:6.0,z:3.7,y0:26.1,y1:28.0,lift:.95});pelana(g,mt(0,27.9,0),{a:6.0,b:6.0,w:3.75,h:3.4,ov:.5,bub:.85});for(const s of [-1,1])shachi(g,mt(s*6.1,31.7,0,0,s>0?0:PI,0,.95));
  for(const k of [1,3]){pelana(g,hadap(k,0,10.0,9),{a:0,b:5.3,w:8.6,h:7.0,ov:.8,mati:1,lis:.75,bub:.8});karahafu(g,hadap(k,0,21.6,10.9),{w:3.0,h:1.35,d:3.8});}
  for(const k of [0,2]){karahafu(g,hadap(k,0,10.0,12.3),{w:5.6,h:2.3,d:5});for(const x of [-4.9,4.9])pelana(g,hadap(k,x,16.5,5),{a:0,b:3.7,w:4.0,h:3.5,ov:.5,mati:1});pelana(g,hadap(k,0,21.5,4),{a:0,b:2.9,w:3.5,h:3.0,ov:.45,mati:1});}
  for(let k=0;k<4;k++){const q=k%2,D=i=>B[i][q?0:1]+.01,L=i=>B[i][q?1:0];
    for(let i=-3;i<=3;i++){const x=i*L(0)/3.6;if(Math.abs(i)!==0)jendela(g,sisi(k,x,2.3,D(0)),1.5,1.5,{terang:T});}
    if(k===0){const M=sisi(0,0,7.9,D(1));const b=new GB();b.box(0,0,.35,10.4,2.6,.7,PUTIH,PL);gabung(g,b,M);jendela(g,sisi(0,0,7.9,D(1)+.7),9.6,1.9,{terang:T,r:.42});for(const x of [-9.4,9.4])jendela(g,sisi(0,x,7.8,D(1)),1.8,1.5,{terang:T});}
    else for(let i=-2;i<=2;i++)jendela(g,sisi(k,i*L(1)/2.7,7.8,D(1)),1.6,1.5,{terang:T});
    for(let i=-2;i<=2;i++)jendela(g,sisi(k,i*L(2)/2.6,14.7,D(2)),1.5,1.4,{terang:T});for(let i=-1;i<=1;i++)jendela(g,sisi(k,i*L(3)/1.7,20.1,D(3)),1.5,1.2,{terang:T});
    // lantai teratas: jendela berderet + balok plester mendatar
    const n=q?3:4;for(let i=0;i<n;i++)jendela(g,sisi(k,(i-(n-1)/2)*L(4)*1.75/n,25.0,D(4)),1.7,1.35,{terang:T*1.3,r:.42});const b=new GB();for(const y of [23.75,26.0])b.box(0,y,.10,2*L(4),.24,.20,'#f4f1ea',PL);for(let i=0;i<=n;i++)b.box((i-n/2)*L(4)*1.75/n,24.9,.08,.22,2.3,.18,'#f4f1ea',PL);gabung(g,b,sisi(k,0,0,D(4)));}
  return g;}
/* yagura / menara kecil: tk = jumlah tingkat */
export function yagura(g0,M,o){const g=new GB();const {w,d}=o,tk=o.tk||1,H=o.h||3.6,T=o.terang||0;let X=w/2,Z=d/2,y=0;if(o.p)pondasi(g,X,Z,o.p,o.fl??2.4);
  for(let i=0;i<tk;i++){const top=i===tk-1;badan(g,X,Z,y,y+H);for(let k=0;k<4;k++){const q=k%2,L=q?Z:X,D=q?X:Z;const n=Math.max(1,Math.floor(L*2/4.4));for(let j=0;j<n;j++)jendela(g,sisi(k,(j-(n-1)/2)*2*L/n,y+H*.55,D),Math.min(1.2,L*.5),1.15,{terang:T});}
    const nx=X-(top?0:1.5),nz=Z-(top?0:1.3);if(!top){atap(g,{X:X+1.35,Z:Z+1.35,x:nx,z:nz,y0:y+H-.15,y1:y+H+1.5,lift:.5,n:12,dot:0});X=nx;Z=nz;y+=H+.9;}
    else{const h=Math.min(X,Z);const along=X>=Z;const ix=along?X-.2:X*.62,iz=along?Z*.62:Z-.2;atap(g,{X:X+1.3,Z:Z+1.3,x:ix,z:iz,y0:y+H-.15,y1:y+H+.15+h*.42,lift:.5,n:12,dot:0});const Mp=mt(0,y+H+.1+h*.42,0,0,along?0:PI/2,0);pelana(g,Mp,{a:along?ix:iz,b:along?ix:iz,w:along?iz:ix,h:h*.62,ov:.4,bub:.45,lis:.4});}}
  return gabung(g0,g,M);}
/* tembok plester beratap (dobei) mengikuti titik; yf = tinggi tanah */
export function dobei(g,pts,yf,o={}){const h=o.h||1.9;for(let i=0;i<pts.length-1;i++){const [ax,az]=pts[i],[bx,bz]=pts[i+1];const L=Math.hypot(bx-ax,bz-az);if(L<.6)continue;const a=Math.atan2(-(bz-az),bx-ax);const n=Math.max(1,Math.round(L/6));for(let j=0;j<n;j++){const u=(j+.5)/n,x=lerp(ax,bx,u),z=lerp(az,bz,u),y=yf(x,z),l=L/n;const k=new GB();k.box(0,h/2-.3,0,l+.02,h+.6,.34,PUTIH,PL);k.box(0,.18,0,l+.02,.4,.5,'#8a857a',BT);
    for(const s of [-1,1])patch(k,(q,t)=>V((q-.5)*(l+.02),h+.42-.42*t-.06*Math.sin(t*PI),s*t*.72),2,2,ABU,TL,(q,t)=>[(q-.5)*l,t*.8]);k.box(0,h+.46,0,l+.02,.2,.24,'#a7aaab',[.7,0,0,0]);if(o.lub!==0)for(const s of [-1,1])for(const e of [-.25,.25])k.box(e*l,h*.55,s*.175,.24,j%2?.24:.5,.02,'#2a2a2c',[.8,0,0,0]);gabung(g,k,mt(x,y,z,0,a,0));}}return g;}
/* Otemon: gerbang koraimon kayu gelap, dinding plester, atap genting. Lubang menghadap ±x (barat-timur sesuai peta) */
export function otemon(g0,M,o={}){const g=new GB();const bk=o.buka??1.25;const K='#33241a',B='#2a1d15';
  const tiang=(x,z,w,d,h)=>{g.box(x,h/2,z,d,h,w,K,KY);for(const y of [.35,2.2,4.1])g.box(x,y,z,d+.05,.22,w+.05,'#1c1d1f',[.45,.6,0,0]);};
  for(const s of [-1,1]){tiang(0,s*3.0,.95,.75,5.6);tiang(3.0,s*2.9,.5,.5,3.6);g.box(1.5,3.3,s*2.95,3,.36,.3,K,KY);g.box(0,2.8,s*4.35,.42,5.6,1.8,PUTIH,PL);
    pelana(g,mt(1.7,3.75,s*2.95),{a:1.4,b:1.7,w:1.15,h:.8,ov:.2,lis:.25,bub:.3});}
  g.box(0,5.1,0,.85,.95,8.6,K,KY);g.box(0,5.95,0,.6,.5,10.0,K,KY);for(let i=-7;i<=7;i++)g.box(0,6.25,i*.7,3.4,.2,.16,K,KY);for(const x of [-1.35,1.35])g.box(x,6.05,0,.22,.26,10.6,K,KY);
  pelana(g,mt(0,6.35,0,0,PI/2,0),{a:5.0,b:5.0,w:2.55,h:1.95,ov:.45,bub:.8,lis:.42});for(const s of [-1,1])g.box(0,8.95,s*5.4,.5,.9,.35,'#6d7174',[.7,0,0,0]);
  for(const s of [-1,1]){const p=new GB();p.box(0,2.35,-s*1.25,.16,4.4,2.45,B,KY);for(let i=0;i<5;i++)p.box(-.10,.45+i*.95,-s*1.25,.06,.18,2.4,'#1b1c1e',[.4,.65,0,0]);for(let i=0;i<5;i++)for(let j=0;j<5;j++)p.add(new THREE.SphereGeometry(.06,6,5),mt(-.15,.45+i*.95,-s*(.25+j*.5)),C('#2d2e30'),[.35,.7,0,0]);gabung(g,p,mt(0,0,s*2.5,0,-s*bk,0));}
  return gabung(g0,g,M);}
/* jembatan kayu Sakuramon: dari a ke b */
export function jembatan(g0,a,b,y,w=8){const L=a.distanceTo(b)+3,an=Math.atan2(-(b.z-a.z),b.x-a.x);const g=new GB(),c=['#8a6242','#7c573a','#94694a'];const f=x=>.75*(1-Math.pow(2*x/L,2));const n=Math.round(L/.36);for(let i=0;i<n;i++){const x=(i+.5)/n*L-L/2;g.box(x,f(x),0,.33,.14,w,c[i%3],KY,0,0,Math.atan(-3*x/L/L*2));}
  for(const s of [-1,1]){for(let i=0;i<=8;i++){const x=(i/8-.5)*L;g.box(x,f(x)+.55,s*(w/2-.2),.30,1.5,.30,'#7a5338',KY);g.add(new THREE.ConeGeometry(.17,.42,8),mt(x,f(x)+1.72,s*(w/2-.2)),C('#4c6b5a'),[.35,.6,0,0]);g.cyl(x,f(x)+1.42,s*(w/2-.2),.17,.24,'#4c6b5a',[.35,.6,0,0],0,0,0,10);}
    for(const h of [.42,.78,1.12]){const p=[];for(let i=0;i<=16;i++){const x=(i/16-.5)*L;p.push(V(x,f(x)+h,s*(w/2-.2)));}pita(g,p,.14,.16,C('#84593b'),KY);}const p=[];for(let i=0;i<=16;i++){const x=(i/16-.5)*L;p.push(V(x,f(x)-.32,s*(w/2-.15)));}pita(g,p,.3,.55,C('#6b4931'),KY);}
  for(let i=1;i<6;i++)for(const s of [-1,0,1]){const x=(i/6-.5)*L;g.cyl(x,-2.4,s*w*.4,.2,5.4,'#5a3d2a',KY,0,0,0,9);if(!s)g.box(x,-.35,0,.34,.36,w,'#5a3d2a',KY);}
  return gabung(g0,g,mt((a.x+b.x)/2,y,(a.z+b.z)/2,0,an,0));}
/* pohon sakura: batang bercabang + gumpalan bunga. q = jumlah bunga, sz = besar bunga */
export function sakura(seed,q=2600,sz=.13,o={}){const r=rng(seed),g=new GB(),bk=C('#3b2b26'),m=[.9,0,0,0],P=[];const H=o.h||7;
  const btg=(a,b,r0,r1)=>{if(r0<(o.tipis||0))return;const d=b.clone().sub(a);g.add(new THREE.CylinderGeometry(r1,r0,d.length()*1.03,q>4000?8:5),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)),bk,m);};
  const cab=(p,d,L,rd,n)=>{let a=p,di=d.clone();const s=n?3:2;for(let i=0;i<s;i++){const b=a.clone().addScaledVector(di,L/s);btg(a,b,rd*(1-i/s*.4),rd*(1-(i+1)/s*.4));a=b;di.add(V((r()-.5)*.5,(r()-.35)*.28-(n<2?.10:0),(r()-.5)*.5)).normalize();if(n<3)P.push([b,.55+.25*n*r()+.45*r()]);if(n>0&&i>0||n>2){const k=n>2?1:2;for(let j=0;j<k;j++)cab(b,di.clone().add(V((r()-.5)*1.9,(r()-.3)*.7,(r()-.5)*1.9)).normalize(),L*.62,rd*.52,n-1);}}if(n>0)cab(a,di,L*.6,rd*.55,n-1);};
  btg(V(0,-.6,0),V(.12,H*.24,.05),.40,.30);const nl=5;for(let i=0;i<nl;i++){const a=i/nl*2*PI+r()*.7;cab(V(.12,H*(.21+.04*r()),.05),V(Math.cos(a)*1.0,.72+.35*r(),Math.sin(a)*1.0).normalize(),H*.52,.19,2);}
  const c1=C(o.c1||'#e58fae'),c2=C(o.c2||'#fff0f3'),ct=V(0,H*.5,0);
  for(let i=0;i<q;i++){const [b,R]=P[Math.floor(r()*P.length)];const u=r()*2-1,a=r()*2*PI,s=Math.sqrt(1-u*u),k=R*(o.leb||1)*(.35+.7*Math.cbrt(r()));const n=V(s*Math.cos(a),u,s*Math.sin(a)),p=V(b.x+n.x*k,b.y+n.y*k*.72,b.z+n.z*k);const z=sz*(.7+r()*.7);const nn=p.clone().sub(ct).normalize().multiplyScalar(.55).add(n).normalize();const t1=V(r()-.5,r()-.5,r()-.5).cross(nn).normalize(),t2=nn.clone().cross(t1).normalize();t1.addScaledVector(nn,(r()-.5)*1.1).normalize();const c=c1.clone().lerp(c2,clamp(.42+.5*(p.y/H-.55)+.7*(r()-.35)));const w=[.8,0,0,1],uv=[0,p.y/H*.9];const A=p.clone().addScaledVector(t1,z),B=p.clone().addScaledVector(t2,z),D=p.clone().addScaledVector(t1,-z),E=p.clone().addScaledVector(t2,-z);g.tri(A,B,D,nn,c,w,[1,0],[0,1],[-1,0]);g.tri(A,D,E,nn,c,w,[1,0],[-1,0],[0,-1]);}
  return g.geo();}
/* bunga lima kelopak dipotong di shader */
export const BUNGA=`if(vM.w>.5){float r=length(vU),a=atan(vU.y,vU.x);float k=.40+.30*pow(abs(cos(a*2.5)),.55);if(r>k)discard;al*=mix(vec3(.93,.62,.70),vec3(1.05),smoothstep(.04,.30,r));al=mix(al,vec3(.85,.62,.25),smoothstep(.07,.03,r)*.8);}`;
/* pinus taman: batang meliuk, bantalan daun datar */
export function pinus(seed,o={}){const r=rng(seed),g=new GB(),bk=C('#4a382c');let p=V(0,-.3,0),d=V(.25,1,.1).normalize();const n=7,H=o.h||6;const pad=(c,R)=>{for(let i=0;i<(o.q||420);i++){const a=r()*2*PI,k=Math.sqrt(r())*R;const y=(1-(k/R)**2)*R*.32*r();const q=V(c.x+Math.cos(a)*k,c.y+y,c.z+Math.sin(a)*k);const L=.34*(o.s||1),b=r()*2*PI;const t=V(Math.cos(b)*L,L*(.5+r()*.7),Math.sin(b)*L);const s=V(-Math.sin(b)*.05,0,Math.cos(b)*.05);const cc=C('#1f3a1c').lerp(C('#5f7f35'),r()*.7+y/R);g.tri(q.clone().add(s),q.clone().sub(s),q.clone().add(t),V(Math.cos(a)*.3,1,Math.sin(a)*.3).normalize(),cc,[.8,0,0,1],[0,.2],[0,.2],[0,.3]);}};
  for(let i=0;i<n;i++){const b=p.clone().addScaledVector(d,H/n);const e=b.clone().sub(p);g.add(new THREE.CylinderGeometry(lerp(.24,.07,(i+1)/n),lerp(.24,.07,i/n),e.length()*1.05,7),new THREE.Matrix4().compose(p.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),e.normalize()),V(1,1,1)),bk,[.9,0,0,0]);p=b;d.add(V((r()-.5)*1.1,.12,(r()-.5)*1.1)).normalize();if(i>1){const a=r()*2*PI,R=lerp(1.9,1.0,i/n);const c=p.clone().add(V(Math.cos(a)*R*.8,.1,Math.sin(a)*R*.8));pad(c,R);const e2=c.clone().sub(p);g.add(new THREE.CylinderGeometry(.04,.08,e2.length(),5),new THREE.Matrix4().compose(p.clone().add(c).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),e2.normalize()),V(1,1,1)),bk,[.9,0,0,0]);}}pad(p,1.1);return g.geo();}
export function batu(seed){const r=rng(seed),g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position,a=[...Array(9)].map(()=>[V(r()-.5,r()*.8-.2,r()-.5).normalize(),.62+r()*.3]);const v=V(0,0,0);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);for(const [n,d] of a){const k=v.dot(n)-d;if(k>0)v.addScaledVector(n,-k*.9);}p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();const b=new GB();b.add(g,null,C('#8b867b'),[.9,0,0,0]);return b.geo();}
/* lentera batu */
export function toro(g,x,y,z,s=1){const k=new GB(),c='#9a958a',m=[.9,0,0,0];k.cyl(0,.12,0,.42,.24,c,m,0,0,0,6);k.cyl(0,.75,0,.15,1.1,c,m,0,0,0,12);k.cyl(0,1.36,0,.36,.18,c,m,0,0,0,6,.40);k.cyl(0,1.66,0,.24,.42,'#ffbf70',[.6,0,2.2,0],0,0,0,6);for(let i=0;i<6;i++){const a=i/6*2*PI;k.box(Math.cos(a)*.27,1.66,Math.sin(a)*.27,.08,.44,.08,c,m,-a);}k.add(new THREE.ConeGeometry(.62,.42,6),mt(0,2.05,0),C(c),m);k.add(new THREE.SphereGeometry(.12,8,6),mt(0,2.32,0),C(c),m);return gabung(g,k,mt(x,y,z,0,0,0,s));}
