import { interpolate, useCurrentFrame } from "remotion";
import { Benda, Gelap, Latar, Tokoh } from "../komponen";
import { Chip, Guncang, KataBesar, Ledak, Muncul, useAt } from "../gerak";
import { Bilah, Kinetik, LabelSimulasi, Panel, Stabilo, Tag } from "../mg";
import { Debu, Kabut, Kacang, Sejarah, Stempel, Tudung } from "../ku";
import { AMAN, DATA, DISPLAY, W } from "../tema";

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 0 — "Bayangin lo punya bisnis."
export const A_Hook = () => {
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Tag teks="Ide bisnis · tanpa modal" dari={1} x={AMAN.kiri} y={AMAN.atas + 20} />
      <Kinetik teks={"Bayangin\nlo punya\n*bisnis.*"} dari={2} y={330} ukuran={190} tinggiBaris={0.92} jeda={4} />
      <Benda nama="jam_weker" x={760} y={1020} lebar={420} masuk={14} putar={Math.sin(f / 7) * 4} />
    </Gelap>
  );
};

// 1 — Nggak perlu toko / stok / konten joget
export const A_Nggak = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const butir: [number, string][] = [[1.84, "Punya toko"], [3.71, "Nyetok barang"], [5.34, "Konten joget"]];
  return (
    <Gelap>
      <Kinetik teks="Nggak perlu:" dari={2} y={260} ukuran={110} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 440, display: "flex", flexDirection: "column", gap: 26 }}>
        {butir.map(([t, s], i) => (
          <Muncul key={i} dari={at(t)} style={{ position: "relative" }}>
            <Chip teks={s} tanda="tidak" ukuran={60} coret={f > at(t) + 14} />
          </Muncul>
        ))}
      </div>
      <Tokoh nama="knocker_berdiri_senyum" x={800} kaki={1260} tinggi={520} kedip cermin masuk={at(5.4)} />
    </Gelap>
  );
};

// 2 — Modalnya cuma satu… gangguin orang tidur.
export const A_Modal = () => {
  const at = useAt();
  return (
    <Guncang dari={at(10.05)} kuat={14}>
      <Gelap>
        <Kinetik teks="Modalnya cuma _satu…_" dari={at(8.2)} y={250} ukuran={96} keluarDi={at(9.95)} />
        <Tokoh nama="knocker_galah_senyum" x={400} kaki={1260} tinggi={640} kedip masuk={at(8.4)} />
        <Ledak dari={at(10.05)} x={540} y={600} r={260} />
        <KataBesar dari={at(10.05)} teks={"Gangguin\norang tidur"} y={280} ukuran={150} warna={W.kuning} />
      </Gelap>
    </Guncang>
  );
};

// 3 — orang yang lo ganggu malah bayar
export const A_Bayar = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = interpolate(f, [at(14.0), at(14.6)], [0, 1], klem);
  return (
    <Latar nama="kamar_bangun" skala={1.04} zoom={0.06} gelap={0.15}>
      <Tudung />
      <Kinetik teks="Yang diganggu…" dari={at(11.9)} y={250} ukuran={100} />
      <Kinetik teks="malah *bayar.*" dari={at(13.9)} y={370} ukuran={130} />
      <Muncul dari={at(14.0)} style={{ left: 650, top: 640 }}>
        <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 64, color: W.malam, background: W.kuning, borderRadius: 999, padding: "10px 30px", transform: `rotate(${-6 + p * 3}deg)`, boxShadow: "0 16px 40px rgba(0,0,0,.4)" }}>+ BAYAR</div>
      </Muncul>
    </Latar>
  );
};

// 4 — Ini beneran pernah terjadi.
export const A_Beneran = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Ini _beneran_\npernah terjadi."} dari={at(15.7)} y={420} ukuran={120} rata="center" x={60} lebar={960} />
      <Stempel dari={at(16.4)} teks="Fakta sejarah" x={540} y={880} warna={W.kuning} ukuran={80} />
    </Gelap>
  );
};

// 5 — Di Inggris abad ke-19
export const A_Inggris = () => {
  const at = useAt();
  return (
    <Sejarah kuat={0.45}>
      <Latar nama="jalan_inggris" skala={1.03} zoom={0.1} asal="50% 60%">
        <Kabut />
        <Debu x={560} y={500} lebar={420} tinggi={600} n={18} />
        <Tudung sampai={50} />
        <Tag teks="Inggris · 1800-an" dari={at(17.7)} x={AMAN.kiri} y={AMAN.atas + 20} />
        <Kinetik teks={"_Abad_\n_ke-19._"} dari={at(18.0)} y={300} ukuran={200} gaya="serif" tinggiBaris={0.92} aksen={W.putih} />
      </Latar>
    </Sejarah>
  );
};

// 6 — revolusi industri
export const A_Revolusi = () => {
  const at = useAt();
  return (
    <Sejarah kuat={0.3}>
      <Latar nama="pabrik19" skala={1.02} zoom={0.08}>
        <Kabut warna="240,200,175" kuat={0.25} atas={1000} />
        <Tudung sampai={40} />
        <Tag teks="Revolusi industri" dari={at(19.9)} x={AMAN.kiri} y={AMAN.atas + 20} />
        <Kinetik teks={"Pabrik di mana-mana."} dari={at(20.2)} y={300} ukuran={96} />
      </Latar>
    </Sejarah>
  );
};

