# pemain.py : tokoh khusus Eps 5 (di atas mesin LABS, tanpa mengubah mesinnya)
import math, numpy as np, skia
import bonecos as B, elenco
from bonecos import *
KULIT=('#F0BE92','#E0A273','#BC7A52'); GARIS='#8A4E36'
def kaos(c,w,h,t,costas,cor=('#FFA850','#F47C20','#D8600E','#9A3E06')):
    a,b=w; c.drawPath(ret(-b*1.3,-.35,b*1.3,h*1.3),F(cor[1],1,gl((-b,0),(b,0),list(cor),[0,.28,.68,1]))); x=t*.6
    if not costas: q=el(x,-.03,.15,.085); c.drawPath(q,F(KULIT[1])); c.drawPath(q,S(.026,cor[3]))
    for s in (-1,1): c.drawPath(cur([(s*b*.55,.55*h),(s*b*.35,.70*h),(s*b*.50,.90*h)]),S(.016,cor[3],.55))
def _pano(ch,roupa=None,_o=B.pano): return (ch.lengan,ch.celana) if ch.celana else _o(ch,roupa)
import inspect as _in
_t=_in.getsource(B.mao2).replace('#FBF4F2',KULIT[0]).replace('#D9C4D0',KULIT[2]).replace('def mao2','def _MAO').replace('#7A5A68',GARIS); exec(_t,vars(B)); _MAO=B._MAO
def _membro(c,A,B_,k=0.0,w=.060,mao=0.0,cor=TR,joelho=None,raio=None,ab=.4,arco=.42,manga=None):
    Q=B._eixo(A,B_,joelho,k,arco); e=Q[-1]; u=Q[-1]-Q[-3]; u=u/(np.hypot(*u)+1e-9); a=math.degrees(math.atan2(u[1],u[0])); so,ba,lu=tons(manga or '#F47C20'); n=max(3,int(len(Q)*.40)); l=np.array(B.LUZ[0],float); l=l/(np.hypot(*l)+1e-9)
    def tb(P,wd,g,c0,c1):
        q=cur([tuple(p) for p in P],False,.5); c.drawPath(q,S(wd+.036)); c.drawPath(q,S(wd,c0)); c.save(); pt=S(wd*.42,c1,.75); pt.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,wd*.10)); c.drawPath(cur([tuple(p+l*wd*.22) for p in P],False,.5),pt); c.restore()
    tb(Q[1:],w*1.22,0,KULIT[1],KULIT[0]); tb(Q[:n],w*1.95,0,ba,lu); m=Q[n-1]; v=Q[n-1]-Q[n-3]; v=v/(np.hypot(*v)+1e-9); s_=np.array([-v[1],v[0]])*w*.95; c.drawLine(*map(float,m-s_),*map(float,m+s_),S(.020,so))
    if mao: _MAO(c,e+u*mao*.75,a,mao*1.15,ab,1 if math.cos(math.radians(a))>=0 else -1,cor)
def _sandal(c,P,pe,ang=0.,k=1.,cor=None):
    c.save(); c.translate(float(P[0]),float(P[1])); c.scale(k*(1 if pe>=0 else -1)*max(.55,abs(pe)),k); ang and c.rotate(ang)
    q=cur([(-.055,-.10),(.03,-.10),(.07,-.065),(.15,-.045),(.160,-.015),(-.06,-.012),(-.07,-.05)],True,.7); c.drawPath(q,S(.030)); c.drawPath(q,F(KULIT[1])); c.drawPath(ret(-.078,-.018,.178,.014,.014),F('#2C4E8A')); c.drawPath(ret(-.078,-.018,.178,.014,.014),S(.012)); traco(c,[(.035,-.082),(.085,-.058),(.118,-.020)],[.022,.026,.020],'#3E78C8'); c.restore()
def mata(c,x,y,s,f,pup,g,k=1.):
    """mata besar: putih, iris cokelat, kilau, kelopak"""
    o=f; c.save(); c.translate(x,y); c.scale(k,k); rx,ry=.118,.138
    if o in ('feliz','dorme','fecho','cerrado','xis'):
        if o=='feliz': c.drawPath(cur([(-.09,.03),(0,-.055),(.09,.03)],False,.9),S(.036))
        else: c.drawPath(cur([(-.09,-.01),(0,.035),(.09,-.01)],False,.9),S(.036))
        c.restore(); return
    e=el(0,0,rx,ry); c.drawPath(e,F('#FFFFFF')); c.save(); c.clipPath(e,doAntiAlias=True); gx,gy=g[0]*.062,g[1]*.072; r=.068 if o!='anel' else .050+pup*.35
    c.drawPath(el(gx,gy,r,r*1.08),F('#5A3220')); c.drawPath(el(gx,gy,r*.62,r*.68),F('#1E1216')); c.drawPath(el(gx-r*.38,gy-r*.42,r*.30,r*.30),F('#FFFFFF'))
    lid={'lido':.42,'meio':.46,'sono':.70}.get(o,0)
    if lid: y1=-ry+2*ry*lid; c.drawRect(skia.Rect.MakeLTRB(-.2,-.2,.2,y1),F(KULIT[1])); c.drawLine(-.2,y1,.2,y1,S(.026))
    c.restore(); c.drawPath(e,S(.024)); c.restore()
