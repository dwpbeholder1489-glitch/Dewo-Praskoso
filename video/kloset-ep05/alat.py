# alat.py : benda 2D Eps 5 (sekop, gayung, tangki potongan, uap, kertas, tangan, burung, kanguru, ...). Semua digambar kode.
import math, random, numpy as np, skia
from bonecos import *
import pemain
from pemain import KULIT, GARIS, kambing, buntalan
OR='#F47C20'; OG='#9A3E06'; AIR=('#B4F0FF','#3CB4F0','#1E86D0')
def halus(x,a,b): t=min(max((x-a)/(b-a),0.),1.); return t*t*(3-2*t)
def isi(c,q,cor,w=.03,sh=None): c.drawPath(q,F(cor,1,sh)); w and c.drawPath(q,S(w))
def grad(a,b,*cs): return gl(a,b,list(cs))
def dorong(c,x=0,y=0,r=0,k=1,ky=None): c.save(); c.translate(float(x),float(y)); c.rotate(float(r)); c.scale(float(k),float(ky if ky is not None else k))
# ---------------------------------------------------------------- tangan close-up; ujung jari di (0,0)
def tangan_tunjuk(c,x,y,r=0.,k=1.):
    """lengan datang dari kanan atas, telunjuk menunjuk ke bawah"""
    dorong(c,x,y,r,k); g=('#F8CCA2',KULIT[1],KULIT[2])
    traco(c,[(.34,-.86),(.62,-1.35),(1.1,-2.2)],[.50,.50,.60],TR,1,24); traco(c,[(.34,-.86),(.62,-1.35),(1.1,-2.2)],[.43,.43,.53],KULIT[1],1,24); traco(c,[(.66,-1.42),(.82,-1.68),(2.35,-4.6)],[.62,.68,.98],TR,1,24); traco(c,[(.66,-1.42),(.82,-1.68),(2.35,-4.6)],[.55,.61,.91],OR,1,24)
    q=cur([(-.12,-.62),(.02,-.98),(.36,-1.08),(.62,-.86),(.58,-.56),(.34,-.40),(.06,-.42)],True,.8); isi(c,q,g[1],.045,grad((-.1,-1),(.6,-.4),*g))
    traco(c,[(-.04,-.66),(-.03,-.36),(0,-.10)],[.235,.215,.19],TR,1,24); traco(c,[(-.04,-.66),(-.03,-.36),(0,-.10)],[.175,.155,.13],KULIT[1],1,24); traco(c,[(-.07,-.60),(-.06,-.34),(-.03,-.14)],[.05,.045,.03],KULIT[0],.9,20)
    n=ret(-.040,-.115,.040,-.030,.030); c.drawPath(n,F('#FFE0CC')); c.drawPath(n,S(.012,GARIS))
    for i,(a,b) in enumerate(((.16,-.46),(.33,-.44),(.48,-.54))): e=cur([(a-.085,b-.20),(a+.08,b-.22),(a+.09,b+.02),(a,b+.09),(a-.085,b+.03)],True,.8); isi(c,e,KULIT[1],.034)
    t=cur([(.02,-.74),(.16,-.70),(.30,-.58),(.27,-.48),(.10,-.55),(-.02,-.62)],True,.8); isi(c,t,KULIT[0],.034); c.restore()
def genggam(c,x,y,r=0.,k=1.,baju=True):
    """kepalan tangan close-up, lengan ke bawah"""
    dorong(c,x,y,r,k); traco(c,[(0,.2),(.02,.8),(.1,1.7)],[.42,.44,.54],TR); traco(c,[(0,.2),(.02,.8),(.1,1.7)],[.35,.37,.47],KULIT[1]); baju and (traco(c,[(.04,.95),(.16,3.6)],[.62,.86],TR),traco(c,[(.04,.95),(.16,3.6)],[.55,.79],OR))
    q=cur([(-.27,-.16),(-.02,-.26),(.25,-.18),(.30,.10),(.14,.30),(-.14,.30),(-.30,.10)],True,.8); isi(c,q,KULIT[1],.045,grad((-.2,-.2),(.2,.3),'#F8CCA2',KULIT[1],KULIT[2])); [c.drawPath(cur([(a,-.19),(a+.015,-.06),(a,.05)]),S(.022,GARIS)) for a in (-.13,0,.13)]; c.restore()
