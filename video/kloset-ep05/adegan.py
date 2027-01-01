# adegan.py : gerak tokoh dan benda 2D untuk shot 1-4, 6-16, 18-40 (shot 5, 17, 41 ada di cena2d.py)
from cena2d_dasar import *
from alat import *
from alat import _mulus
# ---------------------------------------------------------------- alat bantu
for k_,v_ in dict(
    tahan=dict(o='anel',b='onda',s=(-.010,-20),pu=.024), damai=dict(o='lido',b='sorriso',s=(-.040,-4),bk=1.15), beku=dict(o='anel',b='sorriso',s=(-.050,-10),pu=.034,bk=1.15), datar=dict(o='lido',b='linha',s=(.0,0)), harap=dict(o='anel',b='dentes',s=(-.060,-14),pu=.040),
    bangga=dict(o='lido',b='dentes',s=(-.050,-4)), perih=dict(o='meio',b='onda',s=(-.005,-24)), jatuh_=dict(o='xis',b='o',s=(-.02,-16)), iba=dict(o='meio',b='triste',s=(-.02,-24)), melongo=dict(o='anel',b='aberta',s=(-.060,-10),pu=.030), sadar=dict(o='anel',b='linha',s=(-.070,-4),pu=.020), nyaman=dict(o='dorme',b='sorriso',s=(-.045,-4),bk=1.1), lucu=dict(o='lido',b='linha',s=(.015,8,-.060,-6))).items(): pose3.CARA[k_]=v_
ator.CARA.update(pose3.CARA)
class Tokoh(Ator):
    """Ator + rebah(q): seluruh badan miring kaku di titik pijak, derajat (+ = ke kanan gambar)"""
    def __init__(s,*a,rebah=None,**k): s.rebah=rebah; super().__init__(*a,**k); s.box=(-4.6,4.6,-4.7,2.2) if rebah else s.box
    def desenha(s,Q,q,**k): s.pes=='sentado' and k.setdefault('frente',.42); super().desenha(Q,q,**k)      # kaki orang duduk menjulur ke depan: jangan tertelan lantai
    def desenho(s,q):
        m,p,Hc=super().desenho(q); d=float(s.rebah(q)) if s.rebah else 0.
        if abs(d)>.05: r=math.radians(d); m.M=np.array([[math.cos(r),-math.sin(r)],[math.sin(r),math.cos(r)]])@m.M; m.I=np.linalg.inv(m.M)
        return m,p,Hc
def T(n,P,K,caras,lihat=None,nama='kamu',a=0,**k):
    """tokoh untuk shot n; semua frame lokal. lihat = [(frame,(x,y))] arah mata"""
    x=k.pop('extra',{}); lihat and x.__setitem__('lihat',jalur(*gs(n,lihat))); k.setdefault('U',.60); k.setdefault('sem',2); r=k.pop('rebah',None)
    if r: k['rebah']=lambda q:r(q-O[n])
    for h in ('frente','tras','meio'):
        if h in k: k[h]=(lambda f:lambda c,s,q:f(c,s,q-O[n]))(k[h])
    return Tokoh(nama,gs(n,P),gs(n,K),gs(n,caras),O[n]+a,O[n]+plano.panjang(n)+6,extra=x,**k)
DUDUK=dict(pes='sentado'); DK=dict(ag=.72,fr=-17,E=(-.40,.80),D=(.40,.80))
def mb(Q,q,P,jl=None,balik=False,U=.56,sombra=.5,**k):
    """kambing; balik = menghadap kiri; jl = meter yang sudah dilangkahi"""
    k['jalan']=None if jl is None else jl/.62
    def f(c): balik and c.scale(-1,1); kambing(c,q/30.,**k)
    return sprite(Q,q,P,U,f,(-1.7,1.7,-3.4,.2),chao=0,sombra=sombra)
def I(q,*K): return float(np.interp(q,[k for k,_ in K],[v for _,v in K]))
def IS(q,*K):      # seperti I, tetapi lembut di tiap ruas
    for (a,x),(b,y) in zip(K,K[1:]):
        if q<=b: return x+(y-x)*halus(q,a,b) if q>a else x
    return K[-1][1]
def W2(Q,q,P,U,fn,box=(-1.5,1.5,-2,.5),**k): k.setdefault('sombra',0); return sprite(Q,q,P,U,fn,box,**k)
def uap_dunia(Q,q,P,U,**k): W2(Q,q,P,U,lambda c:uap(c,0,0,1.,q/30.,**k),(-1.4,1.4,-1.1,1.1),vol=False)
def tanah_terbang(Q,q,P,q0,q1,n=34,seed=1):
    r=random.Random(seed); L=[]
    for j in range(n):
        s=q0+(q1-q0)*j/n; t=(q-s)/30.; vx,vz,k=r.uniform(-1.3,1.5),r.uniform(2.2,3.7),r.uniform(.018,.050)
        if 0<=t<1.1: z=P[2]+vz*t-4.9*t*t; z>0 and L.append((P[0]+vx*t,P[1]+r.uniform(-.2,.2),z,k,t*9+j))
    for x,y,z,k,a in L: W2(Q,q,(x,y,z),1.,lambda c,k=k,a=a:(c.rotate(a*50),isi(c,pol([(-k,-k*.6),(k*.4,-k),(k,.2*k),(.1*k,k)]),'#8A5A34',.010)),(-.1,.1,-.1,.1),vol=False)
def tetesan(c,P,t,n=8,kec=1.6,jatuh=.5): [gota(c,x+.03*math.sin(i*5),y+((t*kec+i*.37)%1)*jatuh,.9) for i,(x,y) in enumerate((P*9)[:n])]
# ================================================================ adegan 1: lubang
def _xlari(k): return -2.45+k*.0515
@uma
def _a01a(): return T(1,[(-20,(_xlari(-20),.9)),(70,(_xlari(70),.9),'lin')],{0:dict(E=(-.16,.86),D=(.16,.90),ag=.16,fr=5,cab=3,v=-.14),14:dict(v=-.20,cab=-5),26:dict(v=-.10,cab=6,inc=3),38:dict(v=-.20,cab=-5)},[(0,'tahan'),(16,'melongo'),(28,'tahan')],[(0,(.9,.1)),(13,(1.1,-.2)),(25,(-1.1,.1)),(37,(1.1,.1))],treme=.5)
def s01a(Q,q):
    k=q-O[1]; x=_xlari(k); pinta(Q,q,[_a01a()]); sg=_a01a(); [gota_dunia(Q,q,(x-.15,.85,1.55),i) for i in range(3)]
    mb(Q,q,(x+.95,.35,.02*abs(math.sin(k*.33))),jl=k*.0515,alis=.02,kunyah=.014*math.sin(k*.5),lirik=(.3,.1))
def gota_dunia(Q,q,P,i,arah=-1): t=((q+i*9)%26)/26.; W2(Q,q,(P[0]+arah*(.25*t+.08*i),P[1],P[2]+.16*math.sin(3*t)-.5*t*t),.6,lambda c:gota(c,0,0,1.5,1-t*.6),(-.2,.2,-.2,.2),vol=False)
@uma
def _a01b(): return T(1,[(0,(.20,1.0))],{50:dict(E=(-.14,.84),D=(.12,.90),ag=.20,inc=-5,cab=-6,pE=(.06,0),pD=(-.06,0)),56:dict(inc=5,ag=.10,cab=5,ramp=4),62:dict(inc=-5,ag=.22,cab=-5,ramp=4),68:dict(inc=5,ag=.10,cab=6,ramp=4),74:dict(inc=-4,ag=.24,cab=-7,ramp=4),80:dict(inc=4,ag=.12,ramp=4)},[(50,'tahan'),(60,'melongo'),(72,'tahan')],[(50,(.9,-.1)),(58,(-1.1,0)),(68,(0,.1))],treme=.9)
def s01b(Q,q): mb(Q,q,(-.62,1.9,0),lirik=(.6,0),kunyah=.014*math.sin(q*.5)); pinta(Q,q,[_a01b()]); [gota_dunia(Q,q,(.20+.34*s,.95,1.56),i,s) for s in (-1,1) for i in range(2)]
def s02a(Q,q):
    k=q-O[2]; kerja=1-halus(k,61,65); d=math.sin(k*.82); mb(Q,q,(-.95,1.6,0),lirik=(.7,0),dongak=6*d*kerja,kunyah=.014*math.sin(k*.5)*(kerja<.5)); z=(.86+.30*d)*kerja+.66*(1-kerja); r=(13*math.cos(k*.82)*kerja+16*(1-kerja))+6*(1-kerja)*math.exp(-(k-64)*.18)*math.cos((k-64)*.9)*(k>63)
    W2(Q,q,(.30,.95,z),.60,lambda c:sekop(c,0,0,r,1.05),(-1.6,1.6,-2.2,.6)); tanah_terbang(Q,q,(.34,.8,.75),0,60,46)
@uma
def _a03a(): return T(3,[(0,(.95,1.3))],{0:dict(E=(-.42,.92),D=(.42,.92),cab=3),14:dict(cab=-4),30:dict(cab=4,ag=-.03)},[(0,'damai'),(20,'nyaman'),(34,'damai')],[(0,(-.5,-.35)),(30,(.5,-.35))])
def daun_lewat(Q,q,n,y=.6): 
    k=q-O[n]
    for i in range(5): t=((k+i*31)%96)/96.; W2(Q,q,(-1.9+4.4*t,y,1.75-.45*t+.10*math.sin(t*11+i)),.5,lambda c,i=i:(c.rotate(k*6+i*60),isi(c,cur([(-.10,0),(0,-.045),(.11,0),(0,.045)],True,.8),('#8CC454','#F4C440')[i%2],.016)),(-.2,.2,-.2,.2),vol=False)
