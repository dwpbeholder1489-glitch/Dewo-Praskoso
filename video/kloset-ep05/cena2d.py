# cena2d.py : tokoh 2D per adegan Eps 5 Kloset
from ajuda import *
import ator
from ator25 import Ator2 as Ator, parede
import plano, pemain
O=plano.O                            # awal tiap shot di film; kunci gerak di bawah ditulis lokal
def gs(n,K): return {k+O[n]:v for k,v in K.items()} if isinstance(K,dict) else [(k+O[n],*v) for k,*v in K]
from pemain import kambing, buntalan, kaos, KULIT, GARIS, _membro
import pose3
LANGIT=(-.3,-2.5,9.)
for k_,v_ in dict(
    waspada=dict(o='anel',b='linha',s=(-.020,-4),pu=.036), lirik=dict(o='anel',b='o',s=(-.065,-8),pu=.028,bk=.85), telan=dict(o='anel',b='onda',s=(-.030,-16,-.065,-2),pu=.026),
    kikuk=dict(o='anel',b='dentes',s=(-.050,-16),pu=.030,bk=.80), siul=dict(o='anel',b='bico',s=(-.055,-14),pu=.040), siul2=dict(o='anel',b='bico',s=(-.030,-16,-.075,4),pu=.040)).items(): pose3.CARA[k_]=v_
ator.CARA.update(pose3.CARA)
def jalur(*K):
    """arah pandang: [(frame, (x, y))]; mata melompat cepat (3 frame), lalu diam dengan getar halus"""
    def f(q):
        v=np.array(K[0][1],float)
        for a,b in K[1:]:
            k=float(np.clip((q-a)/3.,0,1)); v=v+(np.array(b,float)-v)*k*k*(3-2*k)
        return (float(v[0]+.05*math.sin(q*.31)),float(v[1]+.04*math.sin(q*.23+1)))
    return f
def pegas(q,q0,f=1.5,z=.33):
    """0 -> 1 mulai q0, lewat sedikit lalu kembali"""
    t=(q-q0)/30.
    if t<=0: return 0.
    w=2*math.pi*f; d=w*math.sqrt(1-z*z); return 1-math.exp(-z*w*t)*(math.cos(d*t)+z*w/d*math.sin(d*t))
L_=(-.42,.92); R_=(.42,.92)
@uma
def _pria():   # dipakai di s05a dan s05c
    return Ator('kamu',[(O[5],(1.08,1.22))],gs(5,{
        0:dict(E=L_,D=R_,r=4), 7:dict(ag=.10,cab=-3,ramp=4), 12:dict(ag=-.05,r=-26,cab=7,ramp=5), 18:dict(ag=0), 24:dict(cab=-4,s=-.03,inc=2), 34:dict(cab=3),
        75:dict(r=-22,cab=4,ag=.02), 95:dict(ag=.16,cab=8,ramp=4), 100:dict(ag=-.06,r=6,cab=-12,inc=-3,D=(.60,-.25),ramp=5), 107:dict(ag=0), 118:dict(cab=-6,inc=2,D=(.66,-.45)), 130:dict(cab=-13,inc=-3,D=(.58,-.20)), 143:dict(cab=3,r=-14,ramp=4), 151:dict(cab=-12,r=6,ag=.06,ramp=4), 156:dict(ag=0)}),
        gs(5,[(0,'waspada'),(10,'lirik'),(24,'telan'),(75,'lirik'),(101,'siul2'),(143,'kikuk'),(151,'siul')]),O[5],O[5]+185,U=.60,sem=2,
        extra=dict(lihat=jalur(*gs(5,((0,(.5,.25)),(8,(-1.15,.05)),(75,(-1.15,.05)),(98,(.15,-1.15)),(114,(.55,-1.05)),(128,(-.35,-1.1)),(141,(-1.2,.15)),(149,(.2,-1.15)))))))
@uma
def _ttg():    # dipakai di s05b dan s05c
    return Ator('tetangga',[(O[5],(-1.18,1.85))],gs(5,{
        0:dict(E=L_,D=(.60,-.30),r=6), 39:dict(ag=.12,cab=4,ramp=4), 44:dict(ag=-.05,r=24,cab=-7,D=(.66,-.55),ramp=5), 50:dict(ag=0), 57:dict(D=(.58,.10),cab=5,inc=-2), 65:dict(cab=-3,D=(.50,.45)),
        75:dict(r=20,cab=-3,D=(.50,.45)), 95:dict(ag=.16,cab=-8,ramp=4), 100:dict(ag=-.06,r=-4,cab=12,inc=3,D=(.72,-.95),E=(-.36,.55),ramp=5), 107:dict(ag=0), 121:dict(cab=5,inc=-2,D=(.64,-.85)), 134:dict(cab=13,inc=3,D=(.74,-.98)), 146:dict(cab=9)}),
        gs(5,[(0,'waspada'),(42,'lirik'),(57,'kikuk'),(75,'lirik'),(101,'siul'),(132,'siul2')]),O[5],O[5]+185,U=.60,sem=4,
        extra=dict(lihat=jalur(*gs(5,((0,(-.5,.3)),(40,(1.15,.05)),(75,(1.15,.05)),(98,(-.1,-1.15)),(118,(-.6,-1.05)),(133,(.35,-1.1)),(146,(-.1,-1.15)))))))
