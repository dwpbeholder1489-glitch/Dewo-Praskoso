// Semua benda digambar dari bentuk dasar: kereta, rel, pohon, kelapa, rumput, rumah, orang.
import {THREE,V,C,GB,mt,rng,lit,inst,fbm,vn,lerp,clamp,smooth,Path,STD} from './mesin.js';
const RED='#7d1416',CREAM='#dccfae',GOLD='#d9a23c',DARK='#22252a',STEEL='#8d9298',GREY='#4b4f55';
const P_=[.28,.0,0,0],M_=[.38,.75,0,0],D_=[.75,.1,0,0],R_=[.9,0,0,0];

/* badan kereta: penampang dilengkungkan lalu ditarik sepanjang x */
function hull(gb,x0,x1,prof,colAt,m,endL=0,endR=0){
  const n=prof.length;const nor=prof.map((p,i)=>{const a=prof[Math.max(0,i-1)],b=prof[Math.min(n-1,i+1)];const d=V(0,b[1]-a[1],b[0]-a[0]);return V(0,-d.z,d.y).normalize();});
  for(let i=0;i<n-1;i++){const a=prof[i],b=prof[i+1];const col=colAt((a[1]+b[1])/2,(a[0]+b[0])/2);
    const A=V(x0,a[1],a[0]),B=V(x0,b[1],b[0]),D=V(x1,a[1],a[0]),E=V(x1,b[1],b[0]);
    const na=nor[i],nb=nor[i+1];gb.tri(A,D,E,[na,na,nb],col,m);gb.tri(A,E,B,[na,nb,nb],col,m);}
  for(const [x,s] of [[x0,-1],[x1,1]]){const c=V(x,2.2,0);for(let i=0;i<n-1;i++){const a=prof[i],b=prof[i+1];gb.tri(c,V(x,a[1],a[0]),V(x,b[1],b[0]),V(s,0,0),colAt((a[1]+b[1])/2,0),m);}}
}
const seg=(pts)=>pts;
function bodyProfile(w,y0,y1,top){ // dari kiri bawah, naik, lewat atap, turun kanan. [z,y]
  const h=[];const r=.55;h.push([-w+.12,y0]);h.push([-w,y0+.25]);for(const y of [1.35,1.5,2.05,2.95,3.05])if(y>y0+.3&&y<y1)h.push([-w,y]);h.push([-w,y1]);
  for(let k=1;k<=6;k++){const a=k/6*Math.PI/2;h.push([-w+r*(1-Math.cos(a)),y1+(top-y1)*.72*Math.sin(a)]);}
  h.push([-w*.35,y1+(top-y1)*.95]);h.push([0,top]);const L=h.slice(0,-1).reverse().map(p=>[-p[0],p[1]]);return h.concat(L);}

function bogie(gb,x,ax,dist){
  for(const s of [-1,1]){gb.box(x,.62,s*.86,ax>2?3.7:2.9,.2,.16,GREY,D_);gb.box(x,.8,s*.88,.7,.36,.24,GREY,D_);
    for(let i=0;i<ax;i++){const wx=x+(i-(ax-1)/2)*dist;gb.box(wx,.52,s*.9,.34,.34,.2,'#33363b',D_);gb.cyl(wx+.26,.72,s*.9,.075,.34,'#6d7278',M_);gb.cyl(wx-.26,.72,s*.9,.075,.34,'#6d7278',M_);}}
  gb.box(x,.62,0,.5,.24,1.9,GREY,D_);}
