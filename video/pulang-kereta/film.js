// "PULANG": 6 adegan, 52,5 detik, 24 fps. Semua tempat fiktif dan digambar dari kode.
import {THREE,V,C,Engine,GB,mt,rng,lit,inst,fbm,ridge,vn,lerp,clamp,smooth,Path,STD,U} from './mesin.js';
import {buildTrain,track,treeGeo,palmGeo,tuftGeo,person,armWave,terrain,house,G} from './model.js';
const W=+(new URLSearchParams(location.search).get('w')||1280),HH=+(new URLSearchParams(location.search).get('h')||720);
const eng=new Engine(W,HH);const FPS=24;const VERT_=HH>W;
const drift=(t,a,f=1)=>V(Math.sin(t*.83*f)+.5*Math.sin(t*1.93*f+1),.7*Math.sin(t*.71*f+2)+.4*Math.sin(t*1.7*f),Math.sin(t*.97*f+4)*.8).multiplyScalar(a);
const look=(cam,p,q,fov,roll=0)=>{cam.position.copy(p);cam.fov=VERT_?Math.min(75,fov*1.5):fov;cam.lookAt(q);if(roll)cam.rotateZ(roll);};
const mixV=(a,b,t)=>a.clone().lerp(b,t);
// kurva halus lewat beberapa titik kunci [t, Vector3 | angka]
function key(ks){return t=>{let i=0;while(i<ks.length-2&&t>ks[i+1][0])i++;const n=ks.length,g=k=>ks[clamp(k,0,n-1)];const [t0,p0]=g(i-1),[t1,p1]=g(i),[t2,p2]=g(i+1),[t3,p3]=g(i+2);const u=clamp((t-t1)/(t2-t1)),h=t2-t1;
  const f=(a,b,c,d)=>{const m1=i>0?(c-a)/(t2-t0)*h:0,m2=i<n-2?(d-b)/(t3-t1)*h:0;const u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*b+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c+(u3-u2)*m2;};
  return p1.isVector3?V(f(p0.x,p1.x,p2.x,p3.x),f(p0.y,p1.y,p2.y,p3.y),f(p0.z,p1.z,p2.z,p3.z)):f(p0,p1,p2,p3);};}
const train=buildTrain(6);
const sunv=(az,el)=>{const a=az*Math.PI/180,e=el*Math.PI/180;return V(Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e));}; // az 0 = -z
const base={uStar:0,uCir:.6,uDisc:1,uLN:0,uSpotC:V(0,0,0),uWind:1};

/* gunung api dengan alur lava */
function volcano(x,z,R,Hh,seed,c1,c2,crater=.09){const nA=220,nR=70;const g=new GB();const P=[];const f=(a,r)=>{const k=r;const gul=Math.pow(Math.abs(Math.sin(a*15+fbm(Math.cos(a)*3+seed,Math.sin(a)*3+k*2,3)*9)),.7);const n=fbm(Math.cos(a)*r*6+seed,Math.sin(a)*r*6,5)-.5;
    let y=Math.pow(1-k,2.15)*.97+.03*(1-k);const ev=smooth(.06,.3,k)*(1-smooth(.75,1,k));y+=(gul-.6)*.055*ev+n*.11*ev;const rim=Math.pow(1-crater,2.15)*.97*(1+.05*Math.sin(a*3+seed)+n*.2);if(k<crater*1.3)y=Math.min(y,rim-smooth(crater,0,k)*.10);return y;};
  for(let j=0;j<=nR;j++)for(let i=0;i<=nA;i++){const a=i/nA*Math.PI*2,r=Math.pow(j/nR,1.25);P.push(V(x+Math.cos(a)*r*R,f(a,r)*Hh,z+Math.sin(a)*r*R));}
  const geo=new THREE.BufferGeometry().setFromPoints(P);const id=[];for(let j=0;j<nR;j++)for(let i=0;i<nA;i++){const a=j*(nA+1)+i,b=a+nA+1;id.push(a,a+1,b,a+1,b+1,b);}geo.setIndex(id);geo.computeVertexNormals();
  const A=C(c1),B=C(c2);const n=P.length;const c=new Float32Array(n*3),m=new Float32Array(n*4),u=new Float32Array(n*2);P.forEach((p,i)=>{const k=smooth(.10,.5,p.y/Hh+(fbm(p.x/R*9,p.z/R*9,3)-.5)*.3);const q=B.clone().lerp(A,k);c.set([q.r,q.g,q.b],i*3);m.set([.95,0,0,0],i*4);});
  geo.setAttribute('aC',new THREE.BufferAttribute(c,3));geo.setAttribute('aM',new THREE.BufferAttribute(m,4));geo.setAttribute('aU',new THREE.BufferAttribute(u,2));const me=new THREE.Mesh(geo,STD());me.userData.noShadow=true;return me;}
/* asap: gumpalan lembut yang selalu menghadap kamera */
function puffs(n,fn,o={}){const g=new THREE.PlaneGeometry(1,1);const iq=new Float32Array(n*4),ic=new Float32Array(n*2);const ig=new THREE.InstancedBufferGeometry();ig.index=g.index;ig.attributes.position=g.attributes.position;ig.setAttribute('iq',new THREE.InstancedBufferAttribute(iq,4));ig.setAttribute('ic',new THREE.InstancedBufferAttribute(ic,2));ig.instanceCount=n;
  const m=new THREE.Mesh(ig,new THREE.ShaderMaterial({uniforms:{...U,uA:{value:C(o.a||'#8a8f9a')},uB:{value:C(o.b||'#ffe2c0')},uD:{value:o.dens||.5}},transparent:true,depthWrite:false,
    vertexShader:`attribute vec4 iq;attribute vec2 ic;varying vec2 q;varying vec2 k;varying vec3 vW;void main(){q=position.xy*2.;k=ic;vec4 p=viewMatrix*vec4(iq.xyz,1.);p.xy+=position.xy*iq.w*2.;vW=iq.xyz;gl_Position=projectionMatrix*p;}`,
    fragmentShader:SK+`varying vec2 q;varying vec2 k;varying vec3 vW;uniform vec3 uA,uB;uniform float uD;void main(){float r=length(q);float n=fb(q*1.6+k.y*37.);float a=smoothstep(1.,.15,r+(n-.45)*1.1)*k.x*uD;if(a<.003)discard;vec3 s=normalize((viewMatrix*vec4(uSun,0.)).xyz);float l=clamp(dot(q,s.xy)*.5+.5+(n-.45)*.8,0.,1.);gl_FragColor=vec4(fogc(mix(uA,uB,l*l),vW),a);}`}));
  m.frustumCulled=false;m.userData.noShadow=true;m.renderOrder=5;m.userData.up=t=>{for(let i=0;i<n;i++){const p=fn(i,t);iq.set([p.x,p.y,p.z,p.r],i*4);ic.set([p.a,i*.137%1],i*2);}ig.attributes.iq.needsUpdate=true;ig.attributes.ic.needsUpdate=true;};return m;}
import {COMMON as SK} from './mesin.js';
const glowMat=()=>new THREE.ShaderMaterial({uniforms:{uC:{value:V(1,.8,.5)},uR:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`varying vec2 q;uniform float uR;void main(){q=position.xy*2.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xyz-=normalize(p.xyz)*.6;p.xy+=position.xy*uR*2.;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 q;uniform vec3 uC;void main(){float r=length(q);float a=pow(max(1.-r,0.),3.);gl_FragColor=vec4(uC*a,1.);}`});
function glow(col,r){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),glowMat());m.material.uniforms.uC.value.copy(col);m.material.uniforms.uR.value=r;m.userData.noShadow=true;m.frustumCulled=false;m.renderOrder=8;return m;}
const head=[glow(V(3,2.4,1.5),2.2),glow(V(3,2.4,1.5),2.2)];const headAt=(k)=>head.forEach((h,i)=>{train.cars[0].o.add(h);h.position.set(6.95,2.38,i?.3:-.3);h.material.uniforms.uC.value.set(3,2.4,1.5).multiplyScalar(k);h.visible=k>0;});
const enter=(sc,t0)=>{if(train.parent!==sc)sc.add(train);};
const noSh=m=>{m.userData.noShadow=true;return m;};
const scat=(n,seed,fn)=>{const r=rng(seed),o=[];let g=0;while(o.length<n&&g++<n*40){const m=fn(r);if(m)o.push(m);}return o;};
const tint=(ms,seed,a='#cfd8b0',b='#ffffff')=>{const r=rng(seed),A=C(a),B=C(b);return ms.map(()=>A.clone().lerp(B,r()));};

