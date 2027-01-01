# mundo.py : latar 3D Eps 5 Kloset (halaman belakang rumah, potongan pipa, bilik). Satu fungsi per adegan.
from kit import *
import paisagem as L, natureza as N, joias as JO, verde as VD, plano
from refina import chao4
def rg(s): return np.random.default_rng(s)
def datar(sore=False):
    col=('#4E7A34','#6E9C40','#8EBA50','#B4D468') if not sore else ('#5A8034','#78983A','#98AC44','#C4C458')
    m=chao4('terra',col,1.0,racha=0.,neb=('#CFE8D0' if not sore else '#F0A878',30,400,.6))
    n=50; r=np.linspace(-1,1,n); r=np.sign(r)*np.abs(r)**2.2*500; X,Y=np.meshgrid(r,r); D_=np.hypot(X,Y); Z=np.where(D_>40,np.sin(X*.02)*np.cos(Y*.017)*np.clip((D_-40)/200,0,1)*3,0)
    V=np.c_[X.ravel(),Y.ravel(),Z.ravel()]; I=np.arange(n*n).reshape(n,n); F=np.stack([I[:-1,:-1],I[:-1,1:],I[1:,1:],I[1:,:-1]],-1).reshape(-1,4); malha('chao',V,F,m,V[F.ravel()][:,:2],liso=True)
def rumput(area,n,seed=1,h=(.08,.20),kos=None):
    r=rg(seed); P=np.c_[r.uniform(area[0],area[1],n),r.uniform(area[2],area[3],n),np.zeros(n)]
    if kos: P=P[~kos(P[:,0],P[:,1])]
    return VD.capim(P,r.uniform(*h,len(P)),seed,('#5E8E3E','#7AAA4C','#4A7434','#A8CC60'),(8,14),.010,.03)
def genting(p,lebar,pj,miring,seed=0):
    """atap genting tanah liat: barisan keping lengkung, turun ke arah -y"""
    r=rg(seed); V=[];F=[];C=[]; w,l=.24,.34; nx,ny=int(lebar/w),int(pj/(l*.82)); a=np.linspace(0,math.pi,6); pal=[np.array(lin(c)) for c in ('#C8603A','#B04E30','#D87848','#9A4028','#C86A4A')]
    for j in range(ny):
        for i in range(nx):
            x=(i+.5)*w-lebar/2; s0=j*l*.82; k=len(V); ang=r.normal(0,.015)
            for s,up in ((s0,.02),(s0+l,.055)):
                for t in a: u=x+math.cos(t)*w*.50; h=math.sin(t)*.065+up; V.append((p[0]+u,p[1]-s*math.cos(miring)+h*math.sin(miring)*-1+ang*u*0,p[2]-s*math.sin(miring)+h*math.cos(miring))); C.append(pal[r.integers(5)]*0+pal[(i*7+j*3+int(r.integers(2)))%5])
            for q in range(5): F.append((k+q,k+q+1,k+7+q,k+6+q))
            F.append(tuple(k+6+q for q in range(6)))
    o=malha('genting',V,F,mat('genting_',rug=.75,esp=.2,atrib='cor'),cor=np.array(C)); return o
def rumah(x,y,sore=False):
    d=mat('tembok','#F4E2BC',rug=.9); b=mat('tembok_b','#5E9A8A',rug=.9); k=mtex('kusen','dormente',(1.2,1.2),alt='dormente_alt',rug=.8,tinta='#C89460',cor_mul=1.4); g=mat('gelap','#3A2A34' if not sore else '#FFC860',emi=0 if not sore else 1.1)
    caixa('dinding',(6.4,3.6,2.8),(x,y+1.8,1.4),d); caixa('lis',(6.44,.04,.7),(x,y-.01,.35),b)
    genting((x,y+1.8,4.45),7.4,3.1,.56,3); malha('segitiga',[(x-3.2,y,2.8),(x+3.2,y,2.8),(x+3.2,y+1.8,4.3),(x-3.2,y+1.8,4.3)],[(0,1,2,3)],d); cil('bubungan',.11,7.5,(x,y+1.8,4.50),mat('bubung','#A04A2E',rug=.8),(0,math.pi/2,0))
    caixa('pintu',(.95,.08,2.05),(x-.9,y-.03,1.02),mat('pintu','#3E7AA0',rug=.6)); [caixa('ks',(.10,.12,2.15),(x-.9+s*.52,y-.05,1.07),k) for s in (-1,1)]; caixa('ks',(1.16,.12,.10),(x-.9,y-.05,2.14),k)
    for xx in (1.0,2.35,-2.35):
        caixa('jdl',(.86,.06,1.0),(x+xx,y-.02,1.55),g); [caixa('ks',(.07,.10,1.1),(x+xx+s*.45,y-.05,1.55),k) for s in (-1,0,1)]; [caixa('ks',(.98,.10,.07),(x+xx,y-.05,1.55+s*.52),k) for s in (-1,1)]
    [cil('tiang',.06,2.5,(x+s*2.9,y-1.0,1.25),k) for s in (-1,1)]
    # pot di teras
    for i,px in enumerate((-1.9,.25,1.7)): torno('pot',[(.0,0),(.14,0),(.19,.28),(.21,.30),(.17,.30),(.15,.24)],(x+px,y-.45,0),mat('pot','#B8583A',rug=.8)); VD.capim(np.array([(x+px,y-.45,.24)]),np.array([.45]),i+3,('#4E8A3A','#78B048','#3E7030','#A0CC58'),(26,40),.02,.03)
def daun(p,az,pj,lb,naik,turun,cor):
    n=16; V=[];C=[];F=[]; d=np.array([math.cos(az),math.sin(az),0]); s=np.array([-math.sin(az),math.cos(az),0]); c0=np.array(lin(cor)); r=rg(int(az*100)+7)
    for i in range(n+1):
        t=i/n; m=np.array(p,float)+d*pj*t*(1-.18*t)+np.array([0,0,naik*t-turun*t*t]); w=lb*math.sin(math.pi*min(1,t*.93+.05))**.55*(1 if t<1 else 0); sob=0
        V+=[m-s*(w-sob)+[0,0,-.34*w],m,m+s*(w-sob*.6)+[0,0,-.34*w]]; C+=[c0*(.86+.2*r.random()),c0*1.55+.03,c0*(.95+.2*r.random())]
    for i in range(n): k=i*3; F+=[(k,k+1,k+4,k+3),(k+1,k+2,k+5,k+4)]
    V=np.array(V); o=malha('daun',V,F,VD.mfolha('daun_',.35,.45),cor=np.clip(np.array(C),0,1),liso=True); return VD.vento(o,V,.10,p[2]-.9,.9,2.1,alt=1.4)