# ---------------------------------------------------------------- alat
def sekop(c,x,y,r=0.,k=1.):
    dorong(c,x,y,r,k); traco(c,[(0,-1.75),(0,-.35)],[.095,.095],TR); traco(c,[(0,-1.75),(0,-.35)],[.055,.055],'#B87A44'); q=ret(-.17,-1.92,.17,-1.74,.05); isi(c,q,'#8A5A34',.035); q=cur([(-.20,-.42),(0,-.46),(.20,-.42),(.19,-.12),(0,.14),(-.19,-.12)],True,.7); isi(c,q,'#A8B0C0',.04,grad((-.2,-.4),(.2,.1),'#E4EAF4','#A8B0C0','#727A90')); c.drawLine(0,-.38,0,-.08,S(.025,'#6A7288',.8)); c.restore()
def gayung(c,x,y,r=0.,k=1.,isi_=True):
    dorong(c,x,y,r,k); traco(c,[(.20,-.20),(.52,-.24),(.66,-.20)],[.10,.10,.10],TR); traco(c,[(.20,-.20),(.52,-.24),(.66,-.20)],[.055,.055,.055],'#F4C440'); q=pol([(-.24,-.26),(.24,-.26),(.19,.14),(-.19,.14)]); isi(c,q,'#F4C440',.038,grad((-.2,0),(.2,0),'#FFE48A','#F4C440','#C8902A')); e=el(0,-.26,.24,.060); isi(c,e,'#48C0F4' if isi_ else '#B07A1E',.030); c.restore()
def gelas(c,x,y,k=1.,isi_=0.):
    dorong(c,x,y,0,k); q=pol([(-.10,-.24),(.10,-.24),(.08,.10),(-.08,.10)]); c.drawPath(q,F('#EAFBFF',.75)); isi_ and c.drawPath(pol([(-.085,.10-.30*isi_),(.085,.10-.30*isi_),(.08,.10),(-.08,.10)]),F('#48C0F4')); c.drawPath(q,S(.026)); c.drawLine(-.055,-.16,-.045,.03,S(.022,'#FFFFFF')); c.restore()
def sempoa(c,x,y,r=0.,k=1.,t=0.):
    """kambing menghitung: manik bergeser"""
    dorong(c,x,y,r,k); q=ret(-.46,-.34,.46,.34,.05); isi(c,q,'#B87A44',.045); c.drawPath(ret(-.38,-.26,.38,.26,.02),F('#FFF0D8')); c.drawPath(ret(-.38,-.26,.38,.26,.02),S(.022))
    for i in range(4):
        y_=-.19+i*.126; c.drawLine(-.38,y_,.38,y_,S(.016,'#7A5A3A')); m=3+int(2.5+2.5*math.sin(t*(2.2+i*.7)+i*2))%3
        for j in range(6): a=(-.32+j*.095) if j<m else (.32-(5-j)*.095); isi(c,el(a,y_,.044,.054),('#E8485A','#3E9AD8','#F4C440','#4CB86A')[i],.016)
    c.restore()
def tisu(c,x,y,r=0.,k=1.,t=0.):
    dorong(c,x,y,r,k); w=.03*math.sin(t*5); q=cur([(-.18,-.05),(-.02,-.10),(.18,-.06),(.22+w,.18),(.16+w,.42),(.02+w,.34),(-.14+w,.44),(-.20,.2)],True,.7); isi(c,q,'#FFFFFF',.03,grad((-.2,0),(.2,.4),'#FFFFFF','#F2F6FF','#CBD6EA')); c.drawPath(cur([(-.06,-.02),(-.08+w,.16),(-.04+w,.30)]),S(.014,'#A8B8D0')); c.restore()
def pita(c,x,y,k=1.,r=0.):
    dorong(c,x,y,r,k); [(isi(c,cur([(0,0),(s*.16,-.15),(s*.30,-.10),(s*.28,.08),(s*.12,.07)],True,.8),'#F0404E',.03),isi(c,pol([(0,.02),(s*.05,.02),(s*.17,.30),(s*.10,.27),(s*.05,.32)]),'#C8283A',.024)) for s in (-1,1)]; isi(c,el(0,0,.065,.060),'#FF6A74',.026); c.restore()
def headphone(c,m=0.):
    """digambar di koordinat kepala"""
    c.drawPath(cur([(-.50+m,.02),(-.47+m,-.42),(0+m,-.70),(.47+m,-.42),(.50+m,.02)],False,.9),S(.125)); c.drawPath(cur([(-.50+m,.02),(-.47+m,-.42),(0+m,-.70),(.47+m,-.42),(.50+m,.02)],False,.9),S(.070,'#3E4A6A')); [isi(c,ret(s*.53-.10+m,-.12,s*.53+.10+m,.24,.08),'#E8485A',.036) for s in (-1,1)]
