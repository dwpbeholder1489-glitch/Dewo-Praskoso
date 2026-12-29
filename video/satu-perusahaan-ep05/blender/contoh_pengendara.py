import sys, os
H = os.path.dirname(os.path.abspath(__file__)); AR = sys.argv[1:]
src = open(H + "/contoh_motor.py").read().replace('exec(open(H + "/motor.py").read())', 'exec(open(H + "/motor.py").read()); exec(open(H + "/pengendara.py").read())').replace("gerak(M_, standar=True)", "ISI[AR[4]](M_); jalankan(M_, 0, .22, .16)").replace("c.lens = 62", "c.lens = 46").replace("(-.13, 0, .56)", "(-.13, 0, .86)")
ISI = {"matic": lambda m: naikkan(m, "matic", bawaan=("tas", "#E2502F", "#FFFFFF")), "bebek": lambda m: naikkan(m, "bebek", "#2F6FD8", "#FFFFFF", "#F2F2F0", "#2F6FD8", bawaan=("paket", 3)), "bongsor": lambda m: naikkan(m, "bongsor", "#F2A91C", "#1B1D24", "#1D1F26", "#F2A91C", penumpang=("#C9466B", "#F2A91C", "#4A5568"))}
exec(src)
