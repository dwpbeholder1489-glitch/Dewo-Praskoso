import React from "react";
import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { Benda, Gelap, Gelembung, Label, Latar, Tokoh } from "../komponen";
import { Chip, Guncang, KataBesar, Ledak, Muncul, PunchIn, useAt, usePegas } from "../gerak";
import { AMAN, FONT, W } from "../tema";

// 15 — Lalu zaman berubah (penghitung tahun)
export const A_Zaman = () => {
  const f = useCurrentFrame();
  const th = Math.round(interpolate(f, [4, 40], [1750, 2026], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <Gelap>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 44, fontWeight: 800, color: W.abu, letterSpacing: 4 }}>ZAMAN BERUBAH</div>
        <div style={{ fontSize: 230, fontWeight: 900, color: W.kuning, letterSpacing: -6, fontVariantNumeric: "tabular-nums" }}>{th}</div>
      </div>
    </Gelap>
  );
};

// 16 — budidaya, transportasi, perdagangan
export const A_Dagang = () => {
  const at = useAt();
  return (
    <Gelap>
      <Muncul dari={at(54.2)} style={{ left: 60, top: 300 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {[0, 1, 2].map((i) => <img key={i} src={staticFile("3d/nanas.png")} style={{ width: 170 }} />)}
        </div>
      </Muncul>
      <Muncul dari={at(54.3)} style={{ left: 640, top: 380 }}><Chip teks="Budidaya" tanda="ya" /></Muncul>
      <Benda nama="truk" x={420} y={760} lebar={620} masuk={at(55.9)} />
      <Muncul dari={at(56.0)} style={{ left: 700, top: 720 }}><Chip teks="Transportasi" tanda="ya" /></Muncul>
      <Benda nama="tumpukan_dus" x={640} y={1080} lebar={460} masuk={at(57.6)} />
      <Muncul dari={at(57.6)} style={{ left: AMAN.kiri, top: 1060 }}><Chip teks="Perdagangan" tanda="ya" /></Muncul>
    </Gelap>
  );
};

// 17 — dulu simbol kemewahan (nampan perak)
export const A_Dulu = () => (
  <Latar nama="meja_nanas" skala={1.08} zoom={0.04} asal="50% 45%">
    <Label teks="DULU" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
  </Latar>
);

// 18 — sekarang dipotong abang rujak
export const A_Abang = () => (
  <Gelap>
    <Label teks="SEKARANG" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
    <Benda nama="gerobak_rujak" x={640} y={820} lebar={900} />
    <Tokoh nama="abang_nanas_senyum" x={230} kaki={1250} tinggi={560} kedip />
  </Gelap>
);

// 19 — dari simbol kekayaan → teman sambal kacang
export const A_Karier = () => {
  const at = useAt();
  const Kotak: React.FC<{ nama: string; judul: string; dari: number; x: number }> = ({ nama, judul, dari, x }) => (
    <Muncul dari={dari} style={{ left: x, top: 420 }}>
      <div style={{ width: 380, borderRadius: 30, overflow: "hidden", border: `5px solid ${W.putih}`, background: "#16213B" }}>
        <img src={staticFile(`3d/${nama}.png`)} style={{ width: 380, height: 420, objectFit: "cover" }} />
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: W.putih, padding: "14px 18px", textAlign: "center" }}>{judul}</div>
      </div>
    </Muncul>
  );
  return (
    <Gelap>
      <Kotak nama="meja_nanas" judul="Simbol kekayaan" dari={at(65.6)} x={70} />
      <Muncul dari={at(66.6)} style={{ left: 478, top: 600 }}><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 90, color: W.kuning }}>→</div></Muncul>
      <Kotak nama="gerobak_rujak" judul="Teman sambal kacang" dari={at(67.2)} x={590} />
    </Gelap>
  );
};

// 20 — karier yang cukup tragis
export const A_Tragis = () => {
  const at = useAt();
  return (
    <Gelap>
      <PunchIn dari={0} ke={1.06}>
        <Benda nama="nanas_sedih" x={540} y={820} lebar={760} />
      </PunchIn>
      <KataBesar dari={at(69.9)} teks="TRAGIS." y={380} />
    </Gelap>
  );
};

// 21–22 — kartu istilah KELANGKAAN
export const A_Langka = () => {
  const at = useAt();
  const p = usePegas(at(73.6), 14);
  const putar = interpolate(p, [0, 1], [90, 0]);
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Muncul dari={2} style={{ left: AMAN.kiri, right: AMAN.kanan, top: 300 }}>
        <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: W.putih }}>Nanasnya nggak berubah.</div>
      </Muncul>
      {f >= at(73.6) && (
        <div style={{ position: "absolute", left: 120, right: 120, top: 470, borderRadius: 40, background: "#16213B", border: `5px solid ${W.kuning}`, transform: `perspective(1600px) rotateY(${putar}deg)`, padding: 50, fontFamily: FONT }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: W.abu, letterSpacing: 3 }}>YANG BERUBAH</div>
          <div style={{ fontSize: 108, fontWeight: 900, color: W.kuning, letterSpacing: -3, lineHeight: 1.05 }}>KELANGKAAN</div>
          <div style={{ fontSize: 40, fontWeight: 600, color: W.putih, marginTop: 20, lineHeight: 1.3 }}>Seberapa susah sesuatu didapat.</div>
        </div>
      )}
      <Benda nama="nanas" x={540} y={1130} lebar={300} />
    </Gelap>
  );
};

