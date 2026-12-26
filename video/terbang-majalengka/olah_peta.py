# Data OpenStreetMap (ODbL, (c) kontributor OpenStreetMap) -> jalan & tapak bangunan dalam meter, diputar sesuai arah kamera.
import json,math,sys
O=json.load(open(sys.argv[1]))
# pusat, arah maju kamera (azimut, 0=utara) -> menjadi sumbu -z
P={'A':(-6.831594,108.2077565,0,560),'B':(-6.83524,108.22772,270,620),'C':(-6.83614,108.25029,107,620)}
LB={'primary':11,'secondary':10,'tertiary':8,'unclassified':6,'residential':5,'living_street':4,'service':4}
out={}
for k,(la,lo,az,R) in P.items():
    a=math.radians(az);kx=111320*math.cos(math.radians(la))
    def T(p):
        e=(p['lon']-lo)*kx;n=(p['lat']-la)*110574
        return (round(e*math.cos(a)-n*math.sin(a),1),round(-(e*math.sin(a)+n*math.cos(a)),1))
    J=[];B=[]
    for w in O[k]:
        g=w.get('geometry');t=w['tags']
        if not g: continue
        q=[T(p) for p in g]
        if t.get('highway') in LB:
            q=[c for i,c in enumerate(q) if i==0 or math.dist(c,q[i-1])>.6]
            if len(q)>1 and min(math.hypot(*c) for c in q)<R: J.append([LB[t['highway']],1 if t.get('oneway')=='yes' or t.get('junction') else 0,1 if t.get('junction') else 0,q])
        elif 'building' in t:
            c=[sum(v)/len(q) for v in zip(*q[:-1])]
            if math.hypot(*c)>R: continue
            best=None
            for i in range(len(q)-1):
                d=math.dist(q[i],q[i+1])
                if d<1.5: continue
                th=math.atan2(q[i+1][1]-q[i][1],q[i+1][0]-q[i][0]);u=[(x*math.cos(th)+z*math.sin(th),-x*math.sin(th)+z*math.cos(th)) for x,z in q]
                x0,x1=min(v[0] for v in u),max(v[0] for v in u);z0,z1=min(v[1] for v in u),max(v[1] for v in u);A=(x1-x0)*(z1-z0)
                if best is None or A<best[0]: m=((x0+x1)/2,(z0+z1)/2);best=(A,round(m[0]*math.cos(th)-m[1]*math.sin(th),1),round(m[0]*math.sin(th)+m[1]*math.cos(th),1),round(x1-x0,1),round(z1-z0,1),round(-th,3))
            if best and best[0]>18: B.append(list(best[1:]))
    out[k]={'j':J,'b':B};print(k,len(J),len(B))
open(sys.argv[2],'w').write('// Data peta: (c) kontributor OpenStreetMap, lisensi ODbL. j=[lebar,satuArah,bundaran,titik], b=[x,z,panjang,lebar,sudut]\nexport const PETA='+json.dumps(out,separators=(',',':'))+';\n')
