// Benda alam (turunan dari video/pulang-kereta) + kota, kendaraan, dan tengara Majalengka.
import {THREE,V,C,GB,mt,rng,lit,inst,fbm,ridge,vn,lerp,clamp,smooth,Path,STD} from './mesin.js';
const R_=[.9,0,0,0];
/* pohon daun lebar */
export function treeGeo(seed,leaves=420,o={}){const r=rng(seed);const g=new GB();const bark=C(o.bark||'#4b3a2a');
  const H_=o.h||6;g.cyl(0,H_*.22,0,.30,H_*.5,bark,R_,0,0,0,7,.18);const bl=[];const nb=o.blobs||7;
  for(let i=0;i<nb;i++){const a=r()*6.28,rad=(i?1:.0)*(.5+r()*.55)*H_*.30;bl.push([Math.cos(a)*rad,H_*(.46+r()*.40),Math.sin(a)*rad,H_*(.17+r()*.12)]);
    const b=bl[i];const d=V(b[0],b[1]-H_*.4,b[2]);const L=d.length();const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize());g.add(new THREE.CylinderGeometry(.03,.1,L,5),new THREE.Matrix4().compose(V(b[0]/2,H_*.4+d.y/2,b[2]/2),q,V(1,1,1)),bark,R_);}
  const c1=C(o.c1||'#2f5a1e'),c2=C(o.c2||'#7da23a');const mid=V(0,H_*.68,0);
  for(let i=0;i<leaves;i++){const b=bl[i%nb];const u=r()*2-1,a=r()*6.283,s=Math.sqrt(1-u*u),R=b[3]*(.72+.35*r());const n=V(s*Math.cos(a),u,s*Math.sin(a));const p=V(b[0]+n.x*R,b[1]+n.y*R*.8,b[2]+n.z*R);
    const sz=(o.leaf||.42)*(.7+r()*.7);const t1=V(r()-.5,r()-.5,r()-.5).cross(n).normalize(),t2=n.clone().cross(t1).addScaledVector(n,(r()-.5)*.9).normalize();
    const nn=p.clone().sub(mid).normalize().multiplyScalar(.6).add(n).normalize();const k=clamp((p.y/H_-.4)*1.5+(r()-.5)*.6);const c=c1.clone().lerp(c2,k);const w=[.75,0,0,1];
    const A=p.clone().addScaledVector(t1,sz),B=p.clone().addScaledVector(t2,sz*.55),D=p.clone().addScaledVector(t1,-sz),E=p.clone().addScaledVector(t2,-sz*.55);const uv=[0,p.y/H_];g.tri(A,B,D,nn,c,w,uv,uv,uv);g.tri(A,D,E,nn,c,w,uv,uv,uv);}
  return g.geo();}
/* kelapa */
export function palmGeo(seed,H_=9,o={}){const r=rng(seed);const g=new GB();const bark=C('#6b5a45');const bend=(r()-.3)*1.6;
  let pp=V(0,-.5,0);const at=k=>V(bend*k*k*1.6,H_*k,0);for(let i=0;i<9;i++){const a=at(i/9),b=at((i+1)/9);const d=b.clone().sub(a);g.add(new THREE.CylinderGeometry(lerp(.2,.12,(i+1)/9),lerp(.2,.12,i/9)+.02,d.length(),7),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)),bark,R_);}
  const top=at(1);const c1=C(o.c1||'#3f6a22'),c2=C(o.c2||'#93b040');const nf=o.fr||17;
  for(let f=0;f<nf;f++){const a=f*2.4+r()*.3,el=lerp(1.15,-.35,f/nf),L=3.1+r()*.9;const dir=V(Math.cos(a),0,Math.sin(a)),sd=V(-dir.z,0,dir.x);const q=k=>top.clone().addScaledVector(dir,L*k*Math.cos(el*(1-k*.3))).add(V(0,L*(Math.sin(el)*k-.95*k*k*.75),0));
    const n=o.lf||15;for(let i=1;i<=n;i++){const k=i/n,p=q(k),p0=q(k-.5/n);const w=1.05*Math.sin(Math.PI*Math.pow(k*.92+.06,.7))*(.8+r()*.3);for(const s of [-1,1]){const tip=p.clone().addScaledVector(sd,s*w).addScaledVector(dir,.35).add(V(0,-.42*w-.08*r(),0));const c=c1.clone().lerp(c2,.3+.6*r()*k);const nn=V(sd.x*s*.35,1,sd.z*s*.35).normalize();const uv=[0,1+k*.5];g.tri(q(k-1.15/n),q(k+.1/n),tip,nn,c,[.5,0,0,1],uv,uv,uv);}
      if(i>1)g.tri(q(k-1/n),p,p.clone().add(V(0,.05,0)),V(0,1,0),c1,[.6,0,0,1],uvv,uvv,uvv);}}
  for(let i=0;i<5;i++){const a=i*1.3;g.add(new THREE.IcosahedronGeometry(.17,1),mt(top.x+Math.cos(a)*.26,top.y-.22,Math.sin(a)*.26),C('#7c7a2c'),[.6,0,0,0]);}
  return g.geo();}