def s03a(Q,q): k=q-O[3]; mb(Q,q,(-.12,2.9,0),lirik=(.4,-.2),kunyah=.014*math.sin(k*.45)); pinta(Q,q,[_a03a()]); daun_lewat(Q,q,3,.3)
@uma
def _a03b(): return T(3,[(0,(.16,.62))],{47:dict(r=180,E=(-.42,.92),D=(.42,.92),cab=4),62:dict(cab=-5,inc=2),78:dict(cab=5,inc=-2)},[(47,'damai')])
def s03b(Q,q): k=q-O[3]; pinta(Q,q,[_a03b()]); mb(Q,q,(-.60,.05,0),U=.50,lirik=(.7,-.3),dongak=6*halus(k,60,68),kunyah=.014*math.sin(k*.45)); daun_lewat(Q,q,3,1.6)
@uma
def _a04p(): return T(4,[(0,(1.08,1.22))],{0:dict(E=(-.42,.92),D=(.42,.92),cab=4,r=-4),24:dict(cab=0,ramp=3)},[(0,'damai'),(20,'beku')],[(0,(.3,-.4)),(22,(-.3,0)),(29,(-1.2,0)),(36,(1.1,0)),(42,(-1.2,0))])
@uma
def _a04t(): return T(4,[(-12,(-3.2,1.85)),(30,(-1.18,1.85),'freio')],{0:dict(E=(-.42,.85),D=(.42,.85)),30:dict(r=6),38:dict(r=26,cab=-6,ramp=5)},[(0,'calmo'),(36,'waspada')],[(0,(.8,0)),(37,(1.2,.05))],nama='tetangga',sem=4)
def s04a(Q,q): pinta(Q,q,[_a04t(),_a04p()])
# ================================================================ adegan 2-3: bilik
def s06a(Q,q):
    k=q-O[6]
    if k<30 and k>=0: [poeira(Q,q,(.86+s*.5,1.5,.1),.5,O[6]+6+8*i,n=5,seed=i) for i,s in enumerate((-1,1,0))]
    b=max(0,math.sin((k-63)*.55))*(63<=k<69); mb(Q,q,(.02+.13*halus(k,56,62)+.05*b,1.02,0),lirik=(.8,-.5) if k<56 else (.7,-.1),dongak=14*(1-halus(k,30,44))-10*b,alis=.34*(1-halus(k,44,54)),jl=(k-56)*.02 if 56<k<62 else None)
    if 66<=k: a=1-halus(k,70,76); W2(Q,q,(.50,1.2,1.02),.5,lambda c:[c.drawPath(cur([(.10+.10*i,-.14-.07*i),(.16+.11*i,0),(.10+.10*i,.14+.07*i)]),S(.035,'#FFFFFF',a)) for i in range(2)],(-.6,.6,-.6,.6),vol=False)
@uma
def _a07a(): return T(7,[(12,(.84,1.95)),(44,(.76,.72),'ease')],{0:dict(E=(-.42,.85),D=(.42,.85)),16:dict(E=(-.58,.52),D=(.52,.20),cab=-6),34:dict(D=(.60,-.18),cab=8,inc=-3,ramp=4),48:dict(cab=4)},[(0,'bangga'),(36,'esperto')],[(0,(0,0)),(34,(.4,-.1))])
def s07a(Q,q):
    k=q-O[7]; k>=10 and pinta(Q,q,[_a07a()]); mb(Q,q,(-.35,.95,0),U=.52,lirik=(.6,-.3),dongak=6)
    if 36<=k: W2(Q,q,(1.06,.68,1.72),.5,lambda c:kilau(c,0,0,.30*math.sin(min(1,(k-36)/12)*math.pi),1.,'#FFF6B0'),(-.5,.5,-.5,.5),vol=False)
@uma
def _a07b():
    K={53:dict(E=(-.42,.80),D=(.42,.80),fr=-4)}
    for i,f in enumerate(range(57,97,6)): s=1 if i%2 else -1; K[f]=dict(inc=s*9,cab=-s*12,E=(-.62,.50-.3*(s>0)),D=(.62,.50-.3*(s<0)),ramp=3,ag=.10*(i%2))
    K[97]=dict(E=(-.80,-.1),D=(.80,-.1),inc=0,cab=8,ramp=4)
    return T(7,[(53,(.66,.66)),(96,(-.12,.42),'lin')],K,[(53,'waspada'),(62,'telan'),(74,'melongo'),(96,'medo'),(108,'jatuh_')],[(53,(0,.6)),(64,(.3,.9)),(80,(-.4,.9)),(96,(-1.1,.1))],rebah=lambda k:-84*halus(k,97,112)**2.2+(5*math.exp(-(k-112)*.25)*math.cos((k-112)*.8) if k>112 else 0))
def s07b(Q,q):
    k=q-O[7]; u=halus(k,90,106); mb(Q,q,(-1.0-.75*u,.75+.95*u,0),lirik=(.5,.1) if k<104 else (.4,.7),jl=u*1.1 if 90<k<106 else None,alis=.30*(k>92),dongak=-14*halus(k,108,114))
    pinta(Q,q,[_a07b()]); [poeira(Q,q,(-.3-.55*i,.25,.03),.34,O[7]+111,n=4,seed=i,cor=('#CDBF94','#E6DCB8','#F6F0D8'),alfa=.55) for i in range(3) if k>=111]
    if k>=112: [W2(Q,q,(-1.25+.28*math.cos(k*.2+i*2.1),.3,.72+.06*math.sin(k*.2+i*2.1)),.4,lambda c:kilau(c,0,0,.16,1.,'#FFE14A'),(-.3,.3,-.3,.3),vol=False) for i in range(3)]
def hape_besar(c,sc):
    q=ret(-.40,-.80,.40,.72,.08); isi(c,q,'#2C2C3A',.05); l=ret(-.345,-.72,.345,.64,.04); c.drawPath(l,F('#F4FAFF')); c.save(); c.clipPath(l,doAntiAlias=True)
    for i in range(-1,7):
        y=-.72+i*.42-(sc%.42)*1.; j=i+int(sc/.42); cr=('#FF7A6A','#FFD24A','#6CD07A','#5AA8E8','#B08AF0')[j%5]; c.drawPath(ret(-.31,y+.03,.31,y+.29,.03),F(cr)); c.drawPath(el(-.15+.1*(j%4),y+.17,.07,.07),F('#FFFFFF',.65)); c.drawPath(ret(-.31,y+.32,-.02+.1*(j%3),y+.35,.01),F('#C8D0DC')); c.drawPath(ret(-.31,y+.37,-.12,y+.39,.01),F('#DDE4EE'))
    c.restore(); c.drawPath(l,S(.022)); c.drawPath(pol([(-.30,-.66),(-.12,-.66),(-.33,-.10),(-.33,-.40)]),F('#FFFFFF',.28))
@uma
def _a08(): return T(8,[(0,(0,1.10))],{0:dict(DK,cab=6)},[(0,'damai')],[(0,(0,.9))],**DUDUK)
def s08a(Q,q):
    k=q-O[8]; pinta(Q,q,[_a08()]); g=k/9.; f=g%1; sc=.42*(int(g)+halus(f,0,.55))*.86; ty=.30-.34*halus(f,.0,.5)+.34*halus(f,.6,1.)
    def fn(c):
        dorong(c,.03,.52,-4,.92); traco(c,[(-.50,.50),(-.62,1.1),(-.8,2.)],[.44,.46,.55],TR); traco(c,[(-.50,.50),(-.62,1.1),(-.8,2.)],[.37,.39,.48],KULIT[1]); [isi(c,cur([(-.52,-.30+i*.19),(-.38,-.36+i*.19),(-.34,-.25+i*.19),(-.50,-.17+i*.19)],True,.8),KULIT[1],.034) for i in range(4)]; hape_besar(c,sc)
        P=[(.64,.95),(.50,.50),(.16,ty)]; traco(c,P,[.36,.27,.20],TR); traco(c,P,[.29,.20,.14],KULIT[1]); dorong(c,.16,ty,-36); c.drawPath(ret(-.045,-.055,.045,.03,.03),F('#FFE0CC')); c.drawPath(ret(-.045,-.055,.045,.03,.03),S(.012,GARIS)); c.restore(); traco(c,[(.64,.95),(.72,1.4),(.85,2.)],[.42,.46,.55],TR); traco(c,[(.64,.95),(.72,1.4),(.85,2.)],[.35,.39,.48],KULIT[1]); c.restore()
    W2(Q,q,(0,.55,1.10),.44,fn,(-1.6,1.6,-1.2,2.6),frente=.0)
def s08b(Q,q):
    k=q-O[8]; d=IS(k,(72,0),(84,.25),(100,.6),(118,1.)); mb(Q,q,(-.30,.55,0),duduk=d,lirik=(.3,.1+.5*d),dongak=-12*d,alis=-.05-.25*d,kedip=.6*halus(k,112,122))
    Q.pinta(lambda c:(dorong(c,285,430,0,200*salta(k-69,.8,.4,.6)),jam_besar(c,(k-69)*.42),c.restore()))