def pisang(x,y,s=1.,seed=0,buah=True):
    r=rg(seed); pts=[(x+math.sin(t*2)*.10*s,y,t*2.3*s) for t in np.linspace(0,1,8)]
    for i in range(7): tubo('bt',[pts[i],pts[i+1]],(.17-.011*i)*s,mat('batang'+str(i%2),('#A8B45A','#8E9C4A')[i%2],rug=.6),14)
    T=np.array(pts[-1])
    for i in range(10): daun(T+[0,0,-.05],i*.66+r.uniform(-.15,.15),r.uniform(1.5,2.1)*s,r.uniform(.23,.31)*s,r.uniform(1.0,1.9)*s,r.uniform(1.3,2.3)*s,('#4E9A38','#68B040','#3E8230','#84C04A')[i%4])
    if buah:
        u=T+np.array([.30*s,-.28*s,-.25*s]); tubo('tangkai',[T,T+np.array([.22,-.2,.06])*s,u],.035*s,mat('tgk','#7A8A3A'),10); k=mat('pisang','#F4CC34',rug=.5)
        for j in range(4):
            for i in range(9): a=i*.70+j*.3; q=u+np.array([0,0,-.15*j*s]); tubo('ps',[q,q+np.array([math.cos(a)*.10,math.sin(a)*.10,-.03])*s,q+np.array([math.cos(a)*.15,math.sin(a)*.15,.07])*s],.030*s,k,10)
        torno('jantung',[(0,-.20),(.07,-.10),(.08,.0),(.03,.10),(0,.12)],u+np.array([0,0,-.72*s]),mat('jantung','#8A2A4A',rug=.5)); tubo('tk2',[u,u+np.array([0,0,-.62*s])],.018*s,mat('tgk','#7A8A3A'),8)
def semak(x,y,rx,ry,h,seed=1,n=9000,pal=('#4E8A34','#6CAC44','#3A6E2C','#8CC454')):
    """semak rimbun: gumpalan dalam + daun lepas"""
    r=rg(seed); m=26; a=r.uniform(0,6.28,m); d=r.uniform(0,.55,m)**.6; P=np.c_[x+np.cos(a)*d*rx,y+np.sin(a)*d*ry,r.uniform(0,h*.55,m)]; L.pedras('inti',P,r.uniform(.14,.22,m)*h*.9,seed,2,pal=['#2E5A26','#38682C'],ach=(.7,.9))
    u=r.normal(size=(n,3)); u/=np.linalg.norm(u,axis=1)[:,None]; u[:,2]=np.abs(u[:,2]); k=1+.13*np.sin(u[:,0]*7+seed)*np.cos(u[:,1]*6)+.10*np.sin(u[:,2]*9+seed*2); C0=np.c_[x+u[:,0]*rx*k,y+u[:,1]*ry*k,u[:,2]*h*k]*1.; C0+=r.normal(0,.035,(n,3)); C0[:,2]=np.maximum(C0[:,2],.03)
    t=np.cross(u,r.normal(size=(n,3))); t/=np.linalg.norm(t,axis=1)[:,None]; b=np.cross(u,t); pj=r.uniform(.045,.080,n)[:,None]; A=C0; V=np.stack([A-t*pj,A+b*pj*.5+u*.02,A+t*pj*1.1+u*.03,A-b*pj*.5+u*.02],1).reshape(-1,3); F=np.arange(n)[:,None]*4+np.array([0,1,2,3]); q=np.array([lin(c) for c in pal])[r.integers(0,4,n)]*r.uniform(.75,1.25,(n,1)); malha('daun_semak',V,F,VD.mfolha('daun_s',.45,.55),cor=np.repeat(np.clip(q,0,1),4,0))
def pagar(a,b,h=1.0,seed=0):
    a,b=np.array(a,float),np.array(b,float); n=int(np.linalg.norm(b-a)/.17); r=rg(seed); ms=[mat('bambu'+str(i),c,rug=.5,esp=.35) for i,c in enumerate(('#D8B85C','#C8A24A','#B8C068','#E4CC78'))]; rs=mat('ruas','#8A6A30',rug=.7)
    for i in range(n+1):
        p=a+(b-a)*i/n; hh=h*r.uniform(.90,1.12); rr=r.uniform(.034,.046); cil('bb',rr,hh,(*p,hh/2),ms[r.integers(4)],(r.normal(0,.02),r.normal(0,.03),0),14); [cil('rs',rr*1.12,.018,(*p,z),rs,n=14) for z in np.arange(.2+r.uniform(0,.12),hh,.30)]
    for z in (h*.30,h*.74): tubo('pl',[(*a,z),(*((a+b)/2),z+.02),(*b,z)],.034,ms[1],12)
def kibar(o,V,atas,fase=0):
    """kain tergantung: makin ke bawah makin berayun (memakai mesin angin yang sama)"""
    A=.10*np.clip(atas-V[:,2],0,1)**1.3; f=V[:,0]*3.1+(atas-V[:,2])*2.2+fase; o.shape_key_add(name='b')
    for nm,g in (('s',np.sin(f)),('c',np.cos(f))): s=o.shape_key_add(name=nm); U=V.astype(np.float32).copy(); U[:,1]+=A*g; U[:,0]+=A*g*.35; s.data.foreach_set('co',U.ravel()); s.slider_min=-1
    VD._VE.append((o,2.6))
def jemuran(x0,x1,y,z=2.0):
    k=mtex('tg_j','dormente',(1,1),alt='dormente_alt',rug=.8,tinta='#C8A070',cor_mul=1.4); [cil('tj',.05,z+.1,(x,y,z/2),k) for x in (x0,x1)]; tubo('tali',[(x0+(x1-x0)*t,y,z-.22*4*t*(1-t)*.6) for t in np.linspace(0,1,14)],.008,mat('tali','#E8E0D0'),6)
    for i,(t,w,h,c) in enumerate(((.16,.52,.62,'#E8E4F0'),(.38,.44,.80,'#E85A78'),(.60,.60,.52,'#4A9AD8'),(.82,.40,.70,'#F4C440'))):
        cx=x0+(x1-x0)*t; zt=z-.22*4*t*(1-t)*.6; n=10; V=[];F=[]
        for j in range(7):
            for q in range(n+1): u=q/n-.5; V.append((cx+u*w*(1+.06*j/6),y+.05*math.sin(u*9+i)*j/6+.03*j/6,zt-h*j/6))
        for j in range(6):
            for q in range(n): a=j*(n+1)+q; F.append((a,a+1,a+n+2,a+n+1))
        V=np.array(V); o=malha('kain',V,F,mat('kain'+str(i),c,rug=.9),liso=True); kibar(o,V,zt,i); [caixa('jepit',(.03,.03,.09),(cx+s*w*.38,y-.01,zt+.01),mat('jepit','#F08030')) for s in (-1,1)]
def sandal(x,y,rot,cor='#3E78C8'):
    for s in (-1,1):
        v=vazio('sd',(x+s*.07*math.cos(rot),y+s*.07*math.sin(rot),.03)); v.rotation_euler=(0,0,rot+s*.12); o=cil('sol_',.055,.025,(0,0,0),mat('sol_s','#F0EAD8',rug=.7),n=24,pai=v); o.scale=(1,2.3,1); [tubo('tl',[(0,.075,.015),(q*.03,.03,.045),(q*.048,-.03,.012)],.009,mat('tl'+cor,cor,rug=.5),8,pai=v) for q in (-1,1)]