const uvv=[0,1.2];
/* rumpun rumput / padi */
export function tuftGeo(seed,n=7,h=.55,w=.03,c1='#3d5a1c',c2='#b7c050',spread=.22){const r=rng(seed);const g=new GB();const a_=C(c1),b_=C(c2);for(let i=0;i<n;i++){const a=r()*6.28,rd=r()*spread,x=Math.cos(a)*rd,z=Math.sin(a)*rd,hh=h*(.6+r()*.6),d=r()*6.28,ln=hh*(.15+r()*.4);const sx=Math.cos(d+1.57)*w,sz=Math.sin(d+1.57)*w;const m=V(x+Math.cos(d)*ln*.35,hh*.6,z+Math.sin(d)*ln*.35),t=V(x+Math.cos(d)*ln,hh,z+Math.sin(d)*ln);
    const A=V(x-sx,0,z-sz),B=V(x+sx,0,z+sz),D=V(m.x+sx*.7,m.y,m.z+sz*.7),E=V(m.x-sx*.7,m.y,m.z-sz*.7);const nn=V(Math.cos(d)*.35,1,Math.sin(d)*.35).normalize();const w0=[.6,0,0,1];const cm=a_.clone().lerp(b_,.6);
    const push=(P,c,u)=>{g.p.push(P.x,P.y,P.z);g.n.push(nn.x,nn.y,nn.z);g.c.push(c.r,c.g,c.b);g.m.push(...w0);g.u.push(0,u);};
    push(A,a_,0);push(B,a_,0);push(D,cm,.6);push(A,a_,0);push(D,cm,.6);push(E,cm,.6);push(E,cm,.6);push(D,cm,.6);push(t,b_,1);}return g.geo();}