const S=[];
/* ============ 1. DI ATAS AWAN ============ */
S[0]=()=>{const sc=new THREE.Scene();const y=46;const path=new Path([V(-620,y,-190),V(-330,y,-40),V(-110,y,14),V(110,y,14),V(330,y,-40),V(620,y,-190)]);
  sc.add(track(path,120,path.L-120,{step:3,bw:1.6}));
  // viaduk batu: tiap bentang satu lengkung
  const span=17,g=new GB(),st='#b8a58a',R=[.92,0,0,0];
  const sh=new THREE.Shape();sh.moveTo(-span/2,-15);sh.lineTo(-span/2,-.6);sh.lineTo(span/2,-.6);sh.lineTo(span/2,-15);sh.lineTo(span/2-1.6,-15);sh.lineTo(span/2-1.6,-8.6);sh.absarc(0,-8.6,span/2-1.6,0,Math.PI,false);sh.lineTo(-span/2+1.6,-15);
  const eg=new THREE.ExtrudeGeometry(sh,{depth:4.2,bevelEnabled:false,curveSegments:18}).translate(0,0,-2.1);
  g.add(eg,null,C(st),R);g.box(0,-.45,0,span+.05,.5,5.3,'#cdbb9d',R);for(const s of [-1,1]){g.box(0,.35,s*2.5,span+.05,1.2,.32,st,R);g.box(0,1.0,s*2.5,span+.05,.2,.5,'#d9c8ab',R);for(let k=0;k<8;k++)g.box(-span/2+1+k*span/8,-.82,s*2.3,.5,.36,.5,'#cdbb9d',R);}
  for(const s of [-1,1]){g.box(s*span/2,-50,0,3.4,70,4.6,st,R);g.box(s*span/2,-15,0,3.9,.6,5,'#cdbb9d',R);g.box(s*span/2,-34,0,4.1,.7,5.3,'#cdbb9d',R);}
  const vg=g.geo();const ms=[];for(let s=120;s<path.L-120;s+=span-.25){const p=path.at(s),t=path.tan(s);ms.push(mt(p.x,p.y,p.z,0,Math.atan2(-t.z,t.x),0));}
  sc.add(inst(vg,lit({code:`if(vM.x>.91){vec2 q=abs(N.y)>.6?vW.xz:vec2(dot(vW.xz,vec2(.8,.6)),vW.y);q.x+=step(1.,mod(q.y/.7,2.))*.6;vec2 b=fract(q/vec2(1.2,.7));float mo=smoothstep(0.,.06,b.x)*smoothstep(0.,.09,b.y);vec2 id=floor(q/vec2(1.2,.7));al*=(.62+.38*mo)*(.72+.45*h21(id))*(.65+.6*fb(vW.xz*.15+vW.y*.12));al=mix(al,vec3(.10,.13,.05),smoothstep(.55,.75,fb(vW.xy*.22+3.))*.6);}`}),ms));
  // puncak hutan yang menembus awan
  const peaks=[[-560,-210,230,150],[600,-215,260,165],[-60,-760,330,120],[430,-900,420,190],[-620,-980,420,170],[-150,420,150,26]];
  const hf=(x,z)=>{let h=-130;for(const [a,b,r,q] of peaks){const d=Math.hypot(x-a,z-b)/r;if(d<1.8)h=Math.max(h,-130+(q+80)*Math.exp(-d*d*1.9)*(1+.5*(fbm(x*.012,z*.012,5)-.5))+22*(ridge(x*.01,z*.01,4)-.4));}return h;};
  const g1=C('#24401a'),g2=C('#4d6b28');sc.add(terrain(hf,{R:1700,n:300,p:1.5,cz:-400,col:(x,yy,z)=>g1.clone().lerp(g2,fbm(x*.03,z*.03,3))}));
  const tr=[1,2,3].map(s=>treeGeo(s,170,{leaf:.8,blobs:6}));for(let k=0;k<3;k++){const m=scat(2600,20+k,r=>{const p=peaks[Math.floor(r()*5)];const a=r()*6.28,d=Math.sqrt(r())*p[2]*1.0,x=p[0]+Math.cos(a)*d,z=p[1]+Math.sin(a)*d;const h=hf(x,z);const nr=path.near(x,z);if(h<-28||nr.d<12)return null;return mt(x,h-.4,z,0,r()*6,0,1.5+r()*1.9);});sc.add(inst(tr[k],lit({wind:.1}),m,tint(m,k,'#7f8c66','#c9cfa8')));}
  sc.add(volcano(-1500,-7600,4300,1750,3,'#5d5a63','#3e4a3c'),volcano(2100,-9800,4600,1500,8,'#5d5a63','#3e4a3c',.05),volcano(-5200,-11000,5200,1300,5,'#5d5a63','#3e4a3c',.05));
  const smk=puffs(26,(i,t)=>{const k=((i/26+t*.004)%1);return{x:-1500+k*1500+90*Math.sin(i*3),y:1490+k*1050-240*k*k+60*Math.sin(i*5),z:-7600+100*Math.sin(i*2),r:90+430*k,a:(1-k)*smooth(0,.06,k)};},{a:'#b59aa0',b:'#ffd9b4',dens:.42});sc.add(smk);
  // burung
  const bg=new THREE.BufferGeometry();const birds=[];for(let i=0;i<13;i++){const b=new GB();const c=C('#1d1a1c');b.tri(V(0,0,-.35),V(0,0,.35),V(-1.5,.25,-.1),V(0,1,0),c,[.9,0,0,0]);const b2=new GB();b2.tri(V(0,0,-.35),V(0,0,.35),V(1.5,.25,-.1),V(0,1,0),c,[.9,0,0,0]);const o=new THREE.Group();o.add(b.mesh(),b2.mesh());o.userData.i=i;birds.push(o);sc.add(o);}
  const s0=path.near(-92,0,2000).s,v=21;const at=t=>s0+v*t;
  return{scene:sc,env:{u:{...base,uSun:sunv(-13,9.5),uSunCol:C('#ffb778').multiplyScalar(4.2),uZen:C('#4a6f9f').multiplyScalar(.75),uHor:C('#f2c3a0').multiplyScalar(.92),uAmb:C('#9fb0d0').multiplyScalar(1.0),uGnd:C('#e8c4ae').multiplyScalar(.75),uGlow:C('#ff9a4a').multiplyScalar(1.05),uFogCol:C('#d9b7ad').multiplyScalar(.78),uFog:new THREE.Vector4(.00026,.0016,0,.97),uCir:.75},
    cloud:{y:-8,h:34,scale:.0052,soft:.16,a:C('#9a9fbb').multiplyScalar(.62),b:C('#ffcfa6').multiplyScalar(1.15),steps:17},grade:{ex:.86,bl:.10,ray:.16,sat:1.1,con:.3,th:V(1.02,1,.97),tl:V(.96,.98,1.06)}},
    shadow:{c:t=>path.at(at(t)-60),e0:95,e1:420,c1:()=>V(0,20,-40)},
    update(t){enter(sc);train.place(path,at(t));headAt(1.1);G.uIn.value=1.25;smk.userData.up(t);birds.forEach(b=>{const i=b.userData.i;b.position.set(-120+t*13+((i*7)%13)*5-i*3,64+i*1.2+3*Math.sin(t*.6+i),30-((i*5)%11)*5);b.rotation.y=-Math.PI/2+Math.PI;const f=Math.sin(t*9+i*1.7)*.55;b.children[0].rotation.z=-f;b.children[1].rotation.z=f;});},
    camera:(()=>{const p=key([[0,V(-205,20,185)],[3.6,V(-62,42,104)],[7,V(56,58,72)],[10,V(150,70,66)]]);const q=key([[0,V(-96,52,-10)],[3.6,V(-52,51,0)],[7,V(42,46,-10)],[10,V(106,40,-30)]]);return(t,cam)=>{look(cam,p(t).add(drift(t,.5)),q(t).add(drift(t+9,.4)),lerp(37,42,smooth(0,10,t)),.02*Math.sin(t*.5));};})()};};

