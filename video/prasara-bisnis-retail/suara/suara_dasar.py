import numpy as np,wave,json
SR=48000;D=82.0;N=int(D*SR);rng=np.random.default_rng(11);PI=np.pi
def rd(p):
    w=wave.open(p);r=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels())/32768.
    if r!=SR:
        n=int(len(x)*SR/r);x=np.stack([np.interp(np.arange(n)*r/SR,np.arange(len(x)),x[:,c]) for c in range(x.shape[1])],1)
    return x if x.shape[1]==2 else np.repeat(x,2,1)
def wr(p,y):
    with wave.open(p,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes())
def tt(d):return np.arange(int(d*SR))/SR
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4),len(x))
def nz(d,lo,hi):x=bp(rng.standard_normal(int(d*SR)),lo,hi);return x/np.abs(x).max()
def at(x,a=.004,b=.02):
    x=x.copy();A=int(a*SR);B=int(b*SR);x[:A]*=np.linspace(0,1,A);x[-B:]*=np.linspace(1,0,B);return x
nm=lambda x:x/np.abs(x).max()
fx=np.zeros((N,2));log=[]
def put(x,t,db,pan=0,n=''):
    """x puncak 1, t=detik mulai, db=puncak dBFS"""
    i=int(round(t*SR));y=nm(x)*10**(db/20)
    if y.ndim==1:a=(pan+1)*PI/4;y=np.stack([y*np.cos(a),y*np.sin(a)],1)*1.2
    if i<0:y=y[-i:];i=0
    y=y[:N-i];fx[i:i+len(y)]+=y;log.append((t,n))
# --- bahan baru, bernada Bes mayor
BB=466.16;st=lambda k:BB*2**(k/12);PEN=[0,2,4,7,9,12,14,16,19,21,24]
def bell(f,d=1.1,r=.32,h=((1,1),(2,.35),(2.76,.16),(5.4,.05))):
    t=tt(d);return at(sum(a*np.sin(2*PI*f*k*t)*np.exp(-t/(r/k**.6)) for k,a in h),.002,.05)
def pop(f=1,d=.13):t=tt(d);return at(np.sin(2*PI*np.cumsum(330*f+900*f*t/d)/SR)*np.exp(-t/.04),.002)
def sweep(d,lo,hi,pk=.5):  # desir: pita suara bergeser naik/turun
    n=int(d*SR);u=np.arange(n)/n;a=nz(d,lo*.6,lo*1.8);b=nz(d,hi*.6,hi*1.6);e=np.where(u<pk,(u/pk)**2,((1-u)/(1-pk))**1.6);return (a*(1-u)+b*u)*e
def paper(d=.16):
    x=nz(d,1800,9000)*np.exp(-tt(d)/.05);k=rng.random(len(x))<.004;return at(x+np.convolve(k*rng.uniform(-1,1,len(x)),np.exp(-np.arange(300)/60),'same')*.5,.003)
def thud(d=.4):t=tt(d);return at(np.sin(2*PI*np.cumsum(55+70*np.exp(-t*28))/SR)*np.exp(-t/.1)+nz(d,200,1500)*np.exp(-t/.018)*.4,.001)
def clink(f=2489):t=tt(.6);return at(sum(a*np.sin(2*PI*f*k*t)*np.exp(-t/r) for k,a,r in((1,1,.12),(1.51,.7,.09),(2.33,.5,.06),(3.6,.3,.03))),.001)
def key():t=tt(.05);return at(nz(.05,1500,7000)*np.exp(-t/.007)+.5*np.sin(2*PI*rng.uniform(380,470)*t)*np.exp(-t/.012),.001,.01)
def click():t=tt(.09);a=nz(.09,1800,8000)*np.exp(-t/.004);b=np.roll(a,int(.055*SR))*.6;b[:int(.055*SR)]=0;return at(a+b,.0005,.01)
def bub(f):d=rng.uniform(.07,.13);t=tt(d);return at(np.sin(2*PI*np.cumsum(f*(1+1.1*t/d))/SR)*np.sin(PI*t/d)**.7,.004)
def bird(f):
    o=[]
    for k in range(rng.integers(2,5)):
        d=rng.uniform(.06,.11);t=tt(d);o+=[np.sin(2*PI*np.cumsum(f*(1+.18*np.sin(PI*t/d*rng.uniform(.7,1.6))))/SR)*np.sin(PI*t/d)**1.5,np.zeros(int(.035*SR))]
    return np.concatenate(o)
def whistle(d=1.15):
    t=tt(d);e=np.minimum(1,t/.09)*np.minimum(1,(d-t)/.35);b=1-.03*np.exp(-t/.06)
    return at((sum(np.sin(2*PI*np.cumsum(st(k)*b*(1+.003*np.sin(2*PI*5.5*t)))/SR+k) for k in(0,4,7,9))/4+nz(d,900,4000)*.16)*e,.01)
def chuff():t=tt(.2);return at(nz(.2,140,1700)*np.exp(-t/.055)+.4*np.sin(2*PI*70*t)*np.exp(-t/.05),.006)
def gong(f=116.54,d=3.4):
    t=tt(d);return at(sum(a*np.sin(2*PI*f*k*t*(1+.0006*np.sin(2*PI*2.1*t)))*np.exp(-t/r) for k,a,r in((1,1,1.3),(2,.6,.9),(2.74,.3,.6),(4.1,.2,.35),(5.4,.1,.2))),.012,.3)
