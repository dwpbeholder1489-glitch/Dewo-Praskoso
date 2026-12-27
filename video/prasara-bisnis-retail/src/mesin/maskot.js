/* eslint-disable */
// Rig 2D maskot PRASARA (robot putih berdaun), digambar ulang dari public/retail/prasara-maskot.webp di repo kos-hunian.
// Fungsi murni -> SVG string. Titik nol = leher; pinggul y=130; pijakan y=176.
const MK=(()=>{const PT='#FCFEFB',BY='#D3E3DA',GR='#1C9A5B',GT='#0B6B42',DN='#35B866',LY='#0E211B',MT='#86F7C3';
const mx=(a,b,t)=>a+(b-a)*t;
const mata=(e,x,kd,lx,ly)=>{const g=`translate(${x+lx*7} ${-68+ly*6})`;
 if(e=='senang')return`<path transform="${g}" d="M-17 8Q0 -18 17 8" fill="none" stroke="${MT}" stroke-width="10" stroke-linecap="round"/>`;
 if(e=='pusing')return`<path transform="${g} rotate(${kd*360})" d="M0 0C6 -6 11 2 4 9C-7 15 -17 2 -11 -8C-4 -20 15 -18 19 -2" fill="none" stroke="${MT}" stroke-width="6" stroke-linecap="round"/>`;
 if(e=='datar')return`<path transform="${g}" d="M-17 0H17" stroke="${MT}" stroke-width="10" stroke-linecap="round"/>`;
 const h=21*Math.max(.12,1-kd);return`<g transform="${g}"><rect x="-13" y="${-h}" width="26" height="${2*h}" rx="13" fill="${MT}"/>${kd<.5?`<circle cx="4" cy="-9" r="5" fill="#fff" opacity=".85"/>`:''}</g>`};
const MUL={senyum:'M-14 0Q0 14 14 0',datar:'M-12 4H12',goyah:'M-19 5Q-13 -3 -6 4T6 4T19 3'};
const mul=(m,b,l)=>m=='bicara'?`<path d="M${-l} -2Q0 1 ${l} -2Q${l*.9} ${4+b*21} 0 ${4+b*21}Q${-l*.9} ${4+b*21} ${-l} -2Z" fill="${MT}"/>`:m=='o'?`<ellipse cy="5" rx="9" ry="11" fill="${MT}"/>`:m=='lebar'?`<path d="M-21 -4Q0 1 21 -4Q18 21 0 21Q-18 21 -21 -4Z" fill="${MT}"/>`:`<path d="${MUL[m]||MUL.senyum}" fill="none" stroke="${MT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
const MK=(o={})=>{const{lentur=0,ayun=0,hadap=0,mata:e='biasa',mulut='senyum',kedip=0,lx=0,ly=0,t=0,ki=[-128,34,-112,92],ka=[128,34,112,92],buka=.5,lebarMulut=16,alis=0,sedih=0,kacau=0,pegang='',depan=''}=o;
const H=hadap*13,L=lentur*.55,da=ayun*.9+Math.sin(t*2.4)*5;
const tangan=(s,h)=>{const a=[s*60,46],b=[h[0]*.9,h[1]+4],c=[h[2],h[3]];const dx=c[0]-b[0],dy=c[1]-b[1],m=Math.hypot(dx,dy)||1,ux=dx/m,uy=dy/m;const d=`M${a}Q${b} ${c}`,r=Math.atan2(uy,ux)*57.3;
 return`<path d="${d}" fill="none" stroke="${BY}" stroke-width="37" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${PT}" stroke-width="30" stroke-linecap="round"/><path d="M${c[0]-ux*17} ${c[1]-uy*17}l${ux*11} ${uy*11}" stroke="${GR}" stroke-width="40"/><g transform="translate(${c[0]+ux*8} ${c[1]+uy*8}) rotate(${r})"><ellipse rx="24" ry="22" fill="${PT}" stroke="${BY}" stroke-width="3"/><ellipse cx="-1" cy="${-s*19}" rx="13" ry="8.5" transform="rotate(${-s*38})" fill="${PT}" stroke="${BY}" stroke-width="3"/><path d="M13 -7H22M13 5H22" stroke="${BY}" stroke-width="3" stroke-linecap="round"/></g>`};
const daun=(x,r,k)=>`<g transform="translate(${x} -154) rotate(${r}) scale(${k})"><path d="M0 0C-34 -16 -40 -62 -4 -96C34 -66 32 -18 0 0Z" fill="${DN}"/><path d="M0 0C32 -18 34 -66 -4 -96C2 -60 3 -30 0 0Z" fill="${GR}"/><path d="M0 -2C3 -34 1 -60 -4 -86" stroke="#C6F6D8" stroke-width="3" fill="none" opacity=".7"/></g>`;
const bl=[-1,1],balik=Math.abs(hadap)>.45;
return`<path d="M-56 26H56Q74 70 66 112Q60 142 0 142Q-60 142 -66 112Q-74 70 -56 26Z" fill="${PT}" stroke="${BY}" stroke-width="4"/><path d="M-66 112Q-60 142 0 142Q60 142 66 112Q68 104 68 96Q40 122 0 122Q-40 122 -68 96Q-68 104 -66 112Z" fill="${GR}"/><path d="M-56 26H56L60 38Q34 44 ${H*.5} 78Q-34 44 -60 38Z" fill="${GR}"/><path d="M-60 38Q-34 44 ${H*.5} 78L${H*.5} 66Q-30 36 -58 30Z" fill="${GT}" opacity=".35"/>
${tangan(-1,ki)}${depan==='kiri'?pegang:''}${tangan(1,ka)}${depan!=='kiri'?pegang:''}
<g transform="translate(${L} ${Math.abs(L)*.12}) rotate(${lentur*.2} 0 20)">
${daun(-8+H*.3,-38+da*.8,.62)}${daun(4+H*.3,20+da*1.2,1)}
${bl.map(s=>`<rect x="${s*113-20+H*.35*s*s}" y="-106" width="40" height="84" rx="20" fill="${GR}"/><rect x="${s*121-9+H*.35}" y="-92" width="18" height="56" rx="9" fill="${GT}"/>`).join('')}
<rect x="-112" y="-156" width="224" height="182" rx="84" fill="${PT}" stroke="${BY}" stroke-width="4"/><path d="M-108 -40Q-96 24 -20 25H28Q98 24 110 -40Q84 4 0 6Q-84 4 -108 -40Z" fill="${BY}" opacity=".55"/><ellipse cx="-44" cy="-132" rx="38" ry="11" fill="#fff"/>
<g transform="translate(${H} 0)"><rect x="-86" y="-120" width="172" height="118" rx="52" fill="${GR}"/><rect x="-81" y="-115" width="162" height="108" rx="48" fill="${LY}"/><path d="M-60 -96Q-40 -108 0 -108H22" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".2"/>
${mata(e,-36,kedip,lx,ly)}${mata(e,36,kedip,lx,ly)}${sedih?bl.map(s=>`<path d="M-13 0H13" transform="translate(${s*37+lx*6} ${-101-alis*3+ly*4}) rotate(${s*sedih*20})" stroke="${MT}" stroke-width="7" stroke-linecap="round"/>`).join(''):''}<g transform="translate(${lx*7} ${-34+ly*5})">${mul(mulut,buka,lebarMulut)}</g></g></g>
${kacau>0?[0,1,2].map(i=>{const a=t*5+i*2.09;return`<g transform="translate(${Math.cos(a)*112} ${-196+Math.sin(a)*20}) scale(${kacau*1.5})"><path d="M0 -12Q2 -2 12 0Q2 2 0 12Q-2 2 -12 0Q-2 -2 0 -12Z" fill="#FFD166"/></g>`}).join(''):''}`};
MK.kaki=(p,f,rot,arah)=>{const m=[(p[0]+f[0])/2+arah*Math.max(0,60-Math.hypot(p[0]-f[0],p[1]-f[1]))*.5,(p[1]+f[1])/2-6];const c=Math.cos(rot*Math.PI/180),s=Math.sin(rot*Math.PI/180),k=[f[0]+18*s,f[1]-18*c],d=`M${p}Q${m} ${k}`;
return`<path d="${d}" fill="none" stroke="${BY}" stroke-width="43" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${PT}" stroke-width="36" stroke-linecap="round"/><g transform="translate(${f}) rotate(${rot}) scale(${arah<0?-1:1} 1)"><path d="M-27 -8q0 -27 26 -27q30 0 33 27z" fill="${PT}" stroke="${BY}" stroke-width="3"/><rect x="-29" y="-12" width="63" height="13" rx="6" fill="${GR}"/></g>`};
return MK})();