def ember(x,y,s=1.,cor='#E8623A'):
    torno('ember',[(0,.01),(.125,.01),(.17,.30),(.185,.305),(.185,.32),(.16,.32),(.155,.28)],(x,y,0),mat('ember'+cor,cor,rug=.35,esp=.5)).scale=(s,)*3
    cil('air',.158*s,.01,(x,y,.288*s),mat('air','#58C4EC',rug=.06,esp=.8),n=36); tubo('gg',[(x+.18*s*math.cos(a),y-.05-.03*math.sin(a),.30*s-.14*math.sin(a)*s) for a in np.linspace(0,math.pi,14)],.008,mat('kawat','#C8CCD4',met=.7,rug=.3),8)
def langit_kosong(atas='#2C63D6',tengah='#6FA8F0',ufuk='#D8ECF8'):
    """langit siang tanpa awan dan tanpa burung: gradasi polos"""
    c=[np.array([int(h[i:i+2],16)/255 for i in (1,3,5)]) for h in (ufuk,ufuk,tengah,atas,atas)]; w,h=8,512; v=np.linspace(-90,90,h); g=np.stack([np.interp(v,[-90,0,16,60,90],[x[k] for x in c]) for k in range(3)],1); A=np.ones((h,w,4),np.float32); A[...,:3]=g[:,None]; i=bpy.data.images.new('langit_kosong',w,h); i.pixels.foreach_set(A.ravel()); i.update(); i.pack()
    for n in bpy.context.scene.world.node_tree.nodes:
        if n.type=='TEX_ENVIRONMENT': n.image=i
def kelapa(x,y,s=1.,seed=0):
    """pohon kelapa: batang melengkung beruas, pelepah bersirip"""
    r=rg(seed); t=np.linspace(0,1,14); arah=r.choice((-1,1)); px=x+arah*.9*s*t**2; pz=5.2*s*t; mt=mat('btg_klp','#A08A70',rug=.95); mr=mat('ruas_klp','#7E6A54',rug=.95)
    for i in range(13): tubo('bk',[(px[i],y,pz[i]),(px[i+1],y,pz[i+1]+.02)],(.17-.065*t[i]+(.09 if i==0 else 0))*s,mt if i%2 else mr,10)
    P0=np.array([px[-1],y,pz[-1]]); V=[];F=[];C=[]; pal=[np.array(lin(c)) for c in ('#5C9A3A','#74B044','#48802E','#90C450')]
    for k in range(15):
        az=k*2.4+r.uniform(-.2,.2); naik=r.uniform(.15,1.25); pj=r.uniform(2.0,2.5)*s; d=np.array([math.cos(az),math.sin(az),0]); sp=np.array([-math.sin(az),math.cos(az),0]); rus=[P0+d*pj*u*(1-.15*u)+np.array([0,0,(naik*u-(naik*.55+1.25)*u*u)*s*1.1]) for u in np.linspace(0,1,26)]; c0=pal[r.integers(4)]
        for i in range(2,25):
            l=.62*s*math.sin(math.pi*min(1,.12+i/27))**.7; ax=rus[i+1]-rus[i-1]; ax/=np.linalg.norm(ax)
            for sg in (-1,1): a=rus[i]; n=len(V); u=sp*sg*.78+ax*.55+np.array([0,0,-.42]); q=ax*.040*s; V+=[a-q,a+q,a+u*l]; F.append((n,n+1,n+2)); w=c0*r.uniform(.8,1.2); C+=[w*.9,w*.9,w*1.15]
    V=np.array(V); o=malha('pelepah',V,F,VD.mfolha('daun_klp',.35,.5),cor=np.clip(np.array(C),0,1)); VD.vento(o,V,.10*s,pz[-1]-1.2*s,.5,1.9,alt=1.6*s)
    for k in range(6): a=k*1.05; torno('kelapa',[(0,-.15),(.10,-.11),(.135,0),(.10,.11),(0,.15)],P0+np.array([math.cos(a)*.20,math.sin(a)*.20,-.20])*s,mat('btr_klp','#8AAE3E',rug=.5)).scale=(s,)*3
def mangga(x,y,s=1.,seed=0):
    """pohon mangga: tajuk bulat rimbun, batang pendek"""
    r=rg(seed); mt=mat('btg_mgg','#7A5E48',rug=.95); tubo('bm',[(x,y,-.1),(x+.05*s,y,1.0*s),(x-.04*s,y,1.9*s)],.19*s,mt,12); [tubo('cm',[(x,y,1.4*s),(x+math.cos(a)*.9*s,y+math.sin(a)*.7*s,2.5*s)],.08*s,mt,8) for a in (.3,1.9,3.4,5.0)]
    n=34; u=r.normal(size=(n,3)); u/=np.linalg.norm(u,axis=1)[:,None]; E_=np.array([x,y,2.75*s])+u*np.array([1.35,1.2,.95])*s*r.uniform(.55,1.,n)[:,None]; E_[:,2]=np.maximum(E_[:,2],1.75*s); VD.copa(E_,np.full(n,.60*s),s,seed,('#3E7A2E','#4E8E38','#2E6426','#68A444'),.75,.19,base=1.6*s)
    for k in range(9): a=r.uniform(math.pi,2*math.pi); z=r.uniform(1.6,2.4)*s; o=torno('mgg',[(0,-.13),(.08,-.08),(.10,.02),(.06,.10),(0,.12)],(x+math.cos(a)*1.5*s,y+math.sin(a)*1.4*s,z),mat('buah_mgg','#E8B838',rug=.5)); o.scale=(s,)*3
def kebun(sore=False,malam=False):
    if malam: mundo('ceu4_noite',amb='#5A70C8',forca=.62,rot=20,chao='#2C3A4A'); sol((.5,.55,-.6),1.9,'#A8C0FF')
    else: mundo('ceu4_por' if sore else 'ceu_limpo',amb='#B89AE0' if sore else '#A8C8FF',forca=.60 if sore else .80,rot=20,chao='#C07A58' if sore else '#9AB878'), sol(plano.SOL_SORE if sore else plano.SOL,4.6 if sore else 4.2,'#FFA860' if sore else '#FFF0D0')
    datar(sore); rumput((-7,7,-4.0,7),1500,3)
    r=rg(9); P=np.c_[r.uniform(-5,5,300),r.uniform(-4,5,300),np.zeros(300)-.005]; pedras('krk',P,r.uniform(.012,.045,300),3,1,pal=['#A89A88','#C8B8A0','#8A7E74'])
    if not sore and not malam: langit_kosong()
    for x,y,s,k in ((-5.6,15,1.15,3),(6.6,17,1.3,8),(-10.5,24,1.4,5),(11.5,26,1.5,11)): kelapa(x,y,s,k)
    for x,y,s,k in ((-3.6,18,1.25,2),(4.6,20,1.35,6),(9.4,19,1.2,9),(-8.2,18,1.15,4)): mangga(x,y,s,k)
    for i,(d,h) in enumerate(((260,26),(170,13))): L.serra(('#7AA8B8','#6E9C7A')[i] if not sore else ('#B0708A','#9A6A6A')[i],d,h,0,360,4+i)
