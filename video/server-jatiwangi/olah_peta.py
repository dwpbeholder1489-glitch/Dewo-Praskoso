# OpenStreetMap (ODbL, (c) kontributor OpenStreetMap) -> jalan & tapak bangunan, meter. x = timur, z = selatan.
# python3 olah_peta.py ways.json > peta.js ; pusat: -6.7445, 108.2300
import json,math,sys
la,lo=-6.7445,108.2300;kx=111320*math.cos(math.radians(la));T=lambda p:(round((p[1]-lo)*kx,1),round(-(p[0]-la)*110574,1))
LB={'trunk':12,'secondary':8,'tertiary':7,'unclassified':5,'residential':4,'living_street':3.5,'service':3.5}
J=[];B=[];R=[]
for w in json.load(open(sys.argv[1])):
    t=w['t'];q=[T(p) for p in w['g']]
    if t.get('highway') in LB:
        if t['highway']=='trunk': R.append(q)
        else: J.append([LB[t['highway']],q])
    elif 'building' in t and w['a']>12:
        b=None
        for i in range(len(q)-1):
            if math.dist(q[i],q[i+1])<1.5: continue
            th=math.atan2(q[i+1][1]-q[i][1],q[i+1][0]-q[i][0]);c,s=math.cos(th),math.sin(th);u=[(x*c+z*s,-x*s+z*c) for x,z in q]
            x0,x1=min(v[0] for v in u),max(v[0] for v in u);z0,z1=min(v[1] for v in u),max(v[1] for v in u);A=(x1-x0)*(z1-z0)
            if b is None or A<b[0]: m=((x0+x1)/2,(z0+z1)/2);b=(A,round(m[0]*c-m[1]*s),round(m[0]*s+m[1]*c),round(x1-x0,1),round(z1-z0,1),round(-th,2))
        if b: B.append(b[1:])
# rangkai jalan raya barat -> timur
R=[r if r[0][0]<r[-1][0] else r[::-1] for r in R if len(r)>1];R.sort(key=lambda r:r[0][0]);M=[]
for r in R:
    for p in r:
        if not M or p[0]>M[-1][0]+4: M.append(p)
dump=lambda o:json.dumps(o,separators=(',',':'))
print('// (c) kontributor OpenStreetMap, ODbL. Dibuat olah_peta.py\nexport const RAYA='+dump(M)+';export const JALAN='+dump(J)+';export const BANG='+dump([v for b in B for v in b])+';')
print(len(M),M[0],M[-1],len(J),len(B),file=sys.stderr)