// Mesin gerak (asal: rig Si Revisi, repo Dewo-Praskoso-Source). Waktu dalam KETUKAN, jadi tempo tinggal ganti BPM.
// gerak: jalan, lari, lompat (salto = putar), diam, joget. Pegas disimulasikan sekali di awal -> hasil selalu sama.
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mx=(a,b,t)=>a+(b-a)*t,sm=x=>{x=cl(x);return x*x*(3-2*x)},out=x=>1-(1-cl(x))**3,back=x=>x<=0?0:x>=1?1:1+2.6*(x-1)**3+1.6*(x-1)**2;
const S=Math.sin,PI=Math.PI,TG={santai:[-126,36,-112,92,126,36,112,92],angkat:[-150,-14,-132,-92,150,-14,132,-92],pinggang:[-160,60,-100,98,160,60,100,98],lambai:[-126,36,-112,92,150,-6,134,-84],lemas:[-122,70,-104,126,122,70,104,126]};
const Gerak=(KL,MUKA,PUKUL,BPM)=>{const spb=60/BPM;
const mentah=(b,k)=>{const u=cl((b-k.a)/(k.b-k.a)),d=b-k.a,sisa=k.b-b;const o={x:k.x,y:k.y,naik:0,hip:52,rot:0,miring:0,hadap:0,gepeng:0,tg:(typeof k.tg=='function'?k.tg(b):Array.isArray(k.tg)?k.tg:TG[k.tg||'santai']).slice(),f:null,udara:0,k};
if(k.g=='jalan'||k.g=='lari'){const L=(k.x2-k.x)/((k.b-k.a)*k.n),s=d*k.n,run=k.g=='lari',ar=Math.sign(L);o.x=k.x+L*s;const w=sm(d/.22)*sm(sisa/.22);o.hadap=ar;o.naik=(run?13:7)*Math.abs(S(PI*s))*w;o.miring=(run?13:4)*ar*w+S(PI*s)*(run?2:4)*w;
o.f=[0,1].map(i=>{const c=(s+i)/2,n=Math.floor(c),f=c-n;let X=k.x+L*(2*n-i+.5),Y=0,R=0;if(f>.5){const v=(f-.5)*2;X+=2*L*sm(v);Y=-S(PI*v)*(run?44:26);R=mx(run?55:32,-22,v)}else R=mx(-18,run?30:18,cl(f*2))*(f<.12?1-f/.12:f>.36?(f-.36)/.14:0);const nx=o.x+(i?20:-20);return[mx(nx,X,w),Y*w,R*w*ar]});
const a=S(PI*s+PI/2)*(run?66:42)*w;o.tg=[-116-a*.3,40,-92+a,run?48:88-Math.abs(a)*.4,116-a*.3,40,92+a,run?48:88-Math.abs(a)*.4];if(k.dorong)o.tg=[-120,50,-40,70,140,20,196,-6]}
else if(k.g=='lompat'){const T0=k.siap??.3,v=cl((d-T0)/(k.b-k.a-T0));const ar=Math.sign(k.x2-k.x);o.hadap=ar*.7;if(d<T0){const c=S(PI/2*cl(d/T0*1.25));o.hip=52-26*c;o.gepeng=.13*c;o.miring=ar*7*c;o.tg=[-140,74,-128,126,140,74,128,126]}
else{o.udara=1;const h=k.h||130;o.x=mx(k.x,k.x2,v);o.y=mx(k.y,k.y2,v);o.naik=4*h*v*(1-v);const vy=1-2*v;o.gepeng=(-.13*Math.abs(vy)-.02)*(k.tarik||1)-(k.tarik?.1:0);o.rot=(k.putar||0)*360*sm(cl((v-.08)/.8));o.miring=ar*mx(10,-6,v);const lp=S(PI*cl(v));o.f=[-1,1].map(i=>[o.x+i*mx(20,k.putar?24:34,lp)+(-ar*20*lp*(i<0?1:.2)),-o.naik+lp*(k.putar?-34:-14)+mx(20,0,cl(v*3))*lp*.4,(i<0?28:-14)*lp*(ar||1)]);o.tg=v<.62?TG.angkat.slice():[-164,10,-158,-20,164,10,158,-20];if(k.putar&&v>.1&&v<.8)o.tg=[-140,50,-70,76,140,50,70,76]}}
else if(k.g=='kulkas'){const N=Math.round((k.b-k.a)*k.n),s=d*k.n,i=Math.min(N-1,Math.floor(s)),v=cl((s-i)/.8),w=(k.x2-k.x)/N,z=i%2?1:-1;o.x=k.x+w*(i+sm(v));o.naik=5*S(PI*v);o.miring=z*9*S(PI*v);o.tg=TG.lemas.slice();o.f=[-1,1].map(c=>[o.x+c*21,c==z?0:-13*S(PI*v),z*6*S(PI*v)])}
else if(k.g=='jalur'){const r=k.f(u);o.x=r[0];o.y=r[1];o.miring=r[2]||0;o.hadap=r[3]||0;o.gepeng=r[4]||0}
else if(k.g=='jongkok'){const e=sm(d/.25);o.hip=52-30*e;o.gepeng=(.17+.012*S(d*30))*e;o.tg=[-140,74,-128,128,140,74,128,128]}
else if(k.g=='penyet'){const e=1-sm((d-(k.b-k.a)+.18)/.18);o.hip=mx(52,16,e);o.gepeng=.4*e;o.tg=[-150,96,-150,122,150,96,150,122]}
else if(k.g=='joget'){const dd=d/k.bt,p=Math.floor(dd+1e-6),q=dd-p,sd=p%2?1:-1,e=sm(q*2.2);o.x=k.x+mx(-sd,sd,e)*20;o.miring=mx(-sd,sd,e)*8;const h=S(PI*cl(q*1.15));o.naik=h*16;o.gepeng=.06-.1*h;o.hadap=mx(-sd,sd,e)*.35;o.f=[-1,1].map(i=>[k.x+i*30+mx(-sd,sd,e)*8,i==-sd?-26*h:-3*h,i==-sd?i*16*h:0]);const U=[150,-14,132,-96],D=[158,62,102,96],l=sd<0?U:D,r=sd<0?D:U;o.tg=[-l[0],l[1],-l[2],l[3],...r]}
else{const p=b-Math.floor(b);if(k.ketuk){const h=Math.exp(-p*5);o.f=[[k.x-22,0,0],[k.x+24,0,-24*S(PI*cl(p*2.2))]];o.gepeng=.02*h}else{o.gepeng=.022*S(b*PI);o.naik=k.pantul?10*S(PI*cl(p*1.2)):0}if(k.tg=='lambai')o.tg[6]+=S(b*PI*2.5)*22;o.hadap=k.hadap||0;if(k.tawa){const w=k.tawa(b),c=S(b*PI*9.2);o.naik+=11*w*Math.max(0,c);o.gepeng+=.085*w*c;o.miring+=(k.mir||0)+5*w*S(b*PI*2.3);o.tg=o.tg.map((v,i)=>i%2?v-15*w*c:v)}else o.miring+=k.mir||0;if(k.goyang){o.miring=S(b*PI*7)*9;o.gepeng+=.05*S(b*PI*14)}}
if(!o.f)o.f=[-1,1].map(i=>[o.x+i*21,0,0]);return o};
const target=b=>{let j=0;KL.forEach((q,i)=>{if(b>=q.a)j=i});const o=mentah(b,KL[j]);const w=sm((b-KL[j].a)/.2);if(j&&w<1&&!o.udara){const e=mentah(KL[j].a-1e-5,KL[j-1]).f;o.f=o.f.map((f,i)=>f.map((v,n)=>mx(e[i][n],v,w)))}return o};
// simulasi pegas
const dt=1/240,n=Math.ceil(KL[KL.length-1].b*spb/dt)+2,H=[];let tg=target(0).tg.slice(),tv=tg.map(()=>0),V={miring:[0,0],hadap:[0,0],gepeng:[0,0],hip:[52,0],len:[0,0],ay:[0,0]};let p0=target(0),px=p0.x,py=p0.y-p0.naik,vx=0,vy=0;
const rem=KL.filter(k=>k.rem).map(k=>k.a);const daratan=KL.filter(k=>k.g=='lompat').map(k=>k.b);
for(let i=0;i<n;i++){const t=i*dt,b=t/spb,o=target(b),X=o.x,Y=o.y-o.naik,nvx=(X-px)/dt,nvy=(Y-py)/dt,ax=cl((nvx-vx)/dt,-9000,9000),ay=cl((nvy-vy)/dt,-9000,9000);vx=nvx;vy=nvy;px=X;py=Y;
o.tg.forEach((g,j)=>{const K=j%4<2?300:240;tv[j]+=((g-tg[j])*K-tv[j]*2*Math.sqrt(K)*(rem.some(q=>b>=q&&b<q+1.9)?.09:.5))*dt;tg[j]+=tv[j]*dt});
if(rem.some(q=>b>=q&&b-dt/spb<q)){tv[2]+=1500;tv[6]+=1500;tv[3]-=1900;tv[7]-=1900;tv[0]+=700;tv[4]+=700;V.ay[1]+=950;V.len[1]+=420;V.miring[1]+=150}
const sp=(q,g,K,z)=>{V[q][1]+=((g-V[q][0])*K-V[q][1]*2*Math.sqrt(K)*z)*dt;V[q][0]+=V[q][1]*dt};
if(daratan.some(q=>b>=q&&b-dt/spb<q)){V.gepeng[1]+=5.2;V.hip[1]-=620;tv[1]+=500;tv[5]+=500;tv[3]+=900;tv[7]+=900}
PUKUL.forEach((q,j)=>{if(b>=q&&b-dt/spb<q){V.gepeng[1]+=3.4;V.miring[1]+=(j%2?-1:1)*170;V.hip[1]-=300;V.ay[1]+=(j%2?-1:1)*420}});
sp('miring',o.miring,210,.5);sp('hadap',o.hadap,260,.8);sp('gepeng',o.gepeng,520,.34);sp('hip',o.hip,460,.36);
V.len[1]+=(-V.len[0]*130-V.len[1]*7.5-ax*.045-nvx*.09*1)*dt*1;V.len[0]+=V.len[1]*dt;V.ay[1]+=(-V.ay[0]*95-V.ay[1]*5.2-ax*.06-nvx*.12-V.miring[1]*3)*dt;V.ay[0]+=V.ay[1]*dt;
H.push({tg:tg.slice(),m:V.miring[0],h:V.hadap[0],g:V.gepeng[0],hip:V.hip[0],l:V.len[0],a:V.ay[0]})}
const REM=KL.filter(k=>k.rem).map(k=>k.a);
const gambar=(b,x={})=>{const o=target(b),q=H[Math.min(H.length-1,Math.round(b*spb/dt))],m=MUKA(b);const hip=q.hip*Math.max(0,m.kk??1),gx=o.x,by=o.y-o.naik,G=cl(q.g,-.36,.44),kk=m.kk??1,kaki=kk<.06?[]:o.f.map((f,i)=>{const s=i?1:-1;const sw=1-.35*Math.abs(q.h);return MK.kaki([gx+s*32*sw,by-hip+6],[f[0],o.y+f[1]],f[2],q.h>.3?1:q.h<-.3?-1:s*.6)});
const bdn=MK({...m,...x,tanpaKaki:1,lentur:cl(q.l,-46,46),ayun:cl(q.a,-46,46),hadap:cl(q.h,-1,1),ki:q.tg.slice(0,4),ka:q.tg.slice(4),t:b*spb});
// MK memakai pangkal y=176; badan duduk di pinggul (y=130)
const c=by-hip,isi=`${kaki.join('')}<g transform="translate(${gx} ${c}) rotate(${q.m}) scale(${1+G*.75} ${1-G}) translate(0 -130)">${bdn}</g>`;
return{svg:o.rot?`<g transform="rotate(${o.rot} ${gx} ${by-150})">${isi}</g>`:isi,x:gx,y:o.y,naik:o.naik,o,q}};
return{gambar,target,spb}};

export {MK,Gerak};
