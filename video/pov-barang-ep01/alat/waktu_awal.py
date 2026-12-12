"""Membuat src/waktu.ts dengan waktu PERKIRAAN (belum ada rekaman suara).
Setiap potongan subtitle punya id; adegan & isyarat visual memakai id (T("bentar")), jadi saat rekaman
datang cukup mengganti angka mulai/akhir di src/waktu.ts — visual otomatis ikut.
Jendela adegan mengikuti storyboard dokumen pemilik (detik)."""
import os, json
ADEGAN = [
  ("s1", 0, 14, [("s1a","Gue sebungkus *mi instan.*"),("modal","Modal gue *dua ribu tujuh ratus,*"),("jual","biasanya dijual *tiga ribu.*"),("sederhana","Hidup gue *sederhana.*"),("pabrik","Lahir di *pabrik,*"),("gudang","dibesarkan di *gudang,*"),("panci","meninggal di *panci.*")]),
  ("s2", 14, 28, [("suatu","Sampai suatu hari, bos gue kena penyakit"),("bahaya","yang cukup berbahaya bagi seorang pedagang:"),("viral","*pengen viral.*"),("promo","Dia bikin promo,"),("turun","harga gue turun jadi *dua ribu lima ratus.*"),("rame","Katanya, biar pelanggan *rame.*")]),
  ("s3", 28, 46, [("antre","Dan bener aja, orang-orang *antre.*"),("dicuekin","Gue yang biasanya dicuekin di rak,"),("greenflag","sekarang direbutin kayak *cowok green flag.*"),("senyum","Bos gue senyum, *kasir bunyi terus,*"),("soldout","story WhatsApp penuh tulisan *SOLD OUT.*"),("mikir","Bahkan gue sempet mikir, *anjir,*"),("hiburan","jangan-jangan gue punya masa depan di *industri hiburan.*")]),
  ("s4", 46, 65, [("bentar","*Tapi bentar,*"),("modal2","modal gue *dua ribu tujuh ratus.*"),("dijual2","Dijual *dua ribu lima ratus.*"),("lewat","Berarti setiap kali gue lewat kasir,"),("hilang200","bos gue kehilangan *dua ratus rupiah* secara bruto."),("seratus","Seratus bungkus terjual, *dua puluh ribu hilang.*"),("listrik","Belum bayar listrik, pegawai, sama biaya operasional.")]),
  ("s5", 65, 72, [("direbus","Lah, yang direbus nanti gue."),("mateng","Kok yang *mateng* keuangannya?")]),
  ("s6", 72, 92, [("bangga","Besoknya bos gue bangga."),("omzet","Katanya *omzet naik.*"),("yanaik","Ya naik, Bang."),("duitmasuk","Duit masuk banyak bukan berarti"),("tersisa","duit yang *tersisa* juga banyak."),("gaji","Ini kayak lo dapet *gaji lima juta,*"),("keluar","pengeluaran *enam juta,*"),("freedom","terus bikin konten tutorial *financial freedom.*")]),
  ("s7", 92, 116, [("keberatan","Masalahnya, gue nggak keberatan dijual murah."),("cumami","Gue cuma mi."),("strategi","Diskon juga bisa jadi *strategi* kalau dihitung,"),("baranglain","misalnya buat menarik pelanggan yang beli barang lain."),("rugiberapa","Tapi kalau nggak tahu *rugi berapa,*"),("beliapa","nggak tahu pelanggan *beli apa lagi,*"),("berhenti","dan nggak tahu kapan promonya *harus berhenti,*"),("bukan","itu *bukan strategi.*"),("sedekah","Itu *sedekah berkedok marketing.*")]),
  ("s8", 116, 140, [("sebelum","Jadi sebelum bikin promo, coba cek"),("cek","*modal, harga jual, margin,* dan isi keranjang pelanggan."),("rakkosong","Jangan cuma bangga lihat *rak kosong.*"),("untung","Bisa jadi yang ikut kosong adalah *keuntungan lo.*")]),
  ("s9", 140, 157, [("sekarang","Sekarang, bisnis lo udah punya sistem"),("produk","buat tahu produk mana yang *beneran menghasilkan uang,*"),("kasirbunyi","bukan cuma bikin kasir bunyi?"),("penasaran","Penasaran gimana caranya?")]),
  ("s10", 157, 165, [("komen","Komen satu kata:"),("prasara","PRASARA.")]),
]
baris = []
for nama, a, b, ch in ADEGAN:
    lead, tail, gap = 0.4, 1.2, 0.35
    tot = sum(len(t.replace("*", "")) + 6 for _, t in ch)
    avail = (b - a) - lead - tail - gap * (len(ch) - 1)
    t = a + lead
    for i, (cid, teks) in enumerate(ch):
        d = avail * (len(teks.replace("*", "")) + 6) / tot
        if nama == "s10":
            d = 1.0 if cid == "komen" else 0.7
            t = a + (0.8 if cid == "komen" else 2.5)
        baris.append((round(t, 2), round(t + d, 2), teks, cid, nama))
        t += d + gap
out = ["/** Waktu narasi (detik). PERKIRAAN dari alat/waktu_awal.py — ganti dengan waktu rekaman suara asli. */",
       "export type Potong = [number, number, string, string, string];",
       "/** [mulai, akhir, teks (*kata* = sorot), id, adegan] */",
       "export const NARASI: Potong[] = ["]
for r in baris:
    out.append("  " + json.dumps(list(r), ensure_ascii=False) + ",")
out += ["];", "export const SUMBER_SUARA = \"perkiraan\"; // ganti \"rekaman\" bila sudah memakai narasi asli", "export const DURASI = 165;", ""]
open(os.path.join(os.path.dirname(__file__), "..", "src", "waktu.ts"), "w").write("\n".join(out))
print(len(baris), "potongan")