// 23–25 — siklus: langka → semua pengen; semua punya → nggak menarik
export const A_Siklus = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const fase2 = f >= at(82.9);
  const bar = (v: number, warna: string, label: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 26 }}>
      <div style={{ width: 300, fontSize: 38, fontWeight: 800, color: W.abu, textAlign: "right" }}>{label}</div>
      <div style={{ width: 460, height: 56, borderRadius: 28, background: "#22304F", overflow: "hidden" }}>
        <div style={{ width: `${v}%`, height: "100%", background: warna, borderRadius: 28 }} />
      </div>
    </div>
  );
  const t1 = interpolate(f, [at(76.5), at(79.5)], [10, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const t2 = interpolate(f, [at(83.0), at(85.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ada = fase2 ? 10 + 82 * t2 : 12;
  const mau = fase2 ? 92 - 80 * t2 : t1;
  return (
    <Gelap>
      <div style={{ position: "absolute", left: 40, top: 360, fontFamily: FONT }}>
        <div style={{ fontSize: 54, fontWeight: 900, color: W.putih, marginLeft: 60, marginBottom: 50 }}>{fase2 ? "Semua orang punya…" : "Susah didapat…"}</div>
        {bar(ada, W.abu, "Yang punya")}
        {bar(mau, mau > 50 ? W.kuning : W.magenta, "Keinginan")}
      </div>
      <Benda nama={fase2 ? "nanas_sedih" : "nanas_sombong"} x={540} y={1080} lebar={380} />
    </Gelap>
  );
};

// 26 — penyakit yang sama → pemilik bisnis (pindah ke toko)
export const A_Penyakit = () => (
  <Latar nama="latar_toko" skala={1.05} zoom={0.08}>
    <Muncul dari={8} style={{ left: AMAN.kiri, right: AMAN.kanan, top: 360 }}>
      <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 80, color: W.putih, background: "rgba(14,20,36,.85)", borderRadius: 30, padding: "20px 30px" }}>Penyakit yang sama…</div>
    </Muncul>
  </Latar>
);

// 27–30 — nemu produk viral: antre, stok habis, margin gede
export const A_Viral = () => {
  const at = useAt();
  const butir: [number, string][] = [[94.4, "Pembeli antre"], [96.0, "Stok habis"], [97.6, "Margin gede"]];
  return (
    <Latar nama="latar_toko" skala={1.06}>
      <Tokoh nama="juragan_berdiri_senyum" x={330} kaki={1300} tinggi={620} kedip />
      <Benda nama="produk_viral" x={790} y={820} lebar={440} masuk={at(92.2)} putar={-6} />
      <Ledak dari={at(92.2)} x={790} y={820} r={200} garis={false} />
      {butir.map(([t, s], i) => (
        <Muncul key={i} dari={at(t)} style={{ left: 560, top: 360 + i * 100 }}>
          <Chip teks={s} tanda="ya" ukuran={40} />
        </Muncul>
      ))}
    </Latar>
  );
};

// 31 — insting bisnis kelas dunia (kacamata hitam)
export const A_Insting = () => {
  const at = useAt();
  return (
    <PunchIn dari={at(100.5)} ke={1.07} asal="40% 50%">
      <Latar nama="latar_toko" skala={1.1} blur={3} gelap={0.25}>
        <Tokoh nama="juragan_kacamata_pamer_senyum" x={420} kaki={1330} tinggi={760} />
        <Muncul dari={at(100.6)} style={{ left: 520, top: 380 }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, color: W.malam, background: W.kuning, padding: "12px 22px", borderRadius: 18, transform: "rotate(5deg)" }}>INSTING BISNIS 💯</div>
        </Muncul>
      </Latar>
    </PunchIn>
  );
};

// 32 — supplier nawarin stok tambahan
export const A_Supplier = () => (
  <Gelap>
    <Label teks="SUPPLIER DATANG" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
    <Benda nama="truk" x={540} y={720} lebar={880} />
    <Benda nama="tumpukan_dus" x={540} y={1110} lebar={420} masuk={20} />
  </Gelap>
);

// 33 — "Ambil semuanya, Pak!"
export const A_Ambil = () => {
  const at = useAt();
  return (
    <Guncang dari={at(105.6)} kuat={12}>
      <Latar nama="latar_toko" skala={1.06} gelap={0.2}>
        <Tokoh nama="juragan_tunjuk_senyum" x={380} kaki={1300} tinggi={660} cermin />
        <Muncul dari={at(105.55)} style={{ left: 360, top: 340 }}>
          <Gelembung teks="Ambil semuanya, Pak!" x={0} y={0} lebar={560} ekor="kiri" teriak />
        </Muncul>
      </Latar>
    </Guncang>
  );
};

// 34–38 — analisis? riset? pokoknya feeling
export const A_Feeling = () => {
  const at = useAt();
  return (
    <Latar nama="latar_toko" skala={1.06} gelap={0.55} blur={5}>
      <div style={{ position: "absolute", left: AMAN.kiri + 20, top: 360, display: "flex", flexDirection: "column", gap: 34 }}>
        <Muncul dari={at(107.35)} style={{ position: "relative" }}><Chip teks="Analisis pasar?" tanda={null} ukuran={52} /></Muncul>
        <Muncul dari={at(109.0)} style={{ position: "relative", marginLeft: 120 }}><Chip teks="Nggak perlu." tanda="tidak" warna={W.abu} ukuran={44} /></Muncul>
        <Muncul dari={at(110.2)} style={{ position: "relative" }}><Chip teks="Riset permintaan?" tanda={null} ukuran={52} /></Muncul>
        <Muncul dari={at(111.4)} style={{ position: "relative", marginLeft: 120 }}><Chip teks="Kelamaan." tanda="tidak" warna={W.abu} ukuran={44} /></Muncul>
      </div>
      <Ledak dari={at(112.85)} x={540} y={1080} r={300} warna={W.kuning} garis={false} />
      <KataBesar dari={at(112.9)} teks="FEELING ✓" y={1000} ukuran={150} />
    </Latar>
  );
};

// 39 — Sebulan kemudian…
export const A_Sebulan = () => (
  <Gelap>
    <Muncul dari={2} style={{ left: 0, right: 0, top: 720 }} skala={false}>
      <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 96, color: W.putih }}>
        SEBULAN<br /><span style={{ color: W.kuning }}>KEMUDIAN…</span>
      </div>
    </Muncul>
  </Gelap>
);

