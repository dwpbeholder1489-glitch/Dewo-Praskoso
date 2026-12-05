import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AngkaBerhitung } from "../seri/Angka";
import { Muncul, Pil } from "../seri/Grafis";
import { Latar3D, Tokoh3D } from "../seri/Tokoh3D";
import { IlustrasiHarga, LabelHarga } from "../seri/LabelHarga";
import { Latar } from "../seri/Latar";
import { LogoPrasara, LogoTokoSubur } from "../seri/Merek";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, rupiah, warna } from "../seri/tema";

const Kartu: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 36,
      padding: "34px 40px",
      boxShadow: "0 24px 50px rgba(6,78,59,.18)",
      fontFamily: FONT,
      color: warna.teks,
      ...style,
    }}
  >
    {children}
  </div>
);

const Baris: React.FC<{ kiri: React.ReactNode; kanan: React.ReactNode; tebal?: boolean; warnaKanan?: string }> = ({
  kiri,
  kanan,
  tebal,
  warnaKanan,
}) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20, fontSize: tebal ? 56 : 44, fontWeight: tebal ? 900 : 700 }}>
    <span style={{ color: tebal ? warna.teks : warna.teksLembut }}>{kiri}</span>
    <span style={{ color: warnaKanan ?? warna.teks, fontVariantNumeric: "tabular-nums" }}>{kanan}</span>
  </div>
);