def bunga(x,y,seed=1,n=12):
    r=rg(seed)
    for i in range(n): a,b=x+r.normal(0,.22),y+r.normal(0,.16); h=r.uniform(.16,.34); tubo('tgb',[(a,b,0),(a+.02,b,h)],.007,mat('tgb','#5A8E3A'),6); cil('kl',.040,.014,(a+.02,b-.01,h),mat('kl'+str(i%3),('#F46A9A','#FFD24A','#FFFFFF')[i%3],rug=.6),(1.1,0,0),n=10); cil('pt',.016,.022,(a+.02,b-.015,h+.002),mat('ptk','#F0A020'),(1.1,0,0),n=10)
def _siang(semak_h=1.02):
    kebun(); rumah(.9,9.0); pisang(-2.0,3.4,1.15,2); pagar((-3.6,1.35),(-.72,1.35),.98,2); semak(1.16,.62,.70,.40,semak_h,4,21000); jemuran(-.6,2.6,5.6,1.95)
def s05a(): _siang(1.26)          # di gambar dekat kamera lebih tinggi, jadi semak ditinggikan: hanya kepala yang tampak
def s05b(): _siang()
def s05c():
    _siang(); sandal(.52,-.75,.5); ember(-1.0,.55,.9); bunga(-1.55,-.75,4,14); bunga(1.30,-.55,8,12); JO.frente('verde',[(-1.55,-2.3,.42),(1.55,-2.5,.46),(1.35,-2.1,.32)])
def s17a():
    mundo('ceu_limpo',amb='#D8E4FF',forca=1.0,chao='#E8D8C8'); sol((-.45,.72,-.52),3.0,'#FFF4E0')
    t=mtex('bata','tijolo',(.9,.9),alt='tijolo',fb=.5,rug=.9,tinta='#E8C8B0',cor_mul=1.35,neblina=('#F6E6D4',0,1,.42)); caixa('belakang',(3.4,.15,2.6),(0,1.05,1.28),t,eixo=0)
    u=mat('ubin','#BFE4E0',rug=.25,esp=.5); u2=mat('ubin2','#9CD0CC',rug=.25,esp=.5)
    for i in range(-8,9):
        for j in range(4): caixa('ub',(.205,.03,.205),(i*.215,.95,.14+j*.215),(u,u2)[(i+j)%2],bis=.008)
    for i in range(-8,9):
        for j in range(5): caixa('lt',(.205,.205,.035),(i*.215,.10+j*.215,-.018),(mat('lt1','#F4ECDC',rug=.3),mat('lt2','#DCCDB8',rug=.3))[(i+j)%2],bis=.006)
    caixa('cor',(3.6,1.1,.08),(0,.55,-.078),mat('semen','#B0A8A4',rug=.9))
    caixa('tanah1',(3.6,1.0,.50),(0,.56,-.368),mtex('tnh1','terra',(.8,.8),alt='terra',fb=.9,rug=.95,tinta='#D8B088',cor_mul=1.25)); caixa('tanah2',(3.6,1.0,2.4),(0,.57,-1.818),mtex('tnh2','terra',(.7,.7),alt='terra',fb=.9,rug=.95,tinta='#A88470',cor_mul=1.1))
    r=rg(5); n=90; P=np.c_[r.uniform(-1.2,1.2,n),np.full(n,.055),r.uniform(-2.0,-.20,n)]; pedras('batu',P,r.uniform(.012,.050,n),4,2,pal=['#D8C4B0','#B0988C','#8A7470','#C8A080'])
    for x in (-.80,-.55,1.0): tubo('akar',[(x+.05*math.sin(k*1.3+x*9),.05,-.13-.07*k) for k in range(5)],.010,mat('akar','#E0BC90'),8)
    ember(-.78,.55,.80); torno('gayung',[(0,0),(.05,0),(.065,.09),(.06,.09),(.045,.01)],(-.78,.33,.0),mat('gy','#F4C440',rug=.4))
def bilik(bx=.86,by=1.55,buka=.42,celah=0.,ventil=True,susun=None,kembali=False):
    """bilik bata + pintu hijau. buka = sudut pintu (radian) atau [(frame,sudut)]; celah = jarak pintu dari lantai; susun = [frame mulai dinding, atap, pintu] untuk timelapse"""
    ada=set(bpy.data.objects)
    w,d,h=1.24,1.25,2.05; t=mtex('bata','tijolo',(.9,.9),alt='tijolo',fb=.6,rug=.9,tinta='#E8B898',cor_mul=1.3,neblina=('#E89870',0,1,.16))
    caixa('kiri',(.10,d,h),(bx-w/2+.05,by+d/2,h/2),t,eixo=1); caixa('kanan',(.10,d,h),(bx+w/2-.05,by+d/2,h/2),t,eixo=1); caixa('blk',(w,.10,h),(bx,by+d,h/2),t,eixo=0); caixa('dpn1',(.24,.10,h),(bx-w/2+.12,by,h/2),t,eixo=2); caixa('dpn2',(.18,.10,h),(bx+w/2-.09,by,h/2),t,eixo=2); caixa('dpn3',(w,.10,.22),(bx,by,h-.11),t,eixo=0)
    caixa('dalam',(w-.1,.02,h),(bx,by+.55,h/2),mat('dalam','#4A3040',rug=.9,emi=.35)); caixa('lantai',(w+.3,d+.5,.08),(bx,by+d/2-.12,.0),mat('semen','#B8AEA4',rug=.9))
    s=mtex('sengnya','verde_ond',(.9,.9),alt='verde_ond_alt',fb=.5,rug=.35,esp=.5,tinta='#E0B8D0',cor_mul=2.2); caixa('atap',(w+.40,d+.55,.035),(bx,by+d/2-.08,h+.10),s,(.10,0,0),eixo=1); ventil and cil('ven',.035,1.0,(bx+.34,by+d*.7,h+.45),mat('pvc','#E8E4DC',rug=.5)); ventil and cil('vent',.055,.05,(bx+.34,by+d*.7,h+.97),mat('pvc2','#C8C4BC',rug=.5))
    k=mtex('kusen','dormente',(1.2,1.2),alt='dormente_alt',rug=.8,tinta='#C89460',cor_mul=1.4); x0,x1=bx-w/2+.24,bx+w/2-.18; zz=h-.22; [caixa('ks',(.06,.14,zz-.07),(x,by-.01,(zz-.07)/2),k) for x in (x0+.03,x1-.03)]; caixa('ks',(x1-x0,.14,.06),((x0+x1)/2,by-.01,zz-.03),k)
    v=vazio('pintu',(x1-.05,by-.06,.05+celah)); v.rotation_euler=(0,0,buka if not isinstance(buka,list) else buka[0][1]); lw=x1-x0-.10; hj=mat('hijau','#2E9A5A',rug=.55); hj2=mat('hijau2','#1F7A46',rug=.55)
    for i in range(5): caixa('papan',(lw/5-.008,.04,zz-.12-celah),(-lw+(i+.5)*lw/5,0,(zz-.12-celah)/2),hj,pai=v,bis=.008)
    for z in (.30,zz-.45): caixa('palang',(lw,.03,.11),(-lw/2,-.035,z),hj2,pai=v)
    caixa('palang',(.10,.028,zz*.72),(-lw/2,-.034,(zz-.1)/2),hj2,(0,-.42,0),pai=v); cil('knop',.030,.05,(-lw+.07,-.05,.92),mat('kuning','#F0C040',rug=.25,met=.6),(math.pi/2,0,0),pai=v)
    if isinstance(buka,list): chaves(v,'rotation_euler',buka,2)
    if susun:
        q0,q1,q2=susun; k=0
        for o in [o for o in bpy.data.objects if o not in ada and o.parent is None]:
            s=q1 if o.name.startswith('atap') else q2 if o.name.startswith(('pintu','ks')) else q0; s+=0 if s!=q0 else 2*(k%7); k+=1; z=o.location.z; chaves(o,'location',[(s-1,z+7.),(s+6,z)],2)
    return v