function wheels(ax,dist){ // roda terpisah supaya benar-benar berputar
  const g=new GB();const r=.45;for(const s of [-1,1]){g.cyl(0,0,s*.58,r,.13,'#5b6066',M_,Math.PI/2,0,0,28);g.cyl(0,0,s*.52,r+.045,.04,'#73787e',M_,Math.PI/2,0,0,28);g.cyl(0,0,s*.655,r*.78,.03,'#2c2f33',D_,Math.PI/2,0,0,24);
    g.cyl(0,0,s*.68,.13,.1,'#7a7f86',M_,Math.PI/2);for(let k=0;k<6;k++){const a=k/6*6.283;g.cyl(Math.cos(a)*.24,Math.sin(a)*.24,s*.67,.045,.03,'#8a8f95',M_,Math.PI/2,0,0,8);}}
  g.cyl(0,0,0,.07,1.2,'#5b6066',M_,Math.PI/2);return g.geo();}

/* kaca jendela: di baliknya ada interior tiruan (kursi, lampu, siluet penumpang) */
export const glassMat=()=>lit({uniforms:{uIn:G.uIn},def:`uniform float uIn;`,code:`
  vec2 q=vU; float id=floor(q.x); vec2 f=vec2(fract(q.x),q.y);
  vec3 T=normalize(vec3(-vN.z,0.,vN.x)+1e-5); vec3 e=-V; float into=max(dot(e,-N),.12);
  vec2 off=vec2(dot(e,T),e.y)/into;
  vec2 b=f+off*.55*vec2(.75,1.); vec2 pz=f+off*.16*vec2(.75,1.);
  float rn=h21(vec2(id,floor(vR*50.)+3.));
  vec3 warm=vec3(1.,.70,.36);
  vec3 inn=warm*(.32+.5*smoothstep(.2,1.,b.y)); inn+=warm*1.5*smoothstep(.10,.0,abs(b.y-1.04))*step(.1,fract(b.x*.5+.1));
  inn*=mix(1.,.45,smoothstep(.40,.36,b.y));
  float seat=smoothstep(.36,.32,abs(fract(pz.x+rn*.2)-.5))*smoothstep(.50,.46,pz.y); inn=mix(inn,vec3(.16,.05,.045),seat*.85);
  vec2 hd=(pz-vec2(.42+rn*.18,.55+.05*fract(rn*7.)))*vec2(1.40,1.); float head=smoothstep(.142,.128,length(hd*vec2(1.12,.92)));float face=smoothstep(.055,.035,hd.y+hd.x*.35-.02)*smoothstep(.118,.105,abs(hd.x-.012))*smoothstep(-.16,-.13,hd.y);float neck=smoothstep(.055,.045,abs(hd.x))*step(-.24,hd.y)*step(hd.y,0.);
  float sho=smoothstep(.31,.285,abs(hd.x))*smoothstep(-.165,-.19,hd.y+hd.x*hd.x*1.5);
  float per=step(.32,rn)*max(head,sho); vec3 shc=mix(vec3(.05,.09,.13),vec3(.20,.06,.04),step(.6,fract(rn*13.)));vec3 pc=mix(shc,vec3(.34,.17,.10),max(neck,face));pc=mix(pc,vec3(.022,.016,.014),head*(1.-face));per=step(.32,rn)*max(max(head,sho),neck);inn=mix(inn,pc,per*.97);
  float mv=dot(vW.xz,vec2(vN.z,-vN.x));float tr=smoothstep(.42,.62,fb(vec2((mv+off.x*4.)*.16,vW.y*.5+2.))+ (1.9-vW.y)*.22);vec3 rf=mix(uHor*.9+uZen*.3,vec3(.05,.10,.03)*uSunCol*.5,tr);inn=mix(inn,inn*inn*1.15,.6);em=inn*uIn*.92+rf*(.10+.5*pow(1.-max(dot(V,N),0.),3.)); al=vec3(.03,.04,.045); ro=.06; me=0.;`});
export const G={uIn:{value:.5}};