def nada(c,x,y,k=1.,a=1.,cor='#FFFFFF'):
    dorong(c,x,y,0,k)
    for w,cr in ((.085,TR),(.040,cor)): c.drawPath(pol([(-.02,.0),(-.02,-.42),(.24,-.48),(.24,-.06)],False),S(w,cr,a))
    for px,py in ((-.08,.0),(.18,-.06)): c.drawPath(el(px,py,.085,.065),F(cor,a)); c.drawPath(el(px,py,.085,.065),S(.026,TR,a))
    c.restore()
def handuk(c,x,y,r=0.,k=1.): dorong(c,x,y,r,k); q=cur([(-.34,-.14),(0,-.20),(.34,-.12),(.30,.16),(.06,.12),(-.30,.20)],True,.7); isi(c,q,'#F08A5A',.036); c.drawPath(cur([(-.25,-.02),(0,-.06),(.26,0)]),S(.05,'#FFF0D8')); c.restore()
def sandal2(c,x,y,r=0.,k=1.): dorong(c,x,y,r,k); q=cur([(-.10,-.28),(.10,-.28),(.12,.0),(.10,.26),(-.10,.26),(-.11,.0)],True,.8); isi(c,q,'#F0EAD8',.032); c.drawPath(pol([(-.10,.02),(0,-.17),(.10,.02)],False),S(.055)); c.drawPath(pol([(-.10,.02),(0,-.17),(.10,.02)],False),S(.032,'#3E78C8')); c.restore()
def bunga_pot(c,layu=0.):
    """pot + bunga matahari kecil; layu 0..1"""
    q=pol([(-.20,-.34),(.20,-.34),(.15,0),(-.15,0)]); a=-90+105*layu; p=[(0,-.32)]; L=.22
    for i in range(3): r=math.radians(a*(i*.5) -90 +(-a*0)) if 0 else math.radians(-90+layu*(30+55*i)); p.append((p[-1][0]+L*math.cos(r),p[-1][1]+L*math.sin(r)))
    hj='#4E9A38' if layu<.5 else '#8A8A3A'; traco(c,p,[.085,.080,.075,.07],TR); traco(c,p,[.045,.042,.04,.036],hj)
    for s in (-1,1): dorong(c,p[1][0],p[1][1],s*(20+70*layu)); isi(c,cur([(0,0),(s*.12,-.10),(s*.26,-.04),(s*.12,.04)],True,.8),hj,.024); c.restore()
    dorong(c,*p[-1],120*layu,1-.12*layu); cr='#FFC83A' if layu<.5 else '#C8A04A'; [(dorong(c,0,0,i*45),isi(c,el(0,-.155,.055,.085*(1-.35*layu)),cr,.022),c.restore()) for i in range(8)]; isi(c,el(0,0,.095,.095),'#8A5230',.026); c.restore()
    isi(c,q,'#C8603A',.036,grad((-.2,0),(.2,0),'#E88A5A','#C8603A','#8E3E22')); isi(c,ret(-.235,-.41,.235,-.31,.02),'#D87048',.034)
def jam_besar(c,t,r=.52):
    """jam dinding tanpa angka, jarum berputar"""
    isi(c,el(0,0,r,r),'#E8B83E',.05,grad((-r,-r),(r,r),'#FFE9A0','#E8B83E','#9A6A1E')); isi(c,el(0,0,r*.82,r*.82),'#FFFBEF',.026)
    for i in range(12): a=i*math.pi/6; k=.60 if i%3 else .54; c.drawLine(math.sin(a)*r*k,-math.cos(a)*r*k,math.sin(a)*r*.72,-math.cos(a)*r*.72,S(r*(.05 if i%3 else .09)))
    a=t; c.drawLine(0,0,math.sin(a)*r*.60,-math.cos(a)*r*.60,S(r*.085)); c.drawLine(0,0,math.sin(a/12+4.)*r*.38,-math.cos(a/12+4.)*r*.38,S(r*.11)); c.drawPath(el(0,0,r*.08,r*.08),F('#E8322E'))
def sarang(c,k=1.):
    """sarang laba-laba + laba-laba kecil"""
    dorong(c,0,0,0,k); A=[i*math.pi/4+.2 for i in range(8)]
    for a in A: c.drawLine(0,0,math.cos(a)*.42,math.sin(a)*.42,S(.012,'#FFFFFF',.9))
    for r in (.13,.23,.33): c.drawPath(pol([(math.cos(a)*r,math.sin(a)*r) for a in A]),S(.010,'#FFFFFF',.85))
    c.restore()
def laba(c,x,y,k=1.,t=0.):
    dorong(c,x,y,0,k); [c.drawPath(cur([(0,0),(s*.13,-.10+i*.05+.02*math.sin(t*7+i)),(s*.20,.02+i*.06)]),S(.022)) for s in (-1,1) for i in range(4)]; isi(c,el(0,.02,.10,.11),'#5A3A5A',.022); isi(c,el(0,-.10,.07,.065),'#7A5278',.020); [(c.drawPath(el(s*.03,-.11,.026,.028),F('#FFFFFF')),c.drawPath(el(s*.03,-.105,.012,.013),F(TR))) for s in (-1,1)]; c.restore()
