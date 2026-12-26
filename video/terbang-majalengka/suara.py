# Musik & suara film "TERBANG KELILING MAJALENGKA" — semuanya dihitung dari kode, tanpa rekaman/sampel orang lain.
import numpy as np, wave, sys
SR=48000; D=90.0; N=int(SR*(D+3)); rg=np.random.default_rng(4); B=2.5; b=B/4
L=np.zeros((N,2)); wet=np.zeros((N,2)); fx=np.zeros((N,2)); fxw=np.zeros((N,2))
hz=lambda m:440*2**((m-69)/12)
def put(bus,t,x,g=1,pan=0):
    i=int(t*SR)
    if i<0: x=x[-i:]; i=0
    n=min(len(x),N-i)
    if n<=0: return
    a=(pan+1)*np.pi/4
    bus[i:i+n,0]+=x[:n]*g*np.cos(a)*1.2; bus[i:i+n,1]+=x[:n]*g*np.sin(a)*1.2
def filt(x,lo=None,hi=None,sl=2):
    X=np.fft.rfft(x,len(x)+4096); f=np.fft.rfftfreq(len(x)+4096,1/SR)+1e-6
    if hi: X=X/(1+(f/hi)**(2*sl))
    if lo: X=X/(1+(lo/f)**(2*sl))
    return np.fft.irfft(X)[:len(x)]
nz=lambda d:rg.standard_normal(int(d*SR))
sm=lambda a,b_,x:(lambda k:k*k*(3-2*k))(np.clip((x-a)/(b_-a),0,1))
def piano(m,d=4,v=1):
    f=hz(m); t=np.arange(int(d*SR))/SR; y=0
    for k in range(1,11):
        fk=f*k*np.sqrt(1+.00035*k*k)
        if fk>9000: break
        amp=np.exp(-.42*(k-1)*(1.5-.6*v))/k**.35; dec=(.55+.16*k)*(f/260)**.45
        for det in (-.12,.13): y=y+.5*amp*np.sin(2*np.pi*(fk+det*k**.5)*t+k*1.3+det*9)*(.72*np.exp(-t*dec*2.1)+.28*np.exp(-t*dec*.55))
    h=filt(nz(.05),300,2200); y[:len(h)]+=h*np.exp(-np.arange(len(h))/SR*90)*.05
    y*=np.minimum(1,t/.004)*np.minimum(1,(d-t)/.25); return y*v*.23
def strings(ms,d,v=1,br=1400,at=.7):
    t=np.arange(int((d+1.1)*SR))/SR; out=np.zeros((len(t),2))
    for m in ms:
        for j,det in enumerate((-.09,-.04,.03,.08)):
            f=hz(m+det); ph=2*np.pi*f*t+.12*np.sin(2*np.pi*(5+.3*j)*t+j)*sm(.5,1.6,t)+rg.random()*6
            y=0
            for k in range(1,18):
                if f*k>7000: break
                y=y+np.sin(ph*k)/k/(1+(f*k/br)**2)
            out[:,j%2]+=y
    e=sm(0,at,t)*(1-sm(d-.05,d+1.05,t)); return out*e[:,None]*v*.035/np.sqrt(len(ms))
def bamboo(m,v=1): # rasa angklung/calung
    f=hz(m); t=np.arange(int(1.1*SR))/SR; y=np.sin(2*np.pi*f*t)*np.exp(-t*6)+.45*np.sin(2*np.pi*2*f*t+1)*np.exp(-t*9)+.12*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*38)
    n=filt(nz(1.1),f*.8,f*3)*np.exp(-t*60)*.6; return (y+n)*np.minimum(1,t/.002)*v*.13
def gong(m,d=9,v=1):
    f=hz(m); t=np.arange(int(d*SR))/SR; y=0
    for r,a,q in ((1,1,.35),(1.007,.7,.4),(2.02,.5,.7),(2.74,.33,1.1),(3.76,.2,1.7),(5.1,.1,2.6)): y=y+a*np.sin(2*np.pi*f*r*t)*np.exp(-t*q)
    return y*np.minimum(1,t/.03)*np.minimum(1,(d-t)/1)*v*.16
