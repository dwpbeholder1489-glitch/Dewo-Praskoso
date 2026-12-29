"""Bayangan gedung yang terlalu biru di aspal adegan geprek dikembalikan ke warna aspal. python alat/aspal.py <folder salinan asli>"""
import cv2,numpy as np,sys
from multiprocessing import Pool
S = sys.argv[1]  # folder salinan latar asli frame 583–701
def g(f):
    a=cv2.imread(f"{S}/{f:05d}.jpg").astype(np.float32); B,G,R=a[...,0],a[...,1],a[...,2]
    m=np.clip((B-R-22)/22,0,1)*np.clip((110-B)/15,0,1); m[:1180]=0; m[1180:1260]*=np.linspace(0,1,80)[:,None]
    m=cv2.GaussianBlur(m,(5,5),0)[...,None]; L=(B*.3+G*.4+R*.3)[...,None]
    n=L*np.array([1.62,1.42,1.5],np.float32)+np.array([20,18,20],np.float32)
    cv2.imwrite(f"public/latar/{f:05d}.jpg",np.clip(a*(1-m)+n*m,0,255).astype(np.uint8),[1,95])
with Pool(4) as p: p.map(g,range(583,702))