def burung(c,t,terbang=1.):
    """burung kecil biru, menghadap kanan"""
    for s in (-1,1): c.drawLine(s*.04,.0,s*.05,.16,S(.026,'#E08A2A'))
    isi(c,cur([(-.24,-.10),(-.48,-.16),(-.50,-.06),(-.24,.0)],True,.7),'#2E78C0',.03); q=cur([(-.26,-.06),(-.16,-.24),(.04,-.30),(.20,-.18),(.18,.0),(.0,.06),(-.18,.04)],True,.9); isi(c,q,'#4AA0E8',.036,grad((0,-.3),(0,.06),'#7CC4FF','#4AA0E8','#F8E8C8')); isi(c,el(.18,-.30,.15,.14),'#5CB0F4',.034); isi(c,pol([(.30,-.33),(.46,-.28),(.30,-.24)]),'#F4B03A',.026); c.drawPath(el(.22,-.33,.040,.045),F('#FFFFFF')); c.drawPath(el(.23,-.33,.022,.026),F(TR))
    w=math.sin(t*26)*terbang; y=-.20-.42*w; isi(c,cur([(-.10,-.20),(-.22,y-.06),(-.36,y),(-.16,-.06),(.04,-.08)],True,.7) if terbang>.05 else cur([(-.16,-.16),(.06,-.18),(.02,.0),(-.26,-.02)],True,.8),'#2E78C0',.03)
def kanguru(c,f):
    """kanguru melompat ke kanan; f = fase 0..1, 0 = mendarat"""
    h=math.sin(math.pi*f); k='#B8713E'; k2='#E8B888'
    traco(c,[(-.25,-.55),(-.70,-.45+.25*h),(-1.15,-.18-.25*h)],[.30,.20,.10],TR); traco(c,[(-.25,-.55),(-.70,-.45+.25*h),(-1.15,-.18-.25*h)],[.23,.14,.05],k)
    a=(-.15+.10*h,-.18); b=(.20-.55*h,-.03+.02*h); traco(c,[(-.12,-.55),(-.28+.05*h,-.32),a,b],[.34,.24,.15,.13],TR); traco(c,[(-.12,-.55),(-.28+.05*h,-.32),a,b],[.27,.17,.09,.075],k)
    q=cur([(-.36,-.62),(-.16,-.92),(.12,-1.22),(.30,-1.20),(.28,-.92),(.12,-.58),(-.14,-.42)],True,.9); isi(c,q,k,.042); isi(c,cur([(.02,-.66),(.20,-1.06),(.27,-.98),(.14,-.64)],True,.8),k2,0)
    traco(c,[(.20,-1.05),(.34,-.90),(.44,-.92)],[.10,.08,.05],TR); traco(c,[(.20,-1.05),(.34,-.90),(.44,-.92)],[.055,.045,.02],k)
    for dx in (.18,.26): isi(c,cur([(dx,-1.44),(dx-.10,-1.72),(dx+.02,-1.74),(dx+.09,-1.48)],True,.8),k,.032)
    isi(c,cur([(.12,-1.36),(.24,-1.50),(.44,-1.42),(.60,-1.28),(.56,-1.18),(.34,-1.16),(.16,-1.20)],True,.9),k,.040); c.drawPath(el(.33,-1.36,.035,.04),F(TR)); c.drawPath(el(.585,-1.26,.035,.03),F(TR))
def kertas_panjang(c,pts,w=.30,t=0.):
    """struk tagihan panjang: garis-garis tanpa tulisan"""
    P=np.array(pts,float); c.drawPath(cur([tuple(p) for p in P]),S(w+.05,reta=True)); c.drawPath(cur([tuple(p) for p in P]),S(w,'#FFFDF4',reta=True)); d=np.gradient(P,axis=0); L=np.hypot(*d.T)
    Q=[]; [Q.extend(P[i]+(P[i+1]-P[i])*u for u in np.linspace(0,1,8)[:-1]) for i in range(len(P)-1)]; Q=np.array(Q); D_=np.gradient(Q,axis=0); D_/=np.linalg.norm(D_,axis=1)[:,None]+1e-9
    s=0
    for i in range(1,len(Q)):
        s+=np.hypot(*(Q[i]-Q[i-1]))
        if s>.095: s=0; n=np.array([-D_[i][1],D_[i][0]]); a=w*.34; b=w*(.05 if i%3 else .30); c.drawLine(*map(float,Q[i]-n*a),*map(float,Q[i]+n*b),S(.022,'#9AA0B4')); i%3==0 or c.drawLine(*map(float,Q[i]+n*w*.20),*map(float,Q[i]+n*w*.36),S(.022,'#E8485A'))
