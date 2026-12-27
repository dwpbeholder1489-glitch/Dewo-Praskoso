# Musik 120 bpm + efek suara, semuanya sintesis dari kode (tanpa sampel). Jalankan dari folder proyek: python3 suara/suara.py
exec(open('suara/alat_musik.py').read())
from subprocess import run
N_=json.load(open('naskah.json'));B=.5
# ---------- musik: G mayor / E minor, tiap adegan punya susunan sendiri ----------
Em,C_,G,Dm,Am,Bm=(40,(59,64,67)),(36,(60,64,67)),(43,(59,62,67)),(38,(57,62,66)),(45,(60,64,69)),(47,(59,62,66))
def malam(a,b,ak,rame):
    for i in range(int((b-a)*4)):
        t=a+i*.25;r,c=ak[int(t-a)//2%len(ak)];s=i%8
        if s in(0,3,6):put(petik(m(r),.6,.985),t,-9,0,'m')
        if s==4:put(tepuk(),t,-17,.2,'m')
        if s in(0,5):put(kick(),t,-12,0,'m')
        put(kocok(),t,-28 if i%2 else -31,.4,'m')
        n=[76,_,79,_,78,_,75,_,76,_,71,_,_,72,_,71][i%16]
        if n:put(petik(m(n),.5,.98,.8),t,-15,.3,'m')
        if s==2:[put(piano(m(k),.35),t,-22,-.4,'m') for k in c]
        if rame and i%2:put(petik(m(c[i//2%3]+12),.3,.97),t,-22,-.5,'m')
def cerah(a,b,ak,lv,lagu_):
    for i in range(int(round((b-a)*8))):
        t=a+i*.125;r,c=ak[int(t-a+1e-6)//2%len(ak)];s=i%16
        if s%4==0 and lv>0:put(kick(),t,-9,0,'m')
        if s%8==4:put(tepuk(),t,-15,.1,'m')
        if s%2==0:put(kocok(),t,-27 if s%4 else -30,.4,'m')
        if s in(0,6,8,14):put(bas(m(r if s!=14 else r+7),.32),t,-11,0,'m')
        if s in(0,4,6,10,12):  # genjreng
            for j,k in enumerate(c):put(petik(m(k+12),.45,.985,.7),t+j*.011,-21,-.35,'m')
        if lv>1 and s%4==2:[put(marim(m(k+12)),t,-24,.45,'m') for k in c]
        if i%2==0 and lagu_:
            n=lagu_[i//2%len(lagu_)]
            if n and s%4==0:n=min((k+12*o for k in c for o in(0,1,2,3)),key=lambda k:(abs(k-n),k))   # ketukan kuat = nada akor
            if n:put(marim(m(n)),t,-14,.2,'m');lv>1 and put(bell(m(n+12),.8,.25),t,-26,.4,'m')
L1=[79,_,83,_,86,_,83,79, _,81,_,83,79,_,_,_, 78,_,81,_,86,_,84,83, _,81,_,79,81,_,_,_]
L2=[83,_,83,86,_,83,81,_, 79,_,81,_,83,_,_,_, 84,_,84,86,_,84,83,_, 81,_,79,_,78,_,74,_]
L3=[79,83,_,86,_,88,86,_, 83,_,86,_,83,81,_,79, 76,_,79,_,84,_,83,81, 81,_,83,_,86,_,_,_]
malam(0,12,[Em,Em,C_,Bm,Am,Bm],0);malam(12,22,[Em,C_,Am,Bm,Em],1)
for i in range(16):put(petik(m(64+i),.2,.97,.9),22+i*.115,-20+i*.4,(-1)**i*.4,'m')      # naik, lalu lampu menyala
put(gong(m(43),3),24,-14,0,'m');[put(piano(m(k),2.4),24+i*.03,-14,0,'m') for i,k in enumerate((55,59,62,67,71,79))]
cerah(26,32,[G,C_,Dm],0,L1[:8]+L1[8:16]+L1[24:]);cerah(32,44,[G,C_,Em,Dm,G,Dm],1,L1);cerah(44,54,[C_,G,Am,Dm,Dm],1,L2);cerah(54,66,[G,Em,C_,Dm,G,Dm],2,L3)
for i in range(int(6*4)):     # senja: tenang
    t=66+i*.25;r,c=[G,Em,Dm][i//8]
    if i%8==0:[put(epiano(m(k),2.2),t+j*.02,-17,-.3+j*.3,'m') for j,k in enumerate(c)];put(bas(m(r),.6),t,-12,0,'m')
    if i%8==4:put(tepuk(),t,-21,0,'m')
    if i%2==0:put(kocok(),t,-30,.4,'m')
    n=[83,_,_,81,_,79,_,_, 76,_,79,_,_,78,_,_, 74,_,78,_,81,_,86,_][i]
    if n:put(petik(m(n),1.4,.996,.3),t,-14,.25,'m')
cerah(72,80,[G,C_,Dm,G],2,L3)
for f,d in((80,-8),):[put(piano(m(k),1.9),f+i*.02,d-6,0,'m') for i,k in enumerate((43,55,59,62,67,71,79))];put(kick(),f,-8,0,'m');put(bell(m(91),1.8,.6),f+.12,-19,0,'m')
mus=gema(fx,.19,.16,2)
# ---------- efek: satu bunyi bersih per kejadian, tepat di waktu adegannya ----------
bersih(0);log.clear()
P=lambda x,t,db,n,p=0:put(x,t,db,p,n)
geser=lambda t,db=-20:put(sweep(.45,350,2600,.6),t-.27,db,0,'geser')
hap=lambda t,f=1,db=-13:put(pop(f),t-.02,db,0,'hap')
jatuh=lambda t,db=-11:put(thud(),t,db,0,'jatuh')
def bip():a=tt(.09);return at(np.sin(2*PI*1760*a)+.3*np.sin(2*PI*3520*a),.002,.012)
def ding(k=84):return bell(m(k),1.2,.4)
def salah():return np.concatenate([at(kotak(m(52),.16,.5)),at(kotak(m(46),.3,.5))])
for i in range(0,18,2):P(paper(.18),-.7+i*.25+.62,-19,'nota',(-1)**i*.3)
P(clink(),2.5,-15,'laci');P(np.concatenate([click(),click()]),2.52,-16,'laci');geser(4.7)
hap(5.05);[P(key(),5.1+i*.07,-24,'angka') for i in range(9)];hap(6.55,.8);[P(key(),6.6+i*.07,-24,'angka') for i in range(9)]
jatuh(8.0,-7);P(salah(),8.03,-17,'tidak cocok');geser(9.85);hap(10.05,1.5,-11)
geser(12.05,-18);[P(chuff(),12.25+i*.25,-24,'lari',.2) for i in range(5)];hap(14.05,1.2);P(salah(),15.5,-17,'habis');geser(16.9,-18)
for t,f in((18,-11),(19,-10),(20,-9)):jatuh(t,f);P(paper(),t,-20,'tumpuk')
jatuh(22,-6);P(sweep(1.7,300,2600,.85),22.3,-15,'pusaran')
P(click(),23.98,-10,'saklar');P(ding(91),24.02,-15,'terang');jatuh(24.5,-13);geser(27.4)
for i in range(12):hap(27.5+i*.25,.9+i*.07,-19)
P(sweep(1.8,500,3200,.5),28.1,-20,'nota masuk ponsel');jatuh(29.2,-11);P(ding(88),29.55,-17,'papan');P(sweep(1.2,250,2600,.85),30.75,-11,'masuk layar');jatuh(31.9,-10)
for i in range(4):P(bip(),33+i*.5,-13,'pindai');hap(33.27+i*.5,1.3,-19)
geser(35.45);jatuh(35.77,-13);geser(37.35);jatuh(37.5,-8);P(click(),37.5,-14,'grosir');geser(39.8)
for i in range(4):jatuh(40+i*.5,-11);hap(40+i*.5,1+i*.18,-16)
P(ding(88),42,-13,'tersimpan')
for i in range(9):P(nz(.06,900,4200)*np.exp(-tt(.06)/.03),42.08+i*.105,-18,'cetak struk')
P(np.concatenate([ding(83)[:4300],ding(88)]),43.1,-13,'terkirim');geser(43.85,-17)
for i in range(6):hap(44.5+i*.5,1.5-i*.12,-13);P(click(),44.52+i*.5,-20,'stok -1')
geser(47.8,-18);jatuh(48.15,-7);P(paper(.25),48.88,-13,'buka dus')
for i in range(24):P(bub(500+i*32),48.97+i*.045,-21,'botol',(-1)**i*.4)
hap(50.15,.8,-11);geser(51.3,-18)
for i in range(7):P(clink(2093),51.75+i*.14,-17-(i>3)*2,'lonceng',.3)
P(click(),53.12,-13,'tombol belanja');geser(53.9,-17)
for i,t in enumerate((54.6,55.1,55.6,57.05)):P(clink(1200-i*90),t,-13,'roda');jatuh(t,-14)
P(ding(91),57.1,-14,'laba nyambung');geser(58.95,-18)
for i in range(5):hap(60.08+i*.5,1+i*.15,-17);jatuh(60.5+i*.5,-15)
P(ding(91),62.4,-13,'laba');geser(62.8,-18)
for t,f in((63.5,-12),(64,-11),(64.5,-8)):jatuh(t,f)
P(ding(86),64.5,-14,'juara');P(ding(91),64.62,-14,'juara');P(nz(.5,1500,9000)*np.exp(-tt(.5)/.12),64.52,-17,'konfeti');geser(65.9,-17)
for t in(66.5,66.75,67,67.25):P(nz(.2,250,2600)*np.exp(-tt(.2)/.06),t-.03,-14,'rolling door')
jatuh(67.45,-8);geser(67.95)
for i in range(3):hap(68.25+i*.25,1+i*.2,-15)
P(ding(88),69.1,-16,'rekap');P(sweep(.7,400,2800,.6),71.85,-15,'transisi')
for i in range(3):hap(72.1+i*.25,.9+i*.2,-13)
[P(ding((79,83,86,91)[i]),73.3+i*.09,-16,'logo') for i in range(4)]
[P(chuff(),74.2+i*.25,-20,'langkah') for i in range(5)];hap(75.6,1.2,-15);jatuh(76,-12);P(ding(91),76.05,-13,'ajakan')
# suara "blip" maskot: satu suku kata = satu nada pendek
for q in N_['ucap']:
    j=q.get('jeda',.25);w=[k for b in q['baris'] for k in b[0].split()]
    for i,k in enumerate(w):
        v=[c for c in k.lower() if c in'aiueo'][:3] or['a']
        for s,c in enumerate(v):
            f=m({'a':69,'i':76,'u':67,'e':73,'o':71}[c]-(4 if q['t']<24 else 0)+(2 if k[-1]in'?!' and s==len(v)-1 else 0));d=.075;a=tt(d);y=sum(np.sin(2*PI*np.cumsum(f*h*(1+.12*np.sin(PI*a/d)))/SR)/h**1.4 for h in(1,2,3))
            P(at(y*np.sin(PI*a/d)**.6,.004),q['t']+i*j+s*min(.085,j/len(v)*.8),-21,'maskot')
efx=gema(fx,.09,.1,1)*10**(4.5/20)
# ---------- campuran: musik sedikit merunduk saat ada efek ----------
rms=lambda x:np.sqrt((x**2).mean());mus*=10**(-22.5/20)/rms(mus)
e=np.abs(efx).max(1);k=int(.02*SR);e=e[:N//k*k].reshape(-1,k).max(1);h=np.zeros_like(e);g=0
for i,v in enumerate(e):g=max(v,g*.88);h[i]=g
duk=np.interp(np.arange(N),np.arange(len(h))*k,1-.38*np.clip(h/.35,0,1));akhir=np.interp(np.arange(N)/SR,[0,80.6,81.9],[1,1,0])
for nama,y in(('musik',mus*duk[:,None]+efx),('tanpa-musik',efx)):
    wr(f'campur-{nama}-mentah.wav',np.tanh(y*akhir[:,None]*1.1)/1.1)
ks=np.array([t for t,n in log if n not in('maskot','angka')]);print('kejadian efek',len(ks),'durasi',N/SR,'puncak musik',np.abs(mus).max().round(2),'efek',np.abs(efx).max().round(2))

# ---------- periksa: efek utama harus terdengar di atas musik ----------
if __import__('sys').argv[-1]=='cek':
    M=mus*duk[:,None]
    for t,n in log:
        if n in('maskot','angka','geser'):continue
        i=max(0,int(t*SR));w=slice(i,i+int(.12*SR));d=20*np.log10(np.abs(efx[w]).max()/(rms(M[w])+1e-9))
        if d<6:print(f'{t:6.2f} {n:18s} {d:5.1f} dB')