def halaman(sore=False,malam=False): kebun(sore,malam); rumah(-3.4,10.5,sore or malam); pisang(-1.9,4.6,1.05,5); pagar((-4.2,3.1),(-.1,3.1),.92,4)
def s41a():
    halaman(True)
    bx,by=.86,1.55; bilik()
    luz((bx-.1,by+.25,1.3),14,'#FFB070',.15)
    ember(-.02,.55,1.25,'#3E8AD8'); sandal(.62,.85,-.2,'#E85A3A'); bunga(1.35,.95,4,14); bunga(-1.5,1.4,7,12); JO.frente('verde',[(.95,-1.55,.34),(1.15,-1.2,.38),(-1.5,-.9,.36)])
# ================================================================ isi bilik
def qv(n,L): return [(q+plano.O[n],v) for q,v in L]                 # frame lokal shot n -> frame film
def kloset3(x=0.,y=1.25,tangki=False,tombol=2,tutup=False,turun=None):
    """kloset duduk keramik; turun = [(frame,z)] bila dipasang dari atas"""
    v=vazio('kloset',(x,y,0)); m=mat('keramik','#F4F4FA',rug=.16,esp=.8); m2=mat('keramik2','#FFFFFF',rug=.12,esp=.8); kr=mat('krom','#C8D0DC',rug=.16,met=.85)
    b=torno('mangkuk',[(0,0),(.155,0),(.15,.05),(.115,.13),(.13,.23),(.185,.32),(.222,.385),(.222,.405),(.17,.400),(.135,.34),(.06,.25),(0,.24)],(0,0,0),m,n=56,pai=v); b.scale=(1,1.22,1)
    d=torno('dudukan',[(.140,.405),(.225,.405),(.237,.420),(.225,.440),(.155,.440),(.140,.425)],(0,0,0),m2,n=56,pai=v); d.scale=(1,1.22,1)
    t=torno('tutupnya',[(0,0),(.225,0),(.235,.012),(.225,.026),(0,.030)],(0,0,.445) if tutup else (0,.235,.655),m2,(0,0,0) if tutup else (math.pi/2-.12,0,0),n=56,pai=v); t.scale=(1,1.18,1) if tutup else (.95,1.05,1)
    caixa('alas',(.26,.30,.36),(0,.28,.18),m,pai=v,bis=.03)
    if tangki:
        caixa('tangki',(.60,.19,.50),(0,.40,.70),m,pai=v,bis=.035); caixa('ttg',(.64,.215,.05),(0,.40,.97),m2,pai=v,bis=.018)
        if tombol==2: [cil('tb',r,.020,(px,.38,1.0),kr,pai=v,bis=.006) for px,r in ((-.045,.022),(.03,.036))]
        elif tombol: cil('tb',.034,.02,(0,.38,1.0),kr,pai=v,bis=.006)
    if turun: chaves(v,'location',turun,2)
    return v
def ruang(kloset=True,hangat=0.,**k):
    """isi bilik: ubin mint di bawah, bata di atas, lubang angin, bak air dan ember"""
    mundo('ceu_limpo',amb='#E4ECFF',forca=.95,chao='#E8D8C8'); sol((-.38,.74,-.55),3.1,'#FFF0D4')
    t=mtex('bata','tijolo',(.9,.9),alt='tijolo',fb=.5,rug=.9,tinta='#E8C8B0',cor_mul=1.3,neblina=('#F6E6D4',0,1,.34)); yb=1.95; xs=1.28
    caixa('belakang',(2*xs+.2,.14,2.9),(0,yb+.07,1.45),t,eixo=0); [caixa('samping',(.14,3.2,2.9),(s*(xs+.07),yb-1.6,1.45),t,eixo=1) for s in (-1,1)]
    u=[mat('ubin','#BFE4E0',rug=.22,esp=.5),mat('ubin2','#9CD0CC',rug=.22,esp=.5)]; l=[mat('lt1','#F4ECDC',rug=.3),mat('lt2','#DCCDB8',rug=.3)]; w=.2133
    for i in range(12):
        for j in range(6): caixa('ub',(w-.008,.03,w-.008),(-xs+(i+.5)*w,yb-.01,.11+j*w),u[(i+j)%2],bis=.007)
    for s in (-1,1):
        for i in range(13):
            for j in range(6): caixa('ub',(.03,w-.008,w-.008),(s*(xs-.01),yb-(i+.5)*w,.11+j*w),u[(i+j)%2],bis=.007)
    for i in range(12):
        for j in range(15): caixa('lt',(w-.008,w-.008,.03),(-xs+(i+.5)*w,yb-(j+.5)*w,-.016),l[(i+j)%2],bis=.006)
    caixa('bibir',(2*xs,.05,.05),(0,yb-.02,1.42),mat('bibir','#4E9A92',rug=.3))
    gl=mat('luar','#DDF2FF',emi=1.2); kk=mat('kisi','#E8D8BC',rug=.8)       # lubang angin
    caixa('lubang',(.66,.03,.34),(-.62,yb-.005,2.12),gl); [caixa('ks',(.035,.07,.38),(-.62+(i-2)*.155,yb-.03,2.12),kk) for i in range(5)]; [caixa('ks',(.72,.07,.04),(-.62,yb-.03,2.12+z),kk) for z in (-.18,0,.18)]
    # bak mandi kecil, gayung, ember, sabun, gantungan handuk
    for i in range(3):
        for j in range(3): caixa('bk',(.03,.20,.20),(-.60,yb-.12-i*.208,.11+j*.208),u[(i+j+1)%2],bis=.006)
    for i in range(3):
        for j in range(3): caixa('bk',(.20,.03,.20),(-1.17+i*.208,yb-.66,.11+j*.208),u[(i+j)%2],bis=.006)
    caixa('airbak',(.62,.60,.02),(-.94,yb-.33,.56),mat('air','#58C4EC',rug=.06,esp=.8)); caixa('bibirbak',(.70,.05,.05),(-.94,yb-.66,.63),mat('bibir','#4E9A92',rug=.3)); caixa('bibirbak',(.05,.62,.05),(-.60,yb-.33,.63),mat('bibir','#4E9A92',rug=.3))
    ember(.98,1.25,1.15,'#3E8AD8'); tubo('gtg',[(.55,yb-.06,1.62),(1.10,yb-.06,1.62)],.012,mat('krom','#C8D0DC',rug=.16,met=.85)); caixa('handuk',(.34,.05,.52),(.84,yb-.09,1.37),mat('handuk','#F08A5A',rug=.95),bis=.02); caixa('grsh',(.345,.055,.05),(.84,yb-.09,1.17),mat('handuk2','#FFF0D8',rug=.95))
    luz((0,.3,2.5),26,'#FFE0B0',.35)
    if kloset: return kloset3(**k)