/* medan: kisi rapat di tengah, renggang di jauh */
export function terrain(hf,o){const n=o.n||260,R=o.R,p=o.p||2.2,cx=o.cx||0,cz=o.cz||0;const g=new THREE.BufferGeometry();const N1=n+1;const pos=new Float32Array(N1*N1*3),nor=new Float32Array(N1*N1*3),col=new Float32Array(N1*N1*3),M=new Float32Array(N1*N1*4),uv=new Float32Array(N1*N1*2);
  const f=u=>{const s=u*2-1;return Math.sign(s)*(Math.abs(s)*.12+Math.pow(Math.abs(s),p)*.88)*R;};
  for(let j=0;j<N1;j++)for(let i=0;i<N1;i++){const x=cx+f(i/n)*(o.ax||1),z=cz+f(j/n)*(o.az||1),k=j*N1+i,y=hf(x,z);pos.set([x,y,z],k*3);const e=Math.max(.35,.01*Math.hypot(x-cx,z-cz));const nx=hf(x-e,z)-hf(x+e,z),nz=hf(x,z-e)-hf(x,z+e),q=V(nx,2*e,nz).normalize();nor.set([q.x,q.y,q.z],k*3);const c=o.col(x,y,z,q);col.set([c.r,c.g,c.b],k*3);M.set([c.ro??.95,0,0,0],k*4);uv.set([c.a||0,0],k*2);}
  const id=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*N1+i;id.push(a,a+N1,a+1,a+1,a+N1,a+N1+1);}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('aC',new THREE.BufferAttribute(col,3));g.setAttribute('aM',new THREE.BufferAttribute(M,4));g.setAttribute('aU',new THREE.BufferAttribute(uv,2));g.setIndex(id);
  const m=new THREE.Mesh(g,lit({side:THREE.DoubleSide,def:o.def||'',code:o.code||`float a=nz(vW.xz*.9),b=nz(vW.xz*3.7+3.),d=nz(vW.xz*.13),e=nz(vW.xz*13.);al*=.55+.45*a+.35*b+.3*d+.25*(e-.5);{float dk=1.-smoothstep(30.,140.,length(cameraPosition-vW));float g1=nz(vW.xz*27.),g2=h21(floor(vW.xz*9.));al*=1.+dk*(g1-.5)*.55;al=mix(al,vec3(.10,.15,.035)*(.6+.8*g1),dk*.75*smoothstep(.52,.66,fb(vW.xz*.55+4.))*smoothstep(.25,.6,g1));al=mix(al,vec3(.42,.38,.32),dk*step(.965,g2)*.55);}N=normalize(N+vec3(a-.5+(b-.5)*.8+(e-.5)*.5,0.,nz(vW.zx*.9+9.)-.5+nz(vW.zx*3.7)-.5)*.45);`}));m.frustumCulled=false;return m;}
/* ================= KOTA ================= */
// tanda bahan di aM.x: .89 genting, .87 tembok berjendela, .85 bata/paving, .81 aspal, .83 kanstin belang
export const KOTA=`
 if(vM.x>.885&&vM.x<.895){vec2 q=vU/vec2(.28,.34);q.x+=.5*step(1.,mod(q.y,2.));vec2 f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y));float k=1.-smoothstep(.3,1.0,fw);float r=h21(floor(q)+floor(vR*99.));
   al*=mix(1.,(.70+.45*r)*(.5+.5*smoothstep(0.,.3,f.y))*(.75+.25*smoothstep(0.,.25,f.x)),k);al*=.62+.75*fb(vW.xz*.32+vR*9.);al=mix(al,vec3(.05,.055,.03),smoothstep(.55,.8,fb(vW.xz*.6+vR*31.))*.45);{float L=dot(al,vec3(.35,.5,.15));al=mix(al,L*vec3(1.42,.90,.66),.52)*mix(.78,1.16,fract(vR*7.3));al=mix(al,al*vec3(.62,.60,.58),smoothstep(.5,.75,fb(vW.xz*.9+vR*51.))*.55);}}
 else if(vM.x>.865&&vM.x<.875){vec2 c=vec2(fract(vU.x/2.6)*2.6-1.3,mod(vU.y,3.1));float id=floor(vU.x/2.6);float fl=floor(vU.y/3.1);bool door=fl<.5&&mod(id+floor(vR*5.),3.)<.5;vec2 lo=door?vec2(-.5,.05):vec2(-.62,1.0),hi=door?vec2(.5,2.15):vec2(.62,2.1);
   vec2 a=step(lo,c)*step(c,hi);float inr=a.x*a.y;vec2 b=step(lo+.09,c)*step(c,hi-.09);float gl=b.x*b.y*step(.03,abs(c.x));al*=.72+.4*fb(vU*.7+vR*7.);al*=.6+.4*smoothstep(0.,.8,vU.y);
   if(inr>.5){al=door?vec3(.13,.07,.035):vec3(.45,.40,.33);if(gl>.5&&!door){al=vec3(.03,.04,.045);ro=.12;}}}
 else if(vM.x>.855&&vM.x<.865){al*=.80+.3*fb(vW.xz*.8+vW.y*.9);al*=.62+.38*smoothstep(0.,1.1,vU.y+.35*nz(vec2(vU.x*1.3+vR*9.,3.)));al*=1.-.22*smoothstep(.58,.8,fb(vec2(vU.x*2.2+vR*17.,vU.y*.22)));}
 else if(vM.x>.845&&vM.x<.855){vec2 q=vW.xz/vec2(.6,.3);q.x+=.5*step(1.,mod(q.y,2.));float fw=max(fwidth(q.x),fwidth(q.y));vec2 f=fract(q);al*=mix(1.,(.8+.35*h21(floor(q)))*(.7+.3*smoothstep(0.,.08,min(f.x,f.y))),1.-smoothstep(.2,.7,fw));al*=.75+.5*fb(vW.xz*.12);}
 else if(vM.x>.825&&vM.x<.835){al=mix(vec3(.04),vec3(.62),step(.5,fract(vU.x/1.6)))*(.8+.3*nz(vW.xz*3.));}`;