export function buildTrain(nCars=6){
  const root=new THREE.Group();const glass=glassMat();const cars=[];
  const wl=wheels();const wMat=STD();
  // ---- lokomotif, menghadap +x ----
  { const g=new GB();const W=1.42;
    g.box(0,1.12,0,14.6,.28,2.8,DARK,D_);g.box(0,1.3,0,14.6,.1,2.86,GOLD,P_);
    g.box(0,.72,0,3.6,.72,2.3,'#2b2e33',D_);g.cyl(0,.72,1.2,.3,3.4,'#383c42',D_,0,0,Math.PI/2);g.cyl(0,.72,-1.2,.3,3.4,'#383c42',D_,0,0,Math.PI/2);
    const c1=C(RED),c2=C(CREAM),c3=C(GOLD);const cf=(y)=>y<2.05?c1:y<2.2?c3:y<3.0?c2:c1;
    // moncong panjang
    const hood=(w,t)=>{const h=[[-w,1.3],[-w,2.05],[-w,2.17],[-w,t-.5]];for(let k=1;k<=6;k++){const a=k/6*1.5708;h.push([-w+.42*(1-Math.cos(a)),t-.5+.42*Math.sin(a)]);}h.push([0,t]);return h.concat(h.slice(0,-1).reverse().map(p=>[-p[0],p[1]]));};
    hull(g,-6.9,2.1,hood(.92,3.55),cf,P_);hull(g,4.9,6.75,hood(.92,2.72),cf,P_);
    hull(g,2.1,4.9,bodyProfile(W,1.3,3.25,3.95),(y)=>y<2.05?c1:y<2.2?c3:y<3.3?c2:c1,P_);
    // kisi, kipas, knalpot, pintu
    for(let i=0;i<9;i++)for(const s of [-1,1]){g.box(-6.3+i*.92,2.62,s*.935,.74,.62,.02,i%3==0?'#2a2d31':'#d8ccb0',[.6,.1,0,0]);if(i%3==0)for(let k=0;k<7;k++)g.box(-6.3+i*.92,2.36+k*.085,s*.955,.7,.025,.03,'#5c6168',M_);g.box(-6.3+i*.92+.3,1.72,s*.94,.05,.2,.03,'#c9ccd0',M_);}
    for(const x of [-5.6,-4.0,-2.4]){g.cyl(x,3.58,0,.62,.14,'#3b3f45',D_,0,0,0,24);g.cyl(x,3.66,0,.55,.03,'#15171a',D_,0,0,0,24);for(let k=0;k<4;k++)g.box(x,3.69,0,1.1,.02,.03,'#777c82',M_,k*.785);}
    g.box(-.6,3.7,0,.7,.36,.42,'#2a2c30',D_);
    // jendela kabin
    // lampu depan, bemper, tangga, pagar
    for(const s of [-1,1]){g.cyl(6.78,2.38,s*.3,.15,.08,'#fff3d0',[.2,0,9,0],0,0,Math.PI/2);g.cyl(6.76,2.38,s*.3,.2,.07,'#b9bcc0',M_,0,0,Math.PI/2);g.cyl(7.32,1.55,s*.98,.13,.08,'#fff0c8',[.2,0,7,0],0,0,Math.PI/2);
      g.box(4.92,3.62,s*.35,.1,.18,.26,'#fff3d0',[.2,0,5,0]);
      for(let i=0;i<=11;i++){const x=-7.1+i*.8;if(x<2)g.cyl(x,1.85,s*1.36,.022,1.05,'#e8dcbc',P_,0,0,0,6);}g.cyl(-2.6,2.37,s*1.36,.026,9.1,'#e8dcbc',P_,0,0,Math.PI/2,6);
      for(const x of [5.1,6.1,7.15])g.cyl(x,1.85,s*1.36,.022,1.05,'#e8dcbc',P_,0,0,0,6);g.cyl(6.1,2.37,s*1.36,.026,2.1,'#e8dcbc',P_,0,0,Math.PI/2,6);
      for(const x of [-7.05,7.05])for(let k=0;k<3;k++)g.box(x,.55+k*.26,s*1.25,.46,.04,.4,'#5a5e64',D_);}
    g.box(7.3,1.05,0,.12,.62,2.7,RED,P_);for(let k=0;k<7;k++)g.box(7.37,1.05,-1.2+k*.4,.02,.6,.16,GOLD,P_,0,.5);
    // penyibak
    g.add(new THREE.CylinderGeometry(1.35,1.5,.5,4,1,false,Math.PI/4),mt(6.95,.5,0,0,0,0,[.42,1,1]),C('#3a3e44'),D_);
    g.box(7.62,.95,0,.6,.26,.3,'#3a3d42',D_);g.box(-7.6,.95,0,.6,.26,.3,'#3a3d42',D_);
    g.cyl(6.0,2.95,.5,.05,.55,'#d8b050',M_,0,0,Math.PI/2);g.cyl(6.28,2.95,.5,.11,.08,'#d8b050',M_,0,0,Math.PI/2);
    bogie(g,-4.6,3,1.35);bogie(g,4.6,3,1.35);
    const gl=new GB();const win=(x,y,z,w,h,ry)=>gl.add(new THREE.PlaneGeometry(w,h),mt(x,y,z,0,ry,0),C('#ffffff'),[.06,0,0,0],true);
    for(const s of [-1,1]){win(3.05,2.8,s*(W+.012),.85,.72,s>0?0:Math.PI);win(4.1,2.8,s*(W+.012),.85,.72,s>0?0:Math.PI);win(4.915,3.12,s*.72,.72,.55,Math.PI/2);win(2.085,3.3,s*1.1,.4,.5,-Math.PI/2);}
    const o=new THREE.Group();o.add(g.mesh());const gm=gl.mesh(glass);o.add(gm);cars.push({o,len:15.4,bog:4.6,ax:3,dist:1.35});root.add(o);}
  // ---- gerbong ----
  const cg=new GB(),cw=new GB();{const W=1.45,L=19.4;const c1=C(RED),c2=C(CREAM),c3=C(GOLD),c4=C('#8f9498');
    hull(cg,-L/2,L/2,bodyProfile(W,1.0,3.2,3.92),(y)=>y<1.36?C('#6d1412'):y<2.0?c1:y<2.1?c3:y<3.25?c2:c4,P_);
    // rusuk atap & AC
    for(let i=0;i<26;i++)cg.add(new THREE.TorusGeometry(1.42,.018,4,14,Math.PI*.62),mt(-L/2+.5+i*.74,2.5,0,0,Math.PI/2,0).multiply(mt(0,0,0,0,0,Math.PI*.19)),C('#7d8286'),D_);
    for(const x of [-6.4,6.4]){cg.box(x,4.0,0,2.6,.3,1.7,'#b9bdc0',D_);for(const d of [-.6,.6]){cg.cyl(x+d,4.17,0,.42,.05,'#33363a',D_,0,0,0,18);}}
    for(const s of [-1,1]){
      for(const x of [-8.55,8.55]){cg.box(x,2.12,s*(W+.005),1.0,2.05,.04,'#8c2220',P_);cg.box(x,2.12,s*(W-.0),1.12,2.18,.03,'#4a100f',P_);cg.box(x-.36,2.0,s*(W+.05),.035,.7,.04,'#d5d8da',M_);for(let k=0;k<2;k++)cg.box(x,.55+k*.3,s*1.28,.8,.04,.36,'#5a5e64',D_);}
      cg.box(0,.7,s*1.0,5.6,.6,.5,'#2f3237',D_);cg.box(3.6,.75,s*.98,1.2,.5,.5,'#4a4e54',D_);
      for(let i=0;i<10;i++){const x=-6.57+i*1.46;cg.box(x,2.62,s*(W+.004),1.16,.86,.03,'#3a3d40',D_);cw.add(new THREE.PlaneGeometry(1.06,.76),mt(x,2.62,s*(W+.022),0,s>0?0:Math.PI,0),C('#ffffff'),[.06,0,0,0],true);
        const uu=cw.u;for(let k=uu.length-12;k<uu.length;k+=2)uu[k]=uu[k]*.98+.01+i+(s>0?0:20);}
    }
    for(const x of [-8.55,8.55])for(const s of [-1,1])cw.add(new THREE.PlaneGeometry(.5,.62),mt(x,2.7,s*(W+.028),0,s>0?0:Math.PI,0),C('#ffffff'),[.06,0,0,0],true);
    for(const x of [-L/2-.28,L/2+.28]){cg.box(x,2.2,0,.62,2.3,1.35,'#26282c',[.95,0,0,0]);}
    for(const x of [-L/2-.012,L/2+.012]){for(const s of [-1,1])cg.cyl(x,1.6,s*1.1,.09,.05,'#ff2a18',[.3,0,2.2,0],0,0,Math.PI/2);}
    bogie(cg,-6.7,2,2.1);bogie(cg,6.7,2,2.1);}
  const carG=cg.geo(),winG=cw.geo();
  for(let i=0;i<nCars;i++){const o=new THREE.Group();o.add(new THREE.Mesh(carG,STD()));o.add(new THREE.Mesh(winG,glass));cars.push({o,len:20.5,bog:6.7,ax:2,dist:2.1});root.add(o);}
  let cx=0;cars.forEach(c=>{c.off=cx-c.len/2;cx-=c.len;c.w=[];for(const b of [-c.bog,c.bog])for(let i=0;i<c.ax;i++){const m=new THREE.Mesh(wl,wMat);m.position.set(b+(i-(c.ax-1)/2)*c.dist,.45,0);c.o.add(m);c.w.push(m);}});
  root.userData.len=-cx;
  const X=V(0,0,0),Y=V(0,0,0),Z=V(0,0,0),M=new THREE.Matrix4();
  // s = posisi ujung depan di lintasan
  root.place=(path,s,bump=1)=>{cars.forEach((c,i)=>{const m=s+c.off,a=path.at(m+c.bog),b=path.at(m-c.bog);X.copy(a).sub(b).normalize();Z.crossVectors(X,V(0,1,0)).normalize();Y.crossVectors(Z,X);
      const w=bump*.012*(Math.sin(m*.9+i)+.6*Math.sin(m*2.3+i*2));const rl=bump*.0035*Math.sin(m*.42+i*1.7);Y.addScaledVector(Z,rl).normalize();Z.crossVectors(X,Y);
      M.makeBasis(X,Y,Z);c.o.quaternion.setFromRotationMatrix(M);c.o.position.copy(a).add(b).multiplyScalar(.5);c.o.position.y+=w;c.w.forEach(q=>{q.rotation.z=-m/.45;});});};
  root.cars=cars;return root;}