def _z9(k): return I(k,(-5,2.2),(14,1.7),(46,.02),(48,0),(50,.018),(53,0))
@uma
def _a09(): return T(9,[(0,(-.62,1.10))],{0:dict(E=(-.42,.90),D=(.42,.90),r=14,cab=-10),20:dict(cab=-4,E=(-.60,.30)),40:dict(cab=4,E=(-.42,.90)),50:dict(D=(.74,.98),inc=7,fr=14,cab=8,ramp=4),56:dict(D=(.74,.76),ramp=3),60:dict(D=(.74,.98),ramp=3),65:dict(D=(.74,.76),ramp=3)},[(0,'uau'),(46,'bangga'),(58,'esperto')],[(0,(.9,-1.)),(24,(.9,-.4)),(40,(.9,.5)),(56,(.2,0))])
def s09a(Q,q):
    k=q-O[9]; z=_z9(k); a=.20*(1-halus(k,48,60)); W2(Q,q,(0,1.5,0),1.,lambda c:c.drawPath(pol([(-.25,-3.2),(.25,-3.2),(.55,0),(-.55,0)]),F('#FFF6C8',a+.06)),(-1,1,-3.3,.2),vol=False)
    pinta(Q,q,[_a09()]); W2(Q,q,(.0,.94,z+.36),.60,lambda c:pita(c,0,0,1.15,4*math.sin(k*.3)),(-.6,.6,-.5,.6),sombra=0)
    if k>=48: [W2(Q,q,(x,.9,zz),.5,lambda c,i=i:kilau(c,0,0,.26*max(0,math.sin((k-48-i*3)/14*math.pi)) if k<66+i*3 else 0,1.,'#FFFFFF'),(-.5,.5,-.5,.5),vol=False) for i,(x,zz) in enumerate(((-.20,.50),(.24,.62),(.12,.26)))]
@uma
def _a10(): return T(10,[(0,(0,1.10))],{0:dict(DK,cab=-4),12:dict(cab=4,ramp=5),30:dict(cab=0,ag=.70),44:dict(cab=-8,inc=-4,E=(-.60,.30),ramp=5),56:dict(cab=7,inc=4,E=(-.06,.0),D=(.10,.02),ramp=4),68:dict(cab=-5,inc=-3)},[(0,'bangga'),(28,'waspada'),(40,'perih'),(54,'cansado'),(64,'perih')],[(0,(.3,-.1)),(28,(0,.9)),(44,(.4,.3)),(62,(-.4,-.3))],frente=lambda c,s,k:k>42 and lagrimas(c,s,k,42,200),**DUDUK)
def s10a(Q,q):
    k=q-O[10]; pinta(Q,q,[_a10()]); l=halus(k,38,62); W2(Q,q,(-.74,1.28,.655),.60,lambda c:bunga_pot(c,l),(-.9,.9,-1.4,.2)); u=halus(k,14,58)
    if u>0: [W2(Q,q,(x,y,.42),.60,lambda c,i=i,w=w:untai_uap(c,0,0,-(.2+2.3*u*w),q/30.,1.25*(.5+.5*u),.90,i*2.1),(-1,1,-3.2,.3),vol=False) for i,(x,y,w) in enumerate(((-.42,1.3,.85),(.40,1.3,1.),(.22,.62,.34)))]; u>.7 and uap_dunia(Q,q,(.42,1.45,1.95),.50*halus(u,.7,1.)+.01,n=12)
@uma
def _a11(): return T(11,[(0,(.62,1.05))],{0:dict(r=-34,E=(-.72,.72),D=(.42,.9),fr=10,cab=6),8:dict(E=(-.72,.86),ramp=3),13:dict(E=(-.72,.66),ramp=3),18:dict(E=(-.72,.86),ramp=3),23:dict(E=(-.72,.66),ramp=3),28:dict(E=(-.72,.78),ramp=3),42:dict(E=(-.42,.9),fr=2,cab=10,ramp=5),54:dict(E=(-.66,-.42),cab=6)},[(0,'iba'),(40,'triste')],[(0,(-.9,.5)),(44,(-1.1,.2))],frente=lambda c,s,k:lagrimas(c,s,k,30,200))
def s11a(Q,q):
    k=q-O[11]; bw=lambda c:(c.scale(.72,.72),buntalan(c)); pinta(Q,q,[_a11()])
    if k<38: g=(.5+.5*math.sin((k-3)*.63))*halus(k,2,7)*(1-halus(k,30,36)); mb(Q,q,(-.42,.80,0),angkat=halus(k,0,5)*(1-halus(k,30,37))*(.84+.16*g),bawa=bw,lirik=(.6,-.2),alis=-.06)
    else: u=max(0,k-40)*.040; w=-.42-u*.88; mb(Q,q,(w,.80+u*.62,.015*abs(math.sin(k*.3))),balik=True,jl=u,bawa=bw,lirik=(.5,0),alis=-.10)
# ================================================================ adegan 4-7: pipa
XS=3.1
def _ptg(Q,q,fn,box=(-.8,1.8,-1.3,1.1),P=(0,0,0),U=1.): parede(Q,q,P,U,fn,box)
def s12a(Q,q):
    k=q-O[12]; g=.16+.84*halus(k,30,100)**.9; s=halus(k,98,106); ar=halus(k,106,140)
    def f(c):
        c.save(); s<1 and c.translate(0,0); P,lk=potong(c,q/30.,0.,XS+.04,g,0.,ar*.95 if ar<1 else 0,0,septik=True,septik_isi=.18+.34*halus(k,118,148)); e=P[max(3,int(np.searchsorted(panjang_(P),panjang_(P)[-1]*g)))-1]
        if 30<k<102: kilau(c,float(e[0]),float(e[1]),.16+.04*math.sin(k*1.1),1.,'#FFF2A0')
        c.restore()
    _ptg(Q,q,f,(-.8,XS+1.5,-.7,1.6))
    if 100<=k<116: p,z,f_=proj(q,(XS+.02,0,-.67)); Q.estrela(float(p[0]),float(p[1]),230*math.sin((k-99)/17*math.pi),'#FFE9A0',.9)
def s13a(Q,q):
    k=q-O[13]; L=panjang_(pipa(0.,XS+.04))[-1]; u=halus(k,38,90)
    def f(c):
        P,lk=potong(c,q/30.,0.,XS+.04,1.,0.,0,0,septik=True,septik_isi=.52); a=IS(k,(0,0),(14,1.),(30,1.)); t=k/30.; r=math.radians(-200*halus(k,10,34)); w=1-halus(k,36,52)
        if w>.02: uap(c,XS+.62-.34*halus(k,22,42)+.16*math.cos(t*5+r),.72+.05*math.sin(t*6),.62*a*(.35+.65*w)+.01,t,n=12)
        if k>=34: uap_pipa(c,P,lk,max(0.,L*(1-u)-.02),.3+.9*math.sin(math.pi*min(1,u+.02)),t,1.05); u>.02 and [c.drawLine(XS*(1-u)+.55+.2*i,.60+.05*i,XS*(1-u)+.85+.25*i,.60+.05*i,S(.018,'#FFFFFF',.8*(u<.92))) for i in range(3)]
        if k>=88: untai_uap(c,-.17,-.16,-.16-1.3*halus(k,88,96),t,.9)
    _ptg(Q,q,f,(-.9,XS+1.5,-1.6,1.6))
@uma
def _a13(): return T(13,[(0,(0,1.10))],{97:dict(DK,cab=-4,s=.02),108:dict(cab=10,fr=-32,E=(-.8,.0),D=(.8,.0),ramp=3)},[(97,'siul'),(108,'jatuh_'),(118,'perih')],[(97,(.3,-.4)),(106,(0,.9))],frente=lambda c,s,k:k<107 and [nada(c,.36+.16*i+.05*math.sin(k*.4+i),-.20-.24*i-.01*(k-97),.50,1.,'#FFFFFF') for i in range(2)],**DUDUK)
def s13b(Q,q):
    k=q-O[13]; pinta(Q,q,[_a13()]); u=halus(k,105,111)
    if u>0:
        h=1-.62*halus(k,113,123)
        for i in range(6):      # gumpalan naik menutupi muka, lalu menipis
            v=halus(k,104+i,110+i); v>0 and uap_dunia(Q,q,(.20*math.sin(i*2.2+k*.1),.50-.02*i,.45+v*(.25+.24*i)),(.34+.045*i)*h*v+.01,n=10+i,a=.94)
def _uap_tamu(Q,q,x=.86,tambah=0.): k=q; W2(Q,q,(x,1.78,.80+.03*math.sin(k*.16)),.52,lambda c:(uap(c,0,-.05,.92,q/30.,n=15),tas_kerja(c,.44,.46,.62)),(-1.,1.,-1.,1.1),vol=False)
@uma
def _a14(): return T(14,[(0,(-.10,.98))],{0:dict(r=42,E=(-.42,.9),D=(.66,.40),cab=2),11:dict(ag=.10,cab=-8,ramp=3),16:dict(ag=0),22:dict(D=(.66,.40),ramp=3),28:dict(D=(.42,.8),cab=4,r=16),36:dict(D=(.66,.40),r=42,cab=-4),40:dict(ag=.12,cab=-10,inc=-5,ramp=3),49:dict(D=(.42,.7),cab=6)},[(0,'bangga'),(10,'susto'),(24,'sorri'),(30,'lucu'),(40,'susto'),(50,'datar')],[(0,(1.1,0)),(26,(0,0)),(36,(1.1,0)),(50,(0,0))])
def s14a(Q,q): k=q-O[14]; (k>5) and _uap_tamu(Q,q); pinta(Q,q,[_a14()])
def s14b(Q,q): k=q-O[14]; _uap_tamu(Q,q); pinta(Q,q,[_a14()])
@uma
def _a14c(): return T(14,[(0,(.02,1.02))],{55:dict(r=6,E=(-.42,.9),D=(.42,.9),cab=-3),68:dict(cab=4,ag=.06,ramp=2),73:dict(cab=-4,ag=.08,ramp=2),78:dict(cab=5,ag=.10,ramp=2)},[(55,'datar'),(68,'sadar'),(74,'perih')],[(55,(0,0)),(69,(1.2,0))])
def s14c(Q,q):
    k=q-O[14]; pinta(Q,q,[_a14c()])
    for i in range(3):
        t=k-68-5*i
        if 0<=t<7: W2(Q,q,(.72,1.42,1.34),.55,lambda c:[c.drawPath(cur([(s*(.16+.05*t),-.13),(s*(.24+.05*t),0),(s*(.16+.05*t),.13)]),S(.045,'#FFFFFF',1-t/7)) for s in (-1,1)],(-.9,.9,-.5,.5),vol=False)
    W2(Q,q,(.86,1.46,.10),.55,lambda c:[uap(c,-.45+.3*i,.0,.34,q/30.+i,n=6) for i in range(4)],(-1.,1.,-.5,.5),vol=False)