def saron(f):return bell(f,.9,.24,((1,1),(2.7,.4),(5.1,.14)))
def shut():
    a=nz(.045,1500,8000)*np.exp(-tt(.045)/.009);b=nz(.09,900,6000)*np.exp(-tt(.09)/.018)*.8;return at(np.concatenate([a,np.zeros(int(.035*SR)),b]),.001,.01)
def bloom(t,db,n=5,g=.16,o=0):  # kelopak mekar: nada naik
    for i in range(n):put(bell(st(PEN[i+o]+12),1.4,.42),t+i*g,db-(1.5 if i<n-1 else 0),(-1)**i*.35,'mekar')
def iris(t,p=0):put(sweep(.55,500,2600,.55),t-.22,-21,p,'cincin')
def zoom(t):put(sweep(.5,300,1500,.6),t-.28,-20,0,'zoom')

B=.48;T=lambda b:OF+b*B
def kick():t=tt(.28);return at(np.sin(2*PI*np.cumsum(48+110*np.exp(-t*38))/SR)*np.exp(-t/.09),.001)
def tepuk():t=tt(.16);return at(nz(.16,900,5500)*(np.exp(-t/.035)+.5*(t>.012)*np.exp(-np.maximum(0,t-.012)/.03)),.001)
def kocok():return at(nz(.05,5000,13000)*np.exp(-tt(.05)/.012),.002)
def bas(f,d=.3):t=tt(d);return at(sum(np.sin(2*PI*f*k*t)/k**1.6 for k in(1,2,3))*np.exp(-t/.16),.004)
def marim(f):t=tt(.55);return at(np.sin(2*PI*f*t)*np.exp(-t/.16)+.35*np.sin(2*PI*f*3.93*t)*np.exp(-t/.04),.002)
AK=[(-24,(0,4,7)),(-27,(-3,0,4)),(-31,(-3,0,5)),(-29,(-1,2,5))]   # Bes, Gm, Es, F
def musik(b0,b1,penuh,mel=1):
    if 0:pass
    for i in range(int(b0*2),int(b1*2)):
        b=i/2;r,ch=AK[int(b//4)%4 if not penuh>1 else int(b//2)%4]
        if i%2==0:put(kick(),T(b),-9,0,'m')
        if i%4==2:put(tepuk(),T(b),-15,.1,'m')
        put(kocok(),T(b),-25+(3 if i%2 else 0),.35,'m')
        if i%4 in(0,3) or penuh>1:put(bas(st(r+(12 if i%8==7 else 0))),T(b),-12,0,'m')
        if i%2==1:
            for k in ch:put(marim(st(k)),T(b),-24,-.35,'m')
        if mel:
            n=MEL[i%32]
            if n is not None:put(marim(st(n+12)),T(b),-17,.2,'m')
_=None
MEL=[0,_,4,7,_,9,7,_, 4,_,7,9,_,12,9,7, 5,_,9,12,_,9,5,_, 2,_,5,9,7,_,5,2]


AW=0
def bagian(a,b,g,penuh=0,mel=0):
    global fx,OF
    simpan=fx;fx=np.zeros((N,2));OF=AW;musik(np.ceil((a-AW)/B-1e-6),np.floor((b-AW)/B),penuh,mel);simpan+=fx*10**(g/20);fx=simpan
def dut(f=92,d=.3):t=tt(d);return at(np.sin(2*PI*np.cumsum(f*(1+.55*np.exp(-t*16)))/SR)*np.exp(-t/.11)+nz(d,200,900)*np.exp(-t/.012)*.3,.002)
def tak():t=tt(.12);return at(np.sin(2*PI*410*t)*np.exp(-t/.02)+nz(.12,900,4200)*np.exp(-t/.018),.001)
def suling(f,d):t=tt(d);v=1+.012*np.sin(2*PI*6*t)*np.minimum(1,t/.12);return at((np.sin(2*PI*np.cumsum(f*v)/SR)+.25*np.sin(4*PI*np.cumsum(f*v)/SR)+nz(d,1500,5000)*.07)*np.minimum(1,t/.03),.01,.05)
def koplo(a,b,g=0,ml=1):
    n0=int(np.ceil((a-AW)/B-1e-6));n1=int(np.floor((b-AW)/B))
    for n in range(n0,n1):
        t=AW+n*B
        for q,k in((0,'d'),(.25,'t'),(.5,'t'),(.75,'d'),(1/8*3,'t')):put(dut(92 if q==0 else 118) if k=='d' else tak(),t+q*B,(-8 if k=='d' else -15)+g,.15 if k=='t' else 0,'m')
        put(tepuk(),t+.5*B,-19+g);put(bas(st((-22,-22,-27,-25)[n%4])),t,-12+g)
        if ml:
            L=[(0,14),(.5,17),(1,19),(1.5,17),(2,14),(2.5,12),(3,14),(3.5,9)]
            for q,k in L:
                if int(q)==n%4:put(suling(st(k),.22),t+(q%1)*B,-17+g,.25)