def uap(c,x,y,k=1.,t=0.,n=14,a=1.,lebar=1.,cor=('#D8FF8A','#8ED83A','#4E9A22')):
    """gumpalan uap hijau bulat"""
    r=random.Random(7); B_=[(x+r.uniform(-.42,.42)*lebar*k+.03*k*math.sin(t*2.3+i*1.7),y+r.uniform(-.30,.30)*k+.03*k*math.cos(t*2.+i*2.1),r.uniform(.15,.27)*k) for i in range(n)]
    for px,py,q in B_: c.drawCircle(px,py,q+.035*k,F('#2E6A1E',a))
    for px,py,q in B_: c.drawCircle(px,py,q,F(cor[1],a))
    for px,py,q in B_: c.drawCircle(px-q*.16,py-q*.18,q*.70,F('#A6EA50',.75*a))
    for i,(px,py,q) in enumerate(B_): i%2==0 and c.drawPath(cur([(px-q*.55,py-q*.05),(px-q*.35,py-q*.50),(px+q*.05,py-q*.62)]),S(q*.16,'#F0FFC0',.9*a))
def untai_uap(c,x,y0,y1,t,k=1.,a=1.,fase=0.,amp=.12):
    """uap naik meliuk dari y0 ke y1"""
    n=18; P=[(x+amp*k*math.sin(i*.55-t*3.2+fase)*(.35+i/n),y0+(y1-y0)*i/(n-1)) for i in range(n)]; w=[(.05+.17*math.sin(math.pi*min(1,(i+1.5)/n))**.8)*k for i in range(n)]; traco(c,P,[v+.05*k for v in w],'#2E6A1E',a,40); traco(c,P,w,'#9AE048',a,40); traco(c,[(px-.03*k,py) for px,py in P],[v*.38 for v in w],'#E4FFA8',.85*a,40)
def tas_kerja(c,x,y,k=1.): dorong(c,x,y,0,k); c.drawPath(ret(-.10,-.30,.10,-.14,.05),S(.05)); isi(c,ret(-.28,-.20,.28,.20,.04),'#7A4428',.036); c.drawLine(-.28,-.02,.28,-.02,S(.022)); isi(c,ret(-.05,-.06,.05,.04,.01),'#F4C440',.018); c.restore()
def kain(c,w=.44,h=.34,tarik=0.):
    """kain penutup ember; tarik 0..1 terangkat ke kiri"""
    dorong(c,-1.15*tarik,-.55*math.sin(math.pi*min(tarik*1.1,1))*.9+.30*tarik,-50*tarik); q=cur([(-w*.62,-.03),(-w*.5,-.10),(0,-.13),(w*.5,-.10),(w*.62,-.03),(w*.66,h*.7),(w*.42,h*.60),(w*.20,h*.84),(-.02,h*.62),(-w*.26,h*.86),(-w*.46,h*.62),(-w*.68,h*.74)],True,.6); isi(c,q,'#E8485A',.032,grad((-w*.5,0),(w*.5,h),'#FF7A84','#E8485A','#A8283A')); [c.drawPath(el(px,py,.028,.026),F('#FFE9DC')) for px,py in ((-.18,.05),(.02,.0),(.19,.07),(-.05,.14),(.12,.18),(-.22,.19))]; c.restore()
def ember2(c,air_=1.,cor=('#8AC0F4','#3E8AD8','#245A9A')):
    """ember 2D, alas di (0,0), tinggi .62"""
    q=pol([(-.29,-.60),(.29,-.60),(.21,0),(-.21,0)]); isi(c,q,cor[1],.036,grad((-.3,0),(.3,0),*cor)); c.drawLine(-.265,-.42,.265,-.42,S(.03,cor[2])); isi(c,el(0,-.60,.30,.075),'#48C0F4' if air_>.05 else '#1E4A80',.032); air_>.05 and c.drawPath(el(-.06,-.61,.15,.028),F('#DFF8FF',.9)); c.drawPath(cur([(-.29,-.58),(-.30,-.30),(0,-.16),(.30,-.30),(.29,-.58)],False,.9),S(.022,'#C8CCD4'))
def kilau(c,x,y,r,a=1.,cor='#FFFFFF'):
    if r<=0: return
    c.save(); c.translate(x,y); q=skia.Path(); q.moveTo(0,-r)
    for i in range(1,8): w=i*math.pi/4; d=r if i%2==0 else r*.16; q.lineTo(math.sin(w)*d,-math.cos(w)*d)
    q.close(); c.drawPath(q,F(cor,a)); c.restore()