/* ============ 2. SAWAH ============ */
S[1]=()=>{const sc=new THREE.Scene();const path=new Path([V(-420,24,-70),V(-200,24,-28),V(0,24,-34),V(200,24,-62),V(420,24,-46)]);const stp=1.7;
  const b0=(x,z)=>{let h=24-(z+40)*.155+(fbm(x*.011+3,z*.011+5,4)-.5)*30*smooth(-10,60,Math.abs(z+40)+20)+Math.max(0,-z-90)*.16;h-=6*Math.exp(-Math.pow((x-20)/46,2))*smooth(-10,70,z);return h;};
  const lev=(x,z)=>{const b=b0(x,z)/stp;const f=Math.floor(b),k=b-f;return{f,k,h:(f+smooth(.80,.97,k))*stp+(k>.72&&k<.8?0:0)};};
  const hf=(x,z)=>{const n=path.near(x,z,160);const L=lev(x,z);let h=L.h+(L.k>.0&&L.k<.075&&n.d>9?.28:0);const w=smooth(4.2,12,n.d);return lerp(23.3,h,w);};
  const cA=C('#5f7d24'),cB=C('#7fa02f'),mud=C('#5a4630'),gr=C('#4a6420'),wat=C('#1c2a26');
  const kind=(x,z)=>{const L=lev(x,z);const cell=Math.floor(x/38+fbm(L.f*3.1,z*.01,2)*2);return vn(L.f*7.31+cell*3.7+.5,cell*1.9+L.f*.77+.5);};
  const ter=terrain(hf,{R:520,n:640,p:1.8,cz:20,az:.8,col:(x,y,z,q)=>{const n=path.near(x,z,160);const L=lev(x,z);const k=kind(x,z);let c;if(n.d<9.5){c=mud.clone().lerp(gr,smooth(3,6,n.d));c.a=0;}else if(L.k<.82&&L.k>.075&&q.y>.93){if(k<.56&&z>-60){c=wat.clone();c.a=1;c.ro=.05;}else{c=cA.clone().lerp(cB,k);c.a=.0;}}else{c=gr.clone().lerp(mud,.25+.4*fbm(x*.3,z*.3,2));c.a=0;}return c;},
    code:`if(vU.x>.6){vec2 w=vW.xz;N=normalize(vec3((nz(w*1.7+uT*.35)-.5)*.045,1.,(nz(w*1.9-uT*.3)-.5)*.045));al=vec3(.03,.04,.03);ro=.04;
       vec2 rw=abs(fract(w/vec2(.34,.34))-.5);float sp=smoothstep(.2,.06,length(rw))*step(.35,nz(w*.05+2.));al=mix(al,vec3(.16,.25,.04),sp*.55);ro=mix(ro,.7,sp*.6);}
     else{float a=nz(vW.xz*.9),b=nz(vW.xz*4.7+3.),e=nz(vW.xz*17.);al*=.5+.5*a+.4*b+.4*(e-.4);N=normalize(N+vec3(b-.5+(e-.5),0.,a-.5+(e-.5))*.5);}`});sc.add(ter);
  sc.add(track(path,60,path.L-60,{step:4}));
  // padi: rumpun berbaris di petak kering
  const padi=tuftGeo(3,9,.62,.022,'#45651a','#b9c94a',.13);const camLine=[[-75,96],[-30,62],[14,34],[40,14]];
  const pm=scat(30000,5,r=>{const u=r(),i=Math.min(2,Math.floor(u*3)),f=u*3-i;const cx=lerp(camLine[i][0],camLine[i+1][0],f)+ (r()+r()+r()-1.5)*70,cz=lerp(camLine[i][1],camLine[i+1][1],f)-26+(r()+r()+r()-1.5)*52;const x=Math.round(cx/.33)*.33,z=Math.round(cz/.33)*.33;const L=lev(x,z);if(L.k>.79||L.k<.10||kind(x,z)<.57||path.near(x,z,160).d<11)return null;return mt(x+r()*.06,L.h-.03,z+r()*.06,0,r()*6,0,1+r()*.5);});
  sc.add(noSh(inst(padi,lit({wind:.10}),pm,tint(pm,4,'#c9dd9a','#fff6cc'))));const ru=tuftGeo(9,8,.5,.03,'#35501a','#93a63c',.2);
  const rm=scat(14000,6,r=>{const x=(r()-.45)*230,z=-46+r()*150;const L=lev(x,z);const n=path.near(x,z,160).d;if(!(L.k>.8||L.k<.075||(n<11&&n>3.4)))return null;return mt(x,hf(x,z)-.04,z,0,r()*6,0,.6+r()*.7);});sc.add(noSh(inst(ru,lit({wind:.08}),rm,tint(rm,5))));
  const pal=[1,2,3,4].map(s=>palmGeo(s,8+s*1.3));pal.forEach((p,k)=>{const m=scat(46,40+k,r=>{const x=(r()-.5)*560,z=-250+r()*300;const n=path.near(x,z,160).d;const L=lev(x,z);if(n<13||z>28||(Math.abs(x)<90&&z>-20)||r()>.2+.8*smooth(.45,.6,fbm(x*.02+9,z*.02,2)))return null;return mt(x,L.h,z,0,r()*6,0,.9+r()*.35);});[[-58,64],[-4,56],[60,16],[34,48]].forEach((q,i)=>{if(i===k)m.push(mt(q[0],lev(q[0],q[1]).h,q[1],0,i*1.9,0,1));});sc.add(inst(p,lit({wind:.16}),m));});
  const tr=[4,5].map(s=>treeGeo(s,260,{leaf:.6,blobs:8}));tr.forEach((q,k)=>{const m=scat(420,60+k,r=>{const x=(r()-.5)*900,z=-110-r()*360;if(fbm(x*.013,z*.013,3)<.44)return null;return mt(x,hf(x,z)-.4,z,0,r()*6,0,1+r()*1.1);});sc.add(inst(q,lit({wind:.08}),m,tint(m,k+9)));});
  const hg=new GB();[[-86,-78,.3],[-70,-92,.1],[84,-104,-.2],[104,-96,.4],[46,44,.5]].forEach(([x,z,a],i)=>i<4?house(hg,x,lev(x,z).h-.2,z,a,{w:6+i%2*2,porch:i%2}):house(hg,x,lev(x,z).h-.1,z,a,{w:3,d:2.6,h:1.7,rh:1.3,roof:'#8d7748',wall:'#7a6142'}));
  const rr=rng(3);[[-6,38,.6],[-3.6,37,.2],[-11,40,1]].forEach(([x,z,a],i)=>{const y=lev(x,z).h;person(hg,x,y-.15,z,a+2,{sh:['#a63d2e','#3c5f86','#d0a648'][i],pa:'#3b3a3f',h:1.6});hg.add(new THREE.ConeGeometry(.36,.2,16),mt(x,y+1.52,z),C('#cfae6a'),[.8,0,0,0]);});
  sc.add(hg.mesh());sc.add(volcano(500,-3900,2600,950,12,'#58606e','#3f5138'),volcano(-1700,-5200,3000,900,4,'#58606e','#3f5138',.04));
  const s0=path.near(-70,-30,2000).s,v=22,at=t=>s0+v*t;
  return{scene:sc,env:{u:{...base,uSun:sunv(62,27),uSunCol:C('#ffdca6').multiplyScalar(4.9),uZen:C('#4a90d8').multiplyScalar(1.1),uHor:C('#dcebf4').multiplyScalar(1.35),uAmb:C('#a6c8e6').multiplyScalar(1.05),uGnd:C('#8a9050').multiplyScalar(.8),uGlow:C('#ffd08a').multiplyScalar(.7),uFogCol:C('#c8d6d8').multiplyScalar(.85),uFog:new THREE.Vector4(.0014,.012,14,.95),uCir:.85},
    cloud:{y:9,h:4.5,scale:.012,soft:.10,a:C('#b9c8d2').multiplyScalar(.6),b:C('#ffe7c4').multiplyScalar(.7),steps:10},grade:{ex:.80,bl:.08,ray:.10,sat:1.12,con:.3,th:V(1.02,1.0,.96)}},
    shadow:{c:t=>key([[0,V(-50,12,40)],[3.5,V(-10,16,10)],[7.5,V(36,20,-16)]])(t),e0:75,e1:330,c1:()=>V(0,20,-60)},
    update(t){enter(sc);train.place(path,at(t));headAt(.5);G.uIn.value=.45;},
    camera:(()=>{const g=(x,z,a)=>V(x,lev(x,z).h+a,z);const p=key([[0,g(-92,84,9)],[2.6,g(-48,60,8.5)],[5,g(-4,40,11)],[7.5,g(40,24,17)]]);const q=key([[0,V(-34,9,8)],[2.6,V(-4,15,-10)],[5,V(20,20,-26)],[7.5,V(44,22,-40)]]);return(t,cam)=>{look(cam,p(t).add(drift(t,.15)),q(t).add(drift(t+3,.15)),lerp(46,42,smooth(0,7.5,t)),-.05*Math.sin(t*.55));return{focus:32,ap:.03};};})()};};

