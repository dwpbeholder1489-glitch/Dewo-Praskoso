"""python alat/daftar.py <folder motor> : mencatat gambar motor yang ada → src/motor.json (folder draf → src/motor-draf.json, supaya draf tidak pernah menimpa daftar film)"""
import glob, json, os, sys
d = {os.path.basename(p)[:-5]: 1 for p in sorted(glob.glob(sys.argv[1] + "/*.webp")) if "tmp" not in p}; json.dump(d, open(os.path.join(os.path.dirname(__file__), "../src/motor-draf.json" if "draf" in sys.argv[1] else "../src/motor.json"), "w"), separators=(",", ":")); print(len(d), "gambar motor")
