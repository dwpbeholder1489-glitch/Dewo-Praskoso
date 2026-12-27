# lima lagu latar orisinal ep 5. Tiap dunia beda tempo, birama, tangga nada dan alat musik; satu motif (0,4,7,9) menyatukan semuanya.
exec(open('suara/suara_dasar.py').read())
m=lambda k:440*2**((k-69)/12)
def petik(f,d=1.6,redup=.996,terang=.5): # senar Karplus-Strong
    n=int(d*SR);p=SR/f;P=int(p);b=rng.uniform(-1,1,P);b=terang*b+(1-terang)*(b+np.roll(b,1)+np.roll(b,2))/3;b-=b.mean();o=np.empty(n+P+1);o[:P]=b;i=P
    o[P]=0
    while i<n+P:
        j=min(P-1,n+P-i);o[i:i+j]=redup*.5*(o[i-P:i-P+j]+np.concatenate([[o[i-P-1] if i>P else 0],o[i-P:i-P+j-1]]));i+=j
    y=o[:n];q=np.arange(n)*(P+.5)/p;return at(np.interp(np.minimum(q,n-1),np.arange(n),y),.002,.08)
def piano(f,d=1.8):t=tt(d);return at(sum(np.sin(2*PI*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.6+k*.9))/k**1.3 for k in range(1,8)),.003,.1)
def epiano(f,d=1.8):t=tt(d);return at(np.sin(2*PI*f*t+1.5*np.exp(-t*5)*np.sin(2*PI*f*t)+.3*np.exp(-t*18)*np.sin(2*PI*f*14*t))*np.exp(-t*1.4)*(1+.15*np.sin(2*PI*4.6*t)),.004,.12)
def senar(f,d):t=tt(d);v=1+.004*np.sin(2*PI*5.4*t);e=np.minimum(1,t/.25)*np.minimum(1,(d-t)/.35);return at(sum(np.sin(2*PI*np.cumsum(f*k*v*(1+x))/SR+k)/k**1.5 for k in range(1,7) for x in(-.003,.003))*e,.01,.05)
def paduan(f,d):t=tt(d);e=np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6);return at(sum(np.sin(2*PI*np.cumsum(f*k*(1+.005*np.sin(2*PI*5*t+x*900)+x))/SR)*w for k,w in((1,1),(2,.5),(3,.38),(4,.12)) for x in(-.004,0,.004))*e,.01,.05)
def kotak(f,d,du=.25):t=tt(d);x=sum(np.sin(PI*k*du)*np.cos(2*PI*k*f*t)/k for k in range(1,min(24,int(16000/f))));return at(x*np.exp(-t*2.2/d*.6),.002,.012)
def bersih(n):
    global fx;fx=np.zeros((N,2))
def gema(x,d,g,k=3): # gema ruang
    y=x.copy()
    for i in range(1,k+1):
        s=int(d*i*SR);y[s:]+=x[:-s][:,::-1 if i%2 else 1]*g**i
    return y
