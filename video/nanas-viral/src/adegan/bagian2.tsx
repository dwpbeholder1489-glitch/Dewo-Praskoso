import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Benda, Gelap, Gelembung, Latar, Tokoh } from "../komponen";
import { Chip, Guncang, KataBesar, Muncul, PunchIn, useAt, usePegas } from "../gerak";
import { Bilah, Donat, GarisWaktu, GrafikGaris, Hitung, KartuData, Kinetik, LabelSimulasi, Panel, Tag } from "../mg";
import { AMAN, DATA, DISPLAY, W } from "../tema";

const Atas = () => <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,10,20,.88) 0%, rgba(7,10,20,0) 42%)" }} />;

// 15 — Lalu zaman berubah (garis waktu)
export const A_Zaman = () => (
  <Gelap>
    <Tag teks="Zaman berubah" dari={0} x={AMAN.kiri} y={AMAN.atas + 20} />
    <GarisWaktu dari={0} durasi={44} x={AMAN.kiri + 20} y={560} lebar={820} awal={1700} akhir={2026} titik={[1700, 1800, 1900, 2026]} />
  </Gelap>
);

// 16 — budidaya, transportasi, perdagangan → harga jatuh
export const A_Dagang = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Harga nanas *jatuh*" dari={2} y={250} ukuran={100} lebar={920} />
      <GrafikGaris dari={4} durasi={at(58.6) - 12} x={AMAN.kiri + 30} y={520} lebar={800} tinggi={560} judul="Harga nanas · ilustrasi" max={110}
        seri={[{ nilai: [100, 97, 90, 72, 50, 32, 20, 12, 8, 6], warna: W.kuning }]} sumbuX={["1700", "1800", "1900", "2026"]}
        catatan={[[2, "🌱 Budidaya", at(54.4), 0], [5, "🚚 Transportasi", at(56.0)], [8, "🛒 Perdagangan", at(57.6)]]} />
      <LabelSimulasi y={1185} teks="ILUSTRASI · BUKAN DATA SEJARAH" />
    </Gelap>
  );
};

// 17 — dulu simbol kemewahan (nampan perak)
export const A_Dulu = () => (
  <Latar nama="meja_nanas" skala={1.08} zoom={0.04} asal="50% 45%">
    <Atas />
    <Tag teks="Dulu" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
    <Kinetik teks={"_Simbol_\n_kemewahan_"} dari={4} y={290} ukuran={150} gaya="serif" aksen={W.putih} tinggiBaris={0.95} />
  </Latar>
);

// 18 — sekarang dipotong abang rujak
export const A_Abang = () => (
  <Gelap>
    <Tag teks="Sekarang" dari={0} x={AMAN.kiri} y={AMAN.atas + 20} />
    <Kinetik teks={"Dipotong di\n*pinggir jalan*"} dari={4} y={290} ukuran={110} />
    <Benda nama="gerobak_rujak" x={650} y={900} lebar={820} />
    <Tokoh nama="abang_nanas_senyum" x={230} kaki={1280} tinggi={520} kedip />
  </Gelap>
);

// 19 — dari simbol kekayaan → teman sambal kacang (+ status sosial anjlok)
export const A_Karier = () => {
  const at = useAt();
  const Kotak: React.FC<{ nama: string; judul: string; dari: number; x: number }> = ({ nama, judul, dari, x }) => (
    <Muncul dari={dari} style={{ left: x, top: 300 }}>
      <div style={{ width: 380, borderRadius: 30, overflow: "hidden", border: "3px solid rgba(255,255,255,.2)", background: "#16213B", boxShadow: "0 24px 60px rgba(0,0,0,.45)" }}>
        <img src={staticFile(`3d/${nama}.png`)} style={{ width: 380, height: 400, objectFit: "cover" }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 40, color: W.putih, padding: "14px 18px", textAlign: "center", textTransform: "uppercase" }}>{judul}</div>
      </div>
    </Muncul>
  );
  return (
    <Gelap>
      <Kotak nama="meja_nanas" judul="Simbol kekayaan" dari={at(65.6)} x={70} />
      <Muncul dari={at(66.6)} style={{ left: 474, top: 480 }}><div style={{ fontFamily: DISPLAY, fontSize: 100, color: W.kuning }}>→</div></Muncul>
      <Kotak nama="gerobak_rujak" judul="Teman sambal kacang" dari={at(67.2)} x={590} />
      <Bilah dari={at(66.0)} x={AMAN.kiri} y={940} lebar={850} label="Status sosial nanas" nilai={96} ke={4} warna={W.magenta} durasi={50} />
    </Gelap>
  );
};