def _rosto(c,p):
    f=p.cara or {}; m,n=p.vira or 0,p.sobe or 0; pp=p.reb or (1,1,0,1); o=f.get('o','ponto'); o=o if isinstance(o,tuple) else (o,o); g=p.lihat(p.q) if p.lihat else f.get('lihat') or f.get('g',(0,0)); y=.040+n; sep=.275*(1-.45*abs(m)); lebar=('anel' in o)
    for s in (-1,1): q=F('#F0705A',.50); q.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,.030)); c.drawPath(el(m*1.05+s*.300,.215+n*.9,.080,.050),q)
    for s,t in ((-1,o[0]),(1,o[1])): mata(c,m+s*sep/2,y,s,t,f.get('pu',.031),g,(1.10 if lebar else 1.)*pp[0]*float(np.clip(1-1.1*s*m,.84,1.06)))
    b=f.get('s',(0,0)); a=b if len(b)==4 else (b[0],b[1],b[0],b[1])
    c.drawPath(cur([(m*1.35-.030,.165+n),(m*1.35+.004,.197+n),(m*1.35+.036,.165+n)],False,.9),S(.024,GARIS))
    boca(c,f.get('b','reta'),m*1.12+f.get('bx',0),.300+n*.75+f.get('by',0)+(.052 if p.bigo else 0),f.get('bk',1.)*pp[1]*1.02,f.get('fala',0),1.)
    return y,sep,m,a,pp
def _alis(c,y,sep,m,a,pp):
    for i,s in enumerate((-1,1)):   # alis tebal
        c.save(); c.translate(m+s*(sep/2+.012),y-.200+a[2*i]*1.0+pp[2]); c.rotate(-s*a[2*i+1]); traco(c,[(s*.105,.018),(s*.03,-.022),(-s*.085,.006)],[.026,.056,.040],'#241A1E'); c.restore()
def _cabeca(c,ch,p,_o=B.cabeca):
    if not ch.kulit: return _o(c,ch,p)
    c.save(); c.translate(0,p.ky or 0); c.rotate(p.ang or 0)
    if p.reb: c.translate(0,.46); c.scale(2-p.reb[3],p.reb[3]); c.translate(0,-.46)
    m=p.vira or 0; circ=contorno(p)
    for s in (-1,1): x=s*.475-m*.35; e=el(x,.055+(p.sobe or 0)*-.5,.075,.100); c.drawPath(e,F(KULIT[1])); c.drawPath(e,S(E*.85)); c.drawPath(el(x+s*.008,.06,.030,.050),F(KULIT[2],.8))
    if p.hatras: chapeu(c,ch,p)
    c.drawPath(circ,F(KULIT[1],1,gr((-.12,-.10),.66,['#F8CCA2',KULIT[1],KULIT[2]],[0,.62,1]))); alis=None
    if p.costas: cabelo(c,ch,p)
    else:
        c.save(); c.clipPath(circ,doAntiAlias=True)
        for s in (-1,1): x=s*(.455)-m*.45; q=pol([(x-s*.03,-.6),(x-s*.045,-.05),(x-s*.01,.10),(x+s*.2,.12),(x+s*.2,-.6)]); c.drawPath(q,F(ch.cab)); c.drawPath(q,S(.020))
        alis=_rosto(c,p); c.restore()
    if ch.bigode and not p.costas: c.save(); c.translate(0,.085); B.bigode(c,ch,p); c.restore()
    if not ch.chapeu:   # rambut hitam pendek dengan jambul
        c.save(); k=m*.5; L=[(-.50,.02),(-.47,-.16),(-.38,-.29),(-.27+k,-.25),(-.17+k,-.35),(-.03+k,-.28),(.07+k,-.37),(.19+k,-.29),(.30+k,-.33),(.44,-.20),(.50,.02),(.535,-.14),(.47,-.33),(.36,-.47),(.28,-.50),(.24,-.60),(.12,-.555),(.03,-.665),(-.06,-.565),(-.19,-.62),(-.24,-.515),(-.40,-.45),(-.50,-.28),(-.53,-.12)]
        q=pol(L); c.drawPath(q,S(E)); c.drawPath(q,F('#2B2228',1,gl((-.3,-.6),(.3,-.1),['#5A4A56','#2E242A','#1C1418'],[0,.5,1]))); [c.drawPath(cur([(x,-.52),(x-.05,-.42),(x-.04,-.33)]),S(.014,'#7A6876',.7)) for x in (-.22,-.02,.20)]; c.restore()
    if not p.costas or ch.chapeu: c.save(); (c.clipRect(skia.Rect.MakeLTRB(-1,-.03,1,1),doAntiAlias=True) if not ch.chapeu else None); c.drawPath(circ,S(E)); c.restore()
    if not p.hatras: chapeu(c,ch,p)
    if alis: _alis(c,*alis)
    c.restore()