def dinding_tangki(): ruang(False)
def atap_dalam():
    """dilihat dari dalam mangkuk ke atas: langit-langit seng, kayu, lampu"""
    mundo('ceu_limpo',amb='#E4ECFF',forca=.9,chao='#E8D8C8'); sol((-.3,.8,-.4),2.4,'#FFF0D4'); s=mtex('sengnya','verde_ond',(.9,.9),alt='verde_ond_alt',fb=.5,rug=.35,esp=.5,tinta='#E0B8D0',cor_mul=2.2); caixa('langit',(4,.05,5),(0,2.2,1.2),s,eixo=2)
    k=mtex('kusen','dormente',(1.2,1.2),alt='dormente_alt',rug=.8,tinta='#C89460',cor_mul=1.4); [caixa('kaso',(4,.10,.12),(0,2.10,z),k,eixo=0) for z in (.35,1.55,2.6)]; caixa('kaso',(.12,.10,5),(-.75,2.02,1.2),k,eixo=2)
    cil('fit',.07,.10,(.62,1.95,2.15),mat('hitam','#3A3440'),(math.pi/2,0,0)); torno('bohlam',[(0,-.11),(.07,-.07),(.085,0),(.05,.08),(.03,.12)],(.62,1.84,2.15),mat('bohlam','#FFF0B0',emi=2.2),(-math.pi/2,0,0)); luz((.62,1.5,2.15),18,'#FFD890',.1)
def potongan(x0=-1.9,x1=2.5,tangki=None,z0=-4.,polos=False):
    """dinding ubin di atas, lapisan tanah di bawah; tangki = x septic tank"""
    mundo('ceu_limpo',amb='#D8E4FF',forca=1.0,chao='#E8D8C8'); sol((-.45,.72,-.52),3.0,'#FFF4E0'); L_=x1-x0; cx=(x0+x1)/2; xd=x1 if x1<=2.6 else 1.9
    t=mtex('bata','tijolo',(.9,.9),alt='tijolo',fb=.5,rug=.9,tinta='#E8C8B0',cor_mul=1.35,neblina=('#F6E6D4',0,1,.42)); caixa('belakang',(xd-x0,.15,3.6),((x0+xd)/2,1.05,1.78),t,eixo=0)
    u=mat('ubin','#BFE4E0',rug=.25,esp=.5); u2=mat('ubin2','#9CD0CC',rug=.25,esp=.5); n0,n1=int(x0/.215)+1,int(xd/.215)
    for i in range(n0,n1):
        for j in range(5): caixa('ub',(.205,.03,.205),(i*.215,.95,.14+j*.215),(u,u2)[(i+j)%2],bis=.008)
        for j in range(5): caixa('lt',(.205,.205,.035),(i*.215,.10+j*.215,-.018),(mat('lt1','#F4ECDC',rug=.3),mat('lt2','#DCCDB8',rug=.3))[(i+j)%2],bis=.006)
    caixa('cor',(xd-x0,1.1,.08),((x0+xd)/2,.55,-.078),mat('semen','#B0A8A4',rug=.9))
    caixa('tanah1',(L_,1.0,.50),(cx,.56,-.368),mtex('tnh1','terra',(.8,.8),alt='terra',fb=.9,rug=.95,tinta='#D8B088',cor_mul=1.25)); caixa('tanah2',(L_,1.0,abs(z0)-.6),(cx,.57,-.618-(abs(z0)-.6)/2),mtex('tnh2','terra',(.7,.7),alt='terra',fb=.9,rug=.95,tinta='#A88470',cor_mul=1.1))
    r=rg(5); n=int(34*L_); P=np.c_[r.uniform(x0,x1,n),np.full(n,.055),r.uniform(z0*.8,-.20,n)]; pedras('batu',P,r.uniform(.012,.050,n),4,2,pal=['#D8C4B0','#B0988C','#8A7470','#C8A080'])
    for x in np.arange(x0+.3,x1,.62): tubo('akar',[(x+.05*math.sin(k*1.3+x*9),.05,-.13-.07*k) for k in range(5)],.010,mat('akar','#E0BC90'),8)
    if x1>2.6:   # halaman luar di kanan dinding: rumput, langit, rumah jauh
        caixa('tepi',(.14,1.1,3.6),(xd+.07,.55,1.78),t,eixo=2); langit_kosong(); g=mat('rmp','#7CB04A',rug=.95); caixa('rumputnya',(x1-xd,8,.10),((x1+xd)/2+.07,4.05,-.06),g); V=np.c_[r.uniform(xd+.2,x1,900),r.uniform(.05,7,900),np.zeros(900)]; VD.capim(V,r.uniform(.07,.16,900),7,('#5E8E3E','#7AAA4C','#4A7434','#A8CC60'),(8,14),.010,.03)
        pisang(x1-.9,5.2,1.1,2); mangga(xd+1.2,9.5,1.1,6); pagar((xd+.3,3.4),(x1,3.4),.9,3)
# ================================================================ shot 1-41
def _tanpa_semak(): kebun(); rumah(-3.4,10.5); pisang(-1.9,4.6,1.05,5); pagar((-5.2,3.1),(-.1,3.1),.92,4); jemuran(.9,3.6,5.0,1.95)
def s01a(): _tanpa_semak(); semak(3.1,2.2,.8,.5,.95,7,16000); bunga(-.6,2.3,3,14); bunga(1.5,2.5,5,12); ember(-2.3,2.5,1.); sandal(.4,2.2,.4,'#E85A3A')
def s01b(): _tanpa_semak(); semak(1.5,2.9,.8,.5,1.0,7,16000)
def s02a():
    kebun(); rumah(.9,9.); pisang(-2.,3.4,1.15,2); pagar((-3.6,2.2),(-.5,2.2),.98,2); semak(.25,.35,1.15,.40,.86,4,26000); jemuran(.2,3.,5.6,1.95); torno('gundukan',[(.62,0),(.5,.16),(.3,.34),(.1,.44),(0,.45)],(.95,1.35,0),mtex('tnh1','terra',(.8,.8),alt='terra',fb=.9,rug=.95,tinta='#B88458',cor_mul=1.1),liso=True); bunga(-1.1,-.1,4,10)
