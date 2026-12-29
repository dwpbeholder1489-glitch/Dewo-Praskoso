"""Menyusun narasi (tanpa musik) mengikuti POTONG di src/naskah.ts. python alat/suara.py <potong.json> <narasi.wav> <keluar.wav>"""
import json, sys, wave, numpy as np
P = json.load(open(sys.argv[1])); w = wave.open(sys.argv[2]); r = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
o = np.zeros(int(P["durasi"] * r), np.float32)
for a, b, t in P["potong"]:
    s = x[int(a * r):int(b * r)].copy(); n = int(.008 * r); s[:n] *= np.linspace(0, 1, n); s[-n * 3:] *= np.linspace(1, 0, n * 3); i = int(t * r); o[i:i + len(s)] += s[:len(o) - i]
q = wave.open(sys.argv[3], "wb"); q.setnchannels(1); q.setsampwidth(2); q.setframerate(r); q.writeframes((np.clip(o, -1, 1) * 32767).astype(np.int16).tobytes())