B.pano,B.membro,B.sapato,B.cabeca=_pano,_membro,_sandal,_cabeca
B.HAT['jerami']=lambda c,p:redondo(c,p,('#E6C67C','#FBEBB4','#B48C42'),faixa='#8A3A2A',ab=.66,cp=.40,h=.27,curl=.06); B.YH['jerami']=-.395
EL['kamu']=D(cab='#2B2228',cab2='#1C1418',chapeu=None,kulit=1,roupa=kaos,lengan='#F47C20',celana='#4A4C58',w=(.255,.315),h=.94,perna=.11)
EL['tetangga']=D(cab='#8C8690',cab2='#5E5862',chapeu='jerami',kulit=1,roupa=lambda *a:kaos(*a,cor=('#7CC4B0','#3E9A86','#2C7A6A','#174A40')),lengan='#3E9A86',celana='#8A4A56',w=(.275,.365),h=.90,perna=.12,bigode=('#6E6872',1.05,'escova'))

# ------------------------------------------------------------- kambing (asal di tanah, menghadap +x, satuan = U)
BULU=('#FFFFFF','#F3ECE2','#C9B8C4')
def awan(c,x,y,rx,ry,n=13,amp=.10,t=0.,cor=BULU):
    P=[]
    for i in range(n*2): a=math.pi*i/n; k=1+(amp if i%2 else 0)+.012*math.sin(t*3+i); P.append((x+rx*k*math.cos(a),y+ry*k*math.sin(a)))
    q=cur(P,True,.9); c.drawPath(q,F(cor[1],1,gl((x-rx*.4,y-ry),(x+rx*.3,y+ry),list(cor),[0,.55,1]))); c.drawPath(q,S(.045)); return q