@uma
def _a15(): return T(15,[(0,(1.10,.55))],{0:dict(r=-22,E=(-.42,.9),D=(.42,.9),cab=-2),30:dict(E=(-.66,.50),ramp=5),44:dict(cab=-8),54:dict(cab=10,inc=4),64:dict(cab=-16,inc=-5),76:dict(cab=12,E=(-.10,.10),ramp=5)},[(0,'foco'),(44,'uau'),(62,'duvida')],[(0,(-1.,.9)),(54,(-1.1,1.)),(66,(-1.,.7))])
def s15a(Q,q):
    k=q-O[15]; b=halus(k,44,74); b=b+.10*math.sin(max(0,k-66)*.55)*math.exp(-max(0,k-66)*.12)*(k>66); pinta(Q,q,[_a15()]); _ptg(Q,q,lambda c:potong(c,q/30.,min(1.,b) if b<1 else 1.,None,1.,0.,0,0) )
    if 44<k<76: _ptg(Q,q,lambda c:[c.drawPath(cur([(.1+s*(.52+.03*i),.0-.02*i),(.1+s*(.58+.03*i),.12),(.1+s*(.52+.03*i),.24+.02*i)]),S(.020,'#FFF2A0',.9*abs(math.sin(k*.5+i)))) for s in (-1,1) for i in range(2)])
@uma
def _a15b(): return T(15,[(0,(.92,.55))],{85:dict(r=-8,E=(-.10,.10),D=(.42,.9),cab=-18,inc=-4),98:dict(cab=18,inc=5),112:dict(cab=-16,inc=-4),124:dict(cab=2,inc=0,E=(-.52,.0),ramp=5)},[(85,'duvida'),(98,'confuso'),(112,'lucu'),(124,'bangga')],[(85,(-1.1,.2)),(98,(-1.,-.2)),(112,(-1.1,.5)),(126,(-.2,0))])
def s15b(Q,q):
    k=q-O[15]; pinta(Q,q,[_a15b()]); u=halus(k,88,118); S0=[(.20,-.42),(.02,-.56),(-.20,-.44),(-.16,-.18),(.06,-.06),(.22,.10),(.16,.34),(-.06,.44),(-.24,.30)]; P=np.array(S0); i=max(2,int(round(u*90))); from_=_mulus(P,90)[:i]
    def f(c): q_=cur([tuple(p) for p in from_[::3]],False,.5); c.drawPath(q_,S(.155)); c.drawPath(q_,S(.105,'#8ADCFF')); c.drawPath(q_,S(.035,'#FFFFFF')); kilau(c,float(from_[-1][0]),float(from_[-1][1]),.20 if u<1 else 0,1.,'#FFF2A0')
    W2(Q,q,(.30,.50,1.30),.68,f,(-.7,.7,-1.,.9),vol=False)
def s16a(Q,q):
    k=q-O[16]; ar=IS(k,(4,0),(40,1.)) if k<46 else 0; air=halus(k,24,46)*(1+.25*math.sin((k-46)*.45)*math.exp(-max(0,k-46)*.07)*(k>46))
    def f(c):
        P,lk=potong(c,q/30.,1.,None,1.,min(1.25,air),ar if k<46 else 0,0)
        if k>=60:   # sorot air yang tertinggal
            a=halus(k,60,74); r=.30+.012*math.sin(k*.2); c.drawPath(el(.01,.07,r*1.08,r*.86),S(.050,TR,a)); c.drawPath(el(.01,.07,r*1.08,r*.86),S(.026,'#FFE14A',a)); [kilau(c,x,y,.055*max(0,math.sin(k*.16+i*2)),a) for i,(x,y) in enumerate(((-.10,.04),(.05,.12),(.13,.02)))]
    _ptg(Q,q,f)
# ================================================================ shot 18-19: pembuat jam, malam
def s18a(Q,q): pass
def s18b(Q,q):
    k=q-O[18]
    def f(c):
        t=salta(k-77,.25,.3,.4); c.rotate(-2.5); q_=ret(-.98,-.92,.98,.80,.02); isi(c,q_,'#F4E2B8',.03,gr((0,0),1.3,['#FBEFCF','#F0DCA8','#C8A468'],[0,.6,1])); [c.drawPath(el(x,y,r*1.3,r),F('#B88A4A',.16)) for x,y,r in ((-.7,.55,.16),(.72,-.68,.12),(.55,.5,.2))]
        u=halus(k,80,116); P=pipa(1.)[:int(6+190*u)]; c.save(); c.translate(-.24,-.16); c.scale(.98,.98); q2=cur([tuple(p) for p in P[::2]],False,.5); c.drawPath(q2,S(.190,'#5A3A24',reta=True)); c.drawPath(q2,S(.160,'#F4E2B8',reta=True)); u>.6 and [c.drawLine(x,.06,x+.05,.04,S(.010,'#5A3A24',.7)) for x in (-.14,-.08,-.02,.04,.1)]; c.restore()
        for x0,y0,x1,y1 in ((-.86,.62,-.86,-.40),(-.90,-.78,.40,-.78)): c.drawLine(x0,y0,x1,y1,S(.010,'#5A3A24',.75)); [c.drawLine(a-.02*(x0==x1)-0,b-.02*(y0==y1),a+.02*(x0==x1),b+.02*(y0==y1),S(.010,'#5A3A24',.75)) for a,b in ((x0,y0),(x1,y1))]
        [(dorong(c,x,y,k*s),c.drawPath(pol([(math.cos(i*math.pi/10)*r*(1 if i%2 else .84),math.sin(i*math.pi/10)*r*(1 if i%2 else .84)) for i in range(20)]),S(.014,'#5A3A24',.8)),c.drawPath(el(0,0,r*.4,r*.4),S(.014,'#5A3A24',.8)),c.restore()) for x,y,r,s in ((.66,-.52,.17,1.4),(.84,-.28,.11,-2.1),(.74,.46,.15,1.2))]
    W2(Q,q,(0,.30,1.22),.66,f,(-1.3,1.3,-1.2,1.2),vol=False); titulo(Q,q,O[18]+84,O[18]+plano.panjang(18)+9,'1775',xy=(540,455),t=230,cor='#FFE9A0')
def s18c(Q,q): k=q-O[18]; titulo(Q,q,O[18]+60,O[18]+168,'1775',xy=(540,455),t=230,cor='#FFE9A0')
def _kaki19(Q,q,y=1.66):
    k=q-O[19]
    def f(c):
        for s,f_ in ((-1,0.),(1,1.6)): a=16*math.sin(k*.17+f_); dorong(c,s*.17,-1.05,a); traco(c,[(0,0),(0,.55)],[.24,.20],TR); traco(c,[(0,0),(0,.55)],[.185,.15],'#4A4C58'); traco(c,[(0,.55),(0,.72)],[.13,.12],TR); traco(c,[(0,.55),(0,.72)],[.085,.075],KULIT[1]); dorong(c,0,.80,0,1.15); pemain._sandal(c,(0,0),1); c.restore(); c.restore()
    W2(Q,q,(.80,y,.04),.60,f,(-.8,.8,-1.3,.2))
def _jam19(Q,q): k=q-O[19]; parede(Q,q,(.02,1.36,.44),.60,lambda c:(c.rotate(-9),jam_besar(c,k*.055,.72)),(-.9,.9,-.9,.9))
def _sarang19(Q,q): k=q-O[19]; d=.02+.05*math.sin(k*.09); parede(Q,q,(.60,1.40,1.27),.60,lambda c:(sarang(c,.95),c.drawLine(.10,.05,.10,.55+d*3,S(.010,'#FFFFFF',.9)),laba(c,.10,.62+d*3,.95,k/30.)),(-.6,.6,-.6,1.1))
def s19a(Q,q): _kaki19(Q,q); _jam19(Q,q); _sarang19(Q,q)
def s19b(Q,q): s19a(Q,q); k=q-O[19]; [W2(Q,q,(1.0+.12*i+.05*math.sin(k*.08+i),1.25,1.35+((k*.008+i*.33)%1)*.5),.34,lambda c,i=i:nada(c,0,0,.7,1-((k*.008+i*.33)%1)),(-.4,.4,-.6,.3),vol=False) for i in range(3)]
# ================================================================ adegan 7-8: siram, tangki
def _mangkuk(Q,q,n,riak=(),tuang=None):
    """bibir mangkuk mengelilingi gambar + air di depan lensa"""
    k=q-O[n]
    def f(c):
        o=skia.Path(); o.addRect(skia.Rect.MakeLTRB(-10,-10,1090,1930)); o.addOval(skia.Rect.MakeLTRB(70,40,1010,1260)); o.setFillType(skia.PathFillType.kEvenOdd); c.drawPath(o,F('#F4F4FA',1,gr((540,650),1250,['#9AAAC8','#D4DCEC','#FFFFFF','#A8BCDC'],[.38,.46,.60,1]))); e=el(540,650,470,610); c.drawPath(e,S(16)); c.drawPath(el(540,650,505,648),S(7,'#B8C4DC',.9)); c.drawPath(cur([(150,1420),(330,1640),(600,1740)]),S(30,'#FFFFFF',.9))
        c.save(); c.clipPath(e,doAntiAlias=True); m=1010+10*math.sin(k*.12); w=pol([(60+i*50,m+9*math.sin(i*.9+k*.21)) for i in range(20)]+[(1010,1300),(60,1300)]); c.drawPath(w,F('#7AD8FF',.50,gl((0,m),(0,1260),['#C8F4FF','#5AC4F4'],None))); c.drawPath(pol([(60+i*50,m+9*math.sin(i*.9+k*.21)) for i in range(20)],False),S(7,'#FFFFFF',.95))
        for q0,x in riak:
            t=k-q0
            if 0<=t<26: [c.drawPath(el(x,1110,(40+13*t)*(1-.28*j),(13+3.6*t)*(1-.28*j)),S(9,'#FFFFFF',max(0,1-t/26))) for j in range(3)]; t<9 and [gota(dorong(c,x+s*9*t,1100-26*t+2.9*t*t,0,120) or c,0,0,.5) or c.restore() for s in (-1,0,1)]
        if tuang and tuang[0]<=k<=tuang[1]:
            a=halus(k,tuang[0],tuang[0]+5); b=halus(k,tuang[1]-6,tuang[1]); x=tuang[2]; y0=915+230*b; y1=915+215*a; c.drawLine(x,y0,x-20,y1,S(70,'#2E8CC8',reta=False)); c.drawLine(x,y0,x-20,y1,S(50,'#8ADCFF')); c.drawLine(x-10,y0,x-28,y1,S(12,'#FFFFFF',.9)); [gota(dorong(c,x-20+70*math.sin(i*2.3),y1-20-50*abs(math.sin(k*.7+i)),0,110) or c,0,0,.5) or c.restore() for i in range(6)]
        c.restore()
    Q.pinta(f)
