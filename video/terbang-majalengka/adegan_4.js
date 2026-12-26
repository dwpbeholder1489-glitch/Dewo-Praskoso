let S6=[0,0];
/* ===== G. TERASERING PANYAWEUYAN + GUNUNG CIREMAI (44-60) ===== */
S[6]=()=>{const sc=new THREE.Scene();const ST=1.55;
  const BK=[[-74,24,46,72],[72,-34,54,78],[-84,-118,62,84],[84,-176,66,92],[-70,-262,74,96],[74,116,38,70],[-120,120,44,90],[160,-80,70,90],[-180,-30,80,100],[60,-330,86,110],[-190,-210,90,110],[190,-270,96,120]];
  // tinggi mulus: bukit kerucut membulat di atas lereng yang menanjak ke arah gunung
  const H0=(x,z)=>{let y=Math.min(-z,430)*.085*smooth(260,-60,z)+6;let s=0;for(const [a,b,h,r] of BK){const d=Math.hypot((x-a)*(1+.12*Math.sin(b)),z-b)/r;if(d<2.4)s=Math.max(s,h*(d<.12?.93-.6*d*d:.985-.93*d*.92+.13*d*d)*(d>1.02?smooth(1.35,1.0,d):1));}
    const f=fbm(x*.011+3,z*.011,3)-.5;y+=Math.max(0,s)+f*17+fbm(x*.045,z*.045,3)*3.2;const D=Math.hypot(x,z+80);return y+smooth(300,1500,D)*(105*ridge(x*.0011+4,z*.0011,3)-22);};
  // jalan berkelok berdinding putih mengikuti punggung lereng
  const jp=[[30,190],[22,140],[-20,104],[-30,66],[4,36],[24,2],[14,-40],[-28,-66],[-34,-104],[2,-134],[30,-172],[18,-214],[-20,-242],[-16,-300]];const rj=new Path(jp.map(([x,z])=>V(x,H0(x,z)*.96+.2,z)));
  const grid=new Map();{for(let s=0;s<=rj.L;s+=1.2){const p=rj.at(s);const k=Math.floor(p.x/12)+'_'+Math.floor(p.z/12);(grid.get(k)||grid.set(k,[]).get(k)).push(p);}}
  const nr=(x,z)=>{let d=99,p=null;const a=Math.floor(x/12),b=Math.floor(z/12);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const q of grid.get((a+i)+'_'+(b+j))||[]){const e=Math.hypot(q.x-x,q.z-z);if(e<d){d=e;p=q;}}return[d,p];};
  const teras=h=>{const v=h/ST,L=Math.floor(v),f=v-L;return(L+.62*f+.38*smooth(.60,.98,f))*ST;};
  const hf=(x,z)=>{const h=H0(x,z);const [d,p]=nr(x,z);let y=teras(h);if(d<9)y=lerp(p.y-.12,y,smooth(3.1,8.5,d));return y;};
  const wana=(x,z)=>vn(x*.010+7.3,z*.010+2)>.70||(Math.hypot(x,z+80)>330&&vn(x*.005+1,z*.005+6)>.44);
  const warna=(x,y,z)=>{const c=C('#fff');c.a=H0(x,z)/ST;if(wana(x,z)){c.copy(C('#3a5a26'));c.a=-1;}const [d]=nr(x,z);if(d<4.4){c.copy(C('#7d7564'));c.a=-1;}return c;};
  const kode=`float v=vU.x;if(v>0.){float L=floor(v),f=fract(v);float a=h21(vec2(floor(L/3.),4.))*6.28;float al1=dot(vW.xz,vec2(cos(a),sin(a)))/11.+h21(vec2(L,1.))*9.+.6*nz(vW.xz*.05);float k=floor(al1);float h=h21(vec2(L*1.7+3.,k)),h2=h21(vec2(k*2.3,L+8.));float zona=fb(vW.xz*.012+2.);
      vec3 hj=mix(vec3(.105,.235,.030),vec3(.26,.40,.055),h2);vec3 tn=mix(vec3(.17,.092,.042),vec3(.29,.175,.085),h2);vec3 kg=vec3(.42,.36,.09);vec3 ms=vec3(.33,.34,.33);
      float q=h+ (zona-.5)*.9;vec3 pl=q<.50?hj:(q<.80?tn:(q<.90?kg:(h2>.45?ms:hj*1.2)));float far=smoothstep(90.,420.,length(cameraPosition-vW));
      float brs=smoothstep(.25,.6,abs(fract(f*3.2)-.5)*2.);pl*=mix(.62+.55*brs,1.,far);pl*=.72+.55*nz(vW.xz*2.3);float pj=smoothstep(.06,.0,min(fract(al1),1.-fract(al1)));pl=mix(pl,vec3(.12,.075,.035),pj*.8*(1.-far*.5));
      float rs=smoothstep(.63,.70,f)*(1.-smoothstep(.93,.985,f));vec3 rc=mix(vec3(.115,.066,.032),vec3(.10,.17,.035),smoothstep(.35,.65,fb(vW.xz*.7+vW.y)));pl=mix(pl,rc,rs*.92);pl=mix(pl,hj*1.25,smoothstep(.56,.62,f)*(1.-smoothstep(.62,.68,f))*.7);al=pl;ro=.95;}else{al*=.6+.8*fb(vW.xz*.5);}
      al*=mix(.62,1.22,smoothstep(-60.,90.,((uT-20.)/1.406-2.6)*95.-(vW.x+170.)-.25*(vW.z+60.)+40.*nz(vW.xz*.012)));`;
  const tm=(m)=>{m.material=lit({code:kode});return m;};
  sc.add(tm(terrain((x,z)=>hf(x,z),{R:236,n:600,p:1,cz:-90,col:warna})));sc.add(tm(terrain((x,z)=>H0(x,z)-(Math.max(Math.abs(x),Math.abs(z+90))<222?9:.3),{R:4600,n:420,p:2.5,cz:-90,col:(x,y,z)=>{const c=C('#fff');c.a=H0(x,z)/ST;if(wana(x,z)||Math.hypot(x,z)>1500){c.copy(C('#38592a'));c.a=-1;}return c;}})));
  const KQ=[[0,34,176,24],[1.4,14,118,10],[2.8,-14,64,7.5],[4.1,14,10,8],[5.4,2,-44,8.5],[6.6,-24,-96,11],[7.8,-6,-142,30],[9.0,18,-168,80],[10.2,10,-196,166],[11.4,2,-240,240],[12.2,0,-262,246],[13.8,0,-318,252],[16,0,-368,264]];
  const KP=KQ.map(([t,x,z,o])=>[t,x,(t<8?H0(x,z):lerp(H0(-6,-142),20,smooth(8,11,t)))+o,z]);const jl=jalur(KP,120);
  sc.add(jalan(rj,4.6,{y:.10,garis:0,tepi:0,col:'#77736a',st:2}));
  {const g=new GB();for(let s=1;s<rj.L;s+=1.5){const p=rj.at(s),t=rj.tan(s),an=Math.atan2(-t.z,t.x);for(const k of [-1,1]){const x=p.x-t.z*k*2.7,z=p.z+t.x*k*2.7;g.box(x,p.y+.22,z,1.56,.85,.26,'#cfcabd',[.86,0,0,0],an);if(Math.round(s/1.5)%3===0)g.box(x,p.y+.72,z,.34,.30,.34,'#e2ddd0',[.86,0,0,0],an);}}sc.add(g.mesh(kotaMat()));}
  // tangga batu di punggung bukit + dek pandang
  const tg=new GB();for(const [i,a0] of [[0,-.4],[1,2.6],[2,.5]]){const [bx,bz,h,r]=BK[i];for(let k=0;k<110;k++){const d=2+k*.62;const x=bx+Math.cos(a0+.12*Math.sin(k*.05))*d,z=bz+Math.sin(a0+.12*Math.sin(k*.05))*d;if(nr(x,z)[0]<3.4||d>r*.95)break;const y=H0(x,z);tg.box(x,y-.15,z,.72,.8,1.7,k%2?'#a8a091':'#98907f',[.85,0,0,0],-a0);if(k%4===0)for(const s of [-1,1])tg.cyl(x-Math.sin(a0)*s*.95,y+.55,z+Math.cos(a0)*s*.95,.05,1.2,'#6e5434',[.9,0,0,0],0,0,0,6);}}
  const saung=(x,z,a,w,d,c)=>{const y=hf(x,z);const g=new GB(),ky=[.85,0,0,0];for(const i of [-1,1])for(const j of [-1,1])g.cyl(i*w*.42,.9,j*d*.42,.09,3.4,'#6b4a30',ky,0,0,0,8);g.box(0,.55,0,w,.12,d,'#9a7a50',ky);for(let k=0;k<7;k++)g.box(-w/2+k*w/6,.95,-d*.44,.05,.7,.05,'#8a6a48',ky);g.box(0,1.3,-d*.44,w,.06,.06,'#8a6a48',ky);rumah(g,0,2.3,0,0,{jenis:'pelana',w,d,h:.02,rh:1.15,ov:.55,wall:'#8a6a48',roof:c});const m=g.mesh(kotaMat());m.position.set(x,y,z);m.rotation.y=a;sc.add(m);};
  const rs=rng(12);let ns=0;for(let i=0;i<400&&ns<26;i++){const x=-150+rs()*300,z=-300+rs()*440;if(jl(x,z,14)||wana(x,z)||nr(x,z)[0]<6)continue;saung(x,z,rs()*6,2.6+rs()*1.2,2.3+rs(),['#6d5c48','#8d4a36','#7a6a52','#5f6a6e'][ns%4]);ns++;}
  // dek pandang di puncak bukit pertama + musala berkubah emas
  {const g=new GB(),ky=[.85,0,0,0];const dk=(x,z,R)=>{const y=H0(x,z)+.9;g.cyl(x,y-1,z,R*.9,2.4,'#8d8577',[.86,0,0,0],0,0,0,24);cincin(g,x,z,0,R,y+.22,'#9a7a50',ky,40);dinding(g,x,z,R,y-.1,y+.22,'#7a5c3c',ky,40);for(let i=0;i<28;i++){const a=i/28*6.283;g.cyl(x+Math.cos(a)*(R-.1),y+.75,z+Math.sin(a)*(R-.1),.045,1.1,'#7a5c3c',ky,0,0,0,6);}for(const h of [.75,1.25])g.add(new THREE.TorusGeometry(R-.1,.04,5,40),mt(x,y+h,z,Math.PI/2),C('#8a6a48'),ky);return y+.24;};const y1=dk(BK[0][0],BK[0][1],5.2),y2=dk(BK[1][0],BK[1][1],5.6);sc.add(g.mesh(kotaMat()));
    const bd=new GB();bendera(tg,bd,BK[0][0]+3,y1,BK[0][1],8,1.2);bendera(tg,bd,BK[1][0]-3,y2,BK[1][1],8,1.2);sc.add(bd.mesh(lit({wind:.16})));sc.add(tg.mesh(kotaMat()));
    S6=[y1,y2];}
  const tp=(r,a=[-150,300,-310,470])=>{const x=a[0]+r()*a[1],z=a[2]+r()*a[3];return[x,z];};
  const rang=keramaian(sc,64,33,(r,i)=>{if(i<20){const b=BK[i%2],a=r()*6.3,q=r()*4.4;return{x:b[0]+Math.cos(a)*q,z:b[1]+Math.sin(a)*q,y:S6[i%2],a:r()*6.3,v:0};}if(i<34){const p=rj.at(20+r()*300),t=rj.tan(20),k=(r()-.5)*3;return{x:p.x+k,z:p.z,y:p.y+.1,a:r()<.5?0:3.14,v:0};}for(let j=0;j<20;j++){const s=60+r()*330,p=rj.at(s),x=p.x+(r()-.5)*60,z=p.z+(r()-.5)*30;const v=H0(x,z)/ST;if(v%1>.5||wana(x,z)||nr(x,z)[0]<5||jl(x,z,5))continue;return{x,z,y:hf(x,z),a:r()*6.3,v:0};}return null;});
  // tanaman di petak: daun bawang & sayur berbaris sepanjang garis kontur
  const tn=(seed,n,g,s0,s1,cs)=>{const m=scat(n,seed,r=>{const p=rj.at(r()*rj.L*.86);const x=p.x+(r()-.5)*74,z=p.z+(r()-.5)*40;const v=H0(x,z)/ST,f=v-Math.floor(v);if(f>.56||wana(x,z)||nr(x,z)[0]<4.4||KP.some(k=>k[0]<8&&Math.hypot(k[1]-x,k[3]-z)<9&&k[2]-hf(x,z)<5))return null;if(vn(Math.floor(v)*3.7+x*.07,z*.07+2)<.42)return null;return mt(x,hf(x,z)-.03,z,0,r()*6,0,s0+r()*s1);});sc.add(petak(g,lit({wind:.10}),m,tint(m.length,seed,...cs),30));};
  tn(5,9000,tuftGeo(3,12,.62,.022,'#2f5a1a','#9cc04a',.16),.8,.6,['#c9d6a4','#ffffff']);tn(6,3600,tuftGeo(8,10,.34,.07,'#2d5f1c','#7fb044',.15),.9,.6,['#b9cf98','#ffffff']);
  hutan(sc,61,r=>{const [x,z]=tp(r,[-240,480,-340,560]);if(jl(x,z,10)||nr(x,z)[0]<5)return null;const w=wana(x,z);if(!w&&r()>.035)return null;return[x,H0(x,z),z,w?.8:.55];},1100,70);
  hutan(sc,66,r=>{const x=-1500+r()*3000,z=-1900+r()*2100;const D=Math.hypot(x,z+80);if(D<240||!wana(x,z))return null;return[x,H0(x,z),z,1.5];},2600,260,{lv:100});
  sc.add(petak(palmGeo(31,8),lit({wind:.11}),scat(34,9,r=>{const [x,z]=tp(r);return jl(x,z,12)||nr(x,z)[0]<6?null:mt(x,hf(x,z),z,0,r()*6,0,.7+r()*.4);})));
  // kampung kecil di lereng jauh
  {const L=[];const r=rng(8);for(let i=0;i<70;i++){const x=150+r()*90,z=-20+r()*90;L.push({x,z,y:H0(x,z)+.3,a:r()*6,w:8,d:7});}for(let i=0;i<60;i++){const x=-250-r()*90,z=-300+r()*120;L.push({x,z,y:H0(x,z)+.3,a:r()*6,w:8,d:7});}bangunan(sc,L,()=>false,4);}
  sc.add(ciremai(-300,-11500,9800,3150,{y:0,c1:'#4b5553',c2:'#2f5236'}));
  const kb=puffs(60,(i,t)=>{const x=-190+((i*67)%380),z=-420+((i*91)%560)+t*.8,y=H0(x,z)+4+(i%5)*3;return{x,y,z,r:15+(i*7)%20,a:.55*smooth(3.2,0,t)+.13+.5*smooth(8.4,10,t)};},{a:'#a9adb4',b:'#ffe6c2',dens:.42});sc.add(kb);
  const e=env({az:-64,el:23,sun:5.4,amb:1.25,fog:[.0011,.0055,20,.95],fogk:.86,glow:1.0,u:{uFogCol:C('#c3cbd0').multiplyScalar(.84)},cloud:{y:-200,h:0,scale:.0034,soft:.035,a:C('#c3c4cc').multiplyScalar(.92),b:C('#fff1df').multiplyScalar(1.0),steps:24},grade:{ex:1.30,bl:.05,ray:.06}});
  const yq=key(KP);const cam=drone({p:KP,q:[[0,6,KP[1][2]-3,100],[1.4,-12,KP[2][2]-2,40],[2.8,10,KP[3][2]-1,-10],[4.1,6,KP[4][2]+1,-66],[5.4,-18,KP[5][2]+2,-120],[6.6,-14,KP[6][2]-6,-170],[7.8,2,KP[6][2]-14,-230],[9.0,0,KP[7][2]-22,-300],[10.2,-8,KP[8][2]+4,-420],[11.8,-14,KP[9][2]+16,-560],[13.8,-14,KP[10][2]+30,-700],[16,-14,KP[11][2]+34,-740]],f:[[0,64],[4,62],[8.5,62],[11.5,46],[16,42]],bk:.010});
  return{scene:sc,env:e,shadow:{c:t=>{const p=yq(Math.min(t,8.5));return V(p.x,H0(p.x,p.z-30),p.z-34);},e0:52,e1:300,c1:t=>V(0,40,-120)},update(t){kb.userData.up(t);rang(t);},siap(t){const k=smooth(8.2,9.3,t);e.cloud.h=k>0?40:0;e.cloud.y=lerp(-10,116,k);eng.air.uniforms.uCl.value.set(e.cloud.y,e.cloud.h,e.cloud.scale,e.cloud.soft);},camera:cam};};