def kambing(c,t=0.,dongak=0.,buang=0,lirik=(0,0),mulut='datar',alis=0.,kedip=0.,kunyah=0.,kuping=0.,jalan=None,duduk=0.,angkat=0.,bawa=None):
    """dongak: derajat kepala mendongak; buang=1: kepala menoleh ke belakang (buang muka); jalan: fase langkah; duduk 0..1: badan turun; angkat: kaki depan terangkat; bawa: gambar di punggung"""
    c.save(); c.translate(0,.50*duduk)
    def kaki(x,d):
        if duduk>.02 or jalan is not None or (angkat and x==.30):
            f=0. if jalan is None else math.sin(2*math.pi*(jalan+(.5 if (x>0)!=bool(d) else 0.))); n=0. if jalan is None else max(0,math.cos(2*math.pi*(jalan+(.5 if (x>0)!=bool(d) else 0.)))); h=1-.72*duduk; c.save(); c.translate(x,-.72); c.rotate(-20*f-(78*angkat if x==.30 else 0)); c.scale(1,h*(1-.14*n)); c.translate(-x,.72); _kaki(x,d); c.restore(); return
        _kaki(x,d)
    def _kaki(x,d): traco(c,[(x,-.72),(x+.02,-.36),(x,-.07)],[.19,.135,.125],TR,1,20); traco(c,[(x,-.72),(x+.02,-.36),(x,-.10)],[.145,.090,.082],'#D8CCD0' if d else '#F1E8DE',1,20); q=pol([(x-.065,-.11),(x+.065,-.11),(x+.085,0),(x-.075,0)]); c.drawPath(q,F('#4A3A3E')); c.drawPath(q,S(.026))
    kaki(-.26,1); kaki(.44,1)
    c.save(); c.translate(-.66,-1.08); c.rotate(7*math.sin(t*9)*max(0,math.sin(t*1.7))); c.translate(.66,1.08); e=cur([(-.62,-1.14),(-.84,-1.34),(-.90,-1.20),(-.78,-1.06),(-.62,-.98)],True,.9); c.drawPath(e,F(BULU[1])); c.drawPath(e,S(.042)); c.restore()
    nx=.46; hx_,hy=(.66,-1.78) if not buang else (.50,-1.80)
    traco(c,[(nx-.06,-1.06),(nx+.10,-1.38),(hx_-.06,hy+.10)],[.60,.44,.36],TR,1,24)
    traco(c,[(nx-.06,-1.06),(nx+.10,-1.38),(hx_-.06,hy+.10)],[.52,.355,.28],BULU[1],1,24)
    kaki(-.42,0); kaki(.30,0); awan(c,-.02,-.96,.60,.37,t=t)
    for x,y in ((-.30,-1.02),(-.05,-.86),(.18,-1.04),(.02,-1.12),(-.22,-.80)): c.drawPath(cur([(x-.05,y),(x,y+.035),(x+.05,y)],False,.9),S(.016,'#B8A4B0',.8))
    bawa and (c.save(),c.translate(-.10,-1.28),bawa(c),c.restore())
    c.save(); c.translate(hx_,hy); c.scale(-1 if buang else 1,1); c.rotate(-dongak)
    # tanduk, telinga jauh, kepala bermoncong
    for dx in (.06,-.06): traco(c,[(dx,-.16),(dx-.06,-.34),(dx-.20,-.44)],[.130,.100,.03],TR,1,16); traco(c,[(dx,-.16),(dx-.06,-.34),(dx-.19,-.43)],[.085,.060,.012],'#B8A07E',1,16)
    q=cur([(-.20,-.14),(-.02,-.24),(.18,-.17),(.40,.02),(.47,.13),(.42,.25),(.22,.27),(.02,.22),(-.16,.14),(-.24,.0)],True,.9); c.drawPath(q,F(BULU[1],1,gl((-.1,-.2),(.15,.3),list(BULU),[0,.6,1]))); c.drawPath(q,S(.045))
    c.save(); c.clipPath(q,doAntiAlias=True); z=F('#EFB0A4',.9); z.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,.03)); c.drawPath(el(.46,.13,.12,.12),z); z=F('#F0907E',.35); z.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,.03)); c.drawPath(el(.10,.13,.08,.05),z); c.restore()
    c.drawPath(el(.415,.075,.018,.012),F(TR)); c.drawPath(cur([(.45,.17),(.36,.185+kunyah),(.24,.200 if mulut=='datar' else .15)],False,.9),S(.024))
    j=pol([(.17,.26),(.30,.27),(.20,.47)]); c.drawPath(j,F(BULU[0])); c.drawPath(j,S(.030))
    # mata setengah tertutup, pupil mendatar
    e=el(.10,-.035,.092,.088); c.drawPath(e,F('#FFF6D8')); c.save(); c.clipPath(e,doAntiAlias=True); lx,ly=lirik; c.drawPath(ret(.10+lx*.035-.048,-.02+ly*.06-.022,.10+lx*.035+.048,-.02+ly*.06+.024,.012),F('#2A1C22')); lid=-.035-.088+.176*max(kedip,.46-alis) if max(kedip,.46-alis)>.22 else -.3; c.drawRect(skia.Rect.MakeLTRB(-.1,-.2,.3,lid),F('#E4D6CC')); c.drawLine(-.1,lid,.3,lid,S(.026)); c.restore(); c.drawPath(e,S(.024))
    # telinga cokelat (dekat)
    c.save(); c.translate(-.13,-.06); c.rotate(18+3*math.sin(t*2)+kuping); q=cur([(.03,-.05),(-.16,-.07),(-.33,.02),(-.36,.11),(-.20,.13),(.01,.07)],True,.9); c.drawPath(q,F('#8A5230',1,gl((0,-.1),(0,.12),['#B87848','#8A5230','#5E3420'],None))); c.drawPath(q,S(.038)); c.drawPath(cur([(-.05,.01),(-.18,.02),(-.27,.07)]),S(.030,'#E0A48A',.8)); c.restore()
    c.restore(); c.restore()
def buntalan(c):
    q=cur([(-.34,-.06),(-.38,-.30),(-.18,-.50),(.0,-.54),(.20,-.50),(.38,-.28),(.34,-.05),(.0,.0)],True,.8); c.drawPath(q,F('#D8303E',1,gl((-.3,-.5),(.3,0),['#F4646A','#D8303E','#96182A'],[0,.5,1]))); c.drawPath(q,S(.045))
    for s in (-1,1): k=cur([(0,-.50),(s*.16,-.74),(s*.32,-.72),(s*.24,-.56),(s*.04,-.48)],True,.8); c.drawPath(k,F('#E8485A' if s<0 else '#C0283A')); c.drawPath(k,S(.038))
    c.drawPath(el(0,-.51,.085,.070),F('#F0606C')); c.drawPath(el(0,-.51,.085,.070),S(.032))
    for x,y in ((-.20,-.22),(.02,-.30),(.20,-.18),(-.05,-.10),(-.16,-.38),(.18,-.38)): c.drawPath(el(x,y,.026,.024),F('#FFE9DC',.9))
    c.drawPath(cur([(-.06,-.44),(-.14,-.30),(-.15,-.18)]),S(.018,'#8A1426',.7)); c.drawPath(cur([(.07,-.44),(.14,-.28),(.12,-.14)]),S(.018,'#8A1426',.7))