/* ============ 3. MENEMPEL DI SAMPING KERETA ============ */
S[2]=()=>{const sc=new THREE.Scene();const path=new Path([V(-500,0,0),V(-250,0,0),V(0,0,0),V(250,0,0),V(500,0,0)]);
  const hf=(x,z)=>{const a=Math.abs(z);return -.85-.35*smooth(3,8,a)+(fbm(x*.05,z*.05,4)-.5)*1.6*smooth(4,14,a)+(z<0?-Math.max(0,-z-26)*.35:0)+(z<-150?0:0);};
  const g1=C('#4c6a22'),g2=C('#90943c'),d=C('#7a6547');sc.add(terrain(hf,{R:620,n:260,p:2,az:.35,col:(x,y,z)=>g1.clone().lerp(g2,fbm(x*.08,z*.08,3)).lerp(d,smooth(.5,.62,fbm(x*.2+4,z*.2,3))*.7*smooth(9,3,Math.abs(z)))}));
  sc.add(track(path,40,path.L-40,{step:3}));
  // perbukitan & gunung jauh
  const far=(x,z)=>-60+150*ridge(x*.0011+2,z*.0011+4,5)*smooth(-300,-1300,z)*1.5;const f1=C('#3d5a2c'),f2=C('#6d7c44');const ft=terrain(far,{R:2600,n:200,p:1.1,cz:-2300,az:.8,col:(x,y,z)=>f1.clone().lerp(f2,fbm(x*.01,z*.01,3))});sc.add(ft);
  sc.add(volcano(300,-6200,3700,1750,21,'#5b6270','#465a40'));
  const ru=[tuftGeo(11,10,.75,.024,'#3f5a1c','#c9bd5c',.22),tuftGeo(12,8,.55,.03,'#35521a','#9db043',.2)];ru.forEach((q,k)=>{const m=scat(15000,70+k,r=>{const x=-260+r()*520,z=(r()<.55?1:-1)*(3.3+Math.pow(r(),1.6)*(r()<.5?8:20));if(z>9.2&&z<10.2)return null;return mt(x,hf(x,z)-.03,z,0,r()*6,0,.6+r()*.9);});sc.add(noSh(inst(q,lit({wind:.09}),m,tint(m,k+2,'#d6d6a4','#fff'))));});
  const tr=treeGeo(8,420,{leaf:.5});const tm=scat(36,80,r=>{const x=-300+r()*600,z=-13-r()*22;return mt(x,hf(x,z)-.3,z,0,r()*6,0,.6+r()*.6);});sc.add(inst(tr,lit({wind:.08}),tm,tint(tm,3,'#6f7a5c','#a8ad8c')));
  const pg=new GB();for(let x=-300;x<300;x+=38){pg.cyl(x,3.2,-4.6,.09,8.4,'#6a5642',[.9,0,0,0],0,0,0,7,.07);pg.box(x,6.9,-4.6,.1,.12,1.7,'#5a4836',[.9,0,0,0]);for(const z of [-5.3,-3.9]){pg.cyl(x,7.05,z,.05,.2,'#c9d6d6',[.2,0,0,0]);for(let k=0;k<8;k++){const u=k/8,u2=(k+1)/8,y=a=>7.1-1.0*4*a*(1-a);const a=V(x+38*u,y(u),z),b=V(x+38*u2,y(u2),z);const dd=b.clone().sub(a);pg.add(new THREE.CylinderGeometry(.014,.014,dd.length(),4),new THREE.Matrix4().compose(a.add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),dd.normalize()),V(1,1,1)),C('#22201e'),[.7,0,0,0]);}}}
  sc.add(pg.mesh());
  const s0=360,v=27,at=t=>s0+v*t;const X=s=>path.at(s).x;
  const dust=puffs(46,(i,t)=>{const k=(i/46+t*.9)%1;const born=t-k/.9;const s=at(born)-6-((i*37)%100)*.9;return{x:X(s)-k*3,y:-.35+k*1.3,z:(i%2?1:-1)*(1.6+k*1.6),r:.35+k*1.5,a:.42*(1-k)*smooth(0,.1,k)};},{a:'#8f7a60',b:'#e8cfa4',dens:.34});sc.add(dust);
  return{shutter:.55,scene:sc,env:{u:{...base,uSun:sunv(146,33),uSunCol:C('#ffe3b8').multiplyScalar(4.1),uZen:C('#2f74c4').multiplyScalar(.85),uHor:C('#cbdfec').multiplyScalar(.95),uAmb:C('#a3c6ea').multiplyScalar(.62),uGnd:C('#8a7c50').multiplyScalar(.6),uGlow:C('#ffe0b0').multiplyScalar(.4),uFogCol:C('#bcd3e2').multiplyScalar(.9),uFog:new THREE.Vector4(.00024,.0012,0,.93),uCir:1},
    cloud:{y:-46,h:20,scale:.006,soft:.12,a:C('#b4c6da').multiplyScalar(.65),b:C('#fff0dc').multiplyScalar(.95),steps:14},grade:{ex:.78,bl:.06,sat:1.12,con:.32,th:V(1.02,1,.97)}},
    shadow:{c:t=>V(X(at(t))-14-14*smooth(3,7,t),0,0),e0:36,e1:160,far1:true,c1:t=>V(X(at(t)),0,0),soft:.004},
    update(t){enter(sc);train.place(path,at(t),1.6);headAt(.55);G.uIn.value=lerp(.55,1.25,smooth(4.5,6.5,t));dust.userData.up(t);},
    camera:(()=>{const p=key([[0,V(9.5,.35,7.2)],[2.4,V(5,1.0,8.6)],[4.4,V(-12,2.2,8.4)],[6.2,V(-23,2.7,6.9)],[7.5,V(-31,3.0,6.2)]]);const q=key([[0,V(-4,2.0,0)],[2.4,V(-5.5,2.2,0)],[4.4,V(-16.5,2.3,0)],[6.2,V(-29,2.35,0)],[7.5,V(-39,2.45,0)]]);
      const f=key([[0,42],[2.4,44],[4.4,46],[6.2,45],[7.5,44]]);return(t,cam)=>{const x=X(at(t));const sh=drift(t*3.1,.02);look(cam,p(t).add(V(x,0,0)).add(sh),q(t).add(V(x,0,0)).add(drift(t*2.3+4,.025)),f(t),.015*Math.sin(t));const near=smooth(4.6,6.4,t);return{focus:lerp(11,Math.max(1.95,p(t).z-1.42),near),ap:lerp(.0025,.004,near)};};})()};};

