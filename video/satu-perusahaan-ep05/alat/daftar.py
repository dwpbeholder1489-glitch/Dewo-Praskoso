"""python alat/daftar.py <folder motor> : mencatat gambar motor yang ada → src/motor.json"""
import glob, json, os, sys
d = {os.path.basename(p)[:-5]: 1 for p in sorted(glob.glob(sys.argv[1] + "/*.webp")) if "tmp" not in p}; json.dump(d, open(os.path.join(os.path.dirname(__file__), "../src/motor.json"), "w"), separators=(",", ":")); print(len(d), "gambar motor")