// 20 — karier yang cukup tragis
export const A_Tragis = () => {
  const at = useAt();
  return (
    <Gelap>
      <PunchIn dari={0} ke={1.06}>
        <Benda nama="nanas_sedih" x={540} y={860} lebar={720} />
      </PunchIn>
      <KataBesar dari={at(69.9)} teks="TRAGIS." y={320} />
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
      <Kinetik teks={"Nanasnya\n_nggak berubah._"} dari={2} y={260} ukuran={110} keluarDi={at(73.4)} />
      {f >= at(73.6) && (
        <div style={{ position: "absolute", left: 90, right: 150, top: 300, borderRadius: 36, background: "linear-gradient(160deg, rgba(36,49,84,.95), rgba(16,23,42,.95))", border: `3px solid ${W.kuning}`, transform: `perspective(1600px) rotateY(${putar}deg)`, padding: "44px 46px", boxShadow: "0 30px 80px rgba(0,0,0,.5)" }}>
          <div style={{ fontFamily: DATA, fontSize: 28, fontWeight: 700, color: W.kuning, letterSpacing: 4 }}>ISTILAH · /ke·lang·ka·an/</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 150, color: W.putih, lineHeight: 1, marginTop: 10, textTransform: "uppercase" }}>Kelangkaan</div>
          <div style={{ fontFamily: DATA, fontSize: 40, fontWeight: 500, color: W.abu, marginTop: 18, lineHeight: 1.3 }}>Seberapa <span style={{ color: W.putih, fontWeight: 700 }}>susah</span> sesuatu didapat.</div>
          <div style={{ display: "flex", gap: 40, marginTop: 34, fontFamily: DATA, fontWeight: 700, fontSize: 28, color: W.abu }}>
            <div>LANGKA <span style={{ color: W.kuning, fontSize: 40 }}>● ●</span></div>
            <div>MELIMPAH <span style={{ color: W.abu, fontSize: 40, letterSpacing: -6 }}>●●●●●●●</span></div>
          </div>
        </div>
      )}
      <Benda nama="nanas" x={540} y={1110} lebar={300} />
    </Gelap>
  );
};

// 23–25 — siklus: langka → semua pengen; semua punya → nggak menarik (grafik dua garis)
export const A_Siklus = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Susah didapat\n= *makin dicari*"} dari={at(76.3)} y={250} ukuran={100} keluarDi={at(82.7)} />
      <Kinetik teks={"Semua punya\n= _membosankan_"} dari={at(83.0)} y={250} ukuran={100} />
      <GrafikGaris dari={at(76.2)} durasi={at(85.4) - at(76.2)} x={AMAN.kiri + 30} y={590} lebar={800} tinggi={500} max={135}
        seri={[
          { nilai: [20, 45, 75, 96, 90, 62, 32, 12], warna: W.kuning, label: "Daya tarik" },
          { nilai: [2, 4, 8, 16, 32, 58, 82, 96], warna: "#7DD3FC", label: "Yang sudah punya", isi: false, putus: true },
        ]}
        sumbuX={["Langka", "", "", "Melimpah"]} 
        catatan={[[3, "Semua pengen punya", at(80.7)], [7, "Nggak menarik lagi", at(84.0)]]} />
    </Gelap>
  );
};

// 26 — penyakit yang sama → pemilik bisnis (pindah ke toko)
export const A_Penyakit = () => (
  <Latar nama="latar_toko" skala={1.05} zoom={0.08}>
    <Atas />
    <Tag teks="Pemilik bisnis" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
    <Kinetik teks={"Penyakit\nyang _sama…_"} dari={6} y={290} ukuran={140} />
  </Latar>
);

