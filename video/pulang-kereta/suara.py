# Musik & suara film "PULANG" — semuanya dihitung dari kode, tanpa rekaman/sampel orang lain.
import numpy as np, wave, sys
SR=48000; D=52.5; N=int(SR*(D+3)); rg=np.random.default_rng(4); B=2.5; b=B/4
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
# akor per birama (nada tengah), bas
CH={'D':([62,66,69,73],38),'A':([61,64,69,71],37),'Bm':([62,66,69,71],35),'G':([62,66,67,71],31),'Fm':([61,64,66,69],30),'As':([62,64,69,71],33),'Dend':([62,66,69,74],38),'Gb':([59,62,66,67],31)}
SEQ=['D','A','Bm','G', 'D','A','G', 'Bm','G','A', 'Bm','Fm','G', 'D','A','G', 'Bm','G','D','As','Dend']
for i,c in enumerate(SEQ):
    t0=i*B; ms,bs=CH[c]; sec=0 if i<4 else 1 if i<7 else 2 if i<10 else 3 if i<13 else 4 if i<16 else 5
    v=[.75,.8,1.0,.55,1.25,.7][sec]; br=[1100,1500,2000,500,2600,1200][sec]
    if sec==3: br=[420,650,1500][i-10]; v=[.5,.6,.95][i-10]
    s=strings(ms+([m+12 for m in ms[1:3]] if sec in(2,4) else [])+[bs+12],B if i<20 else 3.4,v,br,.25 if sec in(2,4) else .8); stp(L,s,t0,.8); stp(wet,s,t0,.55)
    if i>0 and sec!=3: put(L,t0,bass(bs,B if i<20 else 3),[.5,.8,1,.4,1.05,.6][sec])
    if sec==3: put(L,t0,bass(bs,B),.6)
    pat={0:[(0,0),(1.5,2),(2.5,3)],1:[(k*.5,[0,2,1,3,2,1,3,2][k]) for k in range(8)],2:[(k*.5,[0,2,3,1,2,3,1,3][k]) for k in range(8)],3:[(0,0),(2,2)],4:[(k*.5,[0,1,2,3,2,3,1,2][k]) for k in range(8)],5:[(0,0),(1,1),(2,2)] if i<20 else [(0,0),(.25,1),(.5,2),(.75,3)]}[sec]
    for q,k in pat:
        o=12 if sec in(1,2) else 0; x=piano(ms[k]+o,3.4,[.7,.55,.6,.5,.75,.72][sec]*(1 if q%1==0 else .8)); put(L,t0+q*b,x,.9,(k-1.5)*.18); put(wet,t0+q*b,x,.5,(1.5-k)*.2)
    if sec in(1,2,4):
        for k in range(8):
            if (k*3+i)%8 in(0,3,6): x=bamboo(ms[(k+i)%4]+12,.8 if sec!=2 else .95); put(L,t0+k*b/2,x,.8,.5*(-1)**k); put(wet,t0+k*b/2,x,.6)
    if sec in(2,4):
        for q in (0,1.5,2,3.5): put(L,t0+q*b,drum(.75 if q in(0,2) else .45),.8); 
        for k in range(16): put(L,t0+k*b/4,shaker(.9 if k%4==2 else .5),1,.3)
    if sec==1 and i>4:
        for k in range(8): put(L,t0+k*b/2,shaker(.55 if k%2 else .3),1,.3)
