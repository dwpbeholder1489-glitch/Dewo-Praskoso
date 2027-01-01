# waktu.py : awal tiap shot di film (detik), dari narasi.mp3. 41 shot = 41 kalimat.
# UCAP = suara kalimat mulai terdengar; gambar berganti sedikit lebih dulu.
UCAP = (.37, 3.02, 5.97, 9.01, 10.65, 16.62, 19.18, 23.41, 27.98, 30.35, 32.95, 35.30, 40.31, 44.53, 47.27, 52.07, 56.58, 59.60, 66.57, 70.21, 74.06, 76.47, 79.22,
        85.48, 88.37, 90.71, 92.86, 97.48, 103.17, 105.35, 109.21, 112.74, 114.48, 117.47, 122.80, 126.32, 128.22, 131.82, 135.17, 136.75, 138.77)
AKHIR = 143.2         # shot 41 dibiarkan hening sesudah "nggak gratis" untuk adegan rumput dan HP
AWAL = [0] + [round((t - .15) * 30) for t in UCAP[1:]]
AWAL[38] = round(133.9 * 30)   # shot 39: tombol ditekan berkali-kali selama hening, sebelum "Airnya mati"
AWAL.append(round(AKHIR * 30))
def awal(n): return AWAL[n - 1]
def panjang(n): return AWAL[n] - AWAL[n - 1]
if __name__ == '__main__':
    for n in range(1, 42): print(f'shot {n:2d}  {awal(n)/30:6.2f} - {AWAL[n]/30:6.2f}  {panjang(n):3d} frame')
