/* ---------- susunan waktu ---------- */
// ASAL = detik saat lintasan kamera dirancang; CUT = detik di film. Kamera direntang, kendaraan & orang tetap kecepatan wajar.
const ASAL=[0,10,17,23,30,37,44,60];export const CUT=[0,17.5,27.5,37.5,50,60,70,92.5],AKHIR=92.5;
// adegan pertama: mengitari bola dunia separuh kecepatan (kalimat pembuka), lalu melaju halus ke taman
const laju0=t=>.5*t+.17606*(t<9.4?0:t>11.4?t-10.4:(u=>2*(u*u*u-u*u*u*u/2))((t-9.4)/2));
const tm=x=>{if(x<10)return x<5.2?x*2:10.4+(x-5.2)*7.1/4.8;let k=0;while(k<ASAL.length-2&&x>ASAL[k+1])k++;return CUT[k]+(x-ASAL[k])/(ASAL[k+1]-ASAL[k])*(CUT[k+1]-CUT[k]);};
const rentang=(s,i)=>{const r=(ASAL[i+1]-ASAL[i])/(CUT[i+1]-CUT[i]),f=i?t=>t*r:laju0,c=s.camera,h=s.shadow,hc=h&&h.c,h1=h&&h.c1,u=s.update,q=s.siap;s.camera=(t,k)=>c(f(t),k);if(h){h.c=t=>hc(f(t));if(h1)h.c1=t=>h1(f(t));}if(u)s.update=t=>u(t,f(t));if(q)s.siap=t=>q(f(t));return s;};
const cache=[];const shot=i=>{if(!cache[i]){for(const k in cache)if(k!=i){cache[k].scene.traverse(o=>{if(o.geometry)o.geometry.dispose();});delete cache[k];}M.resetMat();lit.clip=i===4;cache[i]=rentang(S[i](),i);lit.clip=false;}return cache[i];};
const DN=[C('#36562a'),C('#8ba24c')].map(c=>V(c.r,c.g,c.b)),AW=[V(.60,.64,.68),V(1,.99,.97)],AR=[V(.50,.55,.56),V(.96,.97,.95)];
// penutup di tiap perpindahan: jenis, arah, lama (detik) sebelum & sesudah
const TR_=[null,{k:0,d:[1,.15],a:.5,b:.5,w:DN},{k:0,d:[-.25,1],a:.5,b:.5,w:DN},{k:1,d:[0,0],a:1.05,b:1.3,w:AW},{k:0,d:[.2,1],a:.5,b:.5,w:DN},{k:0,d:[-1,.2],a:.5,b:.5,w:DN},{k:2,d:[0,0],a:1.1,b:1.4,w:AR}];
const LB=[[5.6,8.7,'Taman Raharja','Ikon kedirgantaraan Majalengka'],[12.6,16.3,'Alun-Alun Majalengka','Jantung Kota Angin'],[18.7,22.1,'Bundaran Cigasong','Simbol mangga khas Majalengka'],[24.8,29.0,'BIJB Kertajati','Gerbang udara Jawa Barat'],[31.0,35.6,'Situ Cipanten','Pesona danau di kaki pegunungan'],[38.4,42.6,'Curug Muara Jaya','Keindahan alami lereng Ciremai'],[45.8,52.6,'Terasering Panyaweuyan','Mahakarya alam Argapura']].map(([a,b,...x])=>[tm(a),Math.min(tm(b),tm(a)+6.5),...x]);
const out=document.getElementById('o');out.width=W;out.height=HH;const cx=out.getContext('2d',{willReadFrequently:true});const K=HH/1080;
const spasi=(s,x,y,ls)=>{for(const c of s){cx.fillText(c,x,y);x+=cx.measureText(c).width+ls;}return x;};const lebar=(s,ls)=>[...s].reduce((a,c)=>a+cx.measureText(c).width+ls,-ls);
function teks(T){cx.save();cx.textBaseline='alphabetic';
  if(T<6.9){const o=smooth(6.8,6.1,T);const s='TERBANG KELILING MAJALENGKA',ls=7*K;cx.font=`700 ${84*K}px BarB`;cx.fillStyle='#fffaf0';let x=(W-lebar(s,ls))/2;const y=HH*.80;cx.shadowColor='rgba(20,12,4,.75)';cx.shadowBlur=26*K;[...s].forEach((c,i)=>{const u=smooth(0,.6,T-.5-i*.028);cx.globalAlpha=u*o;cx.fillText(c,x,y+(1-u)*22*K);x+=cx.measureText(c).width+ls;});
    const u=smooth(1.5,2.2,T)*o;cx.globalAlpha=u;cx.fillStyle='#ffc978';cx.fillRect(W/2-60*K*u,y+26*K,120*K*u,3*K);cx.font=`500 ${32*K}px Bar`;cx.fillStyle='#fff6e6';const b='Drone FPV 3D — Dari Kota Angin hingga Lereng Ciremai';spasi(b,(W-lebar(b,1.2*K))/2,y+74*K,1.2*K);}
  for(const [a,b,n,s] of LB)if(T>a&&T<b){const u=smooth(a,a+.45,T)*smooth(b,b-.35,T);cx.shadowBlur=0;cx.font=`700 ${44*K}px BarB`;const w1=lebar(n,.6*K);cx.font=`500 ${27*K}px Bar`;const w2=lebar(s,.5*K);const w=Math.max(w1,w2)+64*K,h=118*K,x=72*K-(1-u)*26*K,y=HH-72*K-h;cx.globalAlpha=u;cx.fillStyle='rgba(12,14,12,.56)';cx.beginPath();cx.roundRect(x,y,w,h,10*K);cx.fill();cx.fillStyle='#ffb95e';cx.fillRect(x,y+18*K,5*K,h-36*K);cx.fillStyle='#fffaf0';cx.font=`700 ${44*K}px BarB`;spasi(n,x+30*K,y+54*K,.6*K);cx.font=`500 ${27*K}px Bar`;cx.fillStyle='#f1e6d2';spasi(s,x+30*K,y+92*K,.5*K);}
  if(T>87.2){const t=T-87.2;{const g=cx.createLinearGradient(0,HH*.58,0,HH);g.addColorStop(0,'rgba(18,30,34,0)');g.addColorStop(.55,'rgba(18,30,34,.42)');g.addColorStop(1,'rgba(18,30,34,.55)');cx.globalAlpha=smooth(0,1.2,t);cx.fillStyle=g;cx.fillRect(0,HH*.58,W,HH*.42);cx.globalAlpha=1;}const s='MAJALENGKA',ls=lerp(26,20,smooth(0,4,t))*K;cx.font=`700 ${120*K}px BarB`;cx.fillStyle='#fffaf0';cx.shadowColor='rgba(60,30,8,.6)';cx.shadowBlur=30*K;let x=(W-lebar(s,ls))/2;[...s].forEach((c,i)=>{const u=smooth(0,.9,t-i*.06);cx.globalAlpha=u;cx.fillText(c,x,HH*.83+(1-u)*16*K);x+=cx.measureText(c).width+ls;});cx.globalAlpha=smooth(1.1,1.9,t);cx.font=`500 ${38*K}px Bar`;cx.fillStyle='#ffe9c6';const b='Tanah, Angin, dan Keindahan.';spasi(b,(W-lebar(b,2*K))/2,HH*.83+62*K,2*K);}
  cx.restore();}