# ---------------------------------------------------------------- potongan pipa. y ke bawah, lantai = 0, 1 unit = 1 meter
BL=.145; MUKA=-.040
S_=np.array([(-.215,-.16),(-.185,-.06),(-.15,.04),(-.085,.135),(.01,.175),(.105,.135),(.165,.04),(.195,-.05),(.245,-.135),(.335,-.165),(.420,-.125),(.455,-.03),(.460,.10),(.460,.28),(.462,.46),(.50,.60),(.60,.665),(.75,.675),(1.0,.675),(1.5,.675)])
L_=np.array([(-.215,-.16),(-.190,-.10),(-.185,-.04),(-.185,.02),(-.185,.08),(-.185,.14),(-.185,.20),(-.185,.26),(-.185,.32),(-.185,.38),(-.185,.44),(-.185,.50),(-.180,.55),(-.160,.60),(-.120,.64),(-.060,.668),(.06,.675),(.35,.675),(.85,.675),(1.5,.675)])
def _mulus(P,n=260):
    t=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; from scipy.interpolate import CubicSpline as CS
    return CS(t,P)(np.linspace(0,t[-1],n))
_M={}
def pipa(s=1.,jauh=None):
    """s 0 = lurus, 1 = huruf S; jauh = x ujung (sampai septic tank)"""
    k=(round(s,3),jauh)
    if k not in _M:
        P=L_*(1-s)+S_*s; P=_mulus(P)
        if jauh: P=np.r_[P,np.c_[np.linspace(1.52,jauh,160),np.full(160,.675)]]
        _M[k]=P
    return _M[k]
def panjang_(P): return np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
def di(P,d): L=panjang_(P); return np.array([np.interp(d,L,P[:,0]),np.interp(d,L,P[:,1])])
def _kr(c,q,w=.018): c.drawPath(q,F('#FFFFFF',1,gl((-.5,-.5),(.5,.1),['#FFFFFF','#F4F4F8','#C8CCDC'],[0,.55,1]))); c.drawPath(q,S(w))
def _bz(P):
    q=skia.Path(); q.moveTo(*P[0]); [q.cubicTo(*a) if len(a)==6 else q.lineTo(*a) for a in P[1:]]; q.close(); return q
def tangki_kecil(c,t,isi_=1.,tombol=1,y=0.):
    """tangki di belakang kloset (potongan)"""
    c.save(); c.translate(.10,y); _kr(c,ret(.36,-.98,.66,-.50,.04)); _kr(c,ret(.335,-1.035,.685,-.965,.03))
    for x,r in (((.47,.030),(.545,.042)) if tombol==2 else ((.51,.040),)): q=el(x,-1.045,r,.020); c.drawPath(q,F('#C8D0DC')); c.drawPath(q,S(.014))
    tr=ret(.385,-.86,.635,-.525,.03); c.drawPath(tr,F('#EAF8FF')); c.save(); c.clipPath(tr,doAntiAlias=True); m=-.525-.275*isi_; isi_>.02 and (c.drawRect(skia.Rect.MakeLTRB(.3,m,.7,-.4),F('#58C8F4',1,gl((0,-.8),(0,-.5),['#A0E8FF','#4AB8EC'],None))),c.drawLine(.3,m,.7,m,S(.012,'#FFFFFF'))); c.restore(); c.drawPath(tr,S(.014))
    if abs(y)<.02: traco(c,[(.43,-.53),(.40,-.45),(.30,-.43)],[.085,.085,.085],TR); traco(c,[(.43,-.53),(.40,-.45),(.29,-.43)],[.052,.052,.052],'#8ADCF8')
    c.restore()
