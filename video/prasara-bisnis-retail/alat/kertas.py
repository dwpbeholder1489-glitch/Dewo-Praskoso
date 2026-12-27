# Tekstur serat kertas dari kode (bisa disambung ke segala arah). python3 alat/kertas.py
import numpy as np
from PIL import Image
r=np.random.default_rng(5);n=600;f=np.fft.fftfreq(n)*n;X,Y=np.meshgrid(f,f);R=np.hypot(X,Y)
s=lambda a,b:(lambda z:z/z.std())(np.fft.ifft2(np.fft.fft2(r.standard_normal((n,n)))*np.exp(-(X/a)**2-(Y/b)**2)).real)
v=.5*s(9,9)+.6*s(150,30)+.5*s(30,150)+.5*s(260,260);v=234+v/v.std()*9
Image.fromarray(np.stack([v,v*.99,v*.965],2).clip(0,255).astype('uint8')).save('public/tekstur/kertas.jpg',quality=88)