def s05a(Q,q): pinta(Q,q,[_pria()])
def s05b(Q,q): pinta(Q,q,[_ttg()])
def s05c(Q,q):
    pinta(Q,q,[_pria(),_ttg()]); k=q-O[5]; up=pegas(k,112); cari=np.interp(k,[124,128,138,142,158,162],[.5,1.1,1.1,-.9,-.9,.6]); x0=np.interp(k,[101,104],[.9,.2])   # kambing terlambat ikut, lalu sungguh-sungguh mencari
    sprite(Q,q,(.0,.0,0),.40,lambda c:kambing(c,q/30.,52*up+5*math.sin((k-130)*.22)*(k>130),lirik=(x0*(1-up)+cari*up,-.7*up),alis=.34*min(up,1),kedip=1. if 107<=k<111 else 0.,kunyah=.014*math.sin(k*.55)*(k<107),kuping=-16*pegas(k,104,2.6,.2)*(1-pegas(k,116,2.,.5))),(-1.2,1.5,-3.2,.15),chao=0)
    sprite(Q,q,(-.60,-.15,0),.42,buntalan,(-.6,.6,-.95,.1),chao=0)
# ---------------------------------------------------------------- shot 17
LBR=.145; Y0=.0
JALUR=np.array([(-.215,-.16),(-.185,-.06),(-.15,.04),(-.085,.135),(.01,.175),(.105,.135),(.165,.04),(.195,-.05),(.245,-.135),(.335,-.165),(.420,-.125),(.455,-.03),(.460,.10),(.460,.28),(.462,.46),(.50,.60),(.60,.665),(.75,.675),(1.0,.675),(1.5,.675)])
def _halus(P,n=260):
    t=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; u=np.linspace(0,t[-1],n); from scipy.interpolate import CubicSpline as CS
    return CS(t,P)(u)
PIPA=_halus(JALUR)
def sepanjang(s): return PIPA[int(np.clip(s,0,1)*(len(PIPA)-1))]
def gelembung(c,P,R,t,cor=('#D8FF8A','#8ED83A','#4E9A22'),garis='#2E6A1E',a=1.):
    """uap hijau bergumpal"""
    for (x,y),r in zip(P,R): c.drawCircle(x,y,r+.010,F(garis,a))
    for (x,y),r in zip(P,R): c.drawCircle(x,y,r,F(cor[1],a))
    for (x,y),r in zip(P,R): c.drawCircle(x-r*.16,y-r*.18,r*.70,F('#A6EA50',a*.75))
    for n_,((x,y),r) in enumerate(zip(P,R)): r>.035 and n_%2==0 and c.drawPath(cur([(x-r*.55,y-r*.05),(x-r*.35,y-r*.50),(x+r*.05,y-r*.62)]),S(r*.20,'#F0FFC0',.9*a))