/* rel + bantalan + kerikil sepanjang lintasan */
export function track(path,s0,s1,o={}){
  const g=new GB();const st=o.step||1.2;const bal=C(o.bal||'#7d7467'),rail=C('#a9a49c');const N=Math.ceil((s1-s0)/st);
  const pf=(p,z,off,y)=>V(p.x+z.x*off,p.y+y,p.z+z.z*off);
  const bw=o.bw||1.7;const cs=[[-bw-.9,-1.0],[-bw,-.24],[bw,-.24],[bw+.9,-1.0]];
  const railS=[[-.035,-.0],[.035,-.0],[.035,-.12],[-.035,-.12]];
  let pr=null;for(let i=0;i<=N;i++){const s=s0+(s1-s0)*i/N,p=path.at(s),t=path.tan(s),z=V(-t.z,0,t.x).normalize();const cur={p,z};
    if(pr){if(!o.noBal)for(let k=0;k<3;k++){const a=pf(pr.p,pr.z,...cs[k]),b=pf(cur.p,cur.z,...cs[k]),c=pf(cur.p,cur.z,...cs[k+1]),d=pf(pr.p,pr.z,...cs[k+1]);const n=k==1?V(0,1,0):z.clone().multiplyScalar(k?1:-1).add(V(0,1,0)).normalize();g.tri(a,b,c,n,bal,[.95,0,0,0],[s,cs[k][0]],[s,cs[k][0]],[s,cs[k+1][0]]);g.tri(a,c,d,n,bal,[.95,0,0,0]);}
      for(const r of [-.5335,.5335])for(let k=0;k<3;k++){const q=[3,0,1,2],e0=railS[q[k]],e1=railS[q[k+1]];const a=pf(pr.p,pr.z,r+e0[0],e0[1]),b=pf(cur.p,cur.z,r+e0[0],e0[1]),c=pf(cur.p,cur.z,r+e1[0],e1[1]),d=pf(pr.p,pr.z,r+e1[0],e1[1]);const n=k==1?V(0,1,0):z.clone().multiplyScalar(k?1:-1);const rc=k==1?rail:C('#5d4636');g.tri(a,b,c,n,rc,k==1?[.22,.9,0,0]:[.8,.2,0,0]);g.tri(a,c,d,n,rc,k==1?[.22,.9,0,0]:[.8,.2,0,0]);}}
    pr=cur;}
  const grp=new THREE.Group();const mat=lit({code:`if(vM.x>.94){float a=nz(vW.xz*9.),b=nz(vW.xz*23.+5.);al*=.45+a*.7+b*.35;N=normalize(N+vec3(a-.5,0.,b-.5)*1.1);}`});grp.add(g.mesh(mat));
  if(!o.noSleep){const sl=new GB().box(0,-.17,0,.24,.16,2.1,'#8d877c',[.9,0,0,0]).box(0,-.1,.53,.2,.06,.2,'#4a4038',D_).box(0,-.1,-.53,.2,.06,.2,'#4a4038',D_).geo();const ms=[];const gap=o.gap||.62;for(let s=s0;s<s1;s+=gap){const p=path.at(s),t=path.tan(s);ms.push(mt(p.x,p.y,p.z,0,Math.atan2(-t.z,t.x),0));}grp.add(inst(sl,STD(),ms));}
  return grp;}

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
/* orang kecil: badan dari profil putar supaya kainnya halus */
export function person(g,x,y,z,ry,o={}){const h=o.h||1.62,s=h/1.62,M=mt(x,y,z,0,ry,0,s);const sk=C('#8a5a3c'),sh=C(o.sh||'#7b2d2a'),pa=C(o.pa||'#2a2f3a');const A=(ge,m,c)=>g.add(ge,M.clone().multiply(m),c,[.9,0,0,0]);
  const lat=(pts,seg=20)=>new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(p=>new THREE.Vector2(p[0],p[1]))).getPoints(18),seg);
  const limb=(p,q,r,c,r2=r)=>{const d=q.clone().sub(p);A(new THREE.CylinderGeometry(r2,r,d.length(),9),new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()),V(1,1,1)),c);A(new THREE.SphereGeometry(r2,9,7),mt(q.x,q.y,q.z),c);};
  if(o.skirt){A(lat([[.24,.05],[.20,.35],[.155,.8],[.15,.95]]),mt(0,0,0,0,0,0,[1,1,.8]),pa);A(lat([[.215,.62],[.185,.78],[.15,.98],[.165,1.15],[.15,1.28],[.05,1.36]]),mt(0,0,0,0,0,0,[1,1,.72]),sh);}
  else{for(const q of [-1,1])limb(V(q*.075,.86,0),V(q*.095,.06,.01),.082,pa,.058);A(lat([[.16,.78],[.155,.92],[.17,1.12],[.165,1.25],[.12,1.33],[.045,1.38]]),mt(0,0,0,0,0,0,[1,1,.66]),sh);}
  for(const q of [-1,1])A(new THREE.SphereGeometry(.06,9,6),mt(q*.09,.04,.05,0,0,0,[.8,.6,1.7]),C('#2a211c'));
  limb(V(0,1.32,0),V(0,1.42,0),.045,sk);A(new THREE.SphereGeometry(.105,18,14),mt(0,1.5,.005,0,0,0,[.88,1.12,.98]),sk);
  if(o.hijab){const hj=C(o.hijab);A(new THREE.SphereGeometry(.128,18,14),mt(0,1.505,-.022,0,0,0,[.95,1.12,1]),hj);A(lat([[.215,1.12],[.19,1.2],[.135,1.32],[.105,1.42],[.11,1.5]]),mt(0,0,-.01,0,0,0,[1,1,.82]),hj);}
  else A(new THREE.SphereGeometry(.116,18,14,0,6.3,0,1.75),mt(0,1.515,-.014,-.25,0,0,[.94,1.12,1]),C('#17110e'));
  for(const q of [-1,1]){if(q>0&&o.wave){const e=V(.30,1.34,.06),w=V(.30+o.wave*.35,1.62,.08);/* lengan melambai = mesh terpisah, lihat armWave */}
    else{const e=V(q*.225,1.02,-.01),w=V(q*.21,.80,.07);limb(V(q*.155,1.25,0),e,.05,sh,.042);limb(e,w,.042,sh,.034);A(new THREE.SphereGeometry(.04,9,7),mt(w.x,w.y-.05,w.z),sk);}}
  if(o.bag)g.add(new THREE.BoxGeometry(.4,.5,.2),M.clone().multiply(mt(-.42,.27,0)),C(o.bag),[.7,0,0,0]);}