/* ============ 4. TEROWONGAN ============ */
S[3]=()=>{const sc=new THREE.Scene();const path=new Path([V(-500,0,40),V(-300,0,14),V(-120,0,0),V(60,0,0),V(300,0,0),V(500,0,0)]);const T0=0,T1=108;
  const hf=(x,z)=>{const n=path.near(x,z,200);const d=n.d;const cut=smooth(4.8,21,d);let h=-1+ (4+17*smooth(-170,-10,x)+(fbm(x*.02,z*.02,4)-.4)*16)*cut;if(x>-1.5){const over=9+26*smooth(-2,45,x)+(fbm(x*.03,z*.03,4)-.5)*10;h=Math.max(h,over);}return h;};
  const g1=C('#2f4a1b'),g2=C('#6d7d2e'),d=C('#57493a');sc.add(terrain(hf,{R:420,n:360,p:1.7,cx:-20,az:.6,col:(x,y,z,q)=>g1.clone().lerp(g2,fbm(x*.09,z*.09,3)).lerp(d,smooth(.7,.45,q.y)*.7),code:`if(vW.x>-4.&&vW.x<112.&&abs(vW.z)<3.52&&(vW.y<3.||length(vec2(vW.z,vW.y-3.))<3.52))discard;float a=nz(vW.xz*.9),b=nz(vW.xz*3.7+3.),d=nz(vW.xz*.13),e=nz(vW.xz*13.);al*=.55+.45*a+.35*b+.3*d+.25*(e-.5);N=normalize(N+vec3(a-.5+(b-.5)*.8+(e-.5)*.5,0.,nz(vW.zx*.9+9.)-.5+nz(vW.zx*3.7)-.5)*.45);`}));
  // gerbang batu + tabung
  const R=3.5,yc=3.0;const arch=(r,yb=-1)=>{const p=[[-r,yb]];for(let k=0;k<=20;k++){const a=Math.PI-k/20*Math.PI;p.push([Math.cos(a)*r,yc+Math.sin(a)*r]);}p.push([r,yb]);return p;};
  const sh=new THREE.Shape();sh.moveTo(-15,-2);sh.lineTo(-15,8.5);sh.lineTo(-8,10.6);sh.lineTo(8,10.6);sh.lineTo(15,8.5);sh.lineTo(15,-2);sh.lineTo(R,-2);sh.lineTo(R,yc);sh.absarc(0,yc,R,0,Math.PI,false);sh.lineTo(-R,-2);
  const g=new GB();const st=C('#a8977d');const face=new THREE.ExtrudeGeometry(sh,{depth:2,bevelEnabled:false,curveSegments:24});g.add(face,mt(-2.4,0,0,0,Math.PI/2,0),st,[.92,0,0,0]);g.box(-1.6,10.8,0,2.8,.6,17,'#c7b698',[.92,0,0,0]);
  for(let k=0;k<=16;k++){const a=k/16*Math.PI;g.add(new THREE.BoxGeometry(.5,1.0,.66),mt(-2.6,yc+Math.sin(a)*(R+.45),Math.cos(a)*(R+.45),-a+Math.PI/2,0,0),C(k==8?'#d6c5a6':'#c3b193'),[.92,0,0,0]);}
  g.box(53,-.95,0,113,.3,7.4,'#4a4238',[.95,0,0,0]);g.box(-2.6,8.9,0,.3,1.1,5.2,'#d6c5a6',[.92,0,0,0]);
  const pr=arch(R),tc=C('#6f6459');for(let i=0;i<54;i++)for(let k=0;k<pr.length-1;k++){const x0=T0-.5+i*2,x1=x0+2.02,a=pr[k],b=pr[k+1];const n=(p)=>V(0,p[1]>yc?-(p[1]-yc):0,-p[0]).normalize();g.tri(V(x0,a[1],a[0]),V(x1,a[1],a[0]),V(x1,b[1],b[0]),[n(a),n(a),n(b)],tc,[.92,0,0,0]);g.tri(V(x0,a[1],a[0]),V(x1,b[1],b[0]),V(x0,b[1],b[0]),[n(a),n(b),n(b)],tc,[.92,0,0,0]);}
  for(let x=6;x<T1;x+=12)for(let k=0;k<20;k++){const a0=k/20*Math.PI,a1=(k+1)/20*Math.PI,am=(a0+a1)/2;g.add(new THREE.BoxGeometry(.5,.3,.62),mt(x,yc+Math.sin(am)*(R-.1),Math.cos(am)*(R-.1),-am+Math.PI/2,0,0),C('#8a7c6a'),[.9,0,0,0]);}
  const lx=[];for(let x=4;x<T1;x+=7){lx.push(x);for(const s of [-1,1])g.box(x,4.7,s*3.0,1.1,.13,.13,'#ffb964',[.3,0,14,0]);}
  sc.add(g.mesh(lit({code:`if(vM.x>.91){vec2 q=vec2(abs(N.x)>.6?vW.z:vW.x,abs(N.y)>.7?vW.z:vW.y);q.x+=step(1.,mod(q.y/.55,2.))*.5;vec2 b=fract(q/vec2(1.,.55));float mo=smoothstep(0.,.07,b.x)*smoothstep(0.,.1,b.y);al*=(.55+.45*mo)*(.7+.5*h21(floor(q/vec2(1.,.55))))*(.6+.7*fb(q*.35));al=mix(al,vec3(.07,.11,.03),smoothstep(.5,.7,fb(vW.zy*.4+2.))*.55*step(vW.x,1.));}`})));
  sc.add(track(path,60,path.L-60,{step:3}));
  const ex=new THREE.Mesh(new THREE.CircleGeometry(9,30),new THREE.MeshBasicMaterial({color:new THREE.Color(9,7.6,5.4)}));ex.rotation.y=-Math.PI/2;ex.position.set(T1+1,3,0);ex.userData.noShadow=true;sc.add(ex);const eg=glow(V(2.2,1.7,1.1),16);eg.position.set(T1-2,3,0);sc.add(eg);
  const tr=[11,12,13].map(s=>treeGeo(s,520,{leaf:.42,blobs:8}));tr.forEach((q,k)=>{const m=scat(150,90+k,r=>{const x=-260+r()*330,z=(r()-.5)*150;const n=path.near(x,z,200).d;if(n<11||(x>-5&&Math.abs(z)<9&&x<9))return null;return mt(x,hf(x,z)-.4,z,0,r()*6,0,.8+r()*.9);});sc.add(inst(q,lit({wind:.08}),m,tint(m,k)));});
  const ru=tuftGeo(15,10,.8,.03,'#35521a','#a3ab45',.25);const rm=scat(16000,95,r=>{const x=-190+r()*200,p=path.at(x+500);const z=p.z+(r()<.5?-1:1)*(3.2+Math.pow(r(),1.4)*13);if(x>-3)return null;return mt(x,hf(x,z)-.05,z,0,r()*6,0,.6+r()*.9);});sc.add(noSh(inst(ru,lit({wind:.08}),rm,tint(rm,8))));
  const pal=palmGeo(6,10);sc.add(inst(pal,lit({wind:.12}),[mt(-40,hf(-40,17),17,0,1,0),mt(-66,hf(-66,-12),-14,0,3,0),mt(-14,hf(-14,-19),-19,0,2,0)]));
  const sT=path.near(0,0,2000).s;const v=20.4;const at=t=>sT-29+v*t;
  const smoke=puffs(30,(i,t)=>{const k=(i/30+t*.8)%1;const b=t-k/.8;const p=path.at(at(b)-8);return{x:p.x,y:p.y+4+k*1.0,z:p.z+Math.sin(i*4)*.3*k,r:.3+k*1.3,a:.55*(1-k)*smooth(0,.08,k)};},{a:'#3b3a3a',b:'#a59a8a',dens:.28});sc.add(smoke);
  return{shutter:.55,scene:sc,env:{u:{...base,uSun:sunv(-112,46),uSunCol:C('#ffe0b0').multiplyScalar(4.4),uZen:C('#3d7cc0').multiplyScalar(.8),uHor:C('#cfdfe6').multiplyScalar(.9),uAmb:C('#a6c6e4').multiplyScalar(1.05),uGnd:C('#80804c').multiplyScalar(.75),uGlow:C('#ffe0b0').multiplyScalar(.4),uFogCol:C('#c4d4d8').multiplyScalar(.85),uFog:new THREE.Vector4(.0010,.01,0,.95)},grade:{ex:.82,bl:.13,sat:1.1,con:.32,ray:0}},
    shadow:{c:t=>path.at(at(t)-8),e0:42,e1:200,c1:()=>V(-60,0,0)},
    update(t){enter(sc);train.place(path,at(t),1.3);headAt(.6);const hx=path.at(at(t)-22).x;const ins=smooth(-6,14,hx);smoke.userData.up(t);G.uIn.value=.7;
      const e=this.env.u;U.uSunCol.value.copy(e.uSunCol).multiplyScalar(1-.96*ins);U.uAmb.value.copy(e.uAmb).multiplyScalar(1-.955*ins);U.uGnd.value.copy(e.uGnd).multiplyScalar(1-.955*ins);U.uHor.value.copy(e.uHor).multiplyScalar(1-.95*ins);U.uZen.value.copy(e.uZen).multiplyScalar(1-.95*ins);U.uFogCol.value.copy(e.uFogCol).multiplyScalar(1-.9*ins);
      const f=path.at(at(t));U.uSpotP.value.set(f.x-.5,2.4,f.z);U.uSpotD.value.copy(path.tan(at(t)));U.uSpotC.value.set(5,4,2.6).multiplyScalar(ins+.05);
      const near=lx.slice().sort((a,b)=>Math.abs(a-hx-9)-Math.abs(b-hx-9)).slice(0,6);let n=0;for(const x of near)for(const s of [-1,1]){U.uLP.value[n].set(x,4.5,s*2.85,3.2);U.uLC.value[n].set(5.5,3.1,1.15);n++;}U.uLN.value=n;
      eg.visible=hx>-8;eg.material.uniforms.uR.value=5+10*smooth(30,80,hx);},
    ex:t=>{const hx=path.at(at(t)-22).x;return 1+.9*smooth(-2,16,hx);},
    camera:(()=>{return(t,cam)=>{const b=key([[0,-34],[1.6,-24],[7.5,-20]])(t),up=key([[0,9.5],[1.5,5.35],[7.5,5.05]])(t),sd=key([[0,7.5],[1.5,.5],[7.5,0]])(t);const a=path.at(at(t)+b),q=path.at(at(t)+22);const tn=path.tan(at(t)+b);const p=a.clone().add(V(-tn.z*sd,up,tn.x*sd));look(cam,p.add(drift(t*3,.025)),q.add(V(0,key([[0,1],[1.5,3.4],[7.5,3.5]])(t),0)),key([[0,48],[2,58],[7.5,62]])(t),.03*Math.sin(t*1.1));};})()};};