def stp(bus,x,t,g=1):
    i=int(t*SR); n=min(len(x),N-i); bus[i:i+n]+=x[:n]*g
def bass(m,d,v=1):
    t=np.arange(int(d*SR))/SR; f=hz(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.15)*np.exp(-t*.5)*v*.17
def drum(v=1,f0=95,f1=42):
    t=np.arange(int(.7*SR))/SR; ph=2*np.pi*(f1*t+(f0-f1)*(1-np.exp(-t*22))/22); return (np.sin(ph)*np.exp(-t*6)+filt(nz(.7),80,900)*np.exp(-t*45)*.6)*v*.5
def shaker(v=1):
    t=np.arange(int(.12*SR))/SR; return filt(nz(.12),4500,11000)*np.minimum(1,t/.02)*np.exp(-t*38)*v*.09

T=np.arange(N)/SR
def kecapi(m,d=2.6,v=1): # petikan dawai (Karplus-Strong)
    f=hz(m); P=int(SR/f); n=int(d*SR); x=filt(rg.standard_normal(P+64),None,5200)[:P]; y=np.zeros(n); y[:P]=x; k=P
    while k<n:
        e=min(k+P,n); a=y[k-P:e-P]; b0=np.concatenate(([y[k-P-1] if k-P-1>=0 else 0],a[:-1])); y[k:e]=.9965*(.56*a+.44*b0); k+=P
    t=np.arange(n)/SR; return y*np.minimum(1,(d-t)/.2)*v*.13
def suling(ns,v=1): # ns: [(nada, lama detik)] satu napas; ada sorog (nada hias), getar, dan bunyi tiup
    d=sum(q[1] for q in ns)+.25; n=int(d*SR); t=np.arange(n)/SR; p=np.zeros(n); i=0; amp=np.ones(n)
    for j,(m,q) in enumerate(ns):
        k=int(q*SR); u=np.arange(k)/SR; w=np.full(k,float(m))
        if j: w+=(ns[j-1][0]-m)*np.exp(-u*42)
        else: w-=1.1*np.exp(-u*26)
        if q>.55: w+=1.0*np.exp(-((u-.10)/.022)**2)                       # hiasan cepat
        w+=.22*np.sin(2*np.pi*5.4*u)*np.clip((u-.35)/.5,0,1); p[i:i+k]=w; amp[i:i+k]*=1-.28*np.exp(-u*30)*(j>0); i+=k
    p[i:]=p[i-1]; f=440*2**((p-69)/12); ph=2*np.pi*np.cumsum(f)/SR
    y=np.sin(ph)+.30*np.sin(2*ph+.6)+.13*np.sin(3*ph+1.1)+.04*np.sin(4*ph)
    br=filt(rg.standard_normal(n),900,5200)*.20*(1+.8*np.exp(-t*14)); br+=filt(rg.standard_normal(n),hz(ns[0][0])*.9,hz(ns[0][0])*1.3)*.10
    e=np.minimum(1,t/.07)*np.clip((d-t)/.28,0,1)*amp*(.86+.14*np.sin(2*np.pi*5.4*t)*np.clip(t-.4,0,1)); return (y+br)*e*v*.085
def kendang(j,v=1):
    t=np.arange(int(.55*SR))/SR
    if j=='dong': f=78+46*np.exp(-t*16)+10*np.sin(2*np.pi*3*t)*np.exp(-t*4); return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)+filt(nz(.55),200,1500)*np.exp(-t*70)*.5)*v*.42
    if j=='det': f=205+70*np.exp(-t*30); return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*17)+filt(nz(.55),700,4200)*np.exp(-t*75)*.8)*v*.24
    return (np.sin(2*np.pi*410*t)*np.exp(-t*34)*.5+filt(nz(.55),1400,7000)*np.exp(-t*95))*v*.22   # tak