def potong(c,t,s=1.,jauh=None,tumbuh=1.,air=1.,arus=0.,tangki=1.,tombol=2,ytangki=0.,ventil=0.,septik=False,septik_isi=.4):
    """kloset + pipa terpotong. air = isi lekukan 0..1; arus 0..1 = aliran deras di seluruh pipa; tumbuh = bagian pipa yang sudah jadi; ventil 0..1 = tinggi pipa udara"""
    P=pipa(s,jauh); L=panjang_(P); n=max(3,int(np.searchsorted(L,L[-1]*tumbuh))); jal=cur([tuple(p) for p in P[:n:2]],False,.5)
    if septik:
        q=ret(jauh-.10,.44,jauh+1.25,1.42,.10); c.drawPath(q,S(.10)); c.drawPath(q,F('#A8A2A8',1,gl((jauh,.4),(jauh+1.2,1.4),['#D8D2D4','#A8A2A8','#7A747E'],None))); d=ret(jauh,.54,jauh+1.15,1.32,.06); c.drawPath(d,F('#5A4A58')); c.save(); c.clipPath(d,doAntiAlias=True); m=1.32-.78*septik_isi; c.drawRect(skia.Rect.MakeLTRB(jauh,m+.012*math.sin(t*2),jauh+1.2,1.4),F('#7AA860',1,gl((0,m),(0,1.32),['#A8D080','#5A8A4A'],None))); c.drawLine(jauh,m+.012*math.sin(t*2),jauh+1.2,m+.012*math.sin(t*2),S(.014,'#E4FFC0')); c.restore(); c.drawPath(d,S(.022)); q=ret(jauh+.32,.30,jauh+.82,.45,.03); c.drawPath(q,F('#C8C2C4')); c.drawPath(q,S(.026))
    tangki and tangki_kecil(c,t,tangki if tangki<1 else 1.,tombol,ytangki)
    if ventil>0:   # pipa udara tegak dari lengkung belakang
        h=-.10-2.9*ventil
        for w,cr in ((.150,TR),(.110,'#F6F7FB')): c.drawLine(.86,.60,.86,h,S(w,cr,reta=True))
        c.drawLine(.835,.60,.835,h,S(.020,'#C8D0E0',reta=True)); _kr(c,ret(.775,h-.04,.945,h+.03,.015))
    _kr(c,_bz([(-.30,-.02),(-.26,-.14,-.20,-.22,-.16,-.30),(.50,-.46),(.56,-.30,.585,-.12,.60,-.02),(.615,.0,.60,.0,.58,.0),(-.29,.0)]))
    c.drawPath(jal,S(BL+.100)); c.drawPath(jal,S(BL+.066,'#F6F7FB'))
    _kr(c,_bz([(-.56,-.45),(-.55,-.30,-.42,-.20,-.325,-.12),(-.24,-.04),(-.08,-.04),(-.02,-.14,.10,-.20,.20,-.27),(.30,-.33,.38,-.38,.40,-.45)]))
    dl=_bz([(-.485,-.44),(-.47,-.33,-.36,-.25,-.30,-.17),(-.27,-.12,-.265,-.10,-.255,-.06),(-.115,-.06),(-.10,-.16,.02,-.23,.13,-.30),(.24,-.36,.30,-.39,.32,-.44)])
    c.drawPath(dl,F('#DDE8F2',1,gl((0,-.44),(0,0),['#F8FCFF','#BCCEE2'],None))); c.drawPath(dl,S(.016)); _kr(c,ret(-.60,-.480,.435,-.425,.027)); q=ret(-.58,-.515,.41,-.480,.017); c.drawPath(q,F('#FFFFFF')); c.drawPath(q,S(.016))
    lk=skia.Path(); S(BL,'#FFFFFF').getFillPath(jal,lk); l2=skia.Path(); S(BL+.016,'#FFFFFF').getFillPath(jal,l2); c.save(); k_=skia.Path(); k_.addRect(skia.Rect.MakeLTRB(-2,-.075,9,9)); k_.addRect(skia.Rect.MakeLTRB(.05,-2,9,9)); k_.setFillType(skia.PathFillType.kWinding); c.clipPath(k_,doAntiAlias=True); c.drawPath(l2,F(TR)); c.drawPath(lk,F('#D2DEEA')); c.restore()
    m=.25-(.25-MUKA)*air
    if s>.9 and air>.02: c.save(); c.clipPath(lk,doAntiAlias=True); g=m+.006*math.sin(t*5); c.drawRect(skia.Rect.MakeLTRB(-.5,g,.33,.5),F('#48C0F4',1,gl((0,MUKA),(0,.26),list(AIR),[0,.45,1]))); c.drawLine(-.5,g,.33,g,S(.014,'#FFFFFF')); c.restore()
    if arus>.01:   # air deras: dari mangkuk menyusuri pipa
        d1=L[-1]*min(1,arus*1.25); d0=L[-1]*max(0,arus*1.6-.6); i0,i1=np.searchsorted(L,[d0,d1]); c.save(); c.clipPath(lk,doAntiAlias=True)
        if i1>i0+3: q=cur([tuple(p) for p in P[i0:i1:2]],False,.5); c.drawPath(q,S(BL*.94,'#3CB4F0')); c.drawPath(q,S(BL*.45,'#8ADCFF',.8)); [c.drawPath(el(*map(float,di(P,(d0+(j*.11+t*2.2)%max(d1-d0,.01)))+[.03*math.sin(j*2.),.03*math.cos(j*3.)]),.016,.016),F('#FFFFFF',.9)) for j in range(14)]
        c.restore()
    return P,lk
