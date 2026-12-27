// Mesin gambar (turunan dari video/pulang-kereta): cahaya, langit, kabut, lautan awan, bayangan, lalu akumulasi
// banyak sub-frame (anti-gerigi + motion blur + blur lensa sekaligus). Semua dari kode.
import * as THREE from 'three';
export { THREE };

/* ---------- acak & noise (deterministik) ---------- */
export function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
const perm=new Float32Array(65536);{const r=rng(7);for(let i=0;i<65536;i++)perm[i]=r();}
const H=(i,j)=>perm[((i&255)<<8)|(j&255)];
export function vn(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);
  const a=H(i,j),b=H(i+1,j),c=H(i,j+1),d=H(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
export function fbm(x,y,o=5){let s=0,a=.5;for(let k=0;k<o;k++){s+=a*vn(x,y);const nx=x*1.6-y*1.2+17.3,ny=x*1.2+y*1.6+9.1;x=nx;y=ny;a*=.5;}return s;}
export function ridge(x,y,o=5){let s=0,a=.5,p=1;for(let k=0;k<o;k++){let n=1-Math.abs(vn(x,y)*2-1);n*=n;s+=a*n*p;p=n;const nx=x*1.6-y*1.2+5.3,ny=x*1.2+y*1.6+2.1;x=nx;y=ny;a*=.5;}return s;}
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x);};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const C=h=>new THREE.Color(h);               // sRGB hex -> linear

/* ---------- tekstur noise ---------- */
function noiseTex(){const n=256,d=new Uint8Array(n*n*4),r=rng(99);
  const g=new Float32Array(n*n*4);for(let i=0;i<g.length;i++)g[i]=r();
  for(let i=0;i<g.length;i++)d[i]=g[i]*255;
  const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;}