// 27–30 — nemu produk viral: antre, stok habis, margin gede (kartu data)
export const A_Viral = () => {
  const at = useAt();
  return (
    <Latar nama="latar_toko" skala={1.1} blur={6} gelap={0.55}>
      <Tag teks="Produk viral" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
      <Benda nama="produk_viral" x={270} y={560} lebar={400} masuk={at(92.2)} putar={-6} />
      <KartuData dari={at(94.3)} x={500} y={300} lebar={460} label="Antrean pembeli" nilai={<><Hitung dari={at(94.3)} durasi={30} ke={87} /> orang</>} chip="▲ ramai" />
      <KartuData dari={at(95.95)} x={500} y={560} lebar={460} label="Sisa stok" nilai={<Hitung dari={at(95.95)} durasi={22} awal={240} ke={0} format={(n) => (n < 1 ? "HABIS" : `${Math.round(n)} pcs`)} />} chip="⚠ habis" chipWarna={W.magenta} />
      <KartuData dari={at(97.55)} x={500} y={820} lebar={460} label="Margin" nilai={<><Hitung dari={at(97.55)} durasi={20} ke={40} />%</>} chip="▲ gede" />
      <LabelSimulasi x={500} y={1100} teks="ANGKA SIMULASI" />
    </Latar>
  );
};

// 31 — insting bisnis kelas dunia (kacamata hitam)
export const A_Insting = () => {
  const at = useAt();
  return (
    <PunchIn dari={at(100.5)} ke={1.07} asal="40% 50%">
      <Latar nama="latar_toko" skala={1.1} blur={4} gelap={0.4}>
        <Tokoh nama="juragan_kacamata_pamer_senyum" x={330} kaki={1330} tinggi={720} />
        <Panel dari={at(98.9)} x={536} y={396} lebar={468} tinggi={270} />
        <Bilah dari={at(99.0)} x={560} y={420} lebar={420} label="Lama jualan" nilai={5} teks={() => "7 hari"} warna={W.abu} />
        <Bilah dari={at(100.6)} x={560} y={560} lebar={420} label="Percaya diri" nilai={100} warna={W.kuning} />
        <Muncul dari={at(100.8)} style={{ left: 560, top: 720 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 54, color: W.malam, background: W.kuning, padding: "10px 22px", borderRadius: 14, transform: "rotate(-3deg)", textTransform: "uppercase" }}>Insting: level dewa</div>
        </Muncul>
      </Latar>
    </PunchIn>
  );
};

// 32 — supplier nawarin stok tambahan
export const A_Supplier = () => {
  const at = useAt();
  return (
    <Gelap>
      <Tag teks="Supplier datang" dari={0} x={AMAN.kiri} y={AMAN.atas + 20} />
      <Benda nama="truk" x={540} y={620} lebar={820} />
      <KartuData dari={at(103.6)} x={AMAN.kiri} y={900} lebar={500} label="Tawaran stok" nilai={<><Hitung dari={at(103.6)} durasi={28} ke={30} /> dus</>} chip="harga khusus 😉" />
      <Benda nama="tumpukan_dus" x={820} y={1030} lebar={340} masuk={at(103.8)} />
    </Gelap>
  );
};

// 33 — "Ambil semuanya, Pak!"
export const A_Ambil = () => {
  const at = useAt();
  return (
    <Guncang dari={at(105.6)} kuat={12}>
      <Latar nama="latar_toko" skala={1.06} gelap={0.2}>
        <Tokoh nama="juragan_tunjuk_senyum" x={380} kaki={1300} tinggi={660} cermin />
        <Muncul dari={at(105.55)} style={{ left: 360, top: 330 }}>
          <Gelembung teks="Ambil semuanya, Pak!" x={0} y={0} lebar={580} ekor="kiri" teriak />
        </Muncul>
      </Latar>
    </Guncang>
  );
};

// 34–38 — analisis? riset? pokoknya feeling (checklist + meteran feeling)
export const A_Feeling = () => {
  const at = useAt();
  const baris: [number, number, string, string][] = [[107.35, 109.0, "Analisis pasar", "Nggak perlu"], [110.2, 111.4, "Riset permintaan", "Kelamaan"]];
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Tag teks="Cara ambil keputusan" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
      <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, top: 300, display: "flex", flexDirection: "column", gap: 22 }}>
        {baris.map(([t1, t2, a, b], i) => (
          f >= at(t1) ? (
            <Muncul key={i} dari={at(t1)} style={{ position: "relative" }} skala={false}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 28px", borderRadius: 22, background: "rgba(36,49,84,.85)", border: "2px solid rgba(255,255,255,.12)" }}>
                <span style={{ fontFamily: DATA, fontWeight: 700, fontSize: 42, color: f >= at(t2) ? W.abu : W.putih, textDecoration: f >= at(t2) ? "line-through" : undefined, textDecorationThickness: 4 }}>{a}?</span>
                {f >= at(t2) && <span style={{ fontFamily: DATA, fontWeight: 700, fontSize: 32, color: W.malam, background: W.magenta, borderRadius: 999, padding: "6px 16px" }}>✕ {b}</span>}
              </div>
            </Muncul>
          ) : null
        ))}
      </div>
      <Donat dari={at(112.6)} x={540} y={900} r={190} nilai={100} label="Feeling" warna={W.kuning} />
      <Muncul dari={at(113.0)} style={{ left: 640, top: 690 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 52, color: W.malam, background: W.kuning, padding: "6px 18px", borderRadius: 12, transform: "rotate(8deg)", textTransform: "uppercase" }}>Pokoknya!</div>
      </Muncul>
    </Gelap>
  );
};