def bonang(m,v=1):
    f=hz(m); t=np.arange(int(1.8*SR))/SR; y=0
    for r,a,q in ((1,1,2.2),(1.52,.28,4),(2.76,.32,6),(4.1,.12,11),(5.4,.08,16)): y=y+a*np.sin(2*np.pi*f*r*t+r)*np.exp(-t*q)
    return y*np.minimum(1,t/.003)*v*.075
def tiup(ms,d,v=1,br=900): # alat tiup logam lembut
    t=np.arange(int((d+.6)*SR))/SR; e=sm(0,.28,t)*(1-sm(d-.1,d+.55,t)); out=np.zeros((len(t),2))
    for m in ms:
        for c in (0,1):
            f=hz(m+(.05 if c else -.05)); y=0
            for k in range(1,15):
                if f*k>5200: break
                y=y+np.sin(2*np.pi*f*k*t+k*c)/k**.8/(1+(f*k/(br*(.5+.9*e.mean()+.5)))**2.4)
            out[:,c]+=y
    return out*e[:,None]*v*.030/np.sqrt(len(ms))
def crash(d=3.2,v=1):
    t=np.arange(int(d*SR))/SR; return filt(nz(d),2600,12000)*np.exp(-t*1.7)*np.minimum(1,t/.004)*v*.06
# D pelog degung (D F# G A C#) di atas akor orkestra. 24 birama x 2,5 detik.
CH={'D':([62,66,69,74],38),'G':([62,67,71,74],31),'A':([61,64,69,73],33),'Bm':([62,66,71,74],35),'Em':([59,64,67,71],40),'Fm':([61,66,69,73],30),'Gm':([62,67,69,74],31),'As':([62,64,69,74],33)}
SEQ=['D','D','G','A','Bm','A', 'D','Bm','G','A', 'D','G','Em','A', 'Bm','G','D','Em','A', 'G','D','Em','A', 'Bm','G','D','A', 'D','G','Bm','A','D','G','A', 'G','D']
SC=[0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6,6,6,6,7,7]   # 6+4+4+5+4+4+9 birama
CUT=[0,15,25,35,47.5,57.5,67.5,90]; TM=lambda x: float(np.interp(x,[0,10,17,23,30,37,44,60],CUT)) # detik rancangan -> detik film
for i,c in enumerate(SEQ):
    t0=i*B; ms,bs=CH[c]; z=SC[i]; last=i==35; d=B if not last else 3.0
    v=[.62,.85,.85,1.0,.5,.8,1.35,1.15][z]*(1+.15*(z==5)*(i-23)); br=[1000,1500,1600,2000,800,1700,3000,2100][z]
    s=strings(ms+([m+12 for m in ms[:3]] if z in(3,6,7) else [ms[2]+12] if z in(1,2,5) else [])+[bs+12],d,v,br,.18 if z==6 else .7); stp(L,s,t0,.8); stp(wet,s,t0,.6)
    if i>1: put(L,t0,bass(bs,d),[.4,.8,.8,.95,.4,.85,1.15,1.0][z])
    # kecapi mengalun
    if z!=7 or i==34:
        pt=[0,2,1,3,2,3,1,2]; 
        for k in range(8 if z not in(6,) else 16):
            stp_=b/2 if z!=6 else b/4; m=ms[pt[k%8]]+(12 if (k+i)%3==0 else 0); put(L,t0+k*stp_,x:=kecapi(m,2.2,[.55,.6,.6,.62,.85,.6,.5,.5][z]*(1 if k%2==0 else .72)),1,(-.45 if k%2 else .45)); put(wet,t0+k*stp_,x,.45)
    if z in(1,2,3,5,6):
        G={1:[(0,'dong',.8),(.75,'tak',.5),(1,'det',.7),(1.5,'tak',.45),(2,'dong',.7),(2.5,'det',.55),(3,'det',.7),(3.5,'tak',.5),(3.75,'tak',.4)],2:[(0,'dong',.9),(.5,'tak',.5),(1,'det',.75),(1.75,'dong',.5),(2,'dong',.8),(2.5,'tak',.5),(3,'det',.8),(3.25,'tak',.4),(3.5,'det',.5),(3.75,'tak',.45)]}
        G[3]=G[2]; G[5]=G[1]; G[6]=G[2]+[(1.25,'tak',.4),(2.25,'tak',.4),(.25,'tak',.35)]
        for q,j,g in G[z]: put(L,t0+q*b,x:=kendang(j,g*[0,.7,.85,.95,0,.8,1.2][z]),1,{'dong':-.1,'det':.2,'tak':.3}[j]); put(wet,t0+q*b,x,.35)
        for k in range(16): put(L,t0+k*b/4,shaker((.8 if k%4==2 else .42)*(1.1 if z in(3,6) else .7)),1,.35)
    if z in(3,6) or i in(26,34):
        for q in (0,2) if z!=6 else (0,1.5,2,3.5): put(L,t0+q*b,drum(.95 if q in(0,2) else .5,88,38),.9); put(wet,t0+q*b,drum(.6,88,38),.6)
        s=tiup([bs+24,ms[0],ms[1],ms[2]],d,1.15 if z==6 else .75,1100 if z==6 else 750); stp(L,s,t0,.9); stp(wet,s,t0,.7)
    if z in(2,3,6):
        for k in range(8):
            if (k*3+i)%8 in (0,3,6): put(L,t0+k*b/2,x:=bonang(ms[(k+i)%4]+12,.85),1,.55*(-1)**k); put(wet,t0+k*b/2,x,.8)
    if z in(1,5):
        for k in range(8):
            if (k*5+i)%8 in (1,4,7): put(L,t0+k*b/2,x:=bamboo(ms[(k+i)%4]+12,.75),.8,-.5*(-1)**k); put(wet,t0+k*b/2,x,.6)