// 40–42 — toko sebelah, harga turun, pelanggan pindah
export const A_Pasar = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const harga = interpolate(f, [at(118.3), at(119.4)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pindah = interpolate(f, [at(120.0), at(121.8)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Gelap>
      <Muncul dari={0} style={{ left: AMAN.kiri, top: 300 }}><Chip teks="Toko sebelah: barang yang sama" tanda={null} ukuran={40} /></Muncul>
      <Benda nama="produk_viral" x={330} y={680} lebar={380} />
      <Benda nama="produk_viral" x={720} y={680} lebar={380} masuk={10} />
      {f >= at(118.3) && (
        <div style={{ position: "absolute", left: 160, top: 900, width: 760, height: 150 }}>
          <svg width={760} height={150}>
            <polyline points={`0,20 ${250 * Math.min(1, harga * 3)},${20 + 40 * Math.min(1, harga * 3)} ${760 * harga},${20 + 110 * harga}`} fill="none" stroke={W.magenta} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ position: "absolute", right: 0, top: -20, fontFamily: FONT, fontWeight: 900, fontSize: 44, color: W.magenta }}>Harga ↓</div>
        </div>
      )}
      {f >= at(120.0) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1100, textAlign: "center", opacity: pindah, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: W.putih }}>
          Pelanggan → <span style={{ color: W.kuning }}>barang viral berikutnya</span>
        </div>
      )}
    </Gelap>
  );
};

// 43 — tiga puluh kardus di gudang
export const A_Gudang = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(124.3), at(126.0)], [0, 30], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <Latar nama="gudang_museum" skala={1.12} zoom={-0.08} asal="50% 50%">
      <Muncul dari={at(124.3)} style={{ left: AMAN.kiri, top: 320 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, color: W.kuning, textShadow: "0 8px 0 rgba(0,0,0,.4)", fontVariantNumeric: "tabular-nums" }}>{n} <span style={{ fontSize: 60, color: W.putih }}>kardus</span></div>
      </Muncul>
    </Latar>
  );
};

// 44–46 — Selamat! bukan pedagang, kurator museum
export const A_Museum = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Latar nama="gudang_museum" skala={1.04}>
      <Tokoh nama="juragan_bingung_sedih" x={820} kaki={1320} tinggi={580} kedip />
      {f < at(130.0) && (
        <Muncul dari={at(127.0)} style={{ left: AMAN.kiri, top: 330 }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 96, color: W.kuning }}>SELAMAT! 🎉</div>
        </Muncul>
      )}
      {f >= at(128.2) && f < at(130.0) && (
        <Muncul dari={at(128.2)} style={{ left: AMAN.kiri, top: 470 }}><Chip teks="Pedagang" tanda="tidak" coret ukuran={50} warna={W.abu} /></Muncul>
      )}
      <KataBesar dari={at(130.2)} teks={"KURATOR\nMUSEUM"} y={340} ukuran={140} miring={-3} />
      <Ledak dari={at(130.15)} x={540} y={470} r={340} warna={W.magenta} garis={false} />
    </Latar>
  );
};