def penampang(c,t,fase):
    """fase 0..1: uap naik dari bawah, membentur air, memantul"""
    jal=cur([tuple(p) for p in PIPA],False,.5); muka=-.040
    # dudukan keramik & tangki
    def kr(q,w=.018): c.drawPath(q,F('#FFFFFF',1,gl((-.5,-.5),(.5,.1),['#FFFFFF','#F4F4F8','#C8CCDC'],[0,.55,1]))); c.drawPath(q,S(w))
    c.save(); c.translate(.10,0); tk=ret(.36,-.98,.66,-.50,.04); kr(tk); kr(ret(.335,-1.035,.685,-.965,.03))
    for x,r in ((.47,.030),(.545,.042)): q=el(x,-1.045,r,.020); c.drawPath(q,F('#C8D0DC')); c.drawPath(q,S(.014))
    tr=ret(.385,-.86,.635,-.525,.03); c.drawPath(tr,F('#EAF8FF')); c.save(); c.clipPath(tr,doAntiAlias=True); c.drawRect(skia.Rect.MakeLTRB(.3,-.80,.7,-.4),F('#58C8F4',1,gl((0,-.8),(0,-.5),['#A0E8FF','#4AB8EC'],None))); c.drawLine(.3,-.80,.7,-.80,S(.012,'#FFFFFF')); c.restore(); c.drawPath(tr,S(.014))
    traco(c,[(.43,-.53),(.40,-.45),(.30,-.43)],[.085,.085,.085],TR); traco(c,[(.43,-.53),(.40,-.45),(.29,-.43)],[.052,.052,.052],'#8ADCF8'); c.restore()
    def bz(P,tutup=True):
        q=skia.Path(); q.moveTo(*P[0]); [q.cubicTo(*a) if len(a)==6 else q.lineTo(*a) for a in P[1:]]; tutup and q.close(); return q
    kr(bz([(-.30,-.02),(-.26,-.14,-.20,-.22,-.16,-.30),(.50,-.46),(.56,-.30,.585,-.12,.60,-.02),(.615,.0,.60,.0,.58,.0),(-.29,.0)]))
    c.drawPath(jal,S(LBR+.100)); c.drawPath(jal,S(LBR+.066,'#F6F7FB'))
    kr(bz([(-.56,-.45),(-.55,-.30,-.42,-.20,-.325,-.12),(-.24,-.04),(-.08,-.04),(-.02,-.14,.10,-.20,.20,-.27),(.30,-.33,.38,-.38,.40,-.45)]))
    dl=bz([(-.485,-.44),(-.47,-.33,-.36,-.25,-.30,-.17),(-.27,-.12,-.265,-.10,-.255,-.06),(-.115,-.06),(-.10,-.16,.02,-.23,.13,-.30),(.24,-.36,.30,-.39,.32,-.44)])
    c.drawPath(dl,F('#DDE8F2',1,gl((0,-.44),(0,0),['#F8FCFF','#BCCEE2'],None))); c.drawPath(dl,S(.016))
    kr(ret(-.60,-.480,.435,-.425,.027)); q=ret(-.58,-.515,.41,-.480,.017); c.drawPath(q,F('#FFFFFF')); c.drawPath(q,S(.016))
    c.save(); c.clipRect(skia.Rect.MakeLTRB(-2,-.065,2,2),doAntiAlias=True); c.drawPath(jal,S(LBR+.016,TR)); c.restore(); c.save(); c.clipRect(skia.Rect.MakeLTRB(.05,-2,2,2),doAntiAlias=True); c.drawPath(jal,S(LBR+.016,TR)); c.restore();
    c.save(); k_=skia.Path(); k_.addRect(skia.Rect.MakeLTRB(-2,-.075,2,2)); k_.addRect(skia.Rect.MakeLTRB(.05,-2,2,2)); k_.setFillType(skia.PathFillType.kWinding); c.clipPath(k_,doAntiAlias=True); c.drawPath(jal,S(LBR,'#D2DEEA')); c.restore()
    lk=skia.Path(); pt=S(LBR,'#FFFFFF'); pt.getFillPath(jal,lk)
    # air bening di lengkung S
    c.save(); c.clipPath(lk,doAntiAlias=True); gb=.006*math.sin(t*5); w=ret(-.5,muka+gb,.33,.5); c.drawPath(w,F('#48C0F4',1,gl((0,muka),(0,.26),['#B4F0FF','#3CB4F0','#1E86D0'],[0,.45,1]))); c.drawLine(-.5,muka+gb,.33,muka+gb,S(.014,'#FFFFFF')); c.restore()
    return jal,lk,muka
def _s(p): return float(np.argmin(np.hypot(*(PIPA-np.array(p)).T)))/(len(PIPA)-1)
def gambar17(c,t,fase):
    jal,lk,muka=penampang(c,t,fase); sa=_s((.200,-.070)); sb=_s((.460,.46)); r=random.Random(4)
    # fase <=1: naik; 1..2: membentur & gepeng; >2: mundur kesal
    kepala_=sb+(sa-sb)*min(fase,1) if fase<=2 else sa+(sb-sa)*(fase-2)*.75
    c.save(); c.clipPath(lk,doAntiAlias=True); P=[];R=[]
    for i in range(26):
        u=i/25.; s=kepala_+u*(.50 if fase<=2 else .20); p=sepanjang(s); k=(1-.55*u); P.append((p[0]+.022*math.sin(i*2.1+t*4)*(.4+u),p[1]+.022*math.cos(i*1.7+t*3)*(.4+u))); R.append((.062+.012*math.sin(i*2.7))*k*1.12)
    gelembung(c,P[::-1],R[::-1],t)
    if 1<fase<=2: gelembung(c,[(.150,-.085),(.200,-.105),(.262,-.110)],[.036,.046,.046],t)
    c.restore()
    if 1<fase<=2:   # benturan di permukaan air
        c.save(); c.clipPath(lk,doAntiAlias=True); traco(c,[(.10,muka+.010),(.145,muka-.006),(.185,muka+.022),(.225,muka-.006),(.27,muka+.010)],[.012,.016,.016,.016,.012],'#FFFFFF'); c.restore()
        for (x0,y0),(x1,y1) in (((.445,-.285),(.49,-.345)),((.335,-.305),(.335,-.375)),((.215,-.265),(.175,-.325))): c.drawLine(x0,y0,x1,y1,S(.040)); c.drawLine(x0,y0,x1,y1,S(.020,'#FFE14A'))
    # gelembung & kilau air
    c.save(); c.clipPath(lk,doAntiAlias=True)
    for x,y,q in ((-.02,.10,.012),(.06,.19,.016),(.13,.17,.010),(-.07,.02,.009),(.17,.10,.012)): c.drawPath(el(x,y+.008*math.sin(t*3+x*9),q,q),S(.006,'#FFFFFF',.9))
    c.restore(); hl=cur([tuple(p+np.array([-.045,-.01])) for p in PIPA[int(.06*260):int(.14*260):4]],False,.5); c.drawPath(hl,S(.018,'#FFFFFF',.75))
    if fase>2:   # coretan kesal (tanpa wajah)
        x,y=sepanjang(kepala_); x+=.235; y+=.02; q=skia.Path(); q.moveTo(x-.10,y+.07)
        for i in range(62): a=i*.13; q.lineTo(x+.105*math.cos(3.1*a+.4)*(.75+.25*math.sin(a)),y+.080*math.sin(2.3*a)*(.8+.2*math.cos(1.7*a)))
        c.drawPath(q,S(.034,"#F4FFD0")); c.drawPath(q,S(.014,"#2A3A1E"))