# melodi (piano + senar tinggi): naik pelan, puncak di pantai, selesai di rumah
ME=[(2,3,78,1),(3,0,76,1.5),(3,2,74,2),(3.99,0,None,0),(4,0,81,1.5),(4,1.5,78,.5),(4,2,76,2),(5,0,76,1),(5,1,78,1),(5,2,73,2),(6,0,74,3),(7,0,78,1),(7,1,81,1),(7,2,83,2),(8,0,81,1.5),(8,1.5,78,.5),(8,2,74,2),(9,0,76,1.5),(9,1.5,73,2.5),
    (10,0,66,3),(11,0,69,3),(12,0,71,1),(12,1,74,1),(12,2,78,2),(13,0,81,2),(13,2,86,2),(14,0,85,1.5),(14,1.5,81,2.5),(15,0,83,1),(15,1,81,1),(15,2,78,2),(16,0,78,3),(17,0,74,2),(17,2,71,2),(18,0,74,1.5),(18,1.5,76,.5),(18,2,78,2),(19,0,76,2),(19,2,73,2),(20,0,74,4)]
for bar,q,m,d in ME:
    if not m: continue
    t=bar*B+q*b; x=piano(m,4.2,.85); put(L,t,x,1.05,.08); put(wet,t,x,.8)
    if 7<=bar<10 or 12<=bar<16: s=strings([m,m-12],d*b,1.0,3200,.12); stp(L,s,t,.75); stp(wet,s,t,.7)
put(wet,40,gong(38,8,.8),.8); put(L,47.4,gong(38,8,1),.8); put(wet,47.4,gong(45,8,.7),.8)
# --- suara tempat ---
T=np.arange(N)/SR; CUT=[0,10,17.5,25,32.5,40,52.5]
def env(a,c,f=.4): return sm(a-f/2,a+f/2,T)*(1-sm(c-f/2,c+f/2,T))
w=filt(rg.standard_normal(N),120,700)*(.6+.4*np.sin(T*.9)*np.sin(T*.37)); w2=filt(rg.standard_normal(N),120,900)
fx[:,0]+=w*(env(-1,10)*.09+env(17.5,25)*.09+env(10,17.5)*.03+env(32.5,40)*.03); fx[:,1]+=w2*(env(-1,10)*.09+env(17.5,25)*.09+env(10,17.5)*.03+env(32.5,40)*.03)
rum=filt(rg.standard_normal(N),28,130); lv=env(-1,10)*.05+env(10,17.5)*.05+env(17.5,26.6)*.20+env(26.6,32.4)*.42+env(32.4,40)*.08+env(40,48.2,1.2)*.12*(1-sm(44,48.2,T)*.8)
fx+= (rum*lv)[:,None]
mid=filt(rg.standard_normal(N),200,1400); fx+=(mid*(env(26.6,32.4)*.07+env(17.5,26.6)*.03))[:,None]
def clack(v=1,hi=1500):
    t=np.arange(int(.16*SR))/SR; return (filt(nz(.16),180,hi)*np.exp(-t*48)+.9*np.sin(2*np.pi*78*t)*np.exp(-t*28)*.5)*v*.5
def level(t): return .10 if t<10 else .10 if t<17.5 else .42 if t<26.6 else .55 if t<32.4 else .17 if t<40 else .26
t=.3; per=b  # derap roda mengikuti ketukan musik
while t<48.2:
    p=b
    if t>=40: p=b*(1+2.6*((t-40)/8.2)**2)
    for k,o in enumerate((0,.085,.30,.385)): 
        q=o*p/b; x=clack(1 if k%2==0 else .75,900 if t<17.5 or t>32.4 else 2200); g=level(t)*(1-.6*sm(44,48,np.array([t]))[0]); put(fx,t+q,x,g,.12*(-1)**k); put(fxw,t+q,x,g*(1.1 if 26.6<t<32.4 else .12))
    t+=p
def horn(d,v=1):
    t=np.arange(int(d*SR))/SR; y=0
    for f,a in ((311,1),(370,.9),(466,.8)):
        for k in range(1,9): y=y+a*np.sin(2*np.pi*f*k*(1-.012*np.exp(-t*9))*t+k)/k**1.25
    return filt(y,200,2600)*np.minimum(1,t/.07)*np.minimum(1,(d-t)/.18)*v*.06