/* ---------- uniform bersama ---------- */
export const U={
  uT:{value:0},uSun:{value:V(0,1,0)},uSunCol:{value:C('#fff')},uZen:{value:C('#3a6ea8')},uHor:{value:C('#cfe0ee')},
  uAmb:{value:C('#8fb0d0')},uGnd:{value:C('#4a4a38')},uGlow:{value:C('#ffb060')},uFog:{value:new THREE.Vector4(.0004,.01,0,1)},
  uFogCol:{value:C('#cfe0ee')},uDisc:{value:1},uCir:{value:.6},uStar:{value:0},uNoise:{value:noiseTex()},
  uSh0:{value:null},uSh1:{value:null},uM0:{value:new THREE.Matrix4()},uM1:{value:new THREE.Matrix4()},uShOn:{value:new THREE.Vector2(1,1)},
  uLP:{value:Array.from({length:12},()=>new THREE.Vector4())},uLC:{value:Array.from({length:12},()=>V(0,0,0))},uLN:{value:0},
  uSpotP:{value:V(0,0,0)},uSpotD:{value:V(0,0,1)},uSpotC:{value:V(0,0,0)},uWind:{value:1},uJit:{value:0},uRim:{value:0},uClipY:{value:-1e6},
};
export const COMMON=/*glsl*/`
precision highp float; precision highp sampler2D;
uniform float uT,uDisc,uCir,uStar,uLN_,uJit; uniform int uLN;
uniform vec3 uSun,uSunCol,uZen,uHor,uAmb,uGnd,uGlow,uFogCol,uSpotP,uSpotD,uSpotC; uniform vec4 uFog;
uniform sampler2D uNoise,uSh0,uSh1; uniform mat4 uM0,uM1; uniform vec2 uShOn; uniform vec4 uLP[12]; uniform vec3 uLC[12];
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture(uNoise,(i+f+.5)/256.).r;}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec3 skyBase(vec3 d){
  float y=max(d.y,0.);float s=max(dot(d,uSun),0.);
  vec3 c=mix(uHor,uZen,1.-exp(-y*3.2));
  float low=exp(-y*5.);
  c+=uGlow*(pow(s,5.)*.32*(.35+low)+pow(s,40.)*.55+pow(s,300.)*1.2);
  if(d.y<0.)c=mix(c,uFogCol,smoothstep(0.,-.06,d.y));
  return c;}
vec3 sky(vec3 d){
  vec3 c=skyBase(d);
  if(uStar>0.&&d.y>0.){vec3 q=d*170.;vec3 id=floor(q);vec3 f=fract(q)-.5;float h=h21(id.xy+id.z*7.7);
    float st=smoothstep(.9925,1.,h)*smoothstep(.42,.0,length(f));
    float mw=fb(d.xz/(d.y+.5)*3.+3.)*exp(-pow((d.x*.8+d.z*.35-.1)*3.,2.));
    c+=uStar*(st*mix(vec3(1.,.8,.6),vec3(.75,.88,1.),fract(h*913.))*2.6*smoothstep(0.02,.3,d.y)+mw*mw*vec3(.05,.055,.10));}
  if(uCir>0.&&d.y>.015){vec2 p=d.xz/(d.y+.12);
    float n=fb(p*vec2(1.1,2.6)+vec2(uT*.006,3.));float m=fb(p*.55+11.);
    float k=smoothstep(.46,.86,n*.62+m*.5)*smoothstep(.015,.22,d.y)*uCir;
    float s=max(dot(d,uSun),0.);
    vec3 cc=uHor*.75+uSunCol*.10+uGlow*(pow(s,4.)*.9+.12);
    c=mix(c,cc,k*.8);}
  float s=dot(d,uSun);c+=uSunCol*uDisc*smoothstep(.99985,.99993,s)*14.;
  return c;}
vec3 fogc(vec3 col,vec3 wp){
  vec3 v=wp-cameraPosition;float d=length(v);v/=d;
  float b=uFog.y;float y0=cameraPosition.y-uFog.z;float dy=v.y*b;
  float o=uFog.x*exp(-y0*b)*(abs(dy*d)<1e-3?d:(1.-exp(-clamp(dy*d,-30.,30.)))/dy);
  o=max(o,0.);float f=1.-exp(-o);f=min(f,uFog.w);
  float s=max(dot(v,uSun),0.);
  vec3 fc=uFogCol+uGlow*(pow(s,6.)*.55+pow(s,40.)*.5);
  return mix(col,fc,f);}
float smp(sampler2D t,mat4 m,vec3 p,float bias,out float inside){
  vec4 q=m*vec4(p,1.);vec3 c=q.xyz*.5+.5;vec2 e=smoothstep(vec2(.5),vec2(.46),abs(c.xy-.5));inside=e.x*e.y*step(c.z,1.);
  if(inside<=0.)return 1.;
  vec2 ts=1./vec2(textureSize(t,0));vec2 u=c.xy/ts-.5;vec2 f=fract(u);u=(floor(u)+.5)*ts;
  float z=c.z-bias;
  float a=step(z,texture(t,u).r),b=step(z,texture(t,u+vec2(ts.x,0.)).r),c2=step(z,texture(t,u+vec2(0.,ts.y)).r),d=step(z,texture(t,u+ts).r);
  return mix(mix(a,b,f.x),mix(c2,d,f.x),f.y);}
float shadow(vec3 p,vec3 n){
  float r=1.,i0=0.,i1=0.;
  if(uShOn.x>.5){r=smp(uSh0,uM0,p+n*.06,.0012,i0);}
  if(uShOn.y>.5&&i0<.999){float w=smp(uSh1,uM1,p+n*.8,.0022,i1);r=mix(w,r,i0);}
  return r;}
vec3 lamps(vec3 p,vec3 n,vec3 v,float ro,vec3 al){
  vec3 s=vec3(0.);
  for(int i=0;i<12;i++){if(i>=uLN)break;vec3 l=uLP[i].xyz-p;float d2=dot(l,l);float d=sqrt(d2);l/=d;
    float a=uLP[i].w;float at=1./(1.+d2/(a*a)*6.);at*=at*smoothstep(a*4.,a*1.5,d);
    float nl=max(dot(n,l)*.85+.15,0.);vec3 h=normalize(l+v);
    s+=uLC[i]*at*(al*nl+pow(max(dot(n,h),0.),mix(80.,6.,ro))*(1.-ro)*.6);}
  vec3 l=p-uSpotP;float d=length(l);l/=d;float c=smoothstep(.80,.985,dot(l,uSpotD));
  s+=uSpotC*c/(1.+d*d*.0016)*(al*max(dot(n,-l),0.)*.95+al*.05);
  return s;}
`;
const VERT=/*glsl*/`
attribute vec4 aM; attribute vec3 aC; attribute vec2 aU;
varying vec3 vW,vN,vC,vO; varying vec4 vM; varying vec2 vU; varying float vR;
uniform float uT,uWind;
void main(){
  vec4 p=vec4(position,1.);vec3 n=normal;vC=aC;vR=0.;
  mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
    M=modelMatrix*instanceMatrix; vR=fract(instanceMatrix[3][0]*.137+instanceMatrix[3][2]*.311);
  #endif
  #ifdef USE_INSTANCING_COLOR
    vC*=instanceColor;
  #endif
  vec4 w=M*p; vO=position;
  #ifdef WIND
    vec3 o=M[3].xyz; float hh=aU.y; float ph=dot(o.xz,vec2(.11,.07));
    float g=sin(uT*1.7+ph)+.5*sin(uT*3.9+ph*3.1+position.x);
    w.x+=g*hh*hh*WIND*uWind; w.z+=.5*g*hh*hh*WIND*uWind;
  #endif
  vW=w.xyz; vN=normalize(mat3(M)*n); vM=aM; vU=aU;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const FRAG=/*glsl*/`
