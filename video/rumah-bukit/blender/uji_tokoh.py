import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dasar as D; from render import *
out=sys.argv[1]; w=int(sys.argv[2]); spl=int(sys.argv[3]); cl=sys.argv[4]
sc=D.mulai(); import alam as A; from orang import *; from kambing import Kambing
A.langit("siang"); v,f=A.kisi(A.rentang(-6,6,1),A.rentang(-4,6,1),lambda x,y:0); D.mesh("l",v,f,D.polos("lantai","#8FAE6A",.9))
siap(sc,w,spl)
if cl=="badan":
    a=Orang(); a.atur(pose(tl=(.42,-.22,.95),arl=(.3,-.6,.6),kepala=(12,0,3)))
    k=Kambing(); k.atur(p=(.95,.15,0),hadap=-35); a.akar.location.x=-.35
    bidik((.25,-5.4,1.1),(.25,0,.75),50)
elif cl=="kambing":
    k=Kambing(); k.atur(hadap=-15); bidik((.3,-3.4,.95),(0,-.1,.62),70)
else:
    a=Orang(); a.atur(pose(kepala=(0,0,0),mulut=float(sys.argv[5]),mata=float(sys.argv[6]),senyum=float(sys.argv[7]),alis=float(sys.argv[8]),alis_m=float(sys.argv[9])))
    bidik((.35,-2.2,1.42),(0,0,1.36),85)
foto(sc,out)
