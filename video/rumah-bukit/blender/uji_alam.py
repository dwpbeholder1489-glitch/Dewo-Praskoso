import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dasar as D; from render import *
which=sys.argv[1]; out=sys.argv[2]; w=int(sys.argv[3]); spl=int(sys.argv[4])
sc=D.mulai(); 
import alam as A, rumah as R
A.awal_alam(sys.argv[5] if len(sys.argv)>5 else "siang")
if which=="potong":
    p=R.profil("lengkung"); A.tanah_atas("bukit",.0,9.); R.potongan(p); R.batu_tanam(p); R.ruang(p,D.bata("bata")); R.lantai_kayu(); R.lengkung(); R.cerobong()
    siap(sc,w,spl); bidik((0,-13,2.6),(0,0,1.2),50)
    D.lampu("POINT",(0,1.2,2.2),60,"#FFC98A",.12)
else:
    p=R.profil("lengkung"); A.tanah_atas("bukit",-9,9.); b=R.bank(p); D.sebar(b,D.RUMPUT,230,atr="rapat"); R.ruang(p,D.bata("bata")); R.lantai_kayu(); R.lengkung(-.2); R.muka_depan(); A.kolam(); R.cerobong(1.6); A.cabang_pohon((-2.2,2.2,A.tinggi(-2.2,2.2)))
    siap(sc,w,spl); bidik((-.8,-14,2.3),(0,0,1.7),44)
t=time.time(); foto(sc,out); print("WAKTU",round(time.time()-t,1)); t=time.time(); foto(sc,out); print("WAKTU2",round(time.time()-t,1))