def _gy(r0,r1,a,b): return lambda c,s,k:gayung(c,s.J['D'][0]-.50,s.J['D'][1]+.16,IS(k,(a,r0),(a+6,r1),(b,r1),(b+6,r0)),.95,k<b-2)
@uma
def _a20(): return T(20,[(0,(0,1.0))],{0:dict(E=(-.42,.9),D=(.66,.10),fr=10,cab=-3),30:dict(D=(.58,.02),cab=3),49:dict(D=(.52,.02),cab=7,inc=4),72:dict(D=(.72,.55),inc=0,cab=-5,fr=18,ramp=6),92:dict(cab=6),104:dict(cab=-6)},[(0,'sorri'),(46,'foco'),(70,'harap')],[(0,(-.3,.5)),(46,(0,.9)),(72,(0,.8)),(88,(-.5,.8)),(100,(.5,.8))],frente=lambda c,s,k:(_gy(0,-62,48,66)(c,s,k),k>74 and tetesan(c,[(.03,.50)],k/30.,1,1.,.5)))
def s20a(Q,q): pinta(Q,q,[_a20()]); _mangkuk(Q,q,20,[(66,520),(78,580),(96,500)],(50,68,490))
@uma
def _a21(): return T(21,[(0,(0,1.0))],{0:dict(E=(-.42,.9),D=(.72,.55),fr=18,cab=-5),54:dict(cab=0,fr=14,ramp=8)},[(0,'harap'),(26,'sorri'),(40,'waspada'),(60,'datar')],[(0,(0,.8)),(24,(.3,.8)),(40,(0,.9)),(64,(0,.15))],frente=lambda c,s,k:tetesan(c,[(.03,.50)],k/30.,1,1.,.5))
def s21a(Q,q): pinta(Q,q,[_a21()]); _mangkuk(Q,q,21,[(57,540),(61,540)])
@uma
def _a22(): return T(22,[(0,(0,1.0))],{0:dict(E=(-.42,.9),D=(.52,.02),fr=14,cab=6),20:dict(D=(.12,.20),E=(-.12,.20),fr=18,cab=-6,ramp=4),30:dict(cab=5,ramp=4),38:dict(cab=-5,ramp=4),48:dict(cab=4,ramp=4),66:dict(cab=0,D=(.14,.34),E=(-.14,.34),ramp=8)},[(0,'foco'),(18,'harap'),(34,'iba'),(54,'harap'),(69,'datar')],[(0,(0,.9)),(22,(0,-.8)),(44,(0,.8)),(71,(0,.1))],frente=lambda c,s,k:k<19 and _gy(0,-62,0,13)(c,s,k))
def s22a(Q,q): pinta(Q,q,[_a22()]); _mangkuk(Q,q,22,[(14,540),(67,540),(71,540)],(1,16,480))
@uma
def _a23(): return T(23,[(0,(1.30,.60))],{0:dict(r=-20,E=(-.66,-.35),D=(.30,-.60),cab=-8),44:dict(E=(-.72,.10),D=(.42,.8),cab=4,ag=.08,ramp=3),54:dict(E=(-.50,.62),ag=0)},[(0,'foco'),(20,'uau'),(46,'bangga')],[(0,(-.9,-.9)),(30,(-1.,-.3)),(46,(-1.,.3)),(58,(0,0))])
def _yt(k): return -1.55*(1-halus(k,10,42)**1.6)+(.03*math.sin((k-42)*.9)*math.exp(-(k-42)*.2) if k>42 else 0)
def s23a(Q,q): k=q-O[23]; pinta(Q,q,[_a23()]); _ptg(Q,q,lambda c:potong(c,q/30.,1.,None,1.,1.,0,.95*halus(k,48,68)+.001,1,min(0,_yt(k))),(-.8,1.8,-3.,1.1))
def s23b(Q,q):
    k=q-O[23]; i=1-halus(k,97,126); ar=halus(k,97,138); air=1. if k<100 else .9
    def f(c):
        P,lk=potong(c,q/30.,1.,None,1.,air,ar if ar<1 else 0,i+.001,1); d=.018*halus(k,88,93)*(1-halus(k,104,112))
        if 96<k<142:   # pusaran di mangkuk
            a=halus(k,97,103); [c.drawPath(cur([(-.44+.06*j,-.38+.05*j+.02*math.sin(k*.7+j)),(-.20,-.33+.06*j+.025*math.cos(k*.9+j)),(.14-.07*j,-.38+.05*j)]),S(.030-.005*j,('#3CB4F0','#8ADCFF','#FFFFFF')[j],a)) for j in range(3)]
        if 84<k<112: tangan_tunjuk(c,.61,-1.075+d-.22*(1-halus(k,82,90))-.25*halus(k,106,112),0,.28)
    _ptg(Q,q,f,(-.9,1.9,-3.6,1.1))
@uma
def _a23c(): return T(23,[(0,(-.66,1.05))],{141:dict(E=(-.58,-.62),D=(.58,-.62),ag=.22,r=8),146:dict(pula=.34,ag=0,cab=-6,ramp=4),152:dict(pula=0,ag=.22,ramp=4),158:dict(pula=.30,ag=0,cab=7,ramp=4),164:dict(pula=0,ag=.2,ramp=4),171:dict(pula=.24,ag=0,cab=-6,ramp=4),178:dict(pula=0,ag=.1,ramp=4)},[(141,'feliz'),(156,'feliz'),(168,'uau')],[(141,(0,-.3))])
def s23c(Q,q): pinta(Q,q,[_a23c()]); confete(Q,q,O[23]+142,(-.3,.9,1.0),80,(2.2,1.2),2.2,3)
def _luber(Q,q,k,a):
    """air meluap dari tangki"""
    def f(c):
        for i in range(9): x=-.27+i*.0675; h=(.36+.10*math.sin(i*1.9+k*.33)+.10*math.sin(i*3.1))*a; c.drawLine(x,0,x,h,S(.085,'#2E8CC8',.9*min(1,a*3)))
        for i in range(9): x=-.27+i*.0675; h=(.36+.10*math.sin(i*1.9+k*.33)+.10*math.sin(i*3.1))*a; c.drawLine(x,0,x,h,S(.062,'#7AD4FF',.95*min(1,a*3))); c.drawLine(x-.012,.02,x-.012,h*.7,S(.012,'#FFFFFF',.85*a))
        a>.3 and tetesan(c,[(-.24,.30),(.02,.36),(.22,.28)],k/30.,9,1.5,.42)
    W2(Q,q,(0,1.50,1.0),1.2,f,(-.5,.5,-.1,.9),vol=False)
def _genang(Q,q,k,h):      # air naik di tepi bawah gambar
    Q.pinta(lambda c:(c.drawPath(pol([(-20+i*60,1930-h+12*math.sin(i*.8+k*.17)) for i in range(20)]+[(1120,1960),(-20,1960)]),F('#48C0F4',.72)),c.drawPath(pol([(-20+i*60,1930-h+12*math.sin(i*.8+k*.17)) for i in range(20)],False),S(9,'#FFFFFF',.9))))
@uma
def _a24(): return T(24,[(0,(-.56,1.12))],{0:dict(E=(-.42,.9),D=(.42,.9),r=10,cab=-4),16:dict(ag=.10,ramp=3,cab=6),21:dict(D=(.86,.30),E=(.30,.42),r=26,fr=14,ag=0,ramp=4),30:dict(D=(.90,.22),cab=-7,ramp=3),38:dict(D=(.86,.38),cab=7,ramp=3),46:dict(D=(.86,.22),E=(.34,.36),cab=-6,ramp=3),54:dict(D=(.90,.38),cab=6,ramp=3),62:dict(D=(.86,.18),cab=-7,ramp=3),70:dict(D=(.90,.34),cab=6,ramp=3),78:dict(D=(.86,.20),cab=-6,ramp=3)},[(0,'bangga'),(16,'susto'),(28,'grita'),(48,'medo'),(64,'grita'),(76,'perih')],[(0,(.2,0)),(16,(1.1,.1)),(50,(1.1,.1)),(74,(1.1,.9))],frente=lambda c,s,k:(44<k<62 and handuk(c,s.J['D'][0]+.02,s.J['D'][1],8*math.sin(k),1.)) or (k>=62 and sandal2(c,s.J['D'][0]+.02,s.J['D'][1],70+10*math.sin(k),1.1)))
def s24a(Q,q): k=q-O[24]; _luber(Q,q,k,halus(k,12,26)); pinta(Q,q,[_a24()]); _genang(Q,q,k,70*halus(k,24,45))
def s24b(Q,q):
    k=q-O[24]; _luber(Q,q,k,1.); pinta(Q,q,[_a24()]); u=halus(k,50,70); x=1.75-.80*u; p=halus(k,70,77); mb(Q,q,(x,.72,0),balik=True,U=.50,jl=(1-u)*1. if k<70 else None,lirik=(.2,.2),dongak=-16*p,bawa=lambda c:(c.scale(.6,.6),buntalan(c)))
    W2(Q,q,(x-.44-.06*p,.66,.52*(1-p)),.42,lambda c:ember2(c,halus(k,76,86)),(-.5,.5,-.8,.15),sombra=.4,chao=0); _genang(Q,q,k,70+60*halus(k,46,86))