/* ============ 5. PESISIR SENJA ============ */
S[4]=()=>{const sc=new THREE.Scene();const y=8;const path=new Path([V(-430,y,60),V(-230,y,34),V(-60,y,4),V(110,y,6),V(280,y,44),V(450,y,120)]);
  const shore=x=>-46+26*Math.sin(x*.013+.6)+9*Math.sin(x*.041);
  const hf=(x,z)=>{const n=path.near(x,z,200);const s=z-shore(x);let h=s<0?s*.10:Math.pow(clamp(s/34),1.4)*7.2+Math.max(0,s-34)*.10;h+=(fbm(x*.03,z*.03,4)-.5)*7*smooth(18,60,s);h+=Math.max(0,s-90)*.18;return lerp(y-.95,h,smooth(3.4,11,n.d));};
  const sand=C('#c79e6c'),wet=C('#6b4e36'),g1=C('#3b5220'),g2=C('#77803a');
  sc.add(terrain(hf,{R:900,n:380,p:1.8,cz:20,az:.7,col:(x,yy,z,q)=>{const s=z-shore(x);return sand.clone().lerp(g1.clone().lerp(g2,fbm(x*.07,z*.07,3)),smooth(12,24,s+(fbm(x*.1,z*.1,3)-.5)*20)).lerp(wet,smooth(.9,.1,yy)*.8);},
    code:`float a=nz(vW.xz*1.1),b=nz(vW.xz*5.7+3.),e=nz(vW.xz*17.);al*=.62+.4*a+.3*b+.25*(e-.5);N=normalize(N+vec3(b-.5+(e-.5)*.7,0.,a-.5+(e-.5)*.7)*.38);
     float wv=.18+.32*sin(uT*.55+vW.x*.03)+.25*nz(vW.xz*.12+uT*.1);float w=smoothstep(wv+.25,wv-.05,vW.y);al*=1.-.45*w;ro=mix(ro,.12,w);float fo=smoothstep(.16,.0,abs(vW.y-wv+.05*b))*smoothstep(.3,.62,nz(vW.xz*1.6+uT*.2)+.25*e);al=mix(al,vec3(.9),fo*.8);`}));
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(24000,24000,1,1).rotateX(-Math.PI/2).translate(0,0,-9000),lit({def:'float wv(vec2 p){float t=uT;return nz(p*.05+vec2(t*.10,t*.05))*1.5+nz(p*.13-vec2(t*.13,-t*.2))*.75+nz(p*.37+vec2(-t*.3,t*.4))*.3+nz(p*1.1+vec2(t*.6,t*.5))*.10+nz(p*2.9-vec2(t*.8,0.))*.035;}',
    code:`vec2 w=vW.xz;float dd=length(cameraPosition-vW);float e=.12+dd*.0012;float h0=wv(w),hx=wv(w+vec2(e,0.)),hz=wv(w+vec2(0.,e));float k=1.1/(1.+dd*.0022);N=normalize(vec3((h0-hx)/e*k,1.,(h0-hz)/e*k));
     al=vec3(.012,.05,.062);ro=.10+.10*smoothstep(100.,2500.,dd);float fz=1.-max(dot(N,V),0.);vec3 r=reflect(-V,N);r.y=abs(r.y);em=skyBase(r)*(.03+.80*pow(fz,4.))*.9;float g=pow(max(dot(normalize(V+uSun),N),0.),420.);em+=uSunCol*g*2.6;me=0.;ro=1.;`}));
  sea.geometry.setAttribute('aC',new THREE.Float32BufferAttribute(new Float32Array(12).fill(.05),3));sea.geometry.setAttribute('aM',new THREE.Float32BufferAttribute(new Float32Array(16),4));sea.geometry.setAttribute('aU',new THREE.Float32BufferAttribute(new Float32Array(8),2));sea.userData.noShadow=true;sea.position.y=.12;sc.add(sea);
  sc.add(track(path,60,path.L-60,{step:4}));
  const pal=[21,22,23,24].map(s=>palmGeo(s,9+(s-20)*1.1));pal.forEach((p,k)=>{const m=scat(58,100+k,r=>{const x=-300+r()*560,z=shore(x)+11+r()*r()*95;const n=path.near(x,z,200).d;if(n<8||(z>12&&x>-95&&x<100&&z>8+(x+70)*.1&&r()<.8)||(Math.hypot(x+62,z-30)<26)||r()>.35+smooth(.40,.52,fbm(x*.03,z*.03+4,2)))return null;return mt(x,hf(x,z)-.1,z,(r()-.5)*.12,r()*6,0,.85+r()*.4);});sc.add(inst(p,lit({wind:.2}),m,m.map(()=>C('#a9a08c'))));});
  const tr=[25,26].map(s=>treeGeo(s,300,{leaf:.5}));tr.forEach((q,k)=>{const m=scat(150,110+k,r=>{const x=-420+r()*900,z=shore(x)+70+r()*160;if(path.near(x,z,200).d<14||(x>-125&&x<125&&z<95))return null;return mt(x,hf(x,z)-.4,z,0,r()*6,0,.8+r()*.8);});sc.add(inst(q,lit({wind:.08}),m,tint(m,k)));});
  const ru=tuftGeo(17,9,.7,.03,'#3f5a20','#b3a850',.25);const rm=scat(13000,115,r=>{const x=-150+r()*330,z=shore(x)+16+r()*52;const n=path.near(x,z,200).d;if(n<3.4)return null;return mt(x,hf(x,z)-.05,z,0,r()*6,0,.6+r()*.8);});sc.add(noSh(inst(ru,lit({wind:.1}),rm,tint(rm,8))));
  // perahu cadik
  const bg=new GB();bg.add(new THREE.SphereGeometry(1,20,10,0,6.3,Math.PI/2,Math.PI/2),mt(0,.55,0,0,0,0,[4.4,.75,.5]),C('#d8cfc0'),[.6,0,0,0]);bg.add(new THREE.TorusGeometry(1,.05,6,30),mt(0,.55,0,Math.PI/2,0,0,[4.4,.5,1]),C('#2c5f8a'),[.6,0,0,0]);for(const s of [-1,1]){bg.cyl(0,.12,s*2.6,.09,6.4,'#d9c48c',[.6,0,0,0],0,0,Math.PI/2);}for(const x of [-1.6,1.6])bg.cyl(x,.6,0,.05,5.4,'#8a6b42',[.8,0,0,0],Math.PI/2);bg.cyl(.3,2.6,0,.05,4.6,'#6b4a2e',[.8,0,0,0]);
  bg.tri(V(.3,4.8,0),V(-2.6,1.2,.3),V(1.9,1.0,-.2),V(0,.2,1).normalize(),C('#e8d9b8'),[.9,0,0,1.0]);person(bg,-2.4,.5,0,1.5,{sh:'#444',h:1.5});const bG=bg.geo();const boats=[[-70,-150,.4],[-10,-240,1.1],[70,-190,.2],[-190,-330,.8],[150,-380,2.6],[20,-460,.5]].map(([x,z,a],i)=>{const m=new THREE.Mesh(bG,STD());m.position.set(x,.1,z);m.rotation.y=a;m.userData.i=i;sc.add(m);return m;});
  const birds=[];for(let i=0;i<9;i++){const c=C('#17120f');const a=new GB().tri(V(0,0,-.3),V(0,0,.3),V(-1.3,.2,-.1),V(0,1,0),c,[.9,0,0,0]),b=new GB().tri(V(0,0,-.3),V(0,0,.3),V(1.3,.2,-.1),V(0,1,0),c,[.9,0,0,0]);const o=new THREE.Group();o.add(a.mesh(),b.mesh());birds.push(o);sc.add(o);}
  const s0=path.near(-42,4,2000).s,v=21,at=t=>s0+v*t;
  return{scene:sc,env:{u:{...base,uSun:sunv(-10,8.5),uSunCol:C('#ff9a50').multiplyScalar(3.9),uZen:C('#3c4f8a').multiplyScalar(.62),uHor:C('#f0a06c').multiplyScalar(.80),uAmb:C('#a49ccc').multiplyScalar(1.05),uGnd:C('#b07c60').multiplyScalar(.8),uGlow:C('#ff7a30').multiplyScalar(.95),uFogCol:C('#c98a78').multiplyScalar(.62),uFog:new THREE.Vector4(.00022,.004,0,.93),uCir:1.15,uWind:1.2},grade:{ex:.86,bl:.12,ray:.20,sat:1.12,con:.32,tl:V(.95,.97,1.08),th:V(1.03,1,.95)}},
    shadow:{c:t=>path.at(at(t)-50).add(V(0,0,14)),e0:80,e1:360,c1:()=>V(0,0,0)},
    update(t){enter(sc);train.place(path,at(t));headAt(1);G.uIn.value=1.35;boats.forEach(b=>{const i=b.userData.i;b.position.y=.15+.16*Math.sin(t*1.1+i);b.rotation.z=.04*Math.sin(t*.9+i*2);b.rotation.x=.06*Math.sin(t*1.2+i);});birds.forEach((o,i)=>{o.position.set(-60+t*9+((i*7)%9)*6,30+i*1.7+2*Math.sin(t*.7+i),-50-((i*5)%9)*7);o.rotation.y=Math.PI/2;const f=Math.sin(t*7+i*2.1)*.5;o.children[0].rotation.z=-f;o.children[1].rotation.z=f;});},
    camera:(()=>{const p=key([[0,V(-62,15,30)],[2.5,V(-22,21,42)],[5,V(26,27,50)],[7.5,V(74,34,58)]]);const q=key([[0,V(0,8,-20)],[2.5,V(8,7,-34)],[5,V(26,11,-44)],[7.5,V(44,14,-52)]]);return(t,cam)=>{look(cam,p(t).add(drift(t,.25)),q(t).add(drift(t+5,.25)),lerp(46,43,smooth(0,7.5,t)),.03*Math.sin(t*.6+.4));};})()};};

