# alam.py : tanaman dan barang halaman, dipakai ulang dari video/kloset-ep05/mundo.py (repo ini)
from kit import *
import paisagem as L, verde as VD
def rg(s): return np.random.default_rng(abs(int(s)))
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
def ember(x,y,s=1.,cor='#E8623A'):
    torno('ember',[(0,.01),(.125,.01),(.17,.30),(.185,.305),(.185,.32),(.16,.32),(.155,.28)],(x,y,0),mat('ember'+cor,cor,rug=.35,esp=.5)).scale=(s,)*3
    cil('air',.158*s,.01,(x,y,.288*s),mat('air','#58C4EC',rug=.06,esp=.8),n=36); tubo('gg',[(x+.18*s*math.cos(a),y-.05-.03*math.sin(a),.30*s-.14*math.sin(a)*s) for a in np.linspace(0,math.pi,14)],.008,mat('kawat','#C8CCD4',met=.7,rug=.3),8)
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