@uma
def _a25(): return T(25,[(0,(0,1.0))],{0:dict(E=(-.42,.9),D=(.42,.9),cab=3),20:dict(cab=-5,ag=.05),36:dict(ag=.10,cab=5,E=(-.5,.3),D=(.5,.3),ramp=4),50:dict(cab=-6,E=(-.36,.7),D=(.36,.7),ramp=5),62:dict(cab=4)},[(0,'sadar'),(20,'medo'),(36,'susto'),(54,'perih')],[(0,(.9,.3)),(18,(0,0)),(30,(0,-1.1)),(50,(-.5,.6)),(62,(.5,.6))])
def s25a(Q,q):
    k=q-O[25]; g=halus(k,2,24); Q.pinta(lambda c:c.drawRect(skia.Rect.MakeLTRB(0,0,1080,1920),F('#140C26',1,gr((540,760),1150,['#4A3A6A','#140C26'],[0,1]))),alfa=.88*g)
    u=halus(k,24,62); L=[(.20,-2.6),(.24,-1.7),(.10,-1.0),(-.62,-.38),(-.60,-.10),(.0,.02),(.62,.14),(.60,.40),(.0,.50),(-.64,.62),(-.60,.88),(.0,.98),(.66,1.1),(.62,1.4),(.1,1.5)]; P=_mulus(np.array(L),90); n=max(3,int(90*u)); dpn=[(9,999)]
    def f(c,mana):
        R=P[:n]; d=np.gradient(R[:,0]); seg=[]; i=0
        b=[0,16,34,52,70,90]                     # ruas: turun(belakang), depan, belakang, depan ...
        for j in range(5):
            a_,z_=b[j],min(b[j+1]+1,n)
            if z_-a_>2 and (j%2==1)==mana: kertas_panjang(c,R[a_:z_:2],.24)
    if k>=24: W2(Q,q,(0,1.12,1.22),.60,lambda c:f(c,False),(-1.3,1.3,-3,2.2),vol=False)
    pinta(Q,q,[_a25()])
    if k>=24: W2(Q,q,(0,.86,1.22),.60,lambda c:f(c,True),(-1.3,1.3,-3,2.2),vol=False); [W2(Q,q,(x,.7+.05*i,2.35-((k-26)*.022+i*.23)%1.5),.5,lambda c,i=i:(c.rotate(20*math.sin(k*.13+i)),isi(c,ret(-.16,-.24,.16,.24,.01),'#FFFDF4',.026),[c.drawLine(-.10,-.16+j*.08,.08-.05*(j%2),-.16+j*.08,S(.018,'#9AA0B4')) for j in range(4)]),(-.4,.4,-.4,.4),vol=False) for i,x in enumerate((-.62,.58,-.42,.66)) if k>28+4*i]
ZT=1.15; UT=.62
def _tb(Q,q,f,box=(-1.3,1.3,-1.7,.5)): parede(Q,q,(0,1.78,ZT),UT,f,box)
def s26a(Q,q):
    k=q-O[26]; t=k-49; air=.42; muka=-.05-.74*air-.045; jt=halus(k,36,49)**2; msk=-.9*(1-halus(k,0,12)); yb=(-1.60+msk+(muka+1.60)*jt) if t<0 else muka+.13*math.exp(-t*.10)*math.sin(t*.62)
    dr=14*math.sin((k-56)*.9)*math.exp(-(k-56)*.14)*(k>56)
    def f(c):
        c.save(); tangki_besar(c,q/30.,air,bola=t>=0,ybola=yb,keran=1.,goyang=dr)
        if t<0: dorong(c,.20,yb); isi(c,el(0,0,.130,.125),'#FF8A2A',.032,gr((-.04,-.05),.19,['#FFD08A','#FF8A2A','#C8501A'],[0,.5,1])); c.drawLine(-.125,.01,.125,.01,S(.020,'#B84A18')); c.restore()
        if 0<=t<14: [gota(c,.20+s*(.05+.022*t),muka-.035*t+.0034*t*t-.03*abs(s),.9) for s in (-2,-1,1,2)]
        if k<38: genggam(c,.20,-1.74+msk-.25*halus(k,30,38)+.0,180,.62)
        if k>52: p=halus(k,52,57)+.3*math.sin((k-57)*.9)*math.exp(-(k-57)*.2)*(k>57); tangan_tunjuk(c,.30+.02,yb-.13-.45*(1-p),0,.52)
        c.restore()
    _tb(Q,q,f,(-1.5,2.4,-4.8,.6))
def _air27(k): return IS(k,(0,.16),(104,.86))
def s27a(Q,q): k=q-O[27]; _tb(Q,q,lambda c:tangki_besar(c,q/30.,_air27(k),keran=1.,goyang=3*math.sin(k*.2)))
def s27b(Q,q):
    k=q-O[27]; kr=1-halus(k,92,116); _tb(Q,q,lambda c:tangki_besar(c,q/30.,_air27(k),keran=kr,goyang=3*math.sin(k*.2)*kr))
    if 116<=k: p,z,f_=proj(q,(-.47*UT,1.74,ZT+.74*UT)); Q.estrela(float(p[0]),float(p[1]),170*math.sin(min(1,(k-116)/14)*math.pi),'#FFFFFF',.9)
    u=halus(k,86,134); x=-.25+.75*u; mb(Q,q,(x+.48,.95,0),U=.42,jl=u*.8 if 86<k<134 else None,lirik=(-.6,.1),buang=1 if k<82 else 0,alis=-.05); W2(Q,q,(x-.12,.92,0),.44,lambda c:(ember2(c),c.translate(0,-.58),kain(c,.56,.34,1-halus(k,62,76))),(-1.3,.9,-1.5,.15),sombra=.4,chao=0)
# ================================================================ adegan 9: blup
@uma
def _a28a(): return T(28,[(0,(-.68,1.16))],{0:dict(r=14,E=(-.42,.9),D=(.42,.9),cab=2),44:dict(fr=16,inc=9,cab=12,D=(.34,-.18),ramp=7),64:dict(ag=.06,ramp=3),68:dict(ag=0,ramp=3),80:dict(ag=.07,ramp=3),84:dict(ag=0,ramp=3)},[(0,'sorri'),(34,'duvida'),(62,'uau'),(78,'iba')],[(0,(.9,.5)),(40,(1.,.9)),(84,(1.,.3))])
def _gel(Q,q,k,T_):
    for i,t0 in enumerate(T_):
        t=k-t0
        if 0<=t<17: r=.06+.008*t; W2(Q,q,(.05*math.sin(i*2.),1.0,.46+.016*t),1.,lambda c:(c.drawPath(el(0,0,r,r),F('#DDF8FF',.55)),c.drawPath(el(0,0,r,r),S(.014)),c.drawPath(el(-r*.35,-r*.35,r*.2,r*.16),F('#FFFFFF'))),(-.4,.4,-.4,.4),vol=False)
        if 17<=t<24: W2(Q,q,(.05*math.sin(i*2.),1.0,.74),1.,lambda c:[c.drawLine(math.cos(a)*(.10+.02*(t-17)),math.sin(a)*(.10+.02*(t-17)),math.cos(a)*(.16+.02*(t-17)),math.sin(a)*(.16+.02*(t-17)),S(.018,'#FFFFFF',1-(t-17)/7)) for a in np.arange(0,6.2,.785)],(-.5,.5,-.5,.5),vol=False)