// 39 — Sebulan kemudian…
export const A_Sebulan = () => (
  <Gelap>
    <Kinetik teks={"Sebulan\n_kemudian…_"} dari={2} y={680} ukuran={170} rata="center" x={40} lebar={1000} jeda={5} />
  </Gelap>
);

// 40–42 — toko sebelah, harga turun, pelanggan pindah (grafik penjualan anjlok)
export const A_Pasar = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Penjualan *anjlok*" dari={2} y={250} ukuran={110} />
      <GrafikGaris dari={4} durasi={at(121.8) - 12} x={AMAN.kiri + 30} y={520} lebar={800} tinggi={560} judul="Penjualan per minggu · simulasi" max={270}
        seri={[{ nilai: [30, 90, 150, 190, 175, 120, 70, 35, 14], warna: W.magenta }]} sumbuX={["Mg 1", "Mg 3", "Mg 5", "Mg 7", "Mg 9"]}
        nilaiUjung={(v) => `${Math.round(v)} pcs`}
        catatan={[[4, "🏪 Toko sebelah ikut jual", at(116.0)], [6, "🏷️ Harga turun", at(118.3)], [8, "🏃 Pelanggan pindah", at(120.0)]]} />
      <LabelSimulasi y={1185} teks="ANGKA SIMULASI" />
    </Gelap>
  );
};

// 43 — tiga puluh kardus di gudang
export const A_Gudang = () => {
  const at = useAt();
  return (
    <Latar nama="gudang_museum" skala={1.12} zoom={-0.08} asal="50% 50%" gelap={0.25}>
      <Atas />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 260, fontFamily: DATA, fontWeight: 700, color: W.putih, lineHeight: 1 }}>
        <div style={{ fontSize: 28, letterSpacing: 4, color: W.kuning }}>MASIH DI GUDANG</div>
        <div style={{ fontSize: 210, letterSpacing: -8 }}><Hitung dari={at(123.3)} durasi={at(125.8) - at(123.3)} ke={30} /><span style={{ fontFamily: DISPLAY, fontSize: 90, letterSpacing: 0, marginLeft: 20 }}>KARDUS</span></div>
      </div>
      <KartuData dari={at(124.6)} x={AMAN.kiri} y={1000} lebar={430} label="Uang tertahan" nilai={<span style={{ fontSize: 58 }}>Rp<Hitung dari={at(124.6)} durasi={30} ke={9} />jt</span>} chip="simulasi" chipWarna={W.abu} />
      <KartuData dari={at(125.2)} x={540} y={1000} lebar={400} label="Habis dalam" nilai={<span style={{ fontSize: 58 }}><Hitung dari={at(125.2)} durasi={30} ke={120} /> hari</span>} chip="lambat" chipWarna={W.magenta} />
    </Latar>
  );
};

// 44–46 — Selamat! bukan pedagang, kurator museum
export const A_Museum = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Latar nama="gudang_museum" skala={1.04}>
      <Atas />
      <Tokoh nama="juragan_bingung_sedih" x={820} kaki={1320} tinggi={580} kedip />
      {f < at(130.0) && <Kinetik teks="Selamat! 🎉" dari={at(127.0)} y={280} ukuran={140} />}
      {f >= at(128.2) && f < at(130.0) && (
        <Muncul dari={at(128.2)} style={{ left: AMAN.kiri, top: 470 }}><Chip teks="Pedagang" tanda="tidak" coret ukuran={50} warna={W.abu} /></Muncul>
      )}
      {f >= at(130.0) && <Tag teks="Jabatan baru" dari={at(130.0)} x={AMAN.kiri} y={AMAN.atas + 20} />}
      <KataBesar dari={at(130.2)} teks={"KURATOR\nMUSEUM"} y={320} ukuran={150} miring={-3} />
    </Latar>
  );
};