// 7 — pekerja harus datang tepat waktu
export const A_TepatWaktu = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const detik = Math.floor(f / 3) % 60;
  return (
    <Sejarah kuat={0.25}>
      <Latar nama="pabrik19" skala={1.12} zoom={0.04} asal="50% 80%" gelap={0.25}>
        <Kabut warna="240,200,175" kuat={0.22} atas={1000} />
        <Tudung sampai={40} />
        <Kinetik teks="Harus *tepat waktu.*" dari={at(23.0)} y={260} ukuran={104} />
        <Muncul dari={at(23.4)} style={{ left: AMAN.kiri, top: 420 }}>
          <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 130, color: W.putih, letterSpacing: -4, background: "rgba(14,20,36,.78)", borderRadius: 26, padding: "4px 28px", fontVariantNumeric: "tabular-nums" }}>
            05:59<span style={{ color: W.kuning, fontSize: 80 }}>:{String(detik).padStart(2, "0")}</span>
          </div>
        </Muncul>
        <Tokoh nama="buruh_berdiri_sedih" x={300} kaki={1260} tinggi={560} kedip />
        <Tokoh nama="buruh_berdiri_sedih" x={760} kaki={1250} tinggi={500} kedip geser={2} cermin />
      </Latar>
    </Sejarah>
  );
};

// 8 — telat sedikit, gaji dipotong
export const A_Potong = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Telat sedikit…" dari={at(25.95)} y={250} ukuran={100} />
      <Panel dari={at(26.0)} x={AMAN.kiri - 24} y={420} lebar={898} tinggi={140} />
      <Bilah dari={at(26.1)} x={AMAN.kiri} y={448} lebar={850} label="Gaji minggu ini" nilai={100} ke={70} warna={W.magenta} durasi={30} teks={(v) => `${Math.round(v)}%`} />
      <Stempel dari={at(27.4)} teks="Dipotong" x={700} y={680} />
      <Tokoh nama="buruh_kaget_kaget" x={300} kaki={1250} tinggi={560} kedip masuk={at(26.0)} />
      <LabelSimulasi x={620} y={1190} teks="ILUSTRASI" />
    </Gelap>
  );
};

// 9 — jam alarm mahal & belum tentu andal
export const A_Alarm = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Tag teks="Masalahnya" dari={at(29.0)} x={AMAN.kiri} y={AMAN.atas + 20} />
      <Kinetik teks="Jam alarm zaman itu:" dari={at(29.3)} y={300} ukuran={84} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 440, display: "flex", flexDirection: "column", gap: 22 }}>
        <Muncul dari={at(31.3)} style={{ position: "relative" }}><Chip teks="Masih mahal" tanda="tidak" ukuran={52} /></Muncul>
        <Muncul dari={at(32.8)} style={{ position: "relative" }}><Chip teks="Belum tentu bunyi" tanda="tidak" ukuran={52} /></Muncul>
      </div>
      <Benda nama="jam_weker" x={540} y={950} lebar={460} masuk={at(29.1)} putar={f > at(32.8) ? Math.sin(f * 1.4) * 2 : 0} />
      <LabelSimulasi x={AMAN.kiri} y={1200} teks="ILUSTRASI" />
    </Gelap>
  );
};

// 10 — solusi yang sangat manusiawi… menyewa manusia lain
export const A_Solusi = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Solusinya sangat\n_manusiawi…_"} dari={at(34.6)} y={260} ukuran={100} keluarDi={at(37.9)} />
      <KataBesar dari={at(38.0)} teks={"Sewa\nmanusia lain"} y={280} ukuran={150} warna={W.kuning} />
      <Tokoh nama="knocker_berdiri_senyum" x={540} kaki={1260} tinggi={560} kedip masuk={at(37.9)} />
    </Gelap>
  );
};

// 11 — Profesi ini disebut Knocker-Upper
export const A_Profesi = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Sejarah kuat={0.2}>
      <Latar nama="jalan_inggris" skala={1.1} zoom={0.05} gelap={0.35}>
        <Kabut />
        <Tudung sampai={50} kuat={0.85} />
        <Tag teks="Nama profesinya" dari={at(39.5)} x={AMAN.kiri} y={AMAN.atas + 20} />
        <Muncul dari={at(40.0)} style={{ left: 0, right: 0, top: 290 }} skala>
          <div style={{ textAlign: "center", fontFamily: DISPLAY, fontSize: 170, lineHeight: 0.95, color: W.kuning, textTransform: "uppercase", WebkitTextStroke: `8px ${W.malam}`, paintOrder: "stroke fill", textShadow: "0 10px 0 rgba(0,0,0,.4)" }}>Knocker-<br />Upper</div>
        </Muncul>
        <Kinetik teks="_si pengetuk jendela_" dari={at(41.3)} y={630} ukuran={60} gaya="serif" rata="center" x={60} lebar={960} aksen={W.putih} />
        <Tokoh nama="knocker_galah_senyum" x={430 + Math.sin(f / 20) * 6} kaki={1280} tinggi={460} kedip />
      </Latar>
    </Sejarah>
  );
};