let _kota;export const kotaMat=()=>_kota||(_kota=lit({code:KOTA}));
export const resetMat=()=>{_kota=null;};
const quad=(g,a,b,c,d,col,m,uw,uh,flip)=>{const n=b.clone().sub(a).cross(d.clone().sub(a)).normalize();if(flip)n.negate();g.tri(a,b,c,n,col,m,[0,0],[uw,0],[uw,uh]);g.tri(a,c,d,n,col,m,[0,0],[uw,uh],[0,uh]);};
const TL=[.89,0,0,0],WL=[.87,0,0,0],PV=[.85,0,0,0];
/* rumah ringan untuk ribuan salinan. jenis: pelana / limas / joglo / ruko */
export function rumahGeo(o){const g=new GB();rumah(g,0,0,0,0,o);return g.geo();}
export function rumah(g0,x,y,z,ry,o){const g=new GB();const w=o.w,d=o.d,h=o.h,rh=o.rh??1.9,ov=o.ov??.7,wc=C(o.wall),rc=C(o.roof);const A=V(-w/2,0,d/2),B=V(w/2,0,d/2),D=V(w/2,0,-d/2),E=V(-w/2,0,-d/2),up=V(0,h,0);const wm=o.pol?[.9,0,0,0]:WL;
  for(const [p,q,l] of [[A,B,w],[B,D,d],[D,E,w],[E,A,d]])quad(g,p,q,q.clone().add(up),p.clone().add(up),wc,wm,l,h);
  const X=w/2+ov,Z=d/2+ov,y0=h-ov*rh/(d/2)*.6;const L=Math.hypot(Z,h+rh-y0);
  if(o.jenis==='ruko'){quad(g,V(-w/2,h,d/2),V(w/2,h,d/2),V(w/2,h,-d/2),V(-w/2,h,-d/2),C('#8b8378'),[.9,0,0,0],w,d);g.box(0,h+.3,d/2-.1,w,.7,.2,wc,[.9,0,0,0]);g.box(0,h+.3,-d/2+.1,w,.6,.2,wc,[.9,0,0,0]);for(const s of [-1,1])g.box(s*(w/2-.1),h+.3,0,.2,.6,d,wc,[.9,0,0,0]);g.box(0,3.05,d/2+.7,w,.12,1.5,o.kanopi||'#6d7f86',[.6,0,0,0],0,.12);g.box(0,3.65,d/2+.12,w*.8,.8,.12,o.papan||'#b03a2e',[.6,0,0,0]);}
  else if(o.jenis==='pelana'){quad(g,V(-X,y0,Z),V(X,y0,Z),V(X,h+rh,0),V(-X,h+rh,0),rc,TL,2*X,L);quad(g,V(X,y0,-Z),V(-X,y0,-Z),V(-X,h+rh,0),V(X,h+rh,0),rc,TL,2*X,L);for(const s of [-1,1])g.tri(V(s*w/2,h,d/2),V(s*w/2,h,-d/2),V(s*w/2,h+rh*.93,0),V(s,0,0),wc,[.9,0,0,0]);g.box(0,h+rh,0,2*X,.16,.26,rc,[.88,0,0,0]);}
  else if(o.jenis==='limas'){const k=Math.max(.2,X-Z*.95);const yt=h+rh;quad(g,V(-X,y0,Z),V(X,y0,Z),V(k,yt,0),V(-k,yt,0),rc,TL,2*X,L);quad(g,V(X,y0,-Z),V(-X,y0,-Z),V(-k,yt,0),V(k,yt,0),rc,TL,2*X,L);for(const s of [-1,1]){const n=V(s*rh,X-k,0).normalize();g.tri(V(s*X,y0,s*Z),V(s*X,y0,-s*Z),V(s*k,yt,0),n,rc,TL,[0,0],[2*Z,0],[Z,L]);}g.box(0,yt,0,2*k,.18,.28,rc,[.88,0,0,0]);}
  else{ // joglo: atap landai lebar lalu curam di tengah
    const a=o.a??.42,m=o.m??.45,y1=h+rh*m,yt=h+rh,k=X*.10;const P=(u,v,yy)=>[V(-u,yy,v),V(u,yy,v),V(u,yy,-v),V(-u,yy,-v)];const r0=P(X,Z,y0),r1=P(X*a,Z*a,y1),r2=P(k,.05,yt);for(const [lo,hi,l] of [[r0,r1,Z*(1-a)*1.15],[r1,r2,rh*.8]])for(let i=0;i<4;i++){const j=(i+1)%4;quad(g,lo[i],lo[j],hi[j],hi[i],rc,TL,lo[i].distanceTo(lo[j]),l);}g.box(0,yt,0,2*k+.3,.25,.35,'#d8cdb8',[.8,0,0,0]);}
  g.box(0,y0-.02,0,2*X-.1,.06,2*Z-.1,'#5a4a3c',[.9,0,0,0]);
  const M=mt(x,y,z,0,ry,0),n=new THREE.Matrix3().getNormalMatrix(M),v=V(0,0,0);for(let i=0;i<g.p.length;i+=3){v.set(g.p[i],g.p[i+1],g.p[i+2]).applyMatrix4(M);g0.p.push(v.x,v.y,v.z);v.set(g.n[i],g.n[i+1],g.n[i+2]).applyMatrix3(n);g0.n.push(v.x,v.y,v.z);}for(const k of ['c','m','u'])for(const q of g[k])g0[k].push(q);return g0;}
