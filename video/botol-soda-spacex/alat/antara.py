"""Frame di antara gambar kunci: tiap piksel dipindah menurut jaraknya ke posisi kamera baru, dua kunci terdekat dipadukan.
python antara.py <jalur.json> <folder kunci> <folder keluar> [nama shot]"""
import os, sys, json, OpenEXR, numpy as np, cv2, numba as nb
J, KD, OUT = sys.argv[1:4]; PILIH = sys.argv[4] if len(sys.argv) > 4 else ""; W = int(os.environ.get("LEBAR", 1080)); H = W * 16 // 9; os.makedirs(OUT, exist_ok=True)
def matriks(k):
    p, t = np.array(k["p"], float), np.array(k["t"], float); d = t - p; d /= np.linalg.norm(d); r = np.cross(d, [0, 0, 1]); r /= np.linalg.norm(r); return p, np.stack([r, np.cross(r, d), d]), k["lens"] / 36 * H
@nb.njit(parallel=False, fastmath=True, cache=True)
def tebar(D, p0, R0, f0, p1, R1, f1):
    """jarak sumber → peta jarak di kamera tujuan (z-buffer, tapak 2x2)"""
    h, w = D.shape; Z = np.full((h, w), 1e9, np.float32); M = R1 @ R0.T; T = R1 @ (p0 - p1)
    for y in range(h):
        for x in range(w):
            z = D[y, x]; a = (x + .5 - w / 2) / f0 * z; b = -(y + .5 - h / 2) / f0 * z
            c = M[2, 0] * a + M[2, 1] * b + M[2, 2] * z + T[2]
            if c < .05: continue
            u = (M[0, 0] * a + M[0, 1] * b + M[0, 2] * z + T[0]) / c * f1 + w / 2 - .5; v = -(M[1, 0] * a + M[1, 1] * b + M[1, 2] * z + T[1]) / c * f1 + h / 2 - .5
            i, j = int(np.floor(u)), int(np.floor(v))
            for q in (j, j + 1):
                for s in (i, i + 1):
                    if 0 <= q < h and 0 <= s < w and c < Z[q, s]: Z[q, s] = c
    return Z
@nb.njit(parallel=False, fastmath=True, cache=True)
def ambil(Z, D, p0, R0, f0, p1, R1, f1):
    """tiap piksel tujuan (jarak Z) → koordinat di gambar sumber + sah/tidak"""
    h, w = Z.shape; mx = np.zeros((h, w), np.float32); my = np.zeros((h, w), np.float32); ok = np.zeros((h, w), np.float32); M = R0 @ R1.T; T = R0 @ (p1 - p0)
    for y in range(h):
        for x in range(w):
            z = Z[y, x]; a = (x + .5 - w / 2) / f1 * z; b = -(y + .5 - h / 2) / f1 * z; c = M[2, 0] * a + M[2, 1] * b + M[2, 2] * z + T[2]
            if c < .05: continue
            u = (M[0, 0] * a + M[0, 1] * b + M[0, 2] * z + T[0]) / c * f0 + w / 2 - .5; v = -(M[1, 0] * a + M[1, 1] * b + M[1, 2] * z + T[1]) / c * f0 + h / 2 - .5
            mx[y, x] = u; my[y, x] = v; i, j = int(round(u)), int(round(v))
            if 0 <= i < w and 0 <= j < h: ok[y, x] = max(.004, min(1., min(i + 1, w - i, j + 1, h - j) / 90.)) * (1. if abs(D[j, i] - c) < .04 * c + .03 else (.02 if D[j, i] > c else 0.))
    return mx, my, ok
def muat(n, f):
    b = cv2.imread(f"{KD}/{n}_{f:05d}.jpg").astype(np.float32); c = OpenEXR.File(f"{KD}/{n}_{f:05d}.exr").channels(); d = next(iter(c.values())).pixels; d = (d[..., 0] if d.ndim == 3 else d).astype(np.float32); d = np.minimum(d, 900.)
    if b.shape[:2] != (H, W): b = cv2.resize(b, (W, H), interpolation=cv2.INTER_CUBIC); d = cv2.resize(d, (W, H), interpolation=cv2.INTER_NEAREST)
    return b, d