export function frame(T,o={}){if(o.g){Q.set('g',o.g);eng.render(window._g||(window._g=GAL()),1.3,o.n||6,1/FPS,{});cx.drawImage(eng.r.domElement,0,0);return;}
  let i=CUT.findIndex((c,k)=>T<CUT[k+1]-1e-6);if(i<0)i=S.length-1;const s=shot(i),t=T-CUT[i];const op={};
  for(let k=1;k<CUT.length-1;k++){const w=TR_[k],d=T-CUT[k];if(w&&d>-w.a&&d<w.b){op.wipe={k:w.k,p:d<0?d/w.a:d/w.b,d:V(...w.d,0).normalize().toArray().slice(0,2),a:w.w[0],b:w.w[1]};}}
  op.fade=Math.max(1-smooth(0,.5,T),smooth(AKHIR-.7,AKHIR-.04,T));
  if(s.siap)s.siap(t);if(!o.nr)eng.render(s,t,o.n||s.N||8,1/FPS,op);cx.drawImage(eng.r.domElement,0,0);if(!o.nt)teks(T);}
window.frame=frame;window.CUT=CUT;window.S=S;
Promise.all([...['700 20px BarB','500 20px Bar'].map(f=>document.fonts.load(f)),T_.muatFont()]).then(()=>window.siap=true);
window.ENG=eng;window.SH=shot;