/* ============ 6. STASIUN TERAKHIR ============ */
S[5]=()=>{const sc=new THREE.Scene();const path=new Path([V(-600,0,-60),V(-300,0,-10),V(-120,0,0),V(0,0,0),V(200,0,0),V(420,0,0)]);const sm=[.95,0,0,0];
  const hf=(x,z)=>{const d=path.near(x,z,200).d;return -1+(fbm(x*.02,z*.02,4)-.5)*3*smooth(24,60,Math.abs(z))+Math.max(0,-z-34)*.42*(0.6+fbm(x*.008,z*.008,3))+Math.max(0,z-90)*.22;};
  const g1=C('#33491f'),g2=C('#5f6b34'),d=C('#6d5a44');sc.add(terrain(hf,{R:700,n:260,p:1.7,az:.7,col:(x,y,z)=>g1.clone().lerp(g2,fbm(x*.07,z*.07,3)).lerp(d,smooth(40,20,Math.abs(z-24))*(z>4?.85:0))}));sc.add(track(path,60,path.L-40,{step:4}));
  const g=new GB();const pl='#8f8576';g.box(6,-.15,4.35,96,1.7,4.9,pl,sm);g.box(6,.72,2.0,96,.06,.34,'#e3b341',[.6,0,0,0]);for(let i=0;i<64;i++)g.box(-41.5+i*1.5,.715,4.5,.03,.02,4.6,'#6f665a',sm);
  // peron beratap
  for(let x=-22;x<=34;x+=7){if(x==6)continue;g.box(x,2.5,5.7,.2,3.6,.2,'#3b6a55',[.6,0,0,0]);g.box(x,4.25,4.4,.14,.14,4.6,'#3b6a55',[.6,0,0,0]);for(const s of [-1,1])g.box(x+s*.5,3.85,5.7,.09,1.1,.09,'#3b6a55',[.6,0,0,0],0,0,s*.8);}
  g.box(6,4.72,3.5,64,.1,2.9,'#5a3c30',sm,0,-.13);g.box(6,4.72,6.0,64,.1,2.7,'#5a3c30',sm,0,.13);g.box(6,4.5,2.1,64,.22,.06,'#e6d9ba',[.7,0,0,0]);
  // gedung stasiun
  house(g,6,-.9,14,0,{w:30,d:10,h:4.8,rh:3.6,lit:0,wall:'#e2d5b8'});for(const z of [8.93])for(let i=0;i<7;i++){const x=-6+i*4;g.box(x,1.9,z,1.7,2.6,.12,'#3b6a55',[.6,0,0,0]);g.box(x,1.95,z-.04,1.4,2.3,.1,'#ffb760',[.4,0,1.5,0]);g.box(x,1.95,z-.10,.07,2.3,.06,'#3b6a55',[.6,0,0,0]);g.box(x,2.3,z-.10,1.4,.07,.06,'#3b6a55',[.6,0,0,0]);}
  g.box(6,3.75,8.7,7,.95,.16,'#1f4a3a',[.5,0,0,0]);
  for(const x of [-14,-4,16,26]){for(let k=0;k<3;k++)g.box(x,1.16+.001,6.35+k*.14,1.9,.05,.11,'#7a4a28',[.6,0,0,0]);g.box(x,1.5,6.78,1.9,.5,.05,'#7a4a28',[.6,0,0,0]);for(const s of [-.8,.8])g.box(x+s,.92,6.5,.06,.5,.5,'#2c2c2e',[.5,.4,0,0]);}
  // yang menunggu: ibu melambai + anak kecil, lalu beberapa penumpang
  person(g,2.6,.72,2.95,-1.9,{sh:'#8c3f3a',pa:'#4c3350',skirt:true,hijab:'#3c7a78',h:1.56,wave:.2});person(g,3.35,.72,3.05,-1.8,{sh:'#c08a2c',pa:'#38507a',h:1.04,wave:.35});
  person(g,-9,.72,4.6,-1.9,{sh:'#4a6a86',bag:'#7b3f2a'});person(g,13,.72,3.9,-2.3,{sh:'#6e7f4e',pa:'#4a3a2e'});person(g,15,.72,4.9,-1.4,{sh:'#8a5a76',skirt:true,pa:'#2f4a4a',hijab:'#5f8f86'});person(g,24,.72,4.1,-2.0,{sh:'#c9c2b4',bag:'#2f4f6e'});
  sc.add(g.mesh());const aw=[armWave(2.6,.72,2.95,-1.9,{sh:'#8c3f3a',h:1.56}),armWave(3.35,.72,3.05,-1.8,{sh:'#c08a2c',h:1.04})];sc.add(...aw);
  // kampung
  const hg=new GB();const hs=[];const r=rng(12);const spots=[[-46,18],[-60,30],[-34,34],[-20,40],[2,38],[20,36],[38,30],[52,20],[60,38],[34,50],[-8,56],[-44,52],[74,26],[-76,20],[14,62],[52,58],[-28,66],[-60,-34],[-34,-42],[-6,-38],[-50,-60],[-70,-50],[-84,-48],[8,-62],[-26,-68],[90,-70],[110,-60]];
  spots.forEach(([x,z],i)=>{house(hg,x,hf(x,z)-.2,z,(r()-.5)*.8,{w:6+r()*3,d:5+r()*2,h:2.7,porch:r()<.5,lit:r()<.86?1.1+r()*1.3:0,wall:['#cbb893','#b9c4b0','#d8c0a0','#a9b7bd'][i%4]});});sc.add(hg.mesh());
  const tr=[31,32,33].map(s=>treeGeo(s,360,{leaf:.5}));tr.forEach((q,k)=>{const m=scat(130,130+k,r=>{const x=(r()-.5)*420,z=(r()-.5)*260;if((z>-13&&z<27&&Math.abs(x)<70)||(z<0&&z>-60&&x>5&&x<75)||path.near(x,z,200).d<11||spots.some(s=>Math.hypot(s[0]-x,s[1]-z)<8))return null;return mt(x,hf(x,z)-.4,z,0,r()*6,0,.8+r()*.9);});sc.add(inst(q,lit({wind:.06}),m,tint(m,k)));});
  const pal=palmGeo(35,10);const pm=[[-28,24],[44,14],[-52,-20],[-30,-26],[-70,-22],[-14,30],[84,16],[-90,-24]].map(([x,z],i)=>mt(x,hf(x,z),z,0,i*2,0,.9+i%3*.12));sc.add(inst(pal,lit({wind:.12}),pm));
  // lampu gantung
  const L=[-19,-8,3,14,25,34];const lg=new GB();for(const x of L){lg.cyl(x,4.05,3.9,.02,.7,'#222',[.6,0,0,0]);lg.cyl(x,3.66,3.9,.3,.14,'#1f4a3a',[.5,0,0,0],0,0,0,16,.08);lg.add(new THREE.SphereGeometry(.13,12,8),mt(x,3.55,3.9),C('#ffc26e'),[.3,0,12,0]);}
  const poles=[[-40,8.6],[44,8.8],[-58,14],[64,12]];for(const [x,z] of poles){lg.cyl(x,2,z,.07,6,'#2c3230',[.5,.4,0,0]);lg.box(x,5,z-.5,.08,.08,1.1,'#2c3230',[.5,.4,0,0]);lg.add(new THREE.SphereGeometry(.17,12,8),mt(x,4.85,z-1),C('#ffc26e'),[.3,0,12,0]);}
  sc.add(lg.mesh());L.forEach(x=>{const q=glow(V(1.1,.62,.24),1.3);q.position.set(x,3.55,3.9);sc.add(q);});poles.forEach(([x,z])=>{const q=glow(V(1.1,.62,.24),1.9);q.position.set(x,4.85,z-1);sc.add(q);});
  // kunang-kunang
  const ff=[];for(let i=0;i<26;i++){const q=glow(V(.9,1.1,.3),.16);ff.push(q);sc.add(q);}
  const stop=path.near(20,0,2000).s;const at=t=>{const T=8.4,v0=15;if(t>=T)return stop;const u=1-t/T;return stop-v0*T/2.2*Math.pow(u,2.2)*1.0;};
  const steam=puffs(24,(i,t)=>{const k=(i/24+t*.35)%1;const s=path.at(at(Math.max(0,t-k*1.2))-4-(i%5)*6);return{x:s.x+Math.sin(i)*.6,y:.1+k*1.5,z:1.6+k*.9,r:.3+k*1.3,a:.4*(1-k)*smooth(0,.1,k)*smooth(5,8.5,t)};},{a:'#3a3340',b:'#d8a878',dens:.3});sc.add(steam);
  return{scene:sc,env:{u:{...base,uSun:sunv(-150,40),uSunCol:C('#86a6ea').multiplyScalar(.85),uZen:C('#0c1838').multiplyScalar(.55),uHor:C('#54568c').multiplyScalar(.62),uAmb:C('#5570b8').multiplyScalar(.46),uGnd:C('#6a5a50').multiplyScalar(.13),uGlow:C('#000000'),uFogCol:C('#3c4678').multiplyScalar(.42),uFog:new THREE.Vector4(.0035,.03,0,.92),uStar:1,uCir:.12,uDisc:0},
    cloud:{y:-1.5,h:2.2,scale:.02,soft:.07,a:C('#4a5688').multiplyScalar(.12),b:C('#7f8fc0').multiplyScalar(.05),steps:8},grade:{ex:1.45,bl:.17,sat:1.1,con:.22,th0:.7,tl:V(.94,.98,1.10),th:V(1.03,1,.95)}},
    shadow:{c:()=>V(6,0,4),e0:70,e1:0},
    update(t){enter(sc);train.place(path,at(t),smooth(8.4,5,t));headAt((.3*smooth(10.5,8.5,t)+.22)*lerp(.45,1,smooth(4.3,5,t)));G.uIn.value=2.0;steam.userData.up(t);aw[0].userData.up(t,smooth(.9,1.6,t));aw[1].userData.up(t*1.15,smooth(.3,.9,t));
      const f=path.at(at(t));U.uSpotP.value.set(f.x-.5,2.4,f.z);U.uSpotD.value.copy(path.tan(at(t)));U.uSpotC.value.set(3.4,2.7,1.8);
      let n=0;for(const x of L){U.uLP.value[n].set(x,3.45,3.9,5.2);U.uLC.value[n].set(3.4,1.95,.85);n++;}for(const [x,z] of poles){U.uLP.value[n].set(x,4.7,z-1,6);U.uLC.value[n].set(3,1.7,.75);n++;}U.uLN.value=n;
      ff.forEach((q,i)=>{q.position.set(-14+((i*17)%60)+1.6*Math.sin(t*.5+i*2),.3+1.6*((i*7)%10)/10+.5*Math.sin(t*.7+i),-4-((i*13)%26)+Math.sin(t*.4+i));const b=Math.pow(Math.max(0,Math.sin(t*1.3+i*1.9)),3);q.material.uniforms.uC.value.set(1.3*b,1.6*b,.4*b);});},
    camera:(()=>{const p=key([[0,V(11.2,1.85,4.4)],[4.4,V(8.6,2.0,4.1)],[4.45,V(27,4.0,-9)],[8,V(33,11,-22)],[12.5,V(39,19,-34)]]);const q=key([[0,V(-14,2.6,.9)],[4.4,V(-10,2.3,1.3)],[4.45,V(0,3.4,3)],[8,V(-4,8.5,9)],[12.5,V(-6,18,14)]]);return(t,cam)=>{const tk=t>4.4&&t<4.45?(t<4.442?4.4:4.45):t; // potong kamera di antara dua bingkai, bukan di tengah rana
      look(cam,p(tk).add(drift(t,.04)),q(tk).add(drift(t+5,.05)),t<4.442?lerp(33,36,t/4.4):lerp(42,50,smooth(4.4,12.5,t)));return{focus:t<5?7:22,ap:t<5?.035:.01};};})()};};