// ---------------------------------------------------------------- 4 (27–39 dtk)
export const Adegan4: React.FC = () => {
  const frame = useCurrentFrame();
  // 40 bungkus muncul satu per satu (grid 8 × 5)
  return (
    <AbsoluteFill>
      <Latar lantai={2000} dinding="#EEF6F1">
        <IlustrasiHarga style={{ position: "absolute", left: 80, top: 250 }} />
        <Objek3D nama="dus_potongan" lebar={640} x={420} y={600} masuk={0} zoom={[1, 1.05]} durasi={360} />
        <div style={{ position: "absolute", left: 600, top: 330 }}>
          <LabelHarga judul="1 dus · isi 40" harga={100000} mulai={80} skala={0.72} />
        </div>
        {/* grid 40 bungkus */}
        <div style={{ position: "absolute", left: 120, top: 820, width: 760, display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 10 }}>
          {Array.from({ length: 40 }).map((_, i) => {
            const m = 30 + i * 2;
            const o = interpolate(frame, [m, m + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={i} style={{ height: 44, borderRadius: 10, background: warna.hijau, opacity: o, transform: `scale(${0.6 + 0.4 * o})` }} />;
          })}
        </div>
        <Muncul mulai={150} style={{ left: 80, right: 150, top: 960 }}>
          <Kartu style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Baris kiri="Rp100.000 ÷ 40 bungkus" kanan="" />
            <Baris kiri="= per bungkus" kanan={<AngkaBerhitung dari={100000} ke={2500} mulai={175} durasi={40} />} tebal warnaKanan={warna.hijau} />
          </Kartu>
        </Muncul>
      </Latar>
      <Subtitle
        potongan={[
          { dari: 0, sampai: 2.6, teks: "Misalnya, satu dus berisi *empat puluh bungkus*," },
          { dari: 2.6, sampai: 5.0, teks: "harganya *seratus ribu rupiah*." },
          { dari: 5.0, sampai: 9.2, teks: "Artinya, harga per bungkus cuma *dua ribu lima ratus rupiah*." },
        ]}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 5 (39–49 dtk)
export const Adegan5: React.FC = () => {
  const frame = useCurrentFrame();
  const garis = interpolate(frame, [80, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Latar lantai={2000} dinding="#EEF6F1">
        <IlustrasiHarga style={{ position: "absolute", left: 80, top: 250 }} />
        <Objek3D nama="bungkus_mi" lebar={320} x={740} y={420} masuk={0} zoom={[1, 1.06]} durasi={300} />
        <Muncul mulai={10} style={{ left: 80, right: 150, top: 540 }}>
          <Kartu style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Baris kiri="Harga jual" kanan={`${rupiah(3000)}`} />
            <Muncul mulai={30} style={{ position: "relative" }}>
              <Baris kiri="Harga beli" kanan={`− ${rupiah(2500)}`} warnaKanan={warna.merah} />
            </Muncul>
            <div style={{ height: 5, background: warna.garis, transform: `scaleX(${garis})`, transformOrigin: "left" }} />
            <Muncul mulai={95} style={{ position: "relative" }}>
              <Baris kiri="Selisih / bungkus" kanan={<AngkaBerhitung ke={500} mulai={100} durasi={24} />} tebal warnaKanan={warna.hijau} />
            </Muncul>
          </Kartu>
        </Muncul>
        <Muncul mulai={165} style={{ left: 80, right: 150, top: 900 }}>
          <Kartu style={{ background: warna.hijauTua, color: "#fff", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 40, fontWeight: 700, color: "#A7F3CB" }}>Rp500 × 40 bungkus</div>
            <div style={{ fontSize: 88, fontWeight: 900, letterSpacing: -2 }}>
              <AngkaBerhitung ke={20000} mulai={200} durasi={40} />
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, color: "#FDE68A" }}>selisih kotor · sebelum biaya lain</div>
          </Kartu>
        </Muncul>
      </Latar>
      <Subtitle
        potongan={[
          { dari: 0, sampai: 2.8, teks: "Kalau kamu jual lagi *tiga ribu rupiah* per bungkus," },
          { dari: 2.8, sampai: 5.2, teks: "selisihnya *lima ratus rupiah*." },
          { dari: 5.2, sampai: 6.8, teks: "Kalau semuanya terjual," },
          { dari: 6.8, sampai: 10.8, teks: "selisih kotornya *dua puluh ribu rupiah*, sebelum biaya lain." },
        ]}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 6 (49–61 dtk)
const Panel: React.FC<{ top: number; judul: string; tanda: string; warnaTanda: string; mulai: number; children: React.ReactNode }> = ({
  top,
  judul,
  tanda,
  warnaTanda,
  mulai,
  children,
}) => (
  <Muncul mulai={mulai} dari="kiri" style={{ left: 50, right: 50, top, height: 450 }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "rgba(255,255,255,.75)" }} />
    <div style={{ position: "absolute", left: 30, top: 24, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: warna.teks }}>{judul}</div>
    <div style={{ position: "absolute", left: 30, top: 80, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: "#fff", background: warnaTanda, padding: "6px 18px", borderRadius: 12 }}>{tanda}</div>
    {children}
  </Muncul>
);

export const Adegan6: React.FC = () => {
  const frame = useCurrentFrame();
  const redup = interpolate(frame, [172, 192], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Latar lantai={1150}>
        <AbsoluteFill style={{ opacity: redup }}>
          <Panel top={240} judul="Barang cepat laku" tanda="uang cepat kembali" warnaTanda={warna.hijau} mulai={0}>
            <Objek3D nama="rak_kosong" lebar={420} x={300} y={270} masuk={10} />
            <Objek3D nama="uang" lebar={380} x={700} y={270} masuk={35} />
          </Panel>
          <Panel top={720} judul="Barang susah laku" tanda="uang tertahan di stok" warnaTanda={warna.merah} mulai={70}>
            <Objek3D nama="tumpukan_dus" lebar={460} x={330} y={260} masuk={80} />
            <Muncul mulai={110} dari="skala" style={{ left: 640, top: 200 }}>
              <svg width={160} height={180} viewBox="0 0 80 90" aria-label="terkunci">
                <path d="M20 40 V26 a20 20 0 0 1 40 0 V40" stroke={warna.teks} strokeWidth={8} fill="none" />
                <rect x={10} y={38} width={60} height={46} rx={10} fill={warna.kuning} />
                <circle cx={40} cy={58} r={6} fill={warna.teks} />
              </svg>
            </Muncul>
          </Panel>
        </AbsoluteFill>
        {/* pemilik menghitung & memeriksa */}
        <AbsoluteFill style={{ opacity: 1 - redup }}>
          <Latar3D nama="latar_warung" skala={1.3} durasi={330} />
          <Tokoh3D tokoh="pemilik" pose="berdiri" ganti={{ frame: 215, pose: "tunjuk" }} x={330} kaki={1270} tinggi={760} masuk={180} anggukMulai={265} />
          <Objek3D nama="uang" lebar={560} x={740} y={860} masuk={195} />
          <Pil teks="Belanja sesuai kecepatan jual" x={510} y={330} mulai={225} latar={warna.hijauTua} warnaTeks="#fff" ukuran={40} />
        </AbsoluteFill>
      </Latar>
      <Subtitle
        potongan={[
          { dari: 0, sampai: 2.0, teks: "Tapi, *jangan asal beli banyak*." },
          { dari: 2.0, sampai: 6.0, teks: "Kalau barangnya susah laku, uangmu malah *tertahan di stok*." },
          { dari: 6.0, sampai: 8.4, teks: "Jadi, sesuaikan jumlah belanja" },
          { dari: 8.4, sampai: 11, teks: "dengan *kebutuhan* dan *kecepatan penjualan*." },
        ]}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 7 (61–70 dtk)
export const Adegan7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = spring({ frame: frame - 210, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill>
        <Latar3D nama="latar_luar" skala={1.25} durasi={342} />
        <Objek3D nama="warung" lebar={900} x={540} y={700} masuk={0} zoom={[1.06, 1]} durasi={342} lantai={0.38} />
        <Tokoh3D tokoh="pedagang" pose="pegang_dus" x={220} kaki={1270} tinggi={540} kedipGeser={70} />
        <Tokoh3D tokoh="pemilik" pose="berdiri" x={545} kaki={1280} tinggi={560} anggukMulai={40} />
        <Tokoh3D tokoh="pembeli2" pose="pegang_mi" x={830} kaki={1270} tinggi={520} kedipGeser={40} />
        <Pil teks="eceran" x={840} y={700} mulai={30} ukuran={30} />
        <Pil teks="grosir" x={220} y={680} mulai={45} ukuran={30} />
        <div
          style={{
            position: "absolute",
            left: 80,
            right: 150,
            top: 250,
            opacity: t,
            transform: `translateY(${(1 - t) * -30}px)`,
            textAlign: "center",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 50,
            lineHeight: 1.15,
            color: warna.hijauTua,
          }}
        >
          Belanja sesuai kebutuhan,
          <br />
          <span style={{ color: warna.hijau }}>usaha lebih terencana.</span>
        </div>
      </AbsoluteFill>
      <Subtitle
        potongan={[
          { dari: 0, sampai: 4.4, teks: "Itulah kenapa memahami *harga satuan* dan *harga grosir* itu penting," },
          { dari: 4.4, sampai: 7.0, teks: "apalagi kalau kamu punya warung." },
          { dari: 7.0, sampai: 11.4, teks: "*TOKO SUBUR*: belanja sesuai kebutuhan, usaha lebih terencana." },
        ]}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 9 (82–88 dtk)
export const Adegan9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sapu = interpolate(frame, [0, 18], [1920, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const a = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  const b = spring({ frame: frame - 14, fps, config: { damping: 14 } });
  const c = spring({ frame: frame - 72, fps, config: { damping: 14 } });
  // setelah narasi selesai (±4,3 dtk): susunan naik, muncul pertanyaan + ajakan
  const d = spring({ frame: frame - 128, fps, config: { damping: 16 } });
  const e = (i: number) => spring({ frame: frame - 150 - i * 7, fps, config: { damping: 13 } });
  const ajakan = ["Ikuti untuk Episode 02", "Link di bio", "Komentar “PRASARA”", "prasara-id.vercel.app"];
  return (
    <AbsoluteFill style={{ background: "#F2F8F4" }}>
      <AbsoluteFill style={{ background: warna.hijauTua, transform: `translateY(${sapu}px)` }}>
        <div style={{ position: "absolute", width: 900, height: 900, left: -300, top: 1100, borderRadius: "50%", background: "radial-gradient(circle, rgba(61,214,140,.18), transparent 65%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 520 - d * 280, display: "flex", flexDirection: "column", alignItems: "center", gap: 70 - d * 24, transform: `scale(${1 - d * 0.12})` }}>
          <div style={{ opacity: a, transform: `scale(${0.8 + 0.2 * a})` }}>
            <LogoTokoSubur lebar={600} />
          </div>
          <div
            style={{
              opacity: b,
              transform: `translateY(${(1 - b) * 30}px)`,
              textAlign: "center",
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 66,
              lineHeight: 1.15,
              color: "#fff",
              padding: "0 90px",
            }}
          >
            Bangun sistem,
            <br />
            <span style={{ color: "#86EFAC" }}>bukan sekadar usaha.</span>
          </div>
          <div style={{ opacity: c, transform: `translateY(${(1 - c) * 30}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 36, color: "#A7F3CB" }}>Bersama</span>
            <LogoPrasara ukuran={120} gelap />
          </div>
        </div>
        {/* pertanyaan penutup + ajakan */}
        <div style={{ position: "absolute", left: 80, right: 150, top: 1010, opacity: d, transform: `translateY(${(1 - d) * 40}px)`, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: warna.kuning, letterSpacing: -0.5 }}>
          Penasaran cara kerjanya?
        </div>
        <div style={{ position: "absolute", left: 80, right: 150, top: 1120, display: "flex", flexDirection: "column", gap: 16 }}>
          {ajakan.map((t, i) => (
            <div
              key={t}
              style={{
                opacity: e(i),
                transform: `translateX(${(1 - e(i)) * 60}px)`,
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "14px 24px",
                borderRadius: 22,
                background: i === 0 ? "#fff" : "rgba(255,255,255,.12)",
                color: i === 0 ? warna.hijauTua : "#fff",
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 38,
              }}
            >
              <span style={{ width: 44, height: 44, borderRadius: 22, background: i === 0 ? warna.hijau : "rgba(255,255,255,.2)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 900 }}>{i + 1}</span>
              {t}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