def prolog(L):  # 112 bpm, bas petik dan jentik jari: penasaran, usil
    b=60/112
    for i in range(int(L/b*2)):
        t=i*b/2;c=[38,38,43,45][i//8%4]
        if i%8 in(0,3,6):put(petik(m(c),.6,.985),t,-9)
        if i%4==2:put(tepuk(),t,-17,.2)
        if i%8 in(0,5):put(kick(),t,-12)
        put(kocok(),t+(b*.09 if i%2 else 0),-27,.4)
        n=[62,_,66,_,69,71,_,69,_,67,_,66,_,64,_,_][i%16]
        if n:put(petik(m(n+12),.5,.98,.8),t,-15,.3)
        if i%8==4:[put(piano(m(k+(c-38)),.35),t,-21,-.4) for k in(62,66,69)]
def rona(L):  # 3/4, 156 bpm, piano dan gesek: waltz kertas basah
    b=60/156;AKD=[(43,(59,62,67)),(40,(59,64,67)),(48,(60,64,67)),(50,(60,66,69))]
    MR=[79,_,83,86,_,88,86,_,83,79,_,_, 81,_,84,88,_,91,90,_,86,84,81,_]
    for i in range(int(L/b)):
        t=i*b;r,c=AKD[i//6%4]
        if i%3==0:put(piano(m(r)),t,-11);put(senar(m(c[(i//3)%3]+12),b*3.2),t,-23,-.4)
        else:[put(petik(m(k),.5,.985),t,-20,.25) for k in c]
        n=MR[i%24]
        if n:put(piano(m(n)),t,-13,.2)
        if n and i%6==3:put(bell(m(n+12),1.2,.4),t,-24,.5)
        if i%12>=9:put(petik(m(c[i%3]+24),.8),t+b/2,-22,-.5)
def puri(L):  # 80 bpm, D minor, harpa, celesta, paduan suara, genderang
    b=60/80;AKD=[(38,(50,57,62,65,69,74)),(34,(53,58,62,65,70,74)),(41,(53,57,60,65,69,72)),(36,(52,55,60,64,67,72))]
    for i in range(int(L/b*4)):
        t=i*b/4;r,c=AKD[i//16%4];k=[0,1,2,3,4,5,4,3][i%8]
        put(petik(m(c[k]+12),1.5,.997,.4),t,-17,-.5+k*.2)
        if i%16==0:
            put(gong(m(r),3.2),t,-14);put(dut(62,.6),t,-9);[put(paduan(m(q),b*4.2),t,-23,p) for q,p in((c[1],-.5),(c[3],.5),(c[4],0))]
        if i%16 in(10,14):put(dut(78,.4),t,-13,.3)
        n=[81,_,_,_,77,_,_,_,74,_,_,76,77,_,_,_, 79,_,_,_,77,_,_,_,74,_,_,_,72,_,74,_][(i//1)%32]
        if n:put(bell(m(n+12),1.8,.6),t,-19,.25)
def pigura(L):  # 74 bpm, lo-fi: piano listrik, gitar, derak piringan hitam
    b=60/74;AKD=[(36,(60,64,67,71)),(33,(60,64,67,69)),(41,(57,60,64,69)),(43,(59,62,65,69))]
    x=nz(L,3000,9000)*(rng.random(int(L*SR))<.0004);put(np.convolve(x,np.exp(-np.arange(200)/30),'same'),0,-27);put(nz(L,200,2500),0,-42)
    for i in range(int(L/b*4)):
        t=i*b/4+(b*.04 if i%2 else 0);r,c=AKD[i//16%4]
        if i%16 in(0,7):[put(epiano(m(k),2.2),t+j*.012,-17,-.3+j*.2) for j,k in enumerate(c)]
        if i%16 in(0,6,10):put(kick(),t,-10);put(bas(m(r+12),.45),t,-12)
        if i%8==4:put(tepuk(),t+.012,-18)
        if i%2==0:put(kocok(),t,-29,.4)
        n=[76,_,_,79,_,_,83,_,81,_,79,_,_,76,_,_, 74,_,_,76,_,_,79,_,76,_,_,_,72,_,_,_][i%32]
        if n:put(petik(m(n),1.6,.996,.3),t,-14,.3)
def epilog(L):  # 150 bpm, konsol 8-bit: punchline open-world game
    b=60/150;AKD=[48,53,55,48]
    for i in range(int(L/b*4)):
        t=i*b/4;r=AKD[i//16%4]
        put(kotak(m(r+12+(0,4,7,12)[i%4]),b/4,.5),t,-24,-.4)
        if i%4==0:put(kotak(m(r-12),b*.8,.5),t,-18);put(kick(),t,-13)
        if i%8==4:put(nz(.09,2000,12000)*np.exp(-tt(.09)/.025),t,-18)
        n=[72,_,76,_,79,_,81,79,_,76,_,79,84,_,_,_, 81,_,84,_,86,_,84,81,79,_,76,_,74,_,79,_][i%32]
        if n:put(kotak(m(n+12),b*.45),t,-15,.25)
def lagu(f,L,g=0,d=0):
    bersih(0);f(L);y=gema(fx,d,g) if g else fx.copy();n=int((L+.6)*SR);y=y[:n];y=y/np.sqrt((y[:int(L*SR)]**2).mean())*10**(-18/20);return np.tanh(y*1.1)/1.1