def s03a(): _siang(1.30); mangga(3.2,8.,1.2,3)
def s03b():
    """dari belakang kepala: sawah dan gunung"""
    mundo('ceu_limpo',amb='#A8C8FF',forca=.8,rot=20,chao='#9AB878'); sol(plano.SOL,4.2,'#FFF0D0'); datar(); rumput((-6,6,-3,5),1300,3); langit_kosong(); semak(0,1.25,.95,.40,1.16,4,22000)
    r=rg(4); P=np.c_[r.uniform(-16,16,2600),r.uniform(8,26,2600),np.zeros(2600)]; VD.capim(P,r.uniform(.25,.5,2600),5,('#9ACC4A','#B8E060','#7CB040','#D0EC7A'),(7,11),.022,.06); [caixa('pematang',(34,.5,.16),(0,y,.05),mat('pem','#6E9440',rug=.95)) for y in (8,12.5,17.5,23)]
    for x,y,s,k in ((-7,20,1.2,3),(8,23,1.3,8),(5.6,16,1.,5)): kelapa(x,y,s,k)
    for i,(d,h) in enumerate(((420,95),(300,46),(190,18))): L.serra(('#8AAED0','#6E9AA8','#5E9068')[i],d,h,0,360,4+i*3)
def s04a(): _siang(1.06); bunga(.1,.7,4,10)
def s06a(): halaman(); O=plano.O[6]; semak(.86,2.05,.50,.34,.95,4,15000); bilik(buka=qv(6,[(0,1.9),(47,1.9),(56,0.),(59,.10),(62,0)]),ventil=False,susun=[O+2,O+24,O+30]); ember(-.55,1.5,1.); bunga(-1.5,1.4,7,12); sandal(.2,1.1,.4)
def s07a(): halaman(); bilik(buka=qv(7,[(0,0),(6,0),(14,1.75),(127,1.75)]),ventil=False); bunga(-1.5,1.4,7,12); ember(1.75,1.3,1.)
def s07b(): s07a(); sandal(1.2,.6,.3)
def s08a(): ruang(tangki=False)
def s08b():
    halaman(); bilik(buka=0.,ventil=False); bunga(-1.5,1.4,7,12); q=plano.O[8]
    for o in bpy.data.objects:     # matahari bergeser setengah hari: bayangan bilik menyapu halaman
        if o.type=='LIGHT' and o.data.type=='SUN':
            o.rotation_mode='QUATERNION'; a=None
            for k in range(9):
                t=k/8; d=Vector((1.05-2.1*t,.30,-.70)).normalized(); u=d.to_track_quat('-Z','Y')
                if a and a.dot(u)<0: u=-u
                a=u.copy(); o.rotation_quaternion=u; o.keyframe_insert('rotation_quaternion',frame=q+69+k*8)
            reta(o)
def s09a(): O=plano.O[9]; ruang(turun=[(O-5,2.2),(O+14,1.7),(O+46,.02),(O+48,0.),(O+50,.018),(O+53,0.)]); luz((0,1.0,2.7),70,'#FFF4D0',.12)
def s10a(): ruang()
def s11a():
    halaman(True); bilik(buka=.0,ventil=False); luz((.76,1.8,1.3),8,'#FFB070',.15); bunga(1.55,.95,4,14); [caixa('setapak',(.42,.30,.03),(-.3-.52*i,1.0+.55*i*(.5+.12*i),.005),mat('batu_s','#B8A89C',rug=.9),(0,0,.3*i)) for i in range(7)]; JO.frente('verde',[(1.15,-1.5,.34),(-1.5,-1.2,.36)])
def s12a(): potongan(-1.9,5.6)
def s13a(): potongan(-1.9,5.6)
def s13b(): ruang()
def s14a(): halaman(); bilik(buka=qv(14,[(0,0),(5,0),(11,1.5),(22,1.5),(28,0.),(33,0.),(39,1.5),(49,1.5),(55,0),(83,0)]),ventil=False); bunga(-1.5,1.4,7,12); ember(-.35,1.6,1.)
s14b=s14a
def s14c(): O=plano.O[14]; halaman(); bilik(buka=[(O,0)]+[(O+q,v) for k in range(3) for q,v in ((66+5*k,0.),(68+5*k,.10),(70+5*k,0.))],ventil=False); bunga(-1.5,1.4,7,12)
def s15a(): potongan()
def s15b(): potongan()
def s16a(): potongan()
def _detik(v,h):
    """jarum panjang melompat tiap setengah detik"""
    e=v[1][1]; a0=h[1]*math.pi/30; o=plano.O[18]
    for k in range(16): e.rotation_euler=(0,a0+k*math.pi/30,0); e.keyframe_insert('rotation_euler',frame=o+k*15); e.keyframe_insert('rotation_euler',frame=o+k*15+12)
    reta(e)
def s18a():
    """meja pembuat jam abad ke-18"""
    mundo('ceu_limpo',amb='#5A4A6A',forca=.40,chao='#3A2A2A'); sol((.5,.6,-.6),1.1,'#FFB870'); w=JO.MADE('#A86A3E'); caixa('meja',(6,3.2,.10),(0,-.30,.70),w,eixo=0); caixa('dd',(8,.1,5.2),(0,1.75,2.5),mtex('ddp','tabuas',(.8,.8),alt='tabuas_alt',fb=.5,rug=.8,tinta='#8A5A40',cor_mul=.9),eixo=2); caixa('rak',(4.6,.34,.06),(0,1.5,1.62),w,eixo=0)
    for x,z,s,h in ((-1.25,1.05,1.5,(10,9)),(-.55,1.0,1.15,(4,40)),(.80,1.08,1.6,(7,22)),(1.55,1.0,1.2,(2,50))): _detik(JO.relogio((x,1.25,z),(0,0,0),s*1.5,h),h)
    for i,(x,R,n) in enumerate(((-1.55,.13,16),(-1.0,.19,22),(-.1,.12,14),(.45,.21,24),(1.2,.15,18),(1.9,.2,20))): JO.engrenagem((x,1.45,1.66+R),R,n,.035)
    for i,(x,y,R) in enumerate(((-.75,.28,.07),(-.58,.20,.045),(.62,.22,.085),(.80,.30,.05),(-1.35,.35,.06),(1.3,.25,.07))): JO.engrenagem((x,y,.765),R,12+i,.018,(0,0,i*.3))
    for x,y in ((-1.02,.62),(1.18,.62),(.28,1.05)):
        torno('tatakan',[(0,0),(.09,0),(.10,.02),(.03,.03),(.025,.06)],(x,y,.75),JO.LATAO()); cil('lilin',.024,.22,(x,y,.90),mat('lilin','#FFF0D0',rug=.5)); torno('api',[(0,-.02),(.016,.0),(.010,.035),(0,.07)],(x,y,1.04),mat('api','#FFC040',emi=6.)); luz((x,y-.05,1.10),9,'#FFA040',.05)
    caixa('kertas',(.62,.44,.006),(0,.34,.755),mat('krt','#F4E2B8',rug=.9),(.0,0,.05)); tubo('pena',[(.38,.3,.765),(.46,.38,.80),(.55,.46,.92)],.006,mat('pena','#FFF8EC')); torno('tinta',[(0,0),(.045,0),(.05,.05),(.025,.06),(.025,.08)],(.42,.55,.75),mat('tinta_','#2A2A4A',rug=.1))