GEL=(52,60,68,74,84,90,112,128,140,154,160)
def s28a(Q,q): k=q-O[28]; pinta(Q,q,[_a28a()]); mb(Q,q,(1.02-.16*halus(k,40,52),1.1,0),balik=True,U=.50,jl=halus(k,40,52)*.3 if 40<k<52 else None,lirik=(.4,.3),dongak=-16*halus(k,46,56),kuping=-20*halus(k,58,64),alis=.1); _gel(Q,q,k,GEL)
@uma
def _a28b(): return T(28,[(0,(-.60,1.10))],{93:dict(r=18,fr=14,inc=8,cab=12,D=(.34,-.18),E=(-.42,.9)),104:dict(cab=4,s=-.02,ramp=4),110:dict(cab=13,ramp=4),118:dict(cab=4,ramp=4),124:dict(D=(.74,.52),cab=10,fr=16,ramp=6),142:dict(D=(.80,.46),cab=5,ramp=4),152:dict(D=(.74,.54),cab=12,ramp=4)},[(93,'iba'),(122,'triste'),(140,'iba')],[(93,(1.,.6)),(126,(1.,.9)),(146,(1.1,.2)),(156,(1.,.9))],frente=lambda c,s,k:k>120 and tisu(c,s.J['D'][0]+.10,s.J['D'][1]+.06,10,.9,k/30.))
def s28b(Q,q): k=q-O[28]; pinta(Q,q,[_a28b()]); mb(Q,q,(.84,1.05,0),balik=True,U=.50,lirik=(.5,.4),dongak=-15+9*math.sin(k*.30)*(98<k<128 or k>146),kuping=-14,alis=-.06); _gel(Q,q,k,GEL)
def s29a(Q,q):
    k=q-O[29]; t=k/30.
    def f(c):
        P,lk=potong(c,q/30.,1.,None,1.,1.,0,0); L=panjang_(P); a=_dS(P); c.save(); c.clipPath(lk,doAntiAlias=True); i0=np.searchsorted(L,a); q_=cur([tuple(p) for p in P[i0::2]],False,.5); c.drawPath(q_,S(BL,'#3CB4F0')); c.drawPath(q_,S(BL*.5,'#7AD4FF',.6)); c.restore()
        c.save(); c.clipPath(lk,doAntiAlias=True)
        for j in range(5):       # kantong udara maju mundur, saling menabrak seperti macet
            d=a+.16+j*.27+.085*math.sin(t*7.5-j*.9)+.02*math.sin(t*19+j); n_=[di(P,d+u*.17) for u in np.linspace(0,1,7)]; n_=[tuple(map(float,p)) for p in n_]; q_=cur(n_,False,.5); c.drawPath(q_,S(.112)); c.drawPath(q_,S(.086,'#EAFBFF')); c.drawPath(cur([(x-.010,y-.022) for x,y in n_[1:5]],False,.5),S(.016,'#FFFFFF'))
        c.restore()
        for j in range(3):     # tanda "!" kecil
            if math.sin(t*7.5-j*1.7)>.72: p=di(P,a+.30+j*.48); x,y=float(p[0]),float(p[1]); ox,oy=((.17,0) if x<.50 else (0,-.17)); letra(c,'!',x+ox,y+oy,.16,'#FFE14A')
    _ptg(Q,q,f)
def _dS(P): L=panjang_(P); return float(L[int(np.argmin(np.hypot(P[:,0]-.460,P[:,1]-.10)))])
def s30a(Q,q):
    k=q-O[30]; v=halus(k,26,60)
    _ptg(Q,q,lambda c:(potong(c,q/30.,1.,None,1.,1.,0,1.,1,ventil=v+.001 if k>24 else 0),24<k<60 and kilau(c,.86,-.10-2.9*v,.20+.04*math.sin(k),1.,'#FFF2A0')),(-.8,1.8,-3.3,1.1))
def s30b(Q,q):
    k=q-O[30]; z=I(k,(60,2.10),(66,2.10),(82,3.),(84,2.95))+.06
    if k>=92: [W2(Q,q,(1.10+.12*math.sin(i*2.1)*(k-92)/10,2.33,z+.05+(k-92)*.032*(.5+.5*i/4)),.5,lambda c,i=i:c.drawCircle(0,0,.14+.012*(k-92),F('#EAF8FF',max(0,.85*(1-(k-92)/24)))),(-.8,.8,-.8,.8),vol=False) for i in range(5)]
    a=halus(k,76,87); b=halus(k,95,112); x=1.10+1.5*(1-a)*1.-2.2*b; zz=z+.06+.75*(1-a)**1.5+1.0*b**1.3; k>=74 and W2(Q,q,(x,2.30,zz),.46,lambda c:((a<1 or b>0) and b==0 and c.scale(-1,1),b>0 and c.scale(-1,1),dorong(c,0,0,10 if 92<k<97 else 0),burung(c,k/30.,0. if a>=1 and b<=0 else 1.),c.restore()),(-.8,.8,-.9,.5))
    k>=94 and W2(Q,q,(x+.3,2.3,z+.5),.4,lambda c:k<112 and [(dorong(c,-.2+.3*i,.02*(k-94)+.1*i,k*9+i*50),isi(c,cur([(-.10,0),(0,-.04),(.10,0),(0,.04)],True,.8),'#7CC4FF',.014),c.restore()) for i in range(2)],(-.6,.9,-.5,.9),vol=False)
# ================================================================ adegan 10: dua tombol
@uma
def _a31(): return T(31,[(0,(-.42,1.02))],{0:dict(E=(-.42,.9),D=(.30,.20),r=8,cab=-3),16:dict(D=(.34,.02),cab=6),34:dict(D=(.34,-.02),cab=-8,inc=-3),46:dict(cab=8)},[(0,'sorri'),(18,'foco'),(34,'lucu')],[(0,(.4,.3)),(16,(.8,.2)),(38,(0,0)),(46,(.9,.9))],frente=lambda c,s,k:gelas(c,s.J['D'][0]+.02,s.J['D'][1]-.10,1.25,.22))
def s31a(Q,q): k=q-O[31]; pinta(Q,q,[_a31()]); mb(Q,q,(.92,.92,0),balik=True,U=.50,lirik=(.3,.5),dongak=-14); W2(Q,q,(.48,.72,.62),.50,lambda c:sempoa(c,0,0,-5,.95,k/30.),(-.8,.8,-.7,.7))
def s31b(Q,q):
    k=q-O[31]; u=halus(k,70,80); sp=(k-70)*.34*u
    def f(c):
        q_=ret(-.46,-.98,.46,-.62,.08); isi(c,q_,'#FFFFFF',.03,grad((-.4,-1),(.4,-.6),'#FFFFFF','#E4E8F2')); isi(c,el(.0,-.80,.07,.07),'#C8D0DC',.018); e=el(0,0,.56,.70); isi(c,e,'#FFFFFF',.034,gr((0,0),.75,['#DDE4F0','#FFFFFF','#E8ECF6'],[.3,.8,1])); i=el(0,.02,.41,.53); isi(c,i,'#8ADCFF',.026,gr((0,.02),.55,['#1E86D0','#3CB4F0','#B4F0FF'],[0,.5,1])); c.save(); c.clipPath(i,doAntiAlias=True)
        for j in range(4):
            P=[(math.cos(a+j*math.pi/2+sp)*r*.80,.02+math.sin(a+j*math.pi/2+sp)*r) for a,r in zip(np.linspace(0,4.2,24),np.linspace(.60,.03,24))]; traco(c,P,np.linspace(.052,.012,len(P)),'#FFFFFF',.14+.8*u,40)
        c.drawPath(el(0,.02,.05+.05*u,.06+.06*u),F('#0E4A80')); c.restore()
        if u>0: [gota(c,math.cos(j*.9+k*.2)*.47,math.sin(j*.9+k*.2)*.60,.8) for j in range(7)]
        a=halus(k,55,64); genggam(c,-.64-.5*(1-a),.52+.25*(1-a),28,.50); gelas(c,-.60-.5*(1-a),.34+.25*(1-a),1.15,.22)
        dorong(c,.62,-.40-.30*(1-a),8,.62); sempoa(c,0,0,0,1.,k/30.*1.6); c.restore(); dorong(c,.80,-.62-.3*(1-a),0); traco(c,[(.35,-.55),(.16,-.18),(.05,.08)],[.15,.13,.12],TR); traco(c,[(.35,-.55),(.16,-.18),(.05,.08)],[.10,.085,.08],'#F1E8DE'); isi(c,pol([(-.02,.06),(.12,.10),(.09,.20),(-.05,.17)]),'#4A3A3E',.022); c.restore()
    _ptg(Q,q,f,(-1.7,1.7,-2.,3.),(0,0,1.52),.98)
def s32a(Q,q):
    k=q-O[32]
    if 44<=k: [(lambda p:Q.estrela(float(p[0]),float(p[1]),r*math.sin(min(1,(k-44-i*2)/9)*math.pi) if k>44+i*2 else 0,'#FFFFFF',1.))(proj(q,(x,.48,1.06))[0]) for i,(x,r) in enumerate(((-.25,190),(.10,260)))]
def s33a(Q,q):
    k=q-O[33]
    for x,a,b,is_,tb in ((-.56,24,40,.62,0),(.40,68,89,.0,1)):
        i=1-(1-is_)*halus(k,a+4,b); ar=halus(k,a+4,b+4)
        def f(c):
            P,lk=potong(c,q/30.,1.,None,1.,1.,ar if (ar<1 and tb) else 0,i+.001,2)
            if ar>0 and ar<1 and not tb: L=panjang_(P); [gota(c,*map(float,di(P,L[-1]*min(1,max(0,ar*1.1-j*.05)))),1.1) for j in range(6)]
            n=7 if tb else 2
            if 0<ar<1: [c.drawPath(cur([(-.42+.04*j,-.36+.03*j+.02*math.sin(k*.8+j)),(-.18,-.30+.03*j),(.10-.04*j,-.36+.03*j)]),S(.018 if tb else .010,('#3CB4F0','#FFFFFF')[j%2],1.)) for j in range(n)]
            p=halus(k,a-8,a)*(1-halus(k,b-6,b)); d=.016*halus(k,a,a+3)*(1-halus(k,b-8,b-6)); p>0 and tangan_tunjuk(c,.645 if tb else .57,-1.07+d-.5*(1-p),0,.34)
        _ptg(Q,q,f,(-.72,.86,-3.9,1.1),(x,0,0),.62)
    p0=proj(q,(.0,0,1.))[0]; Q.pinta(lambda c:(c.drawLine(540,-20,540,1940,S(22)),c.drawLine(540,-20,540,1940,S(10,'#FFFFFF'))))
def s34a(Q,q):
    k=q-O[34]; f=(k/17.)%1; n=int(k/17.); x=-5.6+(n+halus(f,.12,.9)*1.)*1.35; z=.95*math.sin(math.pi*max(0,min(1,(f-.12)/.78)))
    W2(Q,q,(x,11.5,z),1.25,lambda c:kanguru(c,max(0,min(1,(f-.12)/.78))),(-1.5,1.,-2.2,.3),sombra=.4,chao=0); f<.25 and poeira(Q,q,(x,11.5,.1),1.1,O[34]+n*17+1,n=5,seed=n) if n else None