/* medan: kisi rapat di tengah, renggang di jauh */
export function terrain(hf,o){const n=o.n||260,R=o.R,p=o.p||2.2,cx=o.cx||0,cz=o.cz||0;const g=new THREE.BufferGeometry();const N1=n+1;const pos=new Float32Array(N1*N1*3),nor=new Float32Array(N1*N1*3),col=new Float32Array(N1*N1*3),M=new Float32Array(N1*N1*4),uv=new Float32Array(N1*N1*2);
  const f=u=>{const s=u*2-1;return Math.sign(s)*(Math.abs(s)*.12+Math.pow(Math.abs(s),p)*.88)*R;};
  for(let j=0;j<N1;j++)for(let i=0;i<N1;i++){const x=cx+f(i/n)*(o.ax||1),z=cz+f(j/n)*(o.az||1),k=j*N1+i,y=hf(x,z);pos.set([x,y,z],k*3);const e=Math.max(.35,.01*Math.hypot(x-cx,z-cz));const nx=hf(x-e,z)-hf(x+e,z),nz=hf(x,z-e)-hf(x,z+e),q=V(nx,2*e,nz).normalize();nor.set([q.x,q.y,q.z],k*3);const c=o.col(x,y,z,q);col.set([c.r,c.g,c.b],k*3);M.set([c.ro??.95,0,0,0],k*4);uv.set([c.a||0,0],k*2);}
  const id=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*N1+i;id.push(a,a+N1,a+1,a+1,a+N1,a+N1+1);}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('aC',new THREE.BufferAttribute(col,3));g.setAttribute('aM',new THREE.BufferAttribute(M,4));g.setAttribute('aU',new THREE.BufferAttribute(uv,2));g.setIndex(id);
  const m=new THREE.Mesh(g,lit({side:THREE.DoubleSide,def:o.def||'',code:o.code||`float a=nz(vW.xz*.9),b=nz(vW.xz*3.7+3.),d=nz(vW.xz*.13),e=nz(vW.xz*13.);al*=.55+.45*a+.35*b+.3*d+.25*(e-.5);N=normalize(N+vec3(a-.5+(b-.5)*.8+(e-.5)*.5,0.,nz(vW.zx*.9+9.)-.5+nz(vW.zx*3.7)-.5)*.45);`}));m.frustumCulled=false;return m;}
