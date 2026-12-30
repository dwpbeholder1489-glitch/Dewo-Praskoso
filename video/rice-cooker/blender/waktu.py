"""Satu sumber waktu film. Angka = detik di rekaman narasi (kecepatan 1x, tidak dipercepat).
Awal shot = 0,05 dtk sebelum kalimatnya mulai. JEDA = hening tambahan sesudah candaan, supaya leluconnya sempat terbaca."""
M = [0, 3.37, 4.94, 9.24, 11.12, 13.97, 17.12, 20.47, 23.36, 25.94, 30.48, 33.37, 36.13, 40.38, 44.60, 46.60, 49.00, 52.10, 54.98, 57.72, 61.64,
     64.27, 66.82, 71.41, 74.86, 76.67, 80.10, 84.05, 86.33, 89.54, 91.92, 95.93, 100.11, 101.92, 108.33, 114.71, 117.67, 119.95, 122.56, 124.56, 126.14, 128.36]
PANJANG, EKOR = 129.75, 3.2
JEDA = [(35.75, .55), (64.05, .35), (91.62, .70), (125.88, 1.15), (128.06, .45)]      # sesudah shot 12, 21, 30, 40, 41


def T(o):
    """detik rekaman -> detik film"""
    return o + sum(d for a, d in JEDA if a < o)


AWAL = [T(max(0, m - .05)) for m in M]
AKHIR = T(PANJANG) + EKOR
SHOT = {i + 1: (a, b) for i, (a, b) in enumerate(zip(AWAL, AWAL[1:] + [AKHIR]))}


def lama(n):
    return SHOT[n][1] - SHOT[n][0]


if __name__ == "__main__":
    for n, (a, b) in SHOT.items():
        print(f"{n:3d} {a:7.2f} {b:7.2f} {b - a:5.2f}")
