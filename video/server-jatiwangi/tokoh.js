// Tokoh kartun: kepala besar, mata besar, alis bergerak. Tinggi ±1,55 m, menghadap +z.
import {THREE,V,C,GB,mt} from './mesin.js';
const BN=[.75,0,0,0],HL=[.28,.04,0,0],KL='#d2966a';
const bola=(g,M,x,y,z,sx,sy,sz,c,m=BN,rz=0,n=28)=>g.add(new THREE.SphereGeometry(1,n,Math.round(n*.7)),M.clone().multiply(mt(x,y,z,0,0,rz,[sx,sy,sz])),C(c),m);
const ruas=(g,M,p,q,r0,r1,c,m=BN)=>{const d=q.clone().sub(p),k=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize());g.add(new THREE.CylinderGeometry(r1,r0,d.length(),18),M.clone().multiply(new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(.5),k,V(1,1,1))),C(c),m);bola(g,M,q.x,q.y,q.z,r1,r1,r1,c,m,0,14);bola(g,M,p.x,p.y,p.z,r0,r0,r0,c,m,0,14);};
export {bola,ruas};
// o: kaget 0..1, lihat [x,y], alis, tangan [[siku,telapak] kiri, kanan], kaki 'duduk'|'lari', noleh, dongak
export function pekerja(g,M,o={}){
  const bj=o.baju||'#2f5f9e',cl=o.celana||'#28303f',k=o.kaget??0;
  // badan seragam
  g.add(new THREE.LatheGeometry([[.001,.52],[.17,.52],[.185,.60],[.175,.78],[.20,.96],[.15,1.05],[.06,1.08],[.001,1.08]].map(p=>new THREE.Vector2(...p)),28),M.clone().multiply(mt(0,0,0,0,0,0,[1,1,.78])),C(bj),BN);
  g.add(new THREE.BoxGeometry(.012,.42,.012),M.clone().multiply(mt(0,.80,.150,-.03)),C('#1f4577'),BN);
  for(const s of [-1,1])g.add(new THREE.BoxGeometry(.10,.085,.012),M.clone().multiply(mt(s*.085,.90,.150,.02,s*.42)),C('#28538c'),BN);
  g.add(new THREE.BoxGeometry(.075,.105,.01),M.clone().multiply(mt(.055,.76,.158,-.05,.2)),C('#f4f2ea'),HL);g.add(new THREE.BoxGeometry(.045,.04,.012),M.clone().multiply(mt(.055,.775,.161,-.05,.2)),C('#d58a4a'),HL);
  for(const s of [-1,1])g.add(new THREE.BoxGeometry(.055,.035,.09),M.clone().multiply(mt(s*.05,1.07,.095,.7,s*.35)),C('#3b70b4'),BN);
  // lengan & kaki
  (o.tangan||[[V(-.30,.80,.05),V(-.32,.60,.16)],[V(.30,.80,.05),V(.32,.60,.16)]]).forEach(([e,h],i)=>{const s=i?1:-1;ruas(g,M,V(s*.165,1.0,0),e,.066,.056,bj);ruas(g,M,e,e.clone().lerp(h,.35),.056,.052,bj);ruas(g,M,e.clone().lerp(h,.35),h,.043,.036,KL);bola(g,M,h.x,h.y,h.z,.062,.068,.05,KL);
    const d=h.clone().sub(e).normalize(),sd=V(1,0,0).addScaledVector(d,-d.x).normalize();for(let f=-1.5;f<2;f++){const a=h.clone().addScaledVector(sd,f*.027).addScaledVector(d,.035);ruas(g,M,a,a.clone().addScaledVector(d,.065).addScaledVector(sd,f*.012),.017,.015,KL);}ruas(g,M,h.clone().addScaledVector(sd,-s*.05),h.clone().addScaledVector(sd,-s*.10).addScaledVector(d,.03),.018,.016,KL);});
  const kk=o.kaki||[[V(-.09,.28,.02),V(-.09,.06,0)],[V(.09,.28,.02),V(.09,.06,0)]];kk.forEach(([l,t],i)=>{const s=i?1:-1;ruas(g,M,V(s*.085,.54,0),l,.095,.075,cl);ruas(g,M,l,t,.075,.058,cl);bola(g,M,t.x,t.y-.02,t.z+.045,.062,.05,.115,'#1d1d22',HL);});
  // kepala
  const K=M.clone().multiply(mt(0,1.36,.02,o.dongak||0,o.noleh||0,o.miring||0)),B=(...a)=>bola(g,K,...a);
  ruas(g,M,V(0,1.04,0),V(0,1.16,.01),.065,.065,KL);
  B(0,0,0,.245,.255,.235,KL,[.6,0,0,0],0,40);B(0,-.085,.012,.222,.178,.212,KL,[.6,0,0,0]);for(const s of [-1,1]){B(s*.245,-.03,-.01,.035,.06,.045,KL);B(s*.262,-.03,.0,.018,.036,.028,'#a96b45');B(s*.142,-.078,.172,.040,.024,.016,'#cf7c5a',[.8,0,0,0]);}
  B(0,-.045,.245,.036,.032,.036,'#bd7a50',[.55,0,0,0]);
  // rambut acak
  B(0,.075,-.035,.258,.215,.235,'#17120f',[.55,.05,0,0]);const r=[[-.17,.21,.07,.5],[-.10,.25,.10,.25],[-.02,.27,.11,-.05],[.06,.26,.11,-.3],[.14,.22,.09,-.55],[-.21,.13,.04,.8],[.21,.14,.04,-.8],[.02,.29,.0,.1],[-.09,.29,-.05,.35],[.11,.28,-.05,-.35]];
  for(const [x,y,z,a] of r)g.add(new THREE.SphereGeometry(1,14,10),K.clone().multiply(mt(x*.95,y-.012,z,.45,0,a*1.25,[.050,.082,.052])),C('#17120f'),[.55,.05,0,0]);
  // mata
  const [lx,ly]=o.lihat||[0,0],eh=lerp_(.070,.094,k),pr=lerp_(.040,.026,k);for(const s of [-1,1]){const x=s*.086,y=.035;B(x,y,.182,.071,eh,.058,'#fbfaf5',[.16,.03,0,0],0,30);const px=x+lx*.028,py=y+ly*.03;B(px,py,.2315,pr+.012,pr+.012,.012,'#5a3216',[.12,.05,0,0]);B(px,py,.2395,pr*.75,pr*.75,.010,'#0b0908',[.10,.05,0,0]);B(px-.012,py+.016,.2475,.0085,.0085,.005,'#ffffff',[.1,0,0,0],0,10);
    if(o.lelah)B(x,y+.036,.186,.074,.052,.062,'#b97b52');
    const by=y+eh+.03+(o.alis||0)*.02+k*.012;ruas(g,K,V(x-s*.055,by+(o.marah?-.02:k*.022),.214),V(x+s*.06,by-(o.marah?-.02:k*.012),.190),.013,.010,'#17120f');}
  // mulut
  if(k>.3){B(0,-.150,.196,.050,.030+.040*k,.030,'#4a1a18',[.5,0,0,0]);B(0,-.150-.026*k,.214,.032,.016,.016,'#d0605a',[.4,0,0,0]);g.add(new THREE.BoxGeometry(.058,.014,.012),K.clone().multiply(mt(0,-.150+.032*k,.219)),C('#fbfaf5'),HL);}
  else ruas(g,K,V(-.045,-.145,.212),V(.045,-.14,.212),.008,.008,'#7a3b2a');
}
const lerp_=(a,b,t)=>a+(b-a)*t;
// lembar uang rekaan (bukan rupiah): kertas hijau bermuka, berkaki, berlari ke +z
export function uang(g,M,o={}){const p=o.ph||0,w=.52,h=.27,N=10,ht=.40,c1='#8fcf9a',c2='#4d9a63';const X=M.clone().multiply(mt(0,ht,0,.16,0,Math.sin(p)*.10));
  for(let i=0;i<N;i++){const u=(i+.5)/N-.5,z=Math.sin(u*5+p)*.022,ry=-Math.cos(u*5+p)*.2;const A=(sx,sy,sz,y,dz,c)=>g.add(new THREE.BoxGeometry(sx,sy,sz),X.clone().multiply(mt(u*w,y+h/2,z+dz,0,ry)),C(c),[.7,0,0,0]);A(w/N+.006,h,.012,0,0,c1);for(const y of [-h/2+.022,h/2-.022])A(w/N+.006,.012,.004,y,.008,c2);if(i===0||i===N-1)A(.012,h-.044,.004,0,.008,c2);}
  const E=(x,y,z,...a)=>bola(g,X,x,y+h/2,z,...a);E(0,0,.012,.105,.105,.012,'#b9e6bd',[.7,0,0,0]);for(const s of [-1,1]){E(s*.042,.028,.026,.034,.042,.018,'#fff',[.2,.02,0,0],0,20);E(s*.042+.006,.030,.043,.015,.019,.006,'#111',[.2,.02,0,0],0,12);}
  E(0,-.045,.022,.042,.024,.010,'#5a1d1c',[.5,0,0,0]);E(0,-.034,.030,.030,.007,.005,'#fff',[.4,0,0,0],0,12);
  for(const s of [-1,1]){const a=Math.sin(p+(s>0?Math.PI:0));const hp=V(s*.09,.42,0),kn=V(s*.09,.24+Math.max(0,a)*.06,a*.12+.05),ft=V(s*.09,.05+Math.max(0,-a)*.14,a*.24-.04);ruas(g,M,hp,kn,.018,.018,'#2c5a3a');ruas(g,M,kn,ft,.018,.018,'#2c5a3a');bola(g,M,ft.x,ft.y-.01,ft.z+.04,.045,.034,.08,'#e2473a',[.4,.02,0,0],0,16);
    const e=V(s*.33,.50,-a*.08),t=o.dadah&&s>0?V(.42,.80,.02):V(s*.36,.42+Math.abs(a)*.12,-a*.18+.04);ruas(g,M,V(s*.26,.54,0),e,.014,.014,'#2c5a3a');ruas(g,M,e,t,.014,.014,'#2c5a3a');bola(g,M,t.x,t.y,t.z,.042,.042,.034,'#fdfbf4',[.6,0,0,0],0,14);}}