# suling: kalimat pendek di sela narasi (narasi: .9-4.8, 5.3-9.9, 10.8-16.6, 18-22.1, 24.2-28.9, 31-35.2, 38.2-42.4, 45.2-52.4, 55.2-59.1)
def sul(t,ns,v=1): x=suling(ns,v); put(L,t,x,1,-.12); put(wet,t,x,1.15)
sul(0.0,[(81,1.05)],.55); sul(5.3,[(78,.4),(79,.4),(81,.5),(78,1.4)],.85); sul(13.2,[(81,.35),(85,.35),(86,1.5)],.85)
sul(22.6,[(86,.4),(85,.4),(81,.5),(78,1.3)],.85); sul(30.9,[(78,.35),(81,.35),(83,.6),(81,.35),(78,1.2)],.95); sul(34.0,[(83,.35),(86,1.6)],.8)
sul(42.1,[(86,.35),(88,.35),(90,1.0),(88,.35),(86,1.9)],1.0); sul(53.6,[(79,.6),(78,.6),(74,.6),(78,1.9)],.85); sul(47.3,[(78,.4),(81,1.3)],.55)
sul(57.0,[(74,.4),(78,1.5)],.55); sul(63.6,[(81,.35),(83,.35),(85,.35),(86,.6),(90,2.0)],1.1)
sul(77.0,[(86,.31),(88,.31),(90,.62),(93,1.25),(90,.62),(88,.4),(86,1.4)],1.15); sul(87.0,[(81,.6),(78,.5),(74,1.7)],.55)
# melodi senar besar di puncak
for bar,q,m,d in [(27,0,78,1.5),(27,1.5,81,.5),(27,2,86,2),(28,0,83,1.5),(28,1.5,81,.5),(28,2,79,2),(29,0,78,1),(29,1,81,1),(29,2,83,2),(30,0,85,2),(30,2,81,2),(31,0,86,1.5),(31,1.5,88,.5),(31,2,90,2),(32,0,91,1.5),(32,1.5,90,.5),(32,2,86,2),(33,0,88,2),(33,2,85,2),(34,0,83,2),(34,2,86,2),(35,0,86,4)]:
    s=strings([m,m-12],d*b,1.15,3400,.10); stp(L,s,bar*B+q*b,.85); stp(wet,s,bar*B+q*b,.8)
