import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Benda, Gelap, Latar, Tokoh } from "../komponen";
import { Chip, KataBesar, Ledak, Muncul, PunchIn, useAt } from "../gerak";
import { LayarPrasara } from "../LayarPrasara";
import { AMAN, FONT, W } from "../tema";

const Teks: React.FC<{ teks: React.ReactNode; y: number; dari?: number; ukuran?: number }> = ({ teks, y, dari = 2, ukuran = 80 }) => (
  <Muncul dari={dari} style={{ left: AMAN.kiri, right: AMAN.kanan, top: y }}>
    <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: ukuran, lineHeight: 1.08, color: W.putih, letterSpacing: -1, textShadow: "0 6px 0 rgba(0,0,0,.35)" }}>{teks}</div>
  </Muncul>
);

// 47 — Oh, jadi ternyata selama ini…
export const A_Ternyata = () => (
  <Latar nama="gudang_museum" skala={1.15} gelap={0.5} blur={6} zoom={0.06}>
    <Tokoh nama="juragan_bingung_sedih" x={540} kaki={1330} tinggi={640} kedip />
    <Teks teks={<>Oh, jadi ternyata<br /><span style={{ color: W.kuning }}>selama ini…</span></>} y={330} />
  </Latar>
);

// 48–49 — bukan jenius, pasar sedang berpihak
export const A_Jenius = () => {
  const at = useAt();
  return (
    <Gelap>
      <Muncul dari={at(135.8)} style={{ left: AMAN.kiri, top: 360 }}><Chip teks="Bisnis jenius" tanda="tidak" coret ukuran={64} warna={W.abu} /></Muncul>
      <Muncul dari={at(140.5)} style={{ left: AMAN.kiri, top: 520 }}><Chip teks="Pasar lagi berpihak" tanda="ya" ukuran={64} warna={W.kuning} /></Muncul>
      <Tokoh nama="juragan_kertas_sedih" x={540} kaki={1320} tinggi={560} kedip />
    </Gelap>
  );
};

// 50–52 — tiga salah kaprah
export const A_Mitos = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const rows: [number, string, string][] = [
    [143.4, "Keberuntungan", "kemampuan"],
    [147.5, "Tren", "kebutuhan"],
    [149.2, "Omzet", "keuntungan"],
  ];
  return (
    <Gelap>
      <Muncul dari={2} style={{ left: AMAN.kiri, top: 300 }}><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, color: W.abu }}>DIKIRA SAMA, PADAHAL BEDA</div></Muncul>
      {rows.map(([t, a, b], i) =>
        f >= at(t) ? (
          <Muncul key={i} dari={at(t)} style={{ left: AMAN.kiri, right: AMAN.kanan, top: 420 + i * 230 }}>
            <div style={{ background: "#16213B", borderRadius: 28, padding: "22px 28px", fontFamily: FONT }}>
              <div style={{ fontSize: 52, fontWeight: 900, color: W.kuning }}>{a}</div>
              <div style={{ fontSize: 40, fontWeight: 700, color: W.putih }}>≠ {b}</div>
            </div>
          </Muncul>
        ) : null,
      )}
    </Gelap>
  );
};

// 53 — baru sadar
export const A_Sadar = () => {
  const at = useAt();
  return (
    <PunchIn dari={0} ke={1.08}>
      <Latar nama="gudang_museum" skala={1.06} gelap={0.3}>
        <Tokoh nama="juragan_kaget_kaget" x={540} kaki={1330} tinggi={700} goyang={at(151.2)} />
        <Ledak dari={at(151.2)} x={540} y={700} r={380} warna={W.kuning} />
      </Latar>
    </PunchIn>
  );
};

// 54 — yang viral produknya, yang permanen utangnya
export const A_Utang = () => {
  const at = useAt();
  return (
    <Gelap>
      <Muncul dari={at(153.5)} style={{ left: AMAN.kiri, top: 360 }}><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color: W.putih }}>Yang <span style={{ color: W.kuning }}>viral</span>: produknya.</div></Muncul>
      <Benda nama="produk_viral" x={300} y={760} lebar={360} masuk={at(153.5)} putar={-8} />
      <Muncul dari={at(155.4)} style={{ left: AMAN.kiri, top: 1000 }}><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color: W.putih }}>Yang <span style={{ color: W.magenta }}>permanen</span>: utangnya.</div></Muncul>
      <Benda nama="tumpukan_dus" x={760} y={760} lebar={400} masuk={at(155.4)} />
    </Gelap>
  );
};

// 55–57 — pertanyaan + layar PRASARA tiruan (DATA CONTOH)
export const A_Data = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sorot = f >= at(166.9) ? 2 : f >= at(163.9) ? 1 : f >= at(161.2) ? 0 : -1;
  return (
    <Gelap>
      <Tokoh nama="juragan_hp_mikir" x={200} kaki={1400} tinggi={520} kedip ganti={[at(167.5), "juragan_hp_senyum"]} />
      <LayarPrasara x={410} y={270} lebar={500} masuk={[at(161.2), at(163.9), at(166.9)]} />
      {sorot >= 0 && (
        <div style={{ position: "absolute", left: 410, top: 270, width: 500, height: 1025, pointerEvents: "none" }}>
          <div style={{ position: "absolute", left: 22, right: 22, top: [212, 465, 600][sorot], height: [250, 125, 160][sorot], border: `6px solid ${W.kuning}`, borderRadius: 26, boxShadow: `0 0 30px ${W.kuning}` }} />
        </div>
      )}
    </Gelap>
  );
};

// 58 — kerajaan bisnis vs gudang kardus
export const A_Kerajaan = () => {
  const at = useAt();
  return (
    <Gelap>
      <Muncul dari={at(171.2)} style={{ left: AMAN.kiri, top: 330 }}><Chip teks="Kerajaan bisnis" tanda="tidak" coret ukuran={60} warna={W.abu} /></Muncul>
      <Muncul dari={at(175.1)} style={{ left: AMAN.kiri, top: 470 }}><Chip teks="Gudang kardus" tanda="ya" ukuran={60} warna={W.kuning} /></Muncul>
      <Benda nama="tumpukan_dus" x={540} y={1000} lebar={640} masuk={at(175.1)} />
    </Gelap>
  );
};

// 59 — Penasaran?
export const A_Penasaran = () => {
  const at = useAt();
  return (
    <Gelap>
      <Benda nama="nanas_sombong" x={540} y={860} lebar={560} />
      <KataBesar dari={at(183.3)} teks="PENASARAN?" y={380} warna={W.kuning} ukuran={130} />
    </Gelap>
  );
};

// 60 — penutup hitam: Komen satu kata PRASARA
export const A_Penutup = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const o = interpolate(f, [at(186.2), at(186.6)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Teks teks="Komen satu kata:" y={760} dari={at(184.5)} ukuran={64} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, color: "#22C55E", letterSpacing: 2, opacity: o, transform: `scale(${0.9 + 0.1 * o})` }}>PRASARA</div>
    </AbsoluteFill>
  );
};
