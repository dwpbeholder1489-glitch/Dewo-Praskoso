# Ekstrak API OpenStreetMap (ODbL, (c) kontributor OpenStreetMap) -> meter. Pusat = menara utama; x = timur, z = selatan.
# python3 -I olah_peta.py himeji.xml peta.js    (bbox 134.6880,34.8350,134.6970,34.8415)
import sys,math,json,xml.etree.ElementTree as E
r=E.parse(sys.argv[1]).getroot();LA,LO=34.83939,134.69390;kx=111320*math.cos(math.radians(LA))
N={i.get('id'):(round((float(i.get('lon'))-LO)*kx,1),round(-(float(i.get('lat'))-LA)*110940,1)) for i in r.iter('node')}
T=lambda e:{t.get('k'):t.get('v') for t in e.findall('tag')}
W={w.get('id'):[N[d.get('ref')] for d in w.iter('nd') if d.get('ref') in N] for w in r.iter('way')}
X0,X1,Z0,Z1=-560,340,-320,500
dl=lambda p:any(X0<a<X1 and Z0<b<Z1 for a,b in p)
def kotak(q):
    best=None
    for i in range(len(q)-1):
        if math.dist(q[i],q[i+1])<1: continue
        th=math.atan2(q[i+1][1]-q[i][1],q[i+1][0]-q[i][0]);c,s=math.cos(th),math.sin(th);u=[(x*c+z*s,-x*s+z*c) for x,z in q]
        x0,x1=min(v[0] for v in u),max(v[0] for v in u);z0,z1=min(v[1] for v in u),max(v[1] for v in u);A=(x1-x0)*(z1-z0)
        if best is None or A<best[0]: m=((x0+x1)/2,(z0+z1)/2);best=(A,round(m[0]*c-m[1]*s,1),round(m[0]*s+m[1]*c,1),round(x1-x0,1),round(z1-z0,1),round(-th,3))
    return best
luas=lambda q:abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(q,q[1:]+q[:1])))/2
O=dict(air=[],pulau=[],b=[],tembok=[],pohon=[],jalan=[])
def bangunan(t,q,no):
    k=kotak(q)
    if k and k[0]>6: O['b'].append([*k[1:],round(luas(q)/k[0],2)]);  \
        (abs(k[1])<130 and -90<k[2]<90 or -150<k[1]<-40 and 340<k[2]<420) and len(sys.argv)>3 and print(no,k,round(luas(q)/k[0],2),t.get('name'),t.get('height'),q if len(q)<16 else len(q))
for w in r.iter('way'):
    t=T(w);p=W[w.get('id')]
    if len(p)<2 or not dl(p): continue
    if t.get('natural')=='water': O['air'].append(p)
    elif 'building' in t: bangunan(t,p,w.get('id'))
    elif t.get('barrier') in('wall','retaining_wall') or t.get('historic')=='citywalls': O['tembok'].append([1 if t['barrier']=='wall' else 2 if 'barrier' in t else 3,p])
    elif 'highway' in t:
        L={'secondary':14,'tertiary':10,'unclassified':7,'residential':6,'service':4.5,'pedestrian':6,'footway':3,'path':2.5}.get(t['highway'])
        if L: O['jalan'].append([L,p]); (t.get('bridge') and len(sys.argv)>3 and print('JEMBATAN',t.get('name'),p))
for m in r.iter('relation'):
    t=T(m)
    if t.get('type')!='multipolygon': continue
    for x in m.findall('member'):
        p=W.get(x.get('ref'),[])
        if len(p)<4 or not dl(p): continue
        if t.get('natural')=='water': O['air' if x.get('role')=='outer' else 'pulau'].append(p)
        elif 'building' in t and x.get('role')=='outer': bangunan(t,p,'rel'+m.get('id'))
for n in r.iter('node'):
    t=T(n)
    if t.get('natural')=='tree' and dl([N[n.get('id')]]): O['pohon'].append(N[n.get('id')])
    if len(sys.argv)>3 and ('gate' in t.get('barrier','') or 'Gate' in t.get('name:en','')): print('GERBANG',t.get('name'),t.get('name:en'),N[n.get('id')])
print({k:len(v) for k,v in O.items()})
open(sys.argv[2],'w').write('// Data peta: (c) kontributor OpenStreetMap, lisensi ODbL. b=[x,z,panjang,lebar,sudut,isi], tembok=[jenis 1 dinding/2 penahan,titik], jalan=[lebar,titik]\nexport const PETA='+json.dumps(O,separators=(',',':'))+';\n')