for t0,m,v in ((0,38,.9),(15,38,.8),(35,35,.7),(47.5,31,.7),(67.5,38,1.1),(77.5,38,.9),(85,31,1.0),(87.5,38,1.2)): put(L,t0,gong(m,9,v),.8); put(wet,t0,gong(m+7,7,v*.6),.7)
for t0,v in ((35,.8),(67.5,1.3),(77.5,1.0),(85,1.2)): put(L,t0,crash(3.4,v),1); put(wet,t0,crash(2.4,v),.6)
t=np.arange(int(3.2*SR))/SR; x=filt(nz(3.2),500,8000)*(t/3.2)**3*.16; put(L,64.3,x); x2=filt(nz(2.4),400,6000)*(np.arange(int(2.4*SR))/SR/2.4)**3*.10; put(L,32.6,x2); put(L,75.1,x2); put(L,82.6,x2)
# --- suara tempat ---
def env(a,c,f=.8):
    a=TM(a) if a>0 else a; c=TM(c)
    return sm(a-f/2,a+f/2,T)*(1-sm(c-f/2,c+f/2,T))
def two(lo,hi): return np.stack([filt(rg.standard_normal(N),lo,hi),filt(rg.standard_normal(N),lo,hi)],1)
gust=.55+.45*np.sin(T*.8)*np.sin(T*.31+1); an=two(110,850); lv=.055*gust+.05*(env(3.6,6.4)+env(8.6,10.4)+env(12,14)+env(20.6,23.6)+env(26,30.4)+env(34.6,37.4)+env(42.2,45)+env(50.8,55.4))
fx+=an*lv[:,None]; fx+=two(900,3800)*(.010*gust*(env(0,30)+1.6*env(43.5,60)))[:,None]
kota=two(45,240); fx+=kota*(.10*(env(-1,4.6)+.7*env(9.4,13)+1.1*env(16.8,21.2))+.045*env(4.6,9.4)+.04*env(13,16.8))[:,None]
def lewat(t0,d=1.6,f=92,v=1,m=0): # kendaraan lewat: nada turun saat menjauh
    t=np.arange(int(d*SR))/SR; u=(t/d-.5)*2; fr=f*(1-.10*np.tanh(u*4)); ph=2*np.pi*np.cumsum(fr)/SR; y=sum(np.sin(ph*k+k)/k**.9 for k in range(1,9)); y=y*.4+filt(nz(d),200,2600)*.7; e=np.exp(-(u/.38)**2); i=int(t0*SR); p=np.clip(u*1.3,-1,1)*(1 if m==0 else -1); a=(p+1)*np.pi/4
    n=min(len(y),N-i); fx[i:i+n,0]+=(y*e*np.cos(a))[:n]*v*.055; fx[i:i+n,1]+=(y*e*np.sin(a))[:n]*v*.055
for t0,f,v,m in ((.5,85,.5,0),(2.4,140,.5,1),(4.3,80,.6,0),(5.9,150,.6,1),(7.0,88,.5,0),(14.6,95,.7,0),(15.9,160,.9,1),(17.1,88,.9,0),(18.4,145,.7,1),(25.2,84,1,0),(26.3,165,1,1),(27.5,90,.9,0),(28.9,150,.8,1),(30.6,100,.7,0),(31.8,155,.5,1)): lewat(t0,1.9,f,v,m)
for t0,f in ((3.3,430),(17.7,470),(28.2,440)):
    t=np.arange(int(.16*SR))/SR; x=sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,7))*np.hanning(len(t))**.4*.012; put(fx,t0,x,1,.4); put(fx,t0+.22,x,1,.4); put(fxw,t0,x,.8)