/* bagi salinan per petak supaya yang di luar layar tidak digambar */
export function petak(geo,mat,ms,cols,s=120){const b=new Map();const p=V(0,0,0);ms.forEach((m,i)=>{p.setFromMatrixPosition(m);const k=Math.floor(p.x/s)+'_'+Math.floor(p.z/s);(b.get(k)||b.set(k,[]).get(k)).push(i);});const g=new THREE.Group();for(const ix of b.values()){const q=inst(geo,mat,ix.map(i=>ms[i]),cols&&ix.map(i=>cols[i]));q.computeBoundingSphere();q.boundingSphere.radius+=3;q.frustumCulled=true;g.add(q);}return g;}
export const tint=(n,seed,a='#cfd8b0',b='#ffffff')=>{const r=rng(seed),A=C(a),B=C(b);return Array.from({length:n},()=>A.clone().lerp(B,r()));};
/* jalan: pita aspal mengikuti lintasan */
export function jalan(path,w,o={}){const g=new GB(),N=Math.ceil(path.L/(o.st||6)),c=C(o.col||'#5b5a58');let pr=null;for(let i=0;i<=N;i++){const s=path.L*i/N,p=path.at(s),t=path.tan(s),n=V(-t.z,0,t.x).normalize();const cur=[p.clone().addScaledVector(n,-w/2),p.clone().addScaledVector(n,w/2),s];cur[0].y+=o.y||.05;cur[1].y+=o.y||.05;if(pr){g.tri(pr[0],cur[0],cur[1],V(0,1,0),c,[.81,0,0,0],[pr[2],-w/2],[s,-w/2],[s,w/2]);g.tri(pr[0],cur[1],pr[1],V(0,1,0),c,[.81,0,0,0],[pr[2],-w/2],[s,w/2],[pr[2],w/2]);}pr=cur;}
  const h=(w/2).toFixed(2);const m=new THREE.Mesh(g.geo(),lit({code:`float hw=${h};vec2 q=vU;al*=.62+.5*fb(vW.xz*.23)+.16*nz(vW.xz*7.);float wr=smoothstep(.9,.0,abs(abs(q.y)-hw*.52));al*=1.-.12*wr;float aa=max(fwidth(q.y),.02);
    float ln=smoothstep(.09+aa,.09,abs(q.y))*step(.45,fract(q.x/7.));ln=max(ln,smoothstep(.08+aa,.08,abs(abs(q.y)-hw+.5))*${o.tepi===0?'0.':'.9'});ln*=.55+.45*nz(q*2.);al=mix(al,vec3(.72),ln*${(o.garis??1).toFixed(2)});ro=.8;`}));m.userData.noShadow=true;return m;}