/* rumah kampung atap genting */
export function house(g,x,y,z,ry,o={}){const w=o.w||7,d=o.d||6,h=o.h||3;const M=mt(x,y,z,0,ry,0);const A=(ge,m,c,q=[.9,0,0,0])=>g.add(ge,M.clone().multiply(m),C(c),q);const B=(sx,sy,sz)=>new THREE.BoxGeometry(sx,sy,sz);
  A(B(w,h,d),mt(0,h/2,0),o.wall||'#cbb893');A(B(w+.3,.4,d+.3),mt(0,.2,0),'#7d6a55');
  const rh=o.rh||2.1,ov=.9;const sl=Math.atan2(rh,d/2+ov),L=Math.hypot(rh,d/2+ov);for(const s of [-1,1]){A(B(w+1.4,.14,L),mt(0,h+rh/2-.12,s*(d/2+ov)/2,s*sl,0,0),o.roof||'#8a3b22');for(let k=0;k<9;k++)A(B(w+1.42,.05,.06),mt(0,h+rh-.02-(k+.6)/9*rh,s*(k+.6)/9*(d/2+ov),s*sl,0,0),'#5d2616');}
  A(new THREE.CylinderGeometry(.12,.12,w+1.4,6),mt(0,h+rh,0,0,0,Math.PI/2),'#6b2c1a');
  for(const s of [-1,1]){const sh=new THREE.Shape([new THREE.Vector2(-d/2,0),new THREE.Vector2(d/2,0),new THREE.Vector2(0,rh*.86)]);A(new THREE.ShapeGeometry(sh),mt(s*w/2,h,0,0,s*Math.PI/2,0),o.wall||'#cbb893');}
  const li=o.lit||0;for(const s of [-1,1]){for(const q of [-1,1]){A(B(1.25,1.35,.1),mt(q*w*.29,1.65,s*(d/2+.02)),'#5b3a22');A(B(1.05,1.15,.1),mt(q*w*.29,1.65,s*(d/2+.05)),li?'#ffb45a':'#2c3436',[.3,0,li,0]);A(B(.06,1.15,.12),mt(q*w*.29,1.65,s*(d/2+.06)),'#5b3a22');A(B(1.05,.06,.12),mt(q*w*.29,1.65,s*(d/2+.06)),'#5b3a22');}
    A(B(1.05,2.1,.1),mt(0,1.15,s*(d/2+.03)),'#6b4326');}
  if(o.porch){A(B(w+.6,.12,2.6),mt(0,h-.25,d/2+1.2,.16,0,0),o.roof||'#8a3b22');for(let k=0;k<4;k++)A(B(.14,h-.4,.14),mt(-w/2+.2+k*(w-.4)/3,(h-.4)/2,d/2+2.2),'#6b4a2e');A(B(w+.4,.25,2.6),mt(0,.12,d/2+1.2),'#8b7a66');}}

