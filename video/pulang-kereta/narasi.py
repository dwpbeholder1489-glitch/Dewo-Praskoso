# python3 narasi.py suara.wav narasi-asli(mono 48k).wav keluar.wav  -> musik + narasi, musik mengecil saat ada suara
# Tiap baris: potongan rekaman (dari, sampai) -> detik di film. Rekaman lain = ganti tabel ini.
import sys,subprocess,numpy as np,wave
SR=48000
POT=[(.12,2.46,3.3),(2.47,5.62,6.1),(5.63,7.2,11.5),(7.36,10.48,13.4),(10.5,12.0,19.1),(12.05,15.15,21.1),(15.22,17.55,27.3),(17.58,19.3,30.1),(19.42,21.78,33.7),(21.8,24.6,36.5),(24.75,26.7,41.9),(26.75,27.9,44.9),(27.95,31.0,48.75)]
def baca(f,ch,af='anull'):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,ch).astype(float)
m=baca(sys.argv[1],2);s=baca(sys.argv[2],1,'highpass=f=75,equalizer=f=250:t=q:w=1:g=-1.5,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=140:makeup=1.6')[:,0]
n=len(m);v=np.zeros(n);d=np.zeros(n)
for a,b,t in POT:
    x=s[int(a*SR):int(b*SR)].copy();f=int(.02*SR);x[:f]*=np.linspace(0,1,f);g=int(.06*SR);x[-g:]*=np.linspace(1,0,g)
    i=int(t*SR);assert i+len(x)<=n;v[i:i+len(x)]+=x;d[max(0,i-int(.25*SR)):i+len(x)+int(.2*SR)]=1
k=int(.35*SR);w=np.hanning(k);w/=w.sum();N=n+k;d=np.fft.irfft(np.fft.rfft(d,N)*np.fft.rfft(w,N),N)[k//2:k//2+n]  # turun-naik halus
# ruang tipis (gema pendek) supaya suara menyatu dengan film
r=np.random.default_rng(7);L=int(1.1*SR);ir=r.standard_normal((L,2))*np.exp(-np.arange(L)/SR*6.5)[:,None];ir[:int(.018*SR)]=0;ir/=np.sqrt((ir**2).sum(0))
M=n+L;V=np.fft.rfft(v,M);wet=np.stack([np.fft.irfft(V*np.fft.rfft(ir[:,c],M),M)[:n] for c in(0,1)],1)
rms=np.sqrt((v[np.abs(v)>.01]**2).mean());v*=.15/rms;wet*=.15/rms
out=m*(1-d*(1-10**(-11/20)))[:,None]+v[:,None]+wet*.085
aktif=v!=0;print('suara/musik saat bicara: %.1f dB'%(20*np.log10(np.sqrt((v[aktif]**2).mean())/np.sqrt(((m*(10**(-11/20)))[aktif]**2).mean()))))
raw=['ffmpeg','-v','info','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-']
def lufs(x):return float(subprocess.run(raw+['-af','ebur128','-f','null','-'],input=x.tobytes(),capture_output=True).stderr.decode().rsplit('I:',1)[1].split()[0])
out=out*10**((-14-lufs(out))/20)  # satu penguatan tetap (dinamika musik terjaga), puncak dijaga limiter
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-af','aresample=192000,alimiter=limit=.85:attack=4:release=90:level=0,aresample=48000','-ar',str(SR),'-c:a','pcm_s16le',sys.argv[3]],input=out.tobytes(),check=True)
