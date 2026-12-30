"""Satu sumber waktu film. Angka = detik di rekaman narasi asli (kecepatan 1x). JEDA = hening tambahan sesudah candaan."""
JEDA = [(13.15, .45), (29.0, .55), (42.53, .2), (51.57, .45), (56.14, .55), (68.02, .7), (75.8, .9), (107.27, .6), (119.33, .45)]
PANJANG = 120.70
EKOR = 3.0


def T(o):
    """detik rekaman -> detik film"""
    return o + sum(d for a, d in JEDA if a < o)


# nama, awal, akhir (detik rekaman)
SHOT = [("dompet", 0, 3.95), ("gali", 3.95, 6.42), ("duduk", 6.42, 8.4), ("rebahan", 8.4, 13.16), ("tiang", 13.16, 16.38),
        ("jemur", 16.38, 19.42), ("lendut", 19.42, 22.33), ("lengkung", 22.33, 26.6), ("beban", 26.6, 29.01), ("ember", 29.01, 33.36),
        ("lapis", 33.36, 38.16), ("hanyut", 38.16, 42.54), ("tumbuh", 42.54, 44.35), ("akar", 44.35, 48.12), ("kambing", 48.12, 51.58),
        ("gelap", 51.58, 56.15), ("buka", 56.15, 60.42), ("obeng", 60.42, 62.95), ("gelinding", 62.95, 68.03), ("engsel", 68.03, 71.2),
        ("pengap", 71.2, 75.81), ("cerobong", 75.81, 78.36), ("panas", 78.36, 80.25), ("adem", 80.25, 86.25), ("suhu", 86.25, 89.27), ("tidur", 89.27, 92.68),
        ("pohon", 92.68, 96.33), ("daun", 96.33, 103.5), ("kaget", 103.5, 107.28), ("jadi", 107.28, 110.03), ("palsu", 110.03, 115.1),
        ("pulang", 115.1, 119.34), ("tanya", 119.34, 120.70)]
SHOT = [(n, T(a), T(b)) for n, a, b in SHOT]
SHOT.append(("akhir", SHOT[-1][2], T(PANJANG) + EKOR))
AKHIR = SHOT[-1][2]
if __name__ == "__main__":
    for n, a, b in SHOT:
        print(f"{n:10s} {a:7.2f} {b:7.2f}  {b - a:5.2f}")