def shot(s):
    n = s["nama"]; K = s["kunci"]; g = {}
    for i, k in enumerate(s["semua"]):
        f = s["f0"] + i; o = f"{OUT}/{f:05d}.jpg"; j = max(q for q in range(len(K)) if K[q]["f"] <= f); a, b = K[j], K[min(j + 1, len(K) - 1)]; t = 0 if a["f"] == b["f"] else (f - a["f"]) / (b["f"] - a["f"])
        for q in [q for q in g if q not in (a["f"], b["f"])]: del g[q]
        for q in (a, b):
            if q["f"] not in g: g[q["f"]] = muat(n, q["f"])
        if t == 0: cv2.imwrite(o, np.clip(g[a["f"]][0], 0, 255).astype(np.uint8), [1, 95]); continue
        kt = matriks(k); Z = np.full((H, W), 1e9, np.float32); src = [(g[q["f"]], matriks(q), w) for q, w in ((a, 1 - t), (b, t))]
        for (_, D), m, _ in src: Z = np.minimum(Z, tebar(D, *m, *kt))
        lub = Z > 1e8
        if lub.any(): jau = cv2.dilate(np.where(lub, 0, Z).astype(np.float32), np.ones((9, 9))); Z = np.where(lub, np.where(jau > 0, jau, 900), Z).astype(np.float32)
        # buang titik tembus dari belakang: median pada celah kecil
        md = cv2.medianBlur(Z, 3); Z = np.where(Z > md * 1.05, md, Z).astype(np.float32)
        A = np.zeros((H, W, 3), np.float32); B = np.zeros((H, W), np.float32) + 1e-18
        for (I, D), m, w in src:
            mx, my, ok = ambil(Z, D, *m, *kt); ok = np.minimum(ok, cv2.GaussianBlur(cv2.erode(ok, np.ones((3, 3))), (3, 3), 0) + ok * .05); c = cv2.remap(I, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); w2 = (ok * (w * w * (3 - 2 * w) + .001)); A += c * w2[..., None]; B += w2
        R = A / B[..., None]; sah = (B > 3e-6).astype(np.float32)
        if sah.min() < 1:  # tidak terlihat dari kunci mana pun: isi halus dari sekitarnya
            isi_ = np.zeros_like(R); per = sah
            for r in (6, 18, 54, 160):
                q = cv2.boxFilter(sah, -1, (r * 2 + 1,) * 2); h = cv2.boxFilter(R * sah[..., None], -1, (r * 2 + 1,) * 2) / np.maximum(q, 1e-6)[..., None]; k = (per < .5) & (q > .02); isi_[k] = h[k]; per = np.where(k, 1, per)
            R = np.where(sah[..., None] > .5, R, isi_)
        cv2.imwrite(o, np.clip(R, 0, 255).astype(np.uint8), [1, 95])
    print("jadi", n, flush=True)
cv2.setNumThreads(1)
if __name__ == "__main__":
    from multiprocessing import Pool
    L = [s for s in json.load(open(J)) if PILIH in s["nama"] and all(os.path.exists(f"{KD}/{s['nama']}_{k['f']:05d}.exr") for k in s["kunci"])]
    # pecah tiap shot jadi potongan antar-kunci supaya 4 inti terpakai
    P = []
    for s in L:
        for j in range(max(1, len(s["kunci"]) - 1)):
            f0 = s["kunci"][j]["f"]; f1 = s["kunci"][j + 1]["f"] if j + 2 < len(s["kunci"]) else s["f1"]; P.append({**s, "f0": f0, "kunci": s["kunci"][j:j + 2], "semua": s["semua"][f0 - s["f0"]:f1 - s["f0"]]})
    with Pool(4) as p: p.map(shot, P, chunksize=1)
