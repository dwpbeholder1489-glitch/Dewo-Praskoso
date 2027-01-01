# cena2d_dasar.py : alat gerak bersama (mata, pegas, waktu lokal)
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