def s18b(): s18a()
def s18c(): s18a()
def s19a():
    halaman(malam=True); bilik(buka=0.,celah=.30,ventil=False); luz((.78,1.9,1.1),34,'#FFC060',.12); luz((.55,1.2,.35),5,'#FFB050',.05); bunga(-1.5,1.4,7,12); ember(-.5,1.5,1.)
s19b=s19a
def s20a(): atap_dalam()
s21a=s22a=s20a
def s23a(): potongan()
def s23b(): potongan()
def s23c(): ruang(tangki=True,tombol=1)
def s24a(): ruang(tangki=True,tombol=1)
s24b=s25a=s24a
def s26a(): dinding_tangki()
s27a=s27b=s26a
def s28a(): ruang(tangki=True,tombol=1)
s28b=s28a
def s29a(): potongan()
def s30a(): potongan()
def s30b(): halaman(); bilik(buka=0.,ventil=False); O=plano.O[30]; k=cil('ven',.045,1.5,(1.10,2.35,1.5),mat('pvc','#E8E4DC',rug=.5)); chaves(k,'location',[(O+60,1.35),(O+66,1.35),(O+82,2.25),(O+84,2.20)],2); k2=cil('vent',.07,.07,(1.10,2.35,2.1),mat('pvc2','#C8C4BC',rug=.5)); chaves(k2,'location',[(O+60,2.10),(O+66,2.10),(O+82,3.0),(O+84,2.95)],2)
def s31a(): ruang(tangki=True,tombol=1)
def s31b():
    mundo('ceu_limpo',amb='#E4ECFF',forca=.95,chao='#E8D8C8'); sol((-.45,.72,-.52),3.,'#FFF4E0'); l=[mat('lt1','#F4ECDC',rug=.3),mat('lt2','#DCCDB8',rug=.3)]
    for i in range(-7,8):
        for j in range(-2,14): caixa('lt',(.305,.04,.305),(i*.315,.10,j*.315),l[(i+j)%2],bis=.008)
def s32a():
    """makro tutup tangki: satu tombol membelah jadi dua"""
    ruang(False); m2=mat('keramik2','#FFFFFF',rug=.12,esp=.8); kr=mat('krom','#C8D0DC',rug=.14,met=.9); ck=mat('cekung','#9AA2B4',rug=.3); caixa('tutup',(1.5,.72,.10),(0,.6,.95),m2,bis=.04); caixa('badan',(1.42,.64,.7),(0,.6,.56),mat('keramik','#F4F4FA',rug=.16,esp=.8),bis=.05); O=plano.O
    a=cil('tbB',.17,.06,(0,.55,1.02),kr,n=64,bis=.015); b=cil('tbK',.105,.06,(0,.55,1.018),kr,n=64,bis=.015); ca=cil('ckB',.190,.012,(0,.55,1.003),ck,n=64); cb=cil('ckK',.125,.012,(0,.55,1.002),ck,n=64); return a,b,ca,cb
_makro=s32a
def s32a():
    a,b,ca,cb=_makro(); J=[(0,0),(24,0),(40,1.08),(44,.97),(48,1.)]
    for o,x in ((a,.15),(ca,.15),(b,-.22),(cb,-.22)): chaves(o,'location',qv(32,[(q,x*k) for q,k in J]),0)
def s35a():
    a,b,ca,cb=_makro(); a.location[0]=ca.location[0]=.15; b.location[0]=cb.location[0]=-.22; T=[(0,1.02),(22,1.02),(24,.985),(27,1.02),(30,1.02),(32,.985),(35,1.02),(38,1.02),(40,.985),(43,1.02)]; [chaves(o,'location',qv(35,T),2) for o in (a,b)]
def s35b(): ruang(tangki=True)
def s33a(): potongan()
def s34a():
    """padang merah Australia, satu bilik sendirian"""
    mundo('ceu_limpo',amb='#FFC8A0',forca=.75,rot=30,chao='#C8643A'); sol((-.62,.55,-.5),4.6,'#FFE0B0'); langit_kosong('#2A78D8','#7AB8F0','#FFE8C8'); m=chao4('merah',('#8A3418','#B84C24','#D0683A','#E8925A'),1.,racha=.35,neb=('#F0B890',60,500,.5)); n=40; r=np.linspace(-1,1,n); r=np.sign(r)*np.abs(r)**2.2*600; X,Y=np.meshgrid(r,r); V=np.c_[X.ravel(),Y.ravel(),np.zeros(n*n)]; I=np.arange(n*n).reshape(n,n); F=np.stack([I[:-1,:-1],I[:-1,1:],I[1:,1:],I[1:,:-1]],-1).reshape(-1,4); malha('chao',V,F,m,V[F.ravel()][:,:2],liso=True)
    g=rg(3); P=np.c_[g.uniform(-14,14,420),g.uniform(-1,34,420),np.zeros(420)]; VD.capim(P,g.uniform(.15,.34,420),5,('#C9A650','#A8964A','#DCC070','#8A9450'),(14,24),.012,.06); P=np.c_[g.uniform(-9,9,260),g.uniform(-1.5,24,260),np.zeros(260)]; pedras('krk',P,g.uniform(.02,.11,260),3,1,pal=['#B85A34','#8A3A20','#D88A5A'])
    mt=L.estrato('uluru','estratos_fogo',(.06,.06),neb=('#F0B890',60,500,.35)); [L.mesa((x,y,-2),rr,h,mt,s,rx=q) for x,y,rr,h,s,q in ((-46,150,34,20,2,2.1),(62,210,30,26,5,1.6))]
    bilik(0.,7.4,buka=1.9,ventil=True); luz((-.05,7.75,1.5),26,'#FFF0D0',.2); k=kloset3(-.05,7.72,tangki=False); k.scale=(1.1,)*3
s34b=s34a
def s36a():
    halaman(); bilik(buka=1.9); luz((.76,1.8,1.3),16,'#FFE0B0',.2); bunga(1.65,1.15,4,16); bunga(-1.6,1.4,7,14); [tubo('tiangpita',[(x,.95,0),(x,.95,.86)],.022,mat('kuning','#F0C040',rug=.25,met=.6)) for x in (.18,1.50)]
def s37a(): ruang(tangki=True,tutup=True)
s39a=s37a
def s38a():
    a,b,ca,cb=_makro(); a.location[0]=ca.location[0]=.15; b.location[0]=cb.location[0]=-.22; chaves(b,'location',qv(38,[(0,1.02),(44,1.02),(46,.982),(56,.982),(60,1.02)]),2)
def s39b(): dinding_tangki()
def s40a(): s41a()