varying vec3 vW,vN,vC,vO; varying vec4 vM; varying vec2 vU; varying float vR; uniform float uRim;
#ifdef CLIP
uniform float uClipY;
#endif
#ifdef EXTRA
EXTRA_DEF
#endif
void main(){
  #ifdef CLIP
  if(vW.y<uClipY)discard;
  #endif
  vec3 V=normalize(cameraPosition-vW);vec3 N=normalize(vN);
  float fol=vM.w; if(fol>.5){ if(dot(N,V)<0.&&fol>1.5)N=-N; } else if(dot(N,V)<0.)N=-N;
  vec3 al=vC;float ro=vM.x,me=vM.y;vec3 em=vC*vM.z;float ao=1.;
  EXTRA_CODE
  float nl=dot(N,uSun);float sh=shadow(vW,N);
  float dif=max(nl,0.);
  if(fol>.5)dif=clamp(nl*.55+.45,0.,1.)*.85;
  vec3 am=mix(uGnd,uAmb,N.y*.5+.5)*ao;
  vec3 dc=al*(1.-me);
  vec3 c=dc*(uSunCol*dif*sh+am);
  if(fol>.5){float t=pow(max(dot(-V,uSun),0.),3.);c+=dc*vec3(1.2,1.1,.45)*uSunCol*t*.55*sh;}
  vec3 R=reflect(-V,N);float nv=max(dot(N,V),0.);
  vec3 f0=mix(vec3(.04),al,me);vec3 F=f0+(1.-f0)*pow(1.-nv,5.)*(1.-ro*.8);
  vec3 h=normalize(V+uSun);float sp=pow(max(dot(N,h),0.),mix(900.,8.,sqrt(ro)))*mix(6.,.15,sqrt(ro));
  c+=F*sp*uSunCol*sh*step(0.,nl)*(fol>.5?.4:1.)*4.;
  c+=F*mix(skyBase(normalize(vec3(R.x,abs(R.y)+.02,R.z))),am,ro)*(1.-ro*.7)*ao*(R.y<0.?.45:1.);
  c+=lamps(vW,N,V,ro,al)*ao;
  c+=em;
  gl_FragColor=vec4(fogc(c,vW),1.);
}`;
const mats=[];
export function lit(o={}){
  const defines={};if(lit.clip)defines.CLIP=1;if(o.wind)defines.WIND=o.wind.toFixed(3);if(o.code||o.def)defines.EXTRA=1;
  const m=new THREE.ShaderMaterial({uniforms:{...U,...(o.uniforms||{})},defines,vertexShader:VERT,
    fragmentShader:COMMON+FRAG.replace('EXTRA_DEF',o.def||'').replace('EXTRA_CODE',o.code||''),side:o.side??THREE.DoubleSide});
  mats.push(m);return m;}

/* ---------- pembangun geometri: banyak bentuk → satu mesh ---------- */
export class GB{
  constructor(){this.p=[];this.n=[];this.c=[];this.m=[];this.u=[];}
  add(g,mat,col,m=[.7,0,0,0],uv=false){
    g=g.index?g.toNonIndexed():g;const P=g.attributes.position,N=g.attributes.normal,T=g.attributes.uv;
    const M=mat||new THREE.Matrix4(),nm=new THREE.Matrix3().getNormalMatrix(M),v=V(0,0,0);
    const flip=M.determinant()<0;const c=col.isColor?col:C(col);
    const idx=[0,1,2];const ord=flip?[0,2,1]:idx;
    for(let i=0;i<P.count;i+=3)for(const k of ord){const j=i+k;
      v.fromBufferAttribute(P,j).applyMatrix4(M);this.p.push(v.x,v.y,v.z);
      v.fromBufferAttribute(N,j).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);
      this.c.push(c.r,c.g,c.b);this.m.push(...m);this.u.push(uv&&T?T.getX(j):0,uv&&T?T.getY(j):0);}
    return this;}
  box(x,y,z,sx,sy,sz,col,m,ry=0,rx=0,rz=0){return this.add(new THREE.BoxGeometry(sx,sy,sz),mt(x,y,z,rx,ry,rz),col,m);}
  cyl(x,y,z,r,h,col,m,rx=0,ry=0,rz=0,seg=14,r2=r){return this.add(new THREE.CylinderGeometry(r2,r,h,seg),mt(x,y,z,rx,ry,rz),col,m);}
  tri(a,b,c,n,col,m,ua=[0,0],ub=[0,0],uc=[0,0]){for(const [q,k] of [[a,ua],[b,ub],[c,uc]]){this.p.push(q.x,q.y,q.z);const nn=Array.isArray(n)?n[[a,b,c].indexOf(q)]:n;this.n.push(nn.x,nn.y,nn.z);this.c.push(col.r,col.g,col.b);this.m.push(...m);this.u.push(k[0],k[1]);}return this;}
  geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));
    g.setAttribute('aC',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('aM',new THREE.Float32BufferAttribute(this.m,4));g.setAttribute('aU',new THREE.Float32BufferAttribute(this.u,2));return g;}
  mesh(mat){const m=new THREE.Mesh(this.geo(),mat||STD());m.frustumCulled=true;return m;}
}
export function mt(x,y,z,rx=0,ry=0,rz=0,s=1){const m=new THREE.Matrix4();m.compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),Array.isArray(s)?V(...s):V(s,s,s));return m;}
let _std;export const STD=()=>_std||(_std=lit());
export function inst(geo,mat,ms,cols){const m=new THREE.InstancedMesh(geo,mat,ms.length);ms.forEach((q,i)=>{m.setMatrixAt(i,q);if(cols)m.setColorAt(i,cols[i]);});m.frustumCulled=false;return m;}

/* ---------- lintasan (panjang busur) ---------- */
export class Path{constructor(pts,closed=false){this.c=new THREE.CatmullRomCurve3(pts,closed,'centripetal');this.c.arcLengthDivisions=1500;this.L=this.c.getLength();}
  at(s){const u=s/this.L;if(u<0){const p=this.c.getPointAt(0),d=this.c.getTangentAt(0);return p.addScaledVector(d,s);}if(u>1){const p=this.c.getPointAt(1),d=this.c.getTangentAt(1);return p.addScaledVector(d,s-this.L);}return this.c.getPointAt(u);}
  tan(s){return this.c.getTangentAt(clamp(s/this.L));}
  near(x,z,n=400){let b=1e9,bs=0;this.k=this.k||{};for(let i=0;i<=n;i++){const q=this.k[n]||(this.k[n]=Array.from({length:n+1},(_,k)=>this.at(k/n*this.L)));const d=(q[i].x-x)**2+(q[i].z-z)**2;if(d<b){b=d;bs=i;}}return{d:Math.sqrt(b),s:bs/n*this.L,p:this.k[n][bs]};}
}

/* ---------- mesin render ---------- */
const FSV=`varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
export class Engine{
  constructor(w,h){
    this.w=w;this.h=h;
    const cv=document.createElement('canvas');
    const r=this.r=new THREE.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
    r.setSize(w,h,false);r.autoClear=false;r.toneMapping=THREE.NoToneMapping;r.outputColorSpace=THREE.LinearSRGBColorSpace;r.info.autoReset=false;
    const hf={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
    this.main=new THREE.WebGLRenderTarget(w,h,{...hf,depthBuffer:true});this.main.depthTexture=new THREE.DepthTexture(w,h,THREE.FloatType);
    this.acc=new THREE.WebGLRenderTarget(w,h,{...hf,type:THREE.FloatType,minFilter:THREE.LinearFilter});
    const sh=(n)=>{const t=new THREE.WebGLRenderTarget(n,n,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,format:THREE.RedFormat,type:THREE.UnsignedByteType});t.depthTexture=new THREE.DepthTexture(n,n,THREE.FloatType);t.depthTexture.minFilter=t.depthTexture.magFilter=THREE.NearestFilter;return t;};
    this.s0=sh(2048);this.s1=sh(2048);U.uSh0.value=this.s0.depthTexture;U.uSh1.value=this.s1.depthTexture;
    this.depthMat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,colorWrite:false});
    this.shCam=new THREE.OrthographicCamera(-1,1,1,-1,.1,1000);this.shCam.layers.enable(1);
    this.mips=[];let mw=w,mh=h;for(let i=0;i<6;i++){mw=Math.max(2,mw>>1);mh=Math.max(2,mh>>1);this.mips.push([new THREE.WebGLRenderTarget(mw,mh,hf),new THREE.WebGLRenderTarget(mw,mh,hf)]);}
    this.quad=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)));this.quad.frustumCulled=false;
    this.qs=new THREE.Scene();this.qs.add(this.quad);this.qc=new THREE.Camera();
    const fs=(frag,u,extra={})=>new THREE.ShaderMaterial({uniforms:u,vertexShader:FSV,fragmentShader:frag,depthTest:false,depthWrite:false,...extra});
    // langit + lautan awan volumetrik
    this.air=fs(COMMON+/*glsl*/`
      varying vec2 vUv;uniform sampler2D tC,tD;uniform mat4 uInv,uVP;uniform vec4 uCl;uniform vec3 uClA,uClB;uniform float uW,uSteps,uFrameJ;uniform vec4 uHolo;uniform vec3 uHoC;uniform vec2 uPx;
      float iz(vec2 u){vec4 q=uInv*vec4(u*2.-1.,texture(tD,u).r*2.-1.,1.);return q.w;}
      float top(vec2 p){vec2 q=p*uCl.z;q.x+=uT*uCl.z*1.6;
        float n=fb(q)*.62+nz(q*.31+4.)*.5;n+=.10*nz(q*9.)+.05*nz(q*21.);return n;}
      float topL(vec2 p){vec2 q=p*uCl.z;q.x+=uT*uCl.z*1.6;vec2 q2=mat2(1.6,1.2,-1.2,1.6)*q+7.3;return (.5*nz(q)+.25*nz(q2)+.10)*.62+nz(q*.31+4.)*.5+.065;}
      float densL(vec3 p){float hh=uCl.x+(topL(p.xz)-.62)*uCl.y*2.1;return clamp((hh-p.y)*uCl.w,0.,1.);}
      float dens(vec3 p){float hh=uCl.x+(top(p.xz)-.62)*uCl.y*2.1;return clamp((hh-p.y)*uCl.w,0.,1.);}
      void main(){
        float z=texture(tD,vUv).r;vec4 q=uInv*vec4(vUv*2.-1.,z*2.-1.,1.);vec3 wp=q.xyz/q.w;vec3 v=wp-cameraPosition;float d=length(v);v/=d;
        vec3 c=z>=1.?sky(v):texture(tC,vUv).rgb;
        if(z<1.&&d<520.){ // bayangan sudut: gelap lembut di bawah atap, kolong mobil, kaki orang, sela daun
          vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));if(dot(n,v)>0.)n=-n;float r=(mod(uFrameJ,2.)<.5?1.1:4.2)*(1.+d*.006);float o=0.;
          for(int k=0;k<7;k++){vec2 s=gl_FragCoord.xy+float(k)*vec2(5.3,9.1)+uFrameJ*vec2(17.3,41.7);float a=h21(s)*6.2832,u=h21(s+3.7)*2.-1.;vec3 e=vec3(sqrt(1.-u*u)*vec2(cos(a),sin(a)),u);e=normalize(e+n*1.02);
            vec4 h=uVP*vec4(wp+n*.04*(1.+d*.02)+e*r*(.08+.92*h21(s+8.1)),1.);vec2 g=h.xy/h.w*.5+.5;if(g.x<0.||g.y<0.||g.x>1.||g.y>1.)continue;float sd=1./iz(g);float df=h.w-sd;o+=step(.02+d*.0012,df)*smoothstep(r*3.,r*1.2,df);}
          float ao=1.-o/7.*.92;c*=mix(vec3(1.),mix(vec3(ao),vec3(1.),vec3(.10,.05,.02)*(1.-ao)),smoothstep(520.,200.,d));}
        if(z>=1.)d=30000.;
        if(uCl.y>0.){
          float T=uCl.x+uCl.y*1.05,B=uCl.x-uCl.y*1.3;float t0,t1;
          if(abs(v.y)<1e-4)v.y=1e-4;float a=(T-cameraPosition.y)/v.y,b=(B-cameraPosition.y)/v.y;t0=max(min(a,b),0.);t1=min(max(a,b),d);
          t1=min(t1,t0+mix(260.,4200.,smoothstep(0.,2500.,t0)));
          if(t1>t0){
            float j=h21(gl_FragCoord.xy+uFrameJ*vec2(17.3,41.7));float tr=1.;vec3 s=vec3(0.);float ph=pow(max(dot(v,uSun),0.),5.);
            float dt=(t1-t0)/uSteps;
            for(float i=0.;i<64.;i++){if(i>=uSteps||tr<.02)break;float t=t0+(i+j)*dt;vec3 p=cameraPosition+v*t;float k=densL(p);if(k>0.||(uCl.x-p.y)>-uCl.y)k=dens(p);
              if(k>.002){float l=densL(p+uSun*uCl.y*.38);float l2=densL(p+uSun*uCl.y*1.1+vec3(0.,uCl.y*.1,0.));float lit=exp(-l*1.5-l2*1.1);
                float up=clamp((p.y-B)/(T-B),0.,1.);
                vec3 cc=uClA*mix(.55,1.1,up)+uClB*lit*(1.+ph*1.4);
                cc=fogc(cc,p);float al=1.-exp(-k*dt*.075);s+=tr*al*cc;tr*=1.-al;}}
            c=c*tr+s;}
        }
        if(uHolo.x>0.){ // pemindaian: garis cahaya -> nyata. x=aktif y=jarak depan z=lebar pita w=jarak antar garis tinggi
          float real=1.-smoothstep(uHolo.y-uHolo.z,uHolo.y,d);real=max(real,1.-uHolo.x);
          if(real<1.){vec3 g=vec3(.004,.007,.012)+uHoC*.02*exp(-max(v.y,0.)*6.);
            if(z<1.){float a=iz(vUv),e=0.;vec2 px=uPx*1.1;
              e+=abs(iz(vUv+vec2(px.x,0.))+iz(vUv-vec2(px.x,0.))-2.*a);e+=abs(iz(vUv+vec2(0.,px.y))+iz(vUv-vec2(0.,px.y))-2.*a);
              e=smoothstep(.006,.07,e/a);
              float fy=wp.y/uHolo.w;float ln=1.-smoothstep(0.,1.4,abs(fract(fy)-.5)/max(fwidth(fy),1e-4));ln*=smoothstep(.45,.1,fwidth(fy));
              float fo=exp(-d*uFog.x*.6)*.85+.15;
              g+=(mix(vec3(.75,.85,1.),uHoC,.55)*e*1.7+uHoC*ln*.8)*fo;}
            float band=exp(-pow((d-uHolo.y)/uHolo.z*1.6,2.))*step(d,29999.);
            c=mix(g,c,real)+uHoC*band*.55*uHolo.x;}
        }
        gl_FragColor=vec4(c*uW,1.);}`,
      {...U,tC:{value:this.main.texture},tD:{value:this.main.depthTexture},uInv:{value:new THREE.Matrix4()},uVP:{value:new THREE.Matrix4()},uCl:{value:new THREE.Vector4(0,0,.01,.2)},uClA:{value:C('#99a')},uClB:{value:C('#fff')},uW:{value:1},uSteps:{value:22},uFrameJ:{value:0},uHolo:{value:new THREE.Vector4(0,1,0,0)},uHoC:{value:C('#ffb45c')},uPx:{value:new THREE.Vector2(1/w,1/h)}},
      {blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation,transparent:true});
    this.down=fs(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec3 s=texture2D(t,vUv+(vec2(i,j)-.5)*px).rgb;s=min(s,vec3(40.));c+=s;}c/=16.;float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:0}});
    this.up=fs(`varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);c+=texture2D(t,vUv+px*vec2(-1,-1)).rgb+texture2D(t,vUv+px*vec2(1,-1)).rgb+texture2D(t,vUv+px*vec2(-1,1)).rgb+texture2D(t,vUv+px*vec2(1,1)).rgb;c+=2.*(texture2D(t,vUv+px*vec2(0,-1)).rgb+texture2D(t,vUv+px*vec2(0,1)).rgb+texture2D(t,vUv+px*vec2(-1,0)).rgb+texture2D(t,vUv+px*vec2(1,0)).rgb)+4.*texture2D(t,vUv).rgb;gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()},k:{value:1}});
    this.fin=fs(/*glsl*/`varying vec2 vUv;uniform sampler2D t,b;uniform float ex,bl,fade,white,seed,sat,con,ray;uniform vec2 sun,res;uniform vec3 tl,th;
      vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(o*x,0.,1.);}
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      void main(){vec2 q=vUv-.5;vec2 ca=q*dot(q,q)*.006;
        vec3 c=vec3(texture2D(t,vUv+ca).r,texture2D(t,vUv).g,texture2D(t,vUv-ca).b);
        c+=texture2D(b,vUv).rgb*bl;
        if(ray>0.){vec2 dv=(sun-vUv)/40.;vec2 p=vUv+dv*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 r=vec3(0.);float w=1.;for(int i=0;i<40;i++){vec3 s=texture2D(b,clamp(p,0.,1.)).rgb;r+=min(s,vec3(3.))*w;w*=.965;p+=dv;}c+=r/40.*ray;}
        c*=ex*(1.-.20*smoothstep(.25,1.05,length(q*vec2(1.25,1.05))*1.35));
        c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c,c*c*(3.-2.*c),con);
        c=mix(c*tl,c*th,smoothstep(.0,.8,l));
        c=pow(clamp(c,0.,1.),vec3(1./2.2));
        c=mix(c,vec3(1.,.985,.95),white);c*=1.-fade;
        c+=(h(gl_FragCoord.xy+seed*1.7)-.5)*.022*(1.-l*.6);
        gl_FragColor=vec4(c,1.);}`,
      {t:{value:null},b:{value:null},ex:{value:1},bl:{value:.1},fade:{value:0},white:{value:0},seed:{value:0},sat:{value:1.08},con:{value:.25},ray:{value:0},sun:{value:new THREE.Vector2(.5,.5)},res:{value:new THREE.Vector2(w,h)},tl:{value:V(1,1,1)},th:{value:V(1,1,1)}});
    // penutup transisi: k 0=rimbun daun lewat, 1=awan, 2=percikan air. p: -1 (mulai) .. 0 (penuh) .. 1 (selesai)
    this.wip=fs(/*glsl*/`precision highp float;varying vec2 vUv;uniform float k,p,asp,uT;uniform vec2 d,sun;uniform vec3 a,c;uniform sampler2D uNoise;
      float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uNoise,(i+f+.5)/256.).r;}
      float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
      void main(){vec2 q=(vUv-.5)*vec2(asp,1.);vec3 col;float al;float gl=exp(-3.*length((vUv-sun)*vec2(asp,1.)));
        if(k<.5){ float x=dot(q,d),y=dot(q,vec2(-d.y,d.x));float ext=abs(d.x)*asp*.5+abs(d.y)*.5;
          float n=0.,e=0.;for(int i=0;i<10;i++){float s=(float(i)-4.5)*.030;vec2 r=vec2(x+s+p*2.6,y);n+=fb(r*vec2(5.,7.)+3.);e+=nz(r*vec2(2.6,3.4)+9.)*.6+nz(r*vec2(9.,12.))*.4;}n/=10.;e/=10.;
          float w=ext+.55;float cen=p*(w+ext+.5);float f=w-abs(x+cen)+(e-.5)*1.1;al=smoothstep(-.06,.16,f);
          float lf=smoothstep(.40,.62,n);col=mix(a,c,lf*lf)*(.55+.9*e);col+=c*gl*.6*lf;}
        else{ float ap=abs(p);float s=0.;for(int i=0;i<3;i++){float z=fract(p*.55+.5+float(i)/3.);float w=sin(z*3.1416);s+=w*fb(q*mix(6.5,1.1,z)+float(i)*17.3);}s/=2.;
          float th=mix(-.35,1.05,smoothstep(0.,1.,ap));al=smoothstep(th,th+.42,s*1.25);if(k>1.5)al=max(al,smoothstep(.55,.0,ap));al=mix(al,1.,smoothstep(.22,.05,ap));
          col=mix(a,c,smoothstep(.2,.85,s+gl*.5));
          if(k>1.5){float dr=0.;for(int i=0;i<3;i++){float z=fract(p*1.1+float(i)/3.);vec2 r=q*mix(26.,5.,z);r=vec2(atan(q.y,q.x)*9.,length(q)*mix(16.,4.,z));vec2 id=floor(r);vec2 f=fract(r)-.5;float h=nz(id*3.7+float(i)*31.);dr+=smoothstep(.62,.8,h)*smoothstep(.45,.05,abs(f.x)*2.2)*smoothstep(.5,.1,abs(f.y))*sin(z*3.14);}col+=dr*.25;al=max(al,dr*.5*(1.-smoothstep(.7,1.,ap)));}}
        gl_FragColor=vec4(col,al);}`,
      {uNoise:U.uNoise,uT:U.uT,k:{value:0},p:{value:1},asp:{value:w/h},d:{value:new THREE.Vector2(1,0)},sun:{value:new THREE.Vector2()},a:{value:V(0,0,0)},c:{value:V(1,1,1)}},{transparent:true});
    this.cam=new THREE.PerspectiveCamera(40,w/h,.3,40000);
  }
  pass(mat,rt,clear=false){this.quad.material=mat;this.r.setRenderTarget(rt);if(clear){this.r.setClearColor(0,0);this.r.clear();}this.r.render(this.qs,this.qc);}
  shadow(scene,rt,M,center,ext,jx,jy){
    const c=this.shCam,L=U.uSun.value,d=L.clone();
    const a=V(0,1,0).cross(L).normalize(),b=L.clone().cross(a);d.addScaledVector(a,jx).addScaledVector(b,jy).normalize();
    c.left=c.bottom=-ext;c.right=c.top=ext;c.near=1;c.far=ext*8;c.position.copy(center).addScaledVector(d,ext*4);c.up.set(0,1,.001);c.lookAt(center);c.updateProjectionMatrix();c.updateMatrixWorld();
    M.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);
    const hid=[];scene.traverse(o=>{if(o.userData.noShadow&&o.visible){o.visible=false;hid.push(o);}});
    scene.overrideMaterial=this.depthMat;this.r.setRenderTarget(rt);this.r.clear();this.r.render(scene,c);scene.overrideMaterial=null;hid.forEach(o=>o.visible=true);}
  setEnv(e){for(const k in e.u){const v=e.u[k],t=U[k];if(t.value&&t.value.copy&&v.isColor!==undefined||t.value&&t.value.copy)t.value.copy(v);else t.value=v;}
    const a=this.air.uniforms;const c=e.cloud;if(c){a.uCl.value.set(c.y,c.h,c.scale,c.soft);a.uClA.value.copy(c.a);a.uClB.value.copy(c.b);a.uSteps.value=c.steps||22;}else a.uCl.value.y=0;
    const f=this.fin.uniforms,g=e.grade||{};f.ex.value=g.ex??1;f.bl.value=g.bl??.12;f.sat.value=g.sat??1.08;f.con.value=g.con??.25;f.ray.value=g.ray??0;f.tl.value.copy(g.tl||V(1,1,1));f.th.value.copy(g.th||V(1,1,1));this.th=g.th0??.8;}
  // shot: {scene, env, update(t), camera(t,cam)->{focus,ap}, shadow:{c(t),e0,e1}}; t = detik di dalam shot
  render(shot,t,N,dt,o={}){
    if(this.cur!==shot){this.cur=shot;this.setEnv(shot.env);this.far=false;}
    const r=this.r,cam=this.cam,w=this.w,h=this.h;
    r.setRenderTarget(this.acc);r.setClearColor(0,0);r.clear();
    const hal=(i,b)=>{let f=1,x=0;while(i>0){f/=b;x+=f*(i%b);i=Math.floor(i/b);}return x;};
    for(let i=0;i<N;i++){
      const ts=t+(N>1?((i+.5)/N-.5)*dt*(shot.shutter??.5):0);
      U.uT.value=ts+20;U.uJit.value=i;shot.update&&shot.update(ts);
      cam.up.set(0,1,0);const d=shot.camera(ts,cam)||{};
      const jx=hal(i+1,2),jy=hal(i+1,3);
      if(d.ap){const an=i*2.39996,rr=Math.sqrt((i+.5)/N)*d.ap;const fwd=V(0,0,0);cam.updateMatrixWorld();cam.getWorldDirection(fwd);const f=cam.position.clone().addScaledVector(fwd,d.focus);
        const rt=V(1,0,0).applyQuaternion(cam.quaternion),up=V(0,1,0).applyQuaternion(cam.quaternion);const roll=cam.quaternion.clone();cam.position.addScaledVector(rt,Math.cos(an)*rr).addScaledVector(up,Math.sin(an)*rr);
        const m=new THREE.Matrix4().lookAt(cam.position,f,up);cam.quaternion.setFromRotationMatrix(m);}
      cam.setViewOffset(w,h,jx-.5,jy-.5,w,h);cam.updateProjectionMatrix();cam.updateMatrixWorld();
      const S=shot.shadow;this.i=i;{const l=shot.scene.userData.lod;if(l&&i===0){const p=S.c(ts),s=!this.far;l.forEach(f=>f(cam,p,s));}const g=shot.scene.userData.dekat;g&&i===0&&g.forEach(([o,R])=>o.children.forEach(q=>{const c=q.boundingSphere.center;q.visible=Math.hypot(c.x-cam.position.x,c.z-cam.position.z)<R;}));}
      if(S){const cc=S.c(ts);const jr=S.soft??.006;if(S.e0&&(i%2===0||N<4)){this.shadow(shot.scene,this.s0,U.uM0,cc,S.e0,(hal(i+1,5)-.5)*jr*2,(hal(i+1,7)-.5)*jr*2);U.uShOn.value.x=1;}else if(!S.e0)U.uShOn.value.x=0;
        if(S.e1){if(!this.far||S.far1){this.shadow(shot.scene,this.s1,U.uM1,S.c1?S.c1(ts):cc,S.e1,0,0);this.far=true;}U.uShOn.value.y=1;}else U.uShOn.value.y=0;}else U.uShOn.value.set(0,0);
      shot.pre&&shot.pre(this,cam,i);
      r.setRenderTarget(this.main);r.setClearColor(0,1);r.clear();r.render(shot.scene,cam);
      const a=this.air.uniforms;a.uInv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);a.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);a.uW.value=1/N;a.uFrameJ.value=i+Math.floor(t*30)*7%97;
      this.air.uniformsNeedUpdate=true;
      // cameraPosition untuk quad: pakai kamera asli
      this.qc.matrixWorld.copy(cam.matrixWorld);this.qc.matrixWorldInverse.copy(cam.matrixWorldInverse);this.qc.matrixAutoUpdate=false;this.qc.matrixWorldAutoUpdate=false;
      const ho=o.holo;a.uHolo.value.set(ho?ho.a:0,ho?ho.d:0,ho?ho.w:1,ho?ho.l||4:4);this.pass(this.air,this.acc);
    }
    cam.clearViewOffset();cam.updateProjectionMatrix();
    let src=this.acc.texture,sw=w,sh=h;
    for(const [a] of this.mips){const u=this.down.uniforms;u.t.value=src;u.px.value.set(1/sw,1/sh);u.th.value=src===this.acc.texture?this.th:0;this.pass(this.down,a);src=a.texture;sw=a.width;sh=a.height;}
    for(let i=this.mips.length-2;i>=0;i--){const u=this.up.uniforms;u.t.value=i===this.mips.length-2?this.mips[i+1][0].texture:this.mips[i+1][1].texture;u.b.value=this.mips[i][0].texture;u.px.value.set(1/this.mips[i+1][0].width,1/this.mips[i+1][0].height);u.k.value=1.15;this.pass(this.up,this.mips[i][1]);}
    const f=this.fin.uniforms;f.t.value=this.acc.texture;f.b.value=this.mips[0][1].texture;f.fade.value=o.fade||0;f.white.value=o.white||0;f.seed.value=Math.floor(t*30)%61+1;
    const sp=cam.position.clone().addScaledVector(U.uSun.value,1000).project(cam);f.sun.value.set(sp.x*.5+.5,sp.y*.5+.5);const g=shot.env.grade||{};const front=U.uSun.value.dot(cam.getWorldDirection(V(0,0,0)));f.ray.value=(g.ray||0)*smooth(.3,.75,front);
    f.ex.value=(g.ex??1)*(o.ex??1);
    this.pass(this.fin,null);
    if(o.wipe){const u=this.wip.uniforms;u.k.value=o.wipe.k;u.p.value=o.wipe.p;u.d.value.set(...o.wipe.d);u.a.value.copy(o.wipe.a);u.c.value.copy(o.wipe.b);u.sun.value.copy(f.sun.value);this.pass(this.wip,null);}
  }
  // cermin air: adegan dilihat dari bawah permukaan y0
  mirror(scene,cam,y0){const r=this.r;if(!this.refl){this.refl=new THREE.WebGLRenderTarget(this.w>>1,this.h>>1,{type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});this.mc=new THREE.PerspectiveCamera();this.mc.matrixAutoUpdate=false;this.mc.matrixWorldAutoUpdate=false;}
    const R=new THREE.Matrix4().set(1,0,0,0,0,-1,0,2*y0,0,0,1,0,0,0,0,1),m=this.mc;m.matrixWorld.multiplyMatrices(R,cam.matrixWorld);m.matrixWorldInverse.copy(m.matrixWorld).invert();m.projectionMatrix.copy(cam.projectionMatrix);m.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    const h=[];scene.traverse(o=>{if(o.userData.noMirror&&o.visible){o.visible=false;h.push(o);}});U.uClipY.value=y0-.05;r.setRenderTarget(this.refl);r.setClearColor(0,0);r.clear();r.render(scene,m);U.uClipY.value=-1e6;h.forEach(o=>o.visible=true);return this.refl.texture;}
}