/* ---------- susunan waktu ---------- */
export const CUT=[0,10,17.5,25,32.5,40,52.5];
const cache=[];const shot=i=>{if(!cache[i]){for(const k in cache)if(k!=i){cache[k].scene.traverse(o=>{if(o.geometry&&!inTrain(o))o.geometry.dispose();});delete cache[k];}cache[i]=S[i]();}return cache[i];};const inTrain=o=>{while(o){if(o===train)return true;o=o.parent;}return false;};
const NS=[8,8,14,14,8,8];
// pemindaian hologram di awal adegan 1,2,3,5,6
const HOLO=[{t:2.6,a:30,b:16000,w:.45,l:9},{t:1.0,a:6,b:7000,w:.5,l:2.5},{t:.8,a:1.5,b:9000,w:.6,l:1.2},null,null,{t:1.2,a:1,b:900,w:.5,l:.8}];
const TXT=[['DI ATAS AWAN','05.42',412],['LEMBAH SAWAH','07.10',318],['LERENG GUNUNG','09.25',241],['TEROWONGAN','11.02',156],['PESISIR SELATAN','17.48',38],['STASIUN TERAKHIR','19.05',0]];
const SAY=[[3.2,9.4,'Tiga tahun aku tidak lewat sini.'],[11.4,16.9,'Sawahnya masih sama.'],[19.0,24.4,'Yang berubah cuma aku.'],[27.2,31.6,'Kadang jalan pulang memang gelap.'],[33.6,39.4,'Tapi selalu ada ujungnya.'],[41.8,45.8,'Dan selalu ada yang menunggu.']];
const out=document.getElementById('o');out.width=W;out.height=HH;const cx=out.getContext('2d',{willReadFrequently:true});const K=Math.min(W,HH)/720;
function sp(txt,x,y,ls){let w=0;for(const ch of txt)w+=cx.measureText(ch).width+ls;const al=cx.textAlign;cx.textAlign='left';let q=al==='center'?x-(w-ls)/2:al==='right'?x-w+ls:x;for(const ch of txt){cx.fillText(ch,q,y);q+=cx.measureText(ch).width+ls;}cx.textAlign=al;}
function text(T){const i=Math.min(5,CUT.findIndex((c,k)=>T<CUT[k+1]));const t=T-CUT[i],L=CUT[i+1]-CUT[i];cx.save();cx.shadowColor='rgba(0,0,0,.55)';cx.shadowBlur=10*K;cx.fillStyle='#fff6e6';const mx=46*K,my=(VERT_?150:50)*K;
  let hud=smooth(.6,1.4,t)*(i==5?1-smooth(5.6,6.6,t):1);if(i>0&&i<5)hud=1;if(i==5)hud=Math.min(1,1-smooth(5.6,6.6,t));
  if(hud>0){cx.globalAlpha=hud*.95;const [n,cl,km]=TXT[i];const next=i<5?TXT[i+1][2]:0;const kk=Math.round(lerp(km,next,Math.min(1,t/L)));
    const show=n.split('').map((c,k)=>{const a=(t-.25)*22-k;return a>4?c:a>0&&c!==' '?'▪▫—/+'[Math.floor(t*48+k*3)%5]:(a>0?' ':'');}).join('');
    cx.textBaseline='alphabetic';cx.textAlign='left';const tebal=i==4?4:1;if(i==4){cx.shadowColor='rgba(70,24,8,.95)';cx.shadowBlur=9*K;} // matahari pantai lewat di belakang tulisan
    cx.font=`500 ${15*K}px Bar`;for(let q=0;q<tebal;q++)sp(show,mx,my,2.6*K);cx.font=`400 ${12.5*K}px Bar`;cx.globalAlpha=hud*.72;
    const [hh,mm]=cl.split('.').map(Number);const mi=hh*60+mm+Math.floor(t*.6);for(let q=0;q<tebal;q++)sp(`${String(Math.floor(mi/60)).padStart(2,'0')}.${String(mi%60).padStart(2,'0')}`,mx,my+20*K,1.6*K);cx.shadowColor='rgba(0,0,0,.55)';cx.shadowBlur=10*K;
    cx.textAlign='right';cx.globalAlpha=hud*.95;cx.font=`500 ${15*K}px Bar`;sp(i==5&&t>.5?'SAMPAI':`${kk} KM`,W-mx,my,2.6*K);cx.globalAlpha=hud*.72;cx.font=`400 ${12.5*K}px Bar`;sp(i==5&&t>.5?'DI RUMAH':'KE RUMAH',W-mx,my+20*K,1.6*K);
    // garis perjalanan
    const x0=W/2-130*K,x1=W/2+130*K,yy=my-5*K;cx.shadowBlur=4*K;cx.globalAlpha=hud*.4;cx.fillRect(x0,yy,x1-x0,1.2*K);const pr=clamp((i+t/L)/5);cx.globalAlpha=hud;cx.fillStyle='#ffc470';cx.fillRect(x0,yy-.4*K,(x1-x0)*pr,2*K);for(let k=0;k<6;k++){cx.beginPath();cx.arc(lerp(x0,x1,k/5),yy+.6*K,(k==i?4.4:2.6)*K,0,7);cx.fillStyle=k<=i?'#ffc470':'rgba(255,246,230,.75)';cx.fill();}}
  for(const [a,b,s] of SAY)if(T>=a&&T<b){const e=smooth(b,b-.7,T);cx.textAlign='center';cx.fillStyle='#fff8ea';cx.font=`500 ${34*K}px CorI`;const ws=s.split(' ');const wd=ws.map(w=>cx.measureText(w+' ').width);let x=W/2-wd.reduce((p,c)=>p+c)/2;cx.textAlign='left';cx.shadowColor='rgba(0,0,0,.8)';cx.shadowBlur=14*K;ws.forEach((w,k)=>{const u=smooth(0,.55,T-a-k*.17);cx.globalAlpha=u*e;cx.fillText(w,x,HH-(VERT_?430:66)*K+(1-u)*9*K);x+=wd[k];});}
  if(i==5&&t>7.4){const u=t-7.4;const oe=smooth(12.45,11.7,t);cx.textAlign='center';cx.fillStyle='#fff3dc';cx.shadowColor='rgba(255,180,90,.45)';cx.shadowBlur=26*K;const w='PULANG';cx.font=`500 ${104*K}px Cor`;const ls=lerp(34,24,smooth(0,4.5,u))*K;let tw=0;for(const c of w)tw+=cx.measureText(c).width+ls;let x=W/2-(tw-ls)/2;cx.textAlign='left';[...w].forEach((c,k)=>{const q=smooth(0,1.1,u-k*.13);cx.globalAlpha=q*oe;cx.fillText(c,x,HH*(VERT_?.34:.38)+(1-q)*14*K);x+=cx.measureText(c).width+ls;});
    cx.textAlign='center';cx.shadowColor='rgba(0,0,0,.7)';cx.shadowBlur=10*K;cx.globalAlpha=smooth(1.5,2.5,u)*oe;cx.font=`500 ${27*K}px CorI`;cx.fillText('Sejauh apa pun, selalu ada kereta ke rumah.',W/2,HH*(VERT_?.34:.38)+48*K);}
  cx.restore();}
export function frame(T,o={}){const i=Math.min(5,CUT.findIndex((c,k)=>T<CUT[k+1]));const s=shot(i),t=T-CUT[i],L=CUT[i+1]-CUT[i];const op={};
  const h=HOLO[i];if(h&&t<h.t&&!o.nh){const k=t/h.t;const e=k*k*(3-2*k);const d=h.a*Math.pow(h.b/h.a,e);op.holo={d,w:d*h.w,l:h.l,a:1-smooth(.6,1,k)};}
  if(i==0)op.fade=1-smooth(0,.7,t);if(i==5)op.fade=smooth(L-1.1,L-.1,t);
  if(i==3)op.white=smooth(L-1.0,L-.05,t);if(i==4)op.white=1-smooth(0,1.1,t);if(i==0)op.white=smooth(L-.45,L,t)*.0;
  if(s.ex)op.ex=s.ex(t);
  eng.render(s,t,o.n||(i==5&&t<4.42?14:NS[i]),1/FPS,op);cx.drawImage(eng.r.domElement,0,0);if(!o.nt)text(T);}
window.frame=frame;window.CUT=CUT;
Promise.all(['500 20px Cor','500 20px CorI','500 20px Bar'].map(f=>document.fonts.load(f))).then(()=>window.siap=true);