/* lengan yang melambai: dua ruas, diputar di bahu & siku */
export function armWave(x,y,z,ry,o){const s=(o.h||1.62)/1.62;const root=new THREE.Group();root.position.set(x,y,z);root.rotation.y=ry;root.scale.setScalar(s);const sh=C(o.sh),sk=C('#8a5a3c'),q=[.9,0,0,0];
  const a=new THREE.Group();a.position.set(.155,1.25,0);const g=new GB().cyl(0,.12,0,.05,.26,sh,q,0,0,0,10,.045);g.add(new THREE.SphereGeometry(.055,10,8),null,sh,q);g.add(new THREE.SphereGeometry(.046,10,8),mt(0,.25,0),sh,q);a.add(g.mesh());
  const b=new THREE.Group();b.position.y=.25;const h=new GB().cyl(0,.13,0,.043,.26,sh,q,0,0,0,10,.034);h.add(new THREE.SphereGeometry(.045,10,8),mt(0,.31,0,0,0,0,[.85,1.35,.5]),sk,q);b.add(h.mesh());a.add(b);root.add(a);
  root.userData.up=(t,k)=>{a.rotation.z=lerp(-2.75,-1.05,k);b.rotation.z=k*(.55+.42*Math.sin(t*8.5+x));};return root;}