export function cincin(g,x,z,r0,r1,y,col,m=[.9,0,0,0],n=64,a0=0,a1=Math.PI*2){const c=C(col);for(let i=0;i<n;i++){const a=lerp(a0,a1,i/n),b=lerp(a0,a1,(i+1)/n);const P=(r,t)=>V(x+Math.cos(t)*r,y,z+Math.sin(t)*r);const p=P(r0,a),q=P(r1,a),s=P(r1,b),t=P(r0,b);g.tri(p,q,s,V(0,1,0),c,m,[r1*a,0],[r1*a,0],[r1*b,0]);if(r0>0)g.tri(p,s,t,V(0,1,0),c,m,[r1*a,0],[r1*b,0],[r1*b,0]);}return g;}
export function dinding(g,x,z,r,y0,y1,col,m=[.9,0,0,0],n=64,r2=r){const c=C(col);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;const P=(rr,t,y)=>V(x+Math.cos(t)*rr,y,z+Math.sin(t)*rr),na=V(Math.cos(a),0,Math.sin(a)),nb=V(Math.cos(b),0,Math.sin(b));const p=P(r,a,y0),q=P(r,b,y0),s=P(r2,b,y1),t=P(r2,a,y1);g.tri(p,q,s,[na,nb,nb],c,m,[a*r,y0],[b*r,y0],[b*r,y1]);g.tri(p,s,t,[na,nb,na],c,m,[a*r,y0],[b*r,y1],[a*r,y1]);}return g;}
export const lathe=(pts,seg=32,n=0)=>new THREE.LatheGeometry(n?new THREE.SplineCurve(pts.map(p=>new THREE.Vector2(p[0],p[1]))).getPoints(n):pts.map(p=>new THREE.Vector2(p[0],p[1])),seg);
/* badan bertampang elips yang ditarik sepanjang x: [x, yTengah, tinggi/2, lebar/2] */
export function badan(g,secs,col,m,seg=18,colf){const c=C(col);const P=(s,k)=>{const a=k/seg*Math.PI*2;return V(s[0],s[1]+Math.sin(a)*s[2],Math.cos(a)*s[3]);},N=(s,k)=>{const a=k/seg*Math.PI*2;return V(0,Math.sin(a)/Math.max(s[2],.05),Math.cos(a)/Math.max(s[3],.05)).normalize();};
  for(let i=0;i<secs.length-1;i++)for(let k=0;k<seg;k++){const a=secs[i],b=secs[i+1];const p=P(a,k),q=P(b,k),r=P(b,k+1),s=P(a,k+1);const cc=colf?colf((p.y+r.y)/2,k/seg,i):c;g.tri(p,q,r,[N(a,k),N(b,k),N(b,k+1)],cc,m);g.tri(p,r,s,[N(a,k),N(b,k+1),N(a,k+1)],cc,m);}}
