// Benda alam (turunan dari video/pulang-kereta) + kota, kendaraan, dan tengara Majalengka.
import {THREE,V,C,GB,mt,rng,lit,inst,fbm,ridge,vn,lerp,clamp,smooth,Path,STD} from './mesin.js';
const R_=[.9,0,0,0];
/* pohon daun lebar */
export function treeGeo(seed,leaves=420,o={}){const r=rng(seed);const g=new GB();const bark=C(o.bark||'#4b3a2a');
  const H_=o.h||6;g.cyl(0,H_*.25,0,.24,H_*.55,bark,R_,0,0,0,7,.14);const bl=[];const nb=o.blobs||7;
  for(let i=0;i<nb;i++){const a=r()*6.28,rad=(i?1:.0)*(.5+r()*.55)*H_*.30;bl.push([Math.cos(a)*rad,H_*(.58+r()*.32),Math.sin(a)*rad,H_*(.17+r()*.12)]);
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
  const m=new THREE.Mesh(g,lit({side:THREE.DoubleSide,def:o.def||'',code:o.code||`float a=nz(vW.xz*.9),b=nz(vW.xz*3.7+3.),d=nz(vW.xz*.13),e=nz(vW.xz*13.);al*=.55+.45*a+.35*b+.3*d+.25*(e-.5);N=normalize(N+vec3(a-.5+(b-.5)*.8+(e-.5)*.5,0.,nz(vW.zx*.9+9.)-.5+nz(vW.zx*3.7)-.5)*.45);`}));m.frustumCulled=false;return m;}