ram=two(260,1500); mod=np.clip(filt(rg.standard_normal(N),2,7),-9,9); mod=.5+.5*mod/abs(mod).max(); fx+=ram*(.045*env(12.6,17,1.4)*mod)[:,None]
# pesawat: deru jet mendekat, lewat di 28,2 lalu menjauh
TJ=43.6; u=(T-TJ)/2.6; jet=np.exp(-u**2)*env(23.6,31,1); fx+=two(60,900)*(.30*jet)[:,None]; fx+=two(1200,5200)*(.05*jet)[:,None]
ph=2*np.pi*np.cumsum(2350*(1-.055*np.tanh((T-TJ)*1.3)))/SR; fx+=(np.sin(ph)*jet*.006+np.sin(ph*1.51)*jet*.004)[:,None]
# danau: kecipak + dayung
cb=two(350,1900); mo=np.clip(np.sin(T*2.9)*np.sin(T*1.13+.7),0,1)**1.5; fx+=cb*(.050*env(30.6,35.2,1)*(.25+mo))[:,None]
for t0 in np.arange(48.9,54.6,.42):
    for _ in range(3):
        d=.09; t=np.arange(int(d*SR))/SR; f=rg.uniform(500,1300); x=np.sin(2*np.pi*(f*t+rg.uniform(2500,6000)*t*t))*np.exp(-t*45)*.020; put(fx,t0+rg.uniform(0,.4),x,1,rg.uniform(-.8,.8))
# air terjun: makin dekat makin deras, puncak saat percikan memenuhi layar
ak=sm(57.8,66.6,T)**1.5*(1-sm(67.8,69.6,T))+.12*env(37,44); fx+=two(180,1500)*(.24*ak)[:,None]; fx+=two(1500,8500)*(.10*ak)[:,None]; fx+=two(45,150)*(.16*ak)[:,None]
sg_=two(500,3200); fx+=sg_*(.035*env(37,40.6,1)*(.7+.3*np.sin(T*7.3)))[:,None]
# burung & serangga siang
for a,c_,st in ((30.6,37,.55),(37,41,.7),(45,53,.8),(56,59,1.1),(5.6,9,1.0)):
    for t0 in np.arange(TM(a),TM(c_),st):
        for k in range(rg.integers(2,5)):
            d=rg.uniform(.05,.13); t=np.arange(int(d*SR))/SR; f=rg.uniform(2300,4200); x=np.sin(2*np.pi*(f*t+rg.uniform(-6000,6000)*t*t))*np.hanning(len(t))*.017; pp=rg.uniform(-.9,.9); q=t0+rg.uniform(0,.35)+k*.12; put(fx,q,x,1,pp); put(fxw,q,x,1.1,pp)
# sapuan transisi (daun, awan, percikan)
for t0,d,g in ((14.45,1.1,1),(24.45,1.1,1),(33.9,2.3,1.1),(46.95,1.1,1),(56.95,1.1,1),(66.3,2.4,1.3),(79.4,3.2,1.1)):
    t=np.arange(int(d*SR))/SR; n=nz(d); X=np.zeros(len(n))
    for c,hi in enumerate((400,900,2000,4600)): X+=filt(n,hi*.6,hi*1.6)*np.exp(-((t/d-(c+.5)/4)/.24)**2)
    put(fx,t0,X,.075*g,-.3); put(fxw,t0,X,.06*g,.3)
# gema
def verb(x,d,hi):
    n=int(d*SR); out=[]
    for c in (0,1):
        ir=filt(rg.standard_normal(n),160,hi)*np.exp(-np.arange(n)/SR*6.9/d)*np.minimum(1,np.arange(n)/SR/.012); ir/=np.sqrt((ir**2).sum()); m=len(x)+n; out.append(np.fft.irfft(np.fft.rfft(x[:,c],m)*np.fft.rfft(ir,m))[:len(x)])
    return np.stack(out,1)
mus=L+verb(wet,3.2,4200)*.75; f_=fx+verb(fxw,2.4,3500)*.8
end=(1-sm(D-.9,D,T))[:,None]
r=lambda x:np.sqrt((x**2).mean()); mus*=.115/r(mus); 
mix=(mus+f_*1.0)*end; mix=mix[:int(D*SR)]; print('rms musik',r(mus),'efek',r(f_),'puncak',abs(mix).max())
mix=np.tanh(mix*1.25)/1.02; mix*=.89/abs(mix).max()
with wave.open(sys.argv[1],'wb') as wv: wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((mix*32767).astype('<i2').tobytes())