/* lempeng tipis dari 4 sudut (sayap) */
export function lempeng(g,p,t,col,m){const n=p[1].clone().sub(p[0]).cross(p[3].clone().sub(p[0])).normalize().multiplyScalar(t/2),c=C(col);const u=p.map(q=>q.clone().add(n)),d=p.map(q=>q.clone().sub(n)),nn=n.clone().normalize();g.tri(u[0],u[1],u[2],nn,c,m);g.tri(u[0],u[2],u[3],nn,c,m);const nd=nn.clone().negate();g.tri(d[0],d[2],d[1],nd,c,m);g.tri(d[0],d[3],d[2],nd,c,m);for(let i=0;i<4;i++){const j=(i+1)%4;const e=p[j].clone().sub(p[i]).cross(nn).normalize();g.tri(u[i],d[i],d[j],e,c,m);g.tri(u[i],d[j],u[j],e,c,m);}}
/* benda bergerak hanya digambar bila cukup dekat / di depan kamera */
export const tampak=(x,y,z,R)=>{const c=window.ENG&&window.ENG.cam;if(!c)return true;const e=c.matrixWorld.elements,dx=x-c.position.x,dy=y-c.position.y,dz=z-c.position.z;const d=dx*dx+dy*dy+dz*dz;if(d>R*R)return false;return d<4900||-(dx*e[8]+dy*e[9]+dz*e[10])>0;};
export class Lalin{ // arus kendaraan di sepanjang lintasan
  constructor(sc){this.sc=sc;this.k=[];}
  tambah(geo,list){const m=inst(geo,STD(),list.map(()=>mt(0,0,0)));this.sc.add(m);this.k.push([m,list]);return this;}
  // list: {path, s, v, off, tutup}
  up(t){const M=new THREE.Matrix4();for(const [m,l] of this.k){let i=0;const R=m.geometry.attributes.position.count>0&&l[0].R||420;l.forEach(c=>{let s=c.s+c.v*t;const L=c.path.L;s=((s%L)+L)%L;const p=c.path.at(s);if(!tampak(p.x,p.y,p.z,R))return;const q=c.path.tan(s);const d=c.v<0?-1:1;const a=Math.atan2(-q.z*d,q.x*d);M.copy(mt(p.x-q.z*c.off,p.y+.06,p.z+q.x*c.off,0,a,c.miring||0));m.setMatrixAt(i++,M);});m.count=i;m.visible=i>0;m.instanceMatrix.needsUpdate=true;}}}

/* bendera merah putih */
export function bendera(g,gb,x,y,z,h,s=1){g.cyl(x,y+h/2,z,.06,h,'#d9dcdd',[.3,.6,0,0],0,0,0,8);const n=12;for(let i=0;i<n;i++)for(const [y0,y1,c] of [[.75,1.5,'#c4161c'],[0,.75,'#f2efe9']]){const a=i/n*2.2*s,b=(i+1)/n*2.2*s,q=yy=>y+h-1.55*s+yy*s;const N=V(0,0,1),cc=C(c),m=[.8,0,0,.4];gb.tri(V(x+a,q(y0),z),V(x+b,q(y0),z),V(x+b,q(y1),z),N,cc,m,[a,a],[b,b],[b,b]);gb.tri(V(x+a,q(y0),z),V(x+b,q(y1),z),V(x+a,q(y1),z),N,cc,m,[a,a],[b,b],[a,a]);}}
/* gunung Ciremai: massa lebar, puncak agak datar condong, bahu di sisi kiri, alur lereng */
export function ciremai(x,z,R,Hh,o={}){const nA=300,nR=110;const P=[];const sd=o.seed||3;const f=(a,k)=>{const n=fbm(Math.cos(a)*k*5+sd,Math.sin(a)*k*5,5)-.5;const gul=Math.pow(Math.abs(Math.sin(a*19+fbm(Math.cos(a)*4+sd,Math.sin(a)*4+k*2.5,3)*10)),.75);const ev=smooth(.05,.25,k)*(1-smooth(.7,1,k));
    let y=.74*Math.pow(1-k,2.3)+.26*Math.pow(1-k,1.2);const rim=.905+.035*Math.cos(a+.4)+.02*Math.sin(a*3+1);if(k<.1)y=Math.min(y,rim-.05*smooth(.055,.0,k));y+=(gul-.6)*.05*ev+n*.085*ev;y+=.055*Math.exp(-Math.pow((Math.cos(a)*k+.30)/.10,2)-Math.pow((Math.sin(a)*k-.02)/.16,2));return y*smooth(1,.86,k)+0*(1-k);};
  for(let j=0;j<=nR;j++)for(let i=0;i<=nA;i++){const a=i/nA*Math.PI*2,r=Math.pow(j/nR,1.3);P.push(V(x+Math.cos(a)*r*R,f(a,r)*Hh+(o.y||0),z+Math.sin(a)*r*R));}
  const geo=new THREE.BufferGeometry().setFromPoints(P);const id=[];for(let j=0;j<nR;j++)for(let i=0;i<nA;i++){const a=j*(nA+1)+i,b=a+nA+1;id.push(a,a+1,b,a+1,b+1,b);}geo.setIndex(id);geo.computeVertexNormals();
  const A=C(o.c1||'#6a665f'),B=C(o.c2||'#2f4a2a'),n=P.length;const c=new Float32Array(n*3),m=new Float32Array(n*4),u=new Float32Array(n*2);P.forEach((p,i)=>{const k=smooth(.62,.86,(p.y-(o.y||0))/Hh+(fbm(p.x/R*14,p.z/R*14,4)-.5)*.3);const q=B.clone().lerp(A,k);c.set([q.r,q.g,q.b],i*3);m.set([.95,0,0,0],i*4);});
  geo.setAttribute('aC',new THREE.BufferAttribute(c,3));geo.setAttribute('aM',new THREE.BufferAttribute(m,4));geo.setAttribute('aU',new THREE.BufferAttribute(u,2));const s=(1/R*60).toFixed(5);const me=new THREE.Mesh(geo,lit({code:`float a=fb(vW.xz*${s}),b=fb(vW.xz*${s}*5.);al*=.55+.6*a+.5*b;N=normalize(N+vec3(a-.45+(b-.45)*.7,0.,fb(vW.zx*${s}*1.3+5.)-.45)*.5);`}));me.userData.noShadow=true;me.frustumCulled=false;return me;}