for t0,d,v,wv in ((1.0,.7,.28,.9),(1.95,1.5,.28,.9),(17.75,.45,.75,.5),(18.35,1.2,.75,.5),(26.0,.7,.5,1.2),(41.1,.5,.45,.8),(41.8,.9,.45,.8)): x=horn(d,v); put(fx,t0,x,1,.15); put(fxw,t0,x,wv)
# ombak, jangkrik, burung, desis rem, sapuan pemindaian
sea=filt(rg.standard_normal(N),250,2600); sw=(.35+.65*np.clip(np.sin(T*1.05-1.2),0,1)**1.6); fx[:,0]+=sea*sw*env(32.6,40,1)*.085; fx[:,1]+=np.roll(sea,900)*np.roll(sw,int(.3*SR))*env(32.6,40,1)*.085
cr=np.sin(2*np.pi*4350*T)*(np.sin(2*np.pi*21*T)>0)*(np.sin(2*np.pi*1.35*T)>-.1); cr2=np.sin(2*np.pi*3870*T)*(np.sin(2*np.pi*17*T)>.1)*(np.sin(2*np.pi*.83*T+1)>.2)
e=sm(40,41.5,T)*(1-sm(51.4,52.4,T)); fx[:,0]+=filt(cr,2500,6000)*e*.009; fx[:,1]+=filt(cr2,2500,6000)*e*.010
for t0 in list(np.arange(10.8,17,.9))+[2.4,4.1,6.6]:
    for k in range(rg.integers(2,5)):
        d=.09; t=np.arange(int(d*SR))/SR; f=rg.uniform(2400,3600); x=np.sin(2*np.pi*(f*t+rg.uniform(-5000,5000)*t*t))*np.hanning(len(t))*.022; pp=rg.uniform(-.8,.8); q=t0+rg.uniform(0,.3)+k*.13; put(fx,q,x,1,pp); put(fxw,q,x,1,pp)
for t0,d in ((47.0,1.6),(48.6,.8)): t=np.arange(int(d*SR))/SR; x=filt(nz(d),1500,8000)*np.minimum(1,t/.05)*np.exp(-t*2.6)*.05; put(fx,t0,x,1,-.2); put(fxw,t0,x,.6)
for t0,d in ((0.3,2.4),(9.95,1.2),(17.45,1.0),(39.95,1.3)):
    t=np.arange(int(d*SR))/SR; n=nz(d); X=np.zeros(len(n)); 
    for c,hi in enumerate((500,1200,2800,6000)): X+=filt(n,hi*.6,hi*1.5)*np.exp(-((t/d-(c+.5)/4)/.22)**2)
    put(fx,t0,X,.055,-.3); put(fxw,t0,X,.05,.3)
t=np.arange(int(2.6*SR))/SR; x=filt(nz(2.6),400,7000)*(t/2.6)**3*.16; put(L,29.9,x); put(wet,32.5,drum(1.2,80,36),1)
# gema
def verb(x,d,hi):
    n=int(d*SR); out=[]
    for c in (0,1):
        ir=filt(rg.standard_normal(n),160,hi)*np.exp(-np.arange(n)/SR*6.9/d)*np.minimum(1,np.arange(n)/SR/.012); ir/=np.sqrt((ir**2).sum()); m=len(x)+n; out.append(np.fft.irfft(np.fft.rfft(x[:,c],m)*np.fft.rfft(ir,m))[:len(x)])
    return np.stack(out,1)
mus=L+verb(wet,3.2,4200)*.75; f_=fx+verb(fxw,2.4,3500)*.8
end=(1-sm(D-1.0,D,T))[:,None]
r=lambda x:np.sqrt((x**2).mean()); mus*=.115/r(mus); 
mix=(mus+f_*1.0)*end; mix=mix[:int(D*SR)]; print('rms musik',r(mus),'efek',r(f_),'puncak',abs(mix).max())
mix=np.tanh(mix*1.25)/1.02; mix*=.89/abs(mix).max()
with wave.open(sys.argv[1],'wb') as wv: wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((mix*32767).astype('<i2').tobytes())