def s34b(Q,q): s34a(Q,q); titulo(Q,q,O[34]+92,O[34]+plano.panjang(34)+9,'1980',xy=(540,455),t=230,cor='#FFE9A0')
def s35a(Q,q):
    k=q-O[35]; x=IS(k,(0,.15),(7,-.22),(14,.15),(20,-.05)); h=.10+.02*math.sin(k*.4)
    if k<21: W2(Q,q,(x+.0,.50,1.07+h),.34,lambda c:tangan_tunjuk(c,0,0,4*math.sin(k*.5),1.),(-1.,3.6,-6.,.3),sombra=.4,chao=1.0)
    else: d=min(abs(k-24),abs(k-32),abs(k-40)); z=.34*halus(d,1,5)+.005; W2(Q,q,(-.03,.48,1.07+z),.62,lambda c:(c.scale(1.,1.),genggam(c,0,-.24,180,.88)),(-1.,1.2,-4.6,.4),sombra=.4,chao=1.0)
    if k in range(24,28) or k in range(32,36) or k in range(40,44):
        a=(k-24)%8; p=proj(q,(-.03,.45,1.05))[0]; Q.pinta(lambda c:[c.drawLine(float(p[0]+math.cos(t)*(250+20*a)),float(p[1]+math.sin(t)*(130+12*a)),float(p[0]+math.cos(t)*(330+26*a)),float(p[1]+math.sin(t)*(180+16*a)),S(16,'#FFFFFF',1-a/4)) for t in (.1,.6,2.5,3.04,-.3,3.5)])
@uma
def _a35(): return T(35,[(0,(0,1.0))],{49:dict(r=52,E=(-.42,.9),D=(.40,.60),cab=8),58:dict(r=0,cab=2,ramp=12),80:dict(cab=-4),94:dict(cab=3)},[(49,'foco'),(70,'sadar'),(90,'kikuk')],[(49,(1.,1.)),(64,(0,0)),(84,(0,0)),(90,(-.9,.1)),(97,(0,0))])
def s35b(Q,q): pinta(Q,q,[_a35()])
# ================================================================ adegan 11: selesai
@uma
def _a36(): return T(36,[(0,(.86,1.16))],{0:dict(E=(-.42,.5),D=(.20,.56),cab=-3),16:dict(D=(.06,.66),cab=5,fr=8),24:dict(D=(.10,.72),cab=6,ramp=3),31:dict(E=(-.66,-.60),D=(.66,-.60),cab=-5,fr=0,ag=-.05,ramp=4),44:dict(cab=5,inc=3)},[(0,'foco'),(28,'feliz'),(40,'uau')],[(0,(0,.8)),(30,(0,-.2))],frente=lambda c,s,k:_gunting(c,s,k))
def _gunting(c,s,k):
    x,y=s.J['D']; a=8+16*abs(math.sin(k*.5))*(k<27); dorong(c,x-.02,y,-100,.95)
    for g in (-1,1): dorong(c,0,0,g*a); isi(c,pol([(-.03,0),(.03,0),(.008,-.42)]),'#D0D8E6',.022); isi(c,el(g*.05,.14,.085,.095),'#E8485A',.026); c.drawPath(el(g*.05,.14,.040,.050),F('#FFF0E0')); c.restore()
    c.restore()
def s36a(Q,q):
    k=q-O[36]; pinta(Q,q,[_a36()]); j=halus(k,27,40)
    def f(c):
        for s in (-1,1):
            P=[(s*1.10,0),(s*.72,.05+.25*j),(s*(.36+.44*j),.06+.62*j),(s*(.0+.92*j),.03+1.05*j)]; c.drawPath(cur(P),S(.150)); c.drawPath(cur(P),S(.100,'#E8323E')); c.drawPath(cur([(x,y-.018) for x,y in P]),S(.022,'#FF9AA0'))
        j<.02 and pita(c,0,.02,1.15)
    W2(Q,q,(.84,.95,.84),.60,f,(-1.4,1.4,-.5,1.5)); mb(Q,q,(-.95,.85,0),lirik=(.6,-.2),alis=-.02,kunyah=.014*math.sin(k*.5)); W2(Q,q,(-.22,.62,0),.48,lambda c:(ember2(c),c.translate(0,-.58),kain(c,.56,.34)),(-.7,.7,-1.,.15),sombra=.4,chao=0); confete(Q,q,O[36]+30,(.84,.9,1.1),90,(2.6,1.4),2.6,5)
def _pegang_hp(c,s,k): x,y=s.J['D']; dorong(c,x-.03,y-.02,-8,.62); isi(c,ret(-.17,-.56,.17,.10,.045),'#2C2C3A',.05); isi(c,ret(-.11,-.44,.11,-.30,.02),'#4CD07A',.02); c.drawPath(ret(-.07,-.46,.07,-.44,.01),F('#4CD07A')); c.restore()
@uma
def _a37():
    K={0:dict(DK,D=(.44,.42),cab=-9)}
    for i,f in enumerate(range(8,108,13)): K[f]=dict(cab=9 if i%2==0 else -9,inc=3 if i%2==0 else -3,ramp=8)
    return T(37,[(0,(0,1.12))],K,[(0,'bangga'),(30,'esperto'),(56,'nyaman')],[(0,(.3,-.2)),(28,(.8,.5)),(50,(0,0))],frente=lambda c,s,k:(headphone(c),_pegang_hp(c,s,k)),**DUDUK)
def s37a(Q,q): k=q-O[37]; pinta(Q,q,[_a37()]); [W2(Q,q,(s*(.44+.16*((k*.013+i*.4)%1)),1.0,1.35+.75*((k*.013+i*.4)%1)),.40,lambda c,i=i:(c.rotate(12*math.sin(k*.15+i)),nada(c,0,0,.85,min(1,3*(1-((k*.013+i*.4)%1))),('#FFFFFF','#FFE14A')[i%2])),(-.5,.5,-.8,.4),vol=False) for i,s in enumerate((-1,1,-1,1))]
def s38a(Q,q):
    k=q-O[38]; x=IS(k,(0,.16),(14,.16),(24,-.22)); z=IS(k,(0,.22),(24,.16),(36,.13),(45,.0),(56,0),(62,.12))
    W2(Q,q,(x,.50,1.068+z-.02*(44<k<58)),.34,lambda c:tangan_tunjuk(c,0,0,3*math.sin(k*.3)*(k<40),1.),(-1.,3.6,-6.,.3),sombra=.4,chao=1.0)
    if 46<=k<56: a=k-46; p=proj(q,(-.22,.45,1.05))[0]; Q.pinta(lambda c:[c.drawLine(float(p[0]+math.cos(t)*(170+14*a)),float(p[1]+math.sin(t)*(110+10*a)),float(p[0]+math.cos(t)*(230+20*a)),float(p[1]+math.sin(t)*(150+14*a)),S(12,'#FFFFFF',1-a/10)) for t in (.2,2.94,3.5,-.36)])
@uma
def _a39():
    K={0:dict(DK,cab=0,D=(.62,.30),r=-4)}
    for i,f in enumerate((4,9,14,19)): K[f]=dict(D=(.62,.40 if i%2==0 else .28),cab=-3 if i%2 else 3,ag=.74 if i%2==0 else .70,ramp=2)
    K[26]=dict(D=(.50,.70),cab=-5,ramp=5); return T(39,[(0,(0,1.12))],K,[(0,'waspada'),(12,'medo'),(26,'sadar'),(34,'datar')],[(0,(1.1,.4)),(22,(-.8,.5)),(32,(0,0))],frente=lambda c,s,k:headphone(c),**DUDUK)
def s39a(Q,q): pinta(Q,q,[_a39()])
def s39b(Q,q):
    k=q-O[39]; t=k-57; y=None if t<0 else min(.014*t+.0042*t*t,.47); h=halus(k,46,57)
    def f(c):
        tangki_besar(c,q/30.,0.,ybola=-.17,keran=0.,goyang=-8,tombol=2)
        if 46<=k<57: gota(c,-.47,-.60+.05*h,1.1*h)
        if t>=0 and y<.47: gota(c,-.47,-.55+y,1.1)
        elif t>=0: u=(k-66); u>=0 and u<14 and [c.drawPath(el(-.47,-.07,.03+.012*u*(1+.4*j),.010+.003*u),S(.010,'#3CB4F0',1-u/14)) for j in range(2)]
        c.drawLine(-.56,-.062,-.38+0*t,-.062,S(.018,'#3CB4F0',.8)) if k>=67 else None
    _tb(Q,q,f)
@uma
def _a40(): return T(40,[(0,(.60,1.74))],{0:dict(r=-10,E=(-.42,.9),D=(.42,.9),cab=-10),30:dict(cab=-4),44:dict(cab=-12)},[(0,'sadar'),(34,'uau')],[(0,(-.6,.2)),(16,(-1.1,.8))])
def s40a(Q,q):
    k=q-O[40]; pinta(Q,q,[_a40()]); tr=halus(k,26,44); mb(Q,q,(-.84,.62,0),lirik=(.4,-.1),dongak=-12*halus(k,18,26)+16*halus(k,28,42),buang=0,alis=-.02,kedip=.0)
    sprite(Q,q,(-1.25,.95,0),.40,buntalan,(-.6,.6,-.95,.1),chao=0); W2(Q,q,(-.02,.50,.43),.48,lambda c:kain(c,.62,.40,tr),(-2.2,1.,-1.6,1.))
    if k>=42: [(lambda p:Q.estrela(float(p[0]),float(p[1]),r*max(0,math.sin((k-42-3*i)/13*math.pi)) if 0<k-42-3*i<13 else 0,'#FFFFFF',1.))(proj(q,(x,.45,z))[0]) for i,(x,z,r) in enumerate(((-.10,.44,210),(.10,.40,150),(.0,.52,120)))]