def uap_pipa(c,P,lk,d,pj=.5,t=0.,k=1.):
    """uap memenuhi pipa, kepala di jarak d (meter dari mangkuk), ekor ke arah hilir"""
    c.save(); c.clipPath(lk,doAntiAlias=True); n=int(26*pj/.5); B_=[]
    for i in range(n): u=i/(n-1); p=di(P,d+u*pj); B_.append((p[0]+.022*math.sin(i*2.1+t*4)*(.4+u),p[1]+.022*math.cos(i*1.7+t*3)*(.4+u),(.062+.012*math.sin(i*2.7))*(1-.45*u)*1.12*k))
    for m,cr,a in ((1.,'#2E6A1E',1.),(.86,'#8ED83A',1.),(.58,'#A6EA50',.8)): [c.drawCircle(float(x),float(y),float(r*m),F(cr,a)) for x,y,r in B_[::-1]]
    c.restore()
# ---------------------------------------------------------------- tangki besar terpotong (close-up). lebar 1.3, dasar y=0
def tangki_besar(c,t,air=.5,bola=True,sudah=1.,ybola=None,keran=1.,goyang=0.,tetes=None,tombol=1):
    """air 0..1; keran 1 = mengalir, 0 = tertutup; bola mengikuti air"""
    _kr(c,ret(-.72,-1.02,.72,.06,.08),.034); _kr(c,ret(-.78,-1.12,.78,-.98,.05),.034)
    for x,r in (((-.10,.055),(.06,.085)) if tombol==2 else ((0,.08),)): q=el(x,-1.135,r,.032); c.drawPath(q,F('#C8D0DC')); c.drawPath(q,S(.022))
    d=ret(-.62,-.90,.62,-.05,.05); c.drawPath(d,F('#EAF8FF',1,gl((0,-.9),(0,0),['#F8FDFF','#C4DCEC'],None))); m=-.05-.74*air; g=m+.008*math.sin(t*4)
    c.save(); c.clipPath(d,doAntiAlias=True)
    if keran>.02: w=.055*keran*(1+.12*math.sin(t*21)); c.drawLine(-.47,-.66,-.47,0,S(w+.03,'#2E8CC8')); c.drawLine(-.47,-.66,-.47,0,S(w,'#8ADCFF'))
    if air>.01:
        pt=[(-.7,g)]+[(-.7+i*.07,g+.010*math.sin(i*1.3+t*5)) for i in range(21)]+[(.8,.1),(-.7,.1)]; q=pol(pt); c.drawPath(q,F('#48C0F4',.92,gl((0,m),(0,0),list(AIR),None))); c.drawPath(pol(pt[1:22],False),S(.020,'#FFFFFF')); [c.drawPath(el(-.45+.17*i+.02*math.sin(t*2+i),-.02-((t*.35+i*.37)%1.)*.70*air,.013,.013),S(.008,'#FFFFFF',.9)) for i in range(7)]
    c.restore(); c.drawPath(d,S(.026))
    # pipa masuk + katup, lengan, pelampung
    traco(c,[(-.47,.20),(-.47,-.02)],[.0,.0],TR) if 0 else None
    c.drawLine(-.95,-.76,-.47,-.76,S(.130)); c.drawLine(-.95,-.76,-.47,-.76,S(.085,'#B8C0D0')); c.drawLine(-.95,-.785,-.50,-.785,S(.020,'#F4F8FF')); isi(c,ret(-.56,-.85,-.38,-.64,.03),'#8E98AC',.030)
    if bola:
        by=(g-.045 if ybola is None else ybola); bx=.20; dorong(c,0,0); P0=(-.40,-.74); by=min(by,-.05-.115); rt=math.degrees(math.atan2(by-.02-P0[1],bx-P0[0])); traco(c,[P0,(-.05,(P0[1]+by)/2-.05),(bx,by-.02)],[.060,.055,.055],TR); traco(c,[P0,(-.05,(P0[1]+by)/2-.05),(bx,by-.02)],[.030,.028,.028],'#D8B050'); dorong(c,bx,by,goyang); isi(c,el(0,0,.130,.125),'#FF8A2A',.032,gr((-.04,-.05),.19,['#FFD08A','#FF8A2A','#C8501A'],[0,.5,1])); c.drawLine(-.125,.01,.125,.01,S(.020,'#B84A18')); c.drawPath(el(-.045,-.055,.030,.020),F('#FFFFFF',.9)); c.restore(); c.restore()
        c.drawPath(el(*P0,.040,.040),F('#F4C440')); c.drawPath(el(*P0,.040,.040),S(.020))
    if tetes is not None: gota(c,-.47,-.56+tetes,1.1)