def s17a(Q,q):
    fase=float(np.interp((q-O[17])*1.32,[0,24,39,54,79],[0,1,1.5,2,3])); parede(Q,q,(.02,0,0),1.,lambda c:gambar17(c,q/30.,fase),(-.75,1.5,-1.25,1.05))
# ---------------------------------------------------------------- shot 41
def rumput_seikat(c,x,y,k=1.):
    c.save(); c.translate(x,y); c.scale(k,k); r=random.Random(3)
    for i in range(24): a=-math.pi/2+(i/23.-.5)*1.75; l=r.uniform(.42,.66); b=(math.cos(a)*l,math.sin(a)*l+.10*abs(math.cos(a))); m=(math.cos(a)*l*.35,math.sin(a)*l*.62); traco(c,[(0,.14),m,b],[.044,.054,.010],'#2E5A1E',1,12); traco(c,[(0,.14),m,b],[.028,.040,.004],r.choice(('#86DC50','#B0F268','#62BE40','#D4FF90')),1,12)
    q=ret(-.085,.02,.085,.11,.03); c.drawPath(q,F('#E8C070')); c.drawPath(q,S(.022)); c.restore()
def hape(c,x,y,k=1.):
    c.save(); c.translate(x,y); c.rotate(-10); c.scale(k,k); q=ret(-.17,-.56,.17,.10,.045); c.drawPath(q,F('#2C2C3A')); c.drawPath(q,S(.036)); l=ret(-.135,-.50,.135,.04,.02); c.drawPath(l,F('#BDF0FF',1,gl((-.1,-.5),(.1,.05),['#F4FFFF','#8ED8F8','#5AA8E8'],None)))
    for i in range(3):
        for j in range(3): cr=('#FF7A6A','#FFD24A','#6CD07A','#FFFFFF','#B08AF0')[(i*2+j)%5]; c.drawPath(ret(-.105+j*.075,-.42+i*.10,-.055+j*.075,-.365+i*.10,.012),F(cr))
    c.drawPath(pol([(-.10,-.50),(-.03,-.50),(-.135,-.20),(-.135,-.36)]),F('#FFFFFF',.55)); c.restore()
def s41a(Q,q):
    k=q-O[41]; hp=k>=72; maju=float(np.interp(k,[18,27,55,65,75,85],[0,1,1,0,0,1])); maju=maju*maju*(3-2*maju)
    X=.48; U=.62
    def lengan(c):
        x=-.50*maju; T=np.array([x,.02]); _membro(c,(1.6,.34),T,.02,.120,.0,manga='#F47C20')
        (hape if hp else rumput_seikat)(c,T[0]-.13,T[1]-.06,1.45 if hp else 1.55); pemain._MAO(c,(T[0]-.07,T[1]),182,.145,.0,-1)
    if maju>.02: sprite(Q,q,(X+.02,1.46,1.05),U,lengan,(-1.9,.62,-1.3,.6),sombra=0,frente=.0)
    g=(-.80,.80,0); buang=0 if hp else 1
    sprite(Q,q,g,.56,lambda c:kambing(c,q/30.,4 if hp else 10,buang=buang,lirik=(.35,-.25) if hp else (.7,-.3),alis=.10 if hp else -.06),(-1.2,1.5,-3.2,.15),chao=0)
    sprite(Q,q,(-.92,.12,0),.40,buntalan,(-.6,.6,-.95,.1),chao=0)