// 12 — keliling rumah ke rumah, ketuk jendela
export const A_Keliling = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const x = interpolate(f, [0, at(47.5)], [180, 560], klem);
  const rumah = [44.2, 45.4, 46.6];
  return (
    <Sejarah kuat={0.25}>
      <Latar nama="jalan_inggris" skala={1.0} zoom={0.04}>
        <Kabut />
        <Debu x={560} y={500} lebar={420} tinggi={600} n={18} />
        <Tudung sampai={40} />
        <Kinetik teks={"Rumah ke rumah,\n*ketuk jendela.*"} dari={at(42.6)} y={250} ukuran={92} />
        <div style={{ position: "absolute", left: AMAN.kiri, top: 470, display: "flex", gap: 18 }}>
          {rumah.map((t, i) => (
            <Muncul key={i} dari={at(t)} style={{ position: "relative" }}>
              <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 30, color: W.malam, background: W.kuning, borderRadius: 999, padding: "6px 18px" }}>TOK TOK ✓</div>
            </Muncul>
          ))}
        </div>
        <Tokoh nama="knocker_galah_senyum" x={x} kaki={1280} tinggi={560} kedip />
      </Latar>
    </Sejarah>
  );
};

// 13 — kacang polong ditembakkan ke jendela
export const A_Kacang = () => {
  const at = useAt();
  return (
    <Sejarah kuat={0.15}>
      <Latar nama="jendela_malam" skala={1.02} zoom={0.05}>
        <Kabut kuat={0.16} />
        <Tudung sampai={38} />
        <Tag teks="Versi hemat tenaga" dari={at(47.8)} x={AMAN.kiri} y={AMAN.atas + 20} />
        <Kinetik teks="Peluru: *kacang polong.*" dari={at(48.6)} y={300} ukuran={86} />
        <Tokoh nama="knocker_sumpit_senyum" x={230} kaki={1290} tinggi={620} kedip />
        <Kacang dari={at(50.0)} x0={466} y0={659} x1={720} y1={950} n={3} jeda={7} />
        <Kacang dari={at(51.0)} x0={466} y0={659} x1={760} y1={1000} n={2} jeda={7} />
      </Latar>
    </Sejarah>
  );
};

// 14 — mimpi nikah sama crush → jendela ditembakin kacang
export const A_Mimpi = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const mimpiHilang = interpolate(f, [at(56.3), at(56.6)], [1, 0], klem);
  return (
    <Guncang dari={at(56.4)} kuat={18}>
      <Latar nama="kamar_tidur" skala={1.04} zoom={0.06} gelap={0.1}>
        <Debu x={700} y={150} lebar={380} tinggi={700} n={16} warna="200,215,255" />
        <Tudung sampai={30} />
        <div style={{ opacity: mimpiHilang }}>
          <Muncul dari={at(52.7)} style={{ left: 120, top: 280 }}>
            <div style={{ width: 600, padding: "34px 40px", borderRadius: 120, background: "rgba(255,255,255,.95)", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,.35)" }}>
              <div style={{ fontFamily: DATA, fontSize: 26, letterSpacing: 4, color: "#8A6A7A", fontWeight: 700 }}>SEDANG MIMPI…</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 70, color: "#C2185B", lineHeight: 1.1 }}>Nikah sama crush ♥</div>
            </div>
          </Muncul>
          <Muncul dari={at(53.2)} style={{ left: 520, top: 560 }}><div style={{ width: 50, height: 50, borderRadius: 30, background: "rgba(255,255,255,.9)" }} /></Muncul>
          <Muncul dari={at(53.5)} style={{ left: 560, top: 640 }}><div style={{ width: 30, height: 30, borderRadius: 30, background: "rgba(255,255,255,.9)" }} /></Muncul>
        </div>
        <Kacang dari={at(55.8)} x0={1150} y0={250} x1={990} y1={380} n={4} jeda={4} durasi={8} />
        <Ledak dari={at(56.4)} x={960} y={380} r={200} garis={false} />
        <KataBesar dari={at(56.4)} teks="TAK! TAK!" y={300} ukuran={150} warna={W.kuning} miring={-6} />
      </Latar>
    </Guncang>
  );
};

// 15 — Romansa berakhir, kapitalisme dimulai
export const A_Romansa = () => {
  const at = useAt();
  return (
    <Latar nama="kamar_bangun" skala={1.06} zoom={0.04} gelap={0.3}>
      <Tudung sampai={50} kuat={0.85} />
      <Kinetik teks="_Romansa berakhir._" dari={at(58.05)} y={260} ukuran={92} gaya="serif" aksen={W.putih} />
      <Stabilo dari={at(58.9)} x={70} y={315} lebar={760} tinggi={12} warna={W.magenta} miring={-2} />
      <KataBesar dari={at(59.55)} teks={"Kapitalisme\ndimulai."} y={420} ukuran={130} warna={W.kuning} />
    </Latar>
  );
};