/* gumpalan kabut / percikan yang menghadap kamera */
import {COMMON as SK,U} from './mesin.js';export {SK};
export function puffs(n,fn,o={}){const g=new THREE.PlaneGeometry(1,1);const iq=new Float32Array(n*4),ic=new Float32Array(n*2);const ig=new THREE.InstancedBufferGeometry();ig.index=g.index;ig.attributes.position=g.attributes.position;ig.setAttribute('iq',new THREE.InstancedBufferAttribute(iq,4));ig.setAttribute('ic',new THREE.InstancedBufferAttribute(ic,2));ig.instanceCount=n;
  const m=new THREE.Mesh(ig,new THREE.ShaderMaterial({uniforms:{...U,uA:{value:C(o.a||'#8a8f9a')},uB:{value:C(o.b||'#ffe2c0')},uD:{value:o.dens||.5}},transparent:true,depthWrite:false,
    vertexShader:`attribute vec4 iq;attribute vec2 ic;varying vec2 q;varying vec2 k;varying vec3 vW;varying float vZ;void main(){q=position.xy*2.;k=ic;vec4 p=viewMatrix*vec4(iq.xyz,1.);vZ=-p.z;p.xy+=position.xy*iq.w*2.;vW=iq.xyz;gl_Position=projectionMatrix*p;}`,
    fragmentShader:SK+`varying vec2 q;varying vec2 k;varying vec3 vW;varying float vZ;uniform vec3 uA,uB;uniform float uD;void main(){float r=length(q);float n=fb(q*1.6+k.y*37.);float a=smoothstep(1.,.15,r+(n-.45)*1.1)*k.x*uD*smoothstep(.5,5.,vZ);if(a<.003)discard;vec3 s=normalize((viewMatrix*vec4(uSun,0.)).xyz);float l=clamp(dot(q,s.xy)*.5+.5+(n-.45)*.8,0.,1.);gl_FragColor=vec4(fogc(mix(uA,uB,l*l),vW),a);}`}));
  m.frustumCulled=false;m.userData.noShadow=true;m.renderOrder=5;m.userData.up=t=>{for(let i=0;i<n;i++){const p=fn(i,t);iq.set([p.x,p.y,p.z,p.r],i*4);ic.set([p.a,i*.137%1],i*2);}ig.attributes.iq.needsUpdate=true;ig.attributes.ic.needsUpdate=true;};return m;}
