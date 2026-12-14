import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Deret, Efek, kamera, Plat, Tokoh } from "../seri/Plat";
import { Diagram, Label, Refleksi, RupiahTerkunci, TeksPenutup, TulisanBesar } from "../seri/Tipografi";
import { FONT, JUDUL, VIDEO, warna } from "../seri/tema";

/**
 * 38 shot (naskah/masalahnya-ep01/shot-list.md). Waktu = detik pada narasi final (src/ep01/kata.ts).
 * Setiap shot menerima `m` = detik mulai globalnya; L(detik global) → frame lokal.
 */
type P = { m: number };
const mk = (m: number) => (detik: number) => Math.round((detik - m) * 30);
const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TOPDOWN = 884 / 960;
const geserX = (k: [number, number, number], dx: number): [number, number, number] => [k[0], k[1] + dx, k[2]]; // rasio plat top-down (kamera ortografis selebar kamar)

// ---------------------------------------------------------------- 01A kamar berantakan
const S01: React.FC<P> = () => {
  const f = useCurrentFrame();
  const k = kamera(f, 0, 80, [1.04, 0, 0], [1.16, -30, -60]);
  return (
    <Plat nama="K01" k={k}>
      <Tokoh plat="K01" urutan={[[0, "jalanA"]]} langkah={["jalanA", "jalanB"]} tempo={9} geser={{ f0: 0, f1: 80, dari: [0, 0], ke: [-30, -50] }} />
    </Plat>
  );
};
const S02: React.FC<P> = () => {
  const f = useCurrentFrame();
  return <Plat nama="K02" k={kamera(f, 0, 48, [1.02, 0, 0], [1.08, 0, 20])} />;
};
const S03: React.FC<P> = () => {
  const f = useCurrentFrame();
  return <Plat nama="K03" k={kamera(f, 0, 50, [1.12, 0, -120], [1.12, 0, 90])} />;
};
const S04: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  return (
    <>
      <Plat nama="K04" k={kamera(f, 0, L(10.7), [1.03, 0, 0], [1.18, 20, -40])} />
      <Label teks="2017" x={700} y={760} dari={L(9.25)} ukuran={86} miring={6} />
    </>
  );
};

// ---------------------------------------------------------------- 02A solusi
const S05: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  return (
    <Plat nama="K05" k={kamera(f, 0, L(13), [1.0, 0, 0], [1.1, 0, 40])}>
      <Tokoh plat="K05" urutan={[[0, "datar"], [L(12.12), "yakin"]]} bayangan={false} />
    </Plat>
  );
};
const S06: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  // low angle: dolly dari kaki lemari naik ke wajah Raka (kemenangan)
  return (
    <>
      <Plat nama="K06" k={kamera(f, 0, L(15), [1.18, 0, -140], [1.06, 40, 60])}>
        <Tokoh plat="K06" urutan={[[0, "berdiri"], [L(13.75), "sambut"]]} masuk={L(13.2)} />
      </Plat>
      <Efek nama="kilau" dari={L(14.0)} />
    </>
  );
};

// ---------------------------------------------------------------- 03A berhasil (top-down → orbit → kursi → puas)
const S07: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const k = kamera(f, 0, L(18.3), [1.0, 0, 0], [1.08, 0, 0]);
  const silang = interpolate(f, [L(16.5), L(17.6)], [0, 1], klem);
  // time-lapse: kedip putih kecil tiap "langkah" saat barang masuk lemari
  const kilat = [16.0, 16.4, 16.8, 17.2].some((t) => f >= L(t) && f < L(t) + 3) ? 0.18 : 0;
  return (
    <>
      <Plat nama="K07" rasio={TOPDOWN} k={k} />
      <Plat nama="K08" rasio={TOPDOWN} k={k} opacity={silang}>
        <Tokoh plat="K08" urutan={[[0, "puas"]]} masuk={L(17.4)} bayangan={false} />
      </Plat>
      <AbsoluteFill style={{ background: "#FFF8E8", opacity: kilat }} />
    </>
  );
};
const S08: React.FC<P> = () => <Deret folder="orbit" awalan="orbit_" jumlah={138} />;
const S09: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const punch = spring({ frame: f - L(24.38), fps: 30, config: { damping: 12, stiffness: 200 } });
  return <Plat nama="K10" k={[1.04 + f * 0.0007 + (f >= L(24.38) ? punch * 0.08 : 0), 0, f * 0.15]} />;
};

/** S10 (puas) + S11 MASALAHNYAAA: gambar membeku di 27,23 dtk, desaturasi, zoom kecil, tulisan besar. */
const S10S11: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const beku = L(27.23);
  const fa = Math.min(f, beku);
  const kGerak = kamera(fa, 0, beku, [1.0, 0, 0], [1.07, 0, 30]);
  const pasca = f - beku;
  const z = pasca > 0 ? interpolate(pasca, [0, 6], [0, 0.08], klem) : 0;
  const k: [number, number, number] = [kGerak[0] + z, kGerak[1], kGerak[2]];
  const des = pasca > 0 ? interpolate(pasca, [0, 4], [0, 0.6], klem) : 0;
  return (
    <>
      <Plat nama="K11" k={k} filter={`saturate(${1 - des}) contrast(${1 + des * 0.15})`}>
        <Tokoh plat="K11" urutan={[[0, "senyum"], [L(26.2), "puas"]]} bayangan={false} />
      </Plat>
      {pasca >= 0 ? (
        <>
          <AbsoluteFill style={{ background: "rgba(20,14,8,.25)" }} />
          <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(pasca, [0, 4], [0.7, 0], klem) }} />
          <Sequence from={beku} layout="none" name="MASALAHNYAAA">
            <TulisanBesar teks="MASALAHNYAAA…" tarik={3} durasiTarik={36} />
          </Sequence>
        </>
      ) : null}
    </>
  );
};
// ---------------------------------------------------------------- 04A enam bulan kemudian
const S12: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const getar = f >= L(31.9) && f < L(31.9) + 10 ? Math.sin(f * 3) * 10 * (1 - (f - L(31.9)) / 10) : 0;
  return (
    <>
      <Plat nama="K12" k={geserX(kamera(f, 0, L(33.05), [1.0, 0, 0], [1.1, 0, -40]), getar)}>
        <Tokoh plat="K12" urutan={[[0, "berdiri"], [L(31.0), "buka"]]} />
      </Plat>
      <Label teks="+6 BULAN" x={300} y={420} dari={4} ukuran={70} miring={-5} />
      <Efek nama="jatuh" dari={L(31.85)} />
    </>
  );
};
const S13: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  // crash zoom 0,2 dtk
  const k0 = kamera(f, 0, 6, [1.0, 0, 0], [1.22, 0, 80], Easing.out(Easing.cubic));
  const k: [number, number, number] = [k0[0] + Math.max(0, f - 6) * 0.0008, k0[1], k0[2]];
  return (
    <Plat nama="K13" k={k}>
      <Tokoh plat="K13" urutan={[[0, "kaget"], [L(34.55), "bingung"]]} bayangan={false} />
    </Plat>
  );
};

// ---------------------------------------------------------------- 05A kalimat sakti → 05B simpan, simpan, simpan
const S14: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  // side tracking: kamera mengikuti Raka dari tempat sampah ke lemari
  const k = kamera(f, 0, L(41.65), [1.12, 140, 0], [1.12, -60, 0], Easing.inOut(Easing.quad));
  return (
    <Plat nama="K14" k={k}>
      <Tokoh
        plat="K14"
        urutan={[[0, "buang"], [L(39.46), "kardus"]]}
        geser={{ f0: L(39.6), f1: L(41.6), dari: [0, 0], ke: [150, 0] }}
        parallax={0.15}
      />
    </Plat>
  );
};
const S15: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const blur = interpolate(f, [0, L(42.6)], [14, 0], klem);
  return (
    <>
      <Plat nama="K15" k={kamera(f, 0, L(45), [1.06, 0, 0], [1.14, 0, 30])} filter={`blur(${blur}px)`} />
      <Label teks="“masih ada tempat”" x={540} y={560} dari={L(43.8)} ukuran={58} miring={-3} font={FONT} />
    </>
  );
};
const Makro: React.FC<P & { kam: [number, number, number]; pon: number }> = ({ m, kam, pon }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const p = spring({ frame: f - L(pon), fps: 30, config: { damping: 9, stiffness: 240 } });
  const k: [number, number, number] = [kam[0] + (f >= L(pon) ? (1 - p) * 0.08 + 0.04 : f * 0.0012), kam[1], kam[2]];
  return (
    <>
      <Plat nama="K15" k={k} />
      <Label teks="SIMPAN" x={540} y={470} dari={L(pon)} ukuran={92} miring={-6} />
      <Efek nama="pon" dari={L(pon) - 1} durasi={36} />
    </>
  );
};
const S16: React.FC<P> = ({ m }) => <Makro m={m} kam={[1.9, 260, 330]} pon={46.15} />;
const S17: React.FC<P> = ({ m }) => <Makro m={m} kam={[1.9, -260, -60]} pon={48.55} />;
const S18: React.FC<P> = ({ m }) => <Makro m={m} kam={[1.9, 200, -430]} pon={51.95} />;

/** S19 fantasi pahlawan: latar "angkasa" 2D, Raka low angle, label IMAJINASI. */
const S19: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const masuk = spring({ frame: f, fps, config: { damping: 12, stiffness: 120 } });
  const bintang = new Array(70).fill(0).map((_, i) => ({
    x: random(`bx${i}`) * VIDEO.width,
    y: random(`by${i}`) * VIDEO.height,
    r: 2 + random(`br${i}`) * 5,
    k: random(`bk${i}`),
  }));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #5B4A2E 0%, #2A2016 45%, #120D08 100%)" }}>
      {bintang.map((b, i) => (
        <div key={i} style={{ position: "absolute", left: b.x, top: b.y - f * (0.6 + b.k), width: b.r, height: b.r, borderRadius: "50%", background: warna.krem, opacity: 0.35 + 0.5 * Math.abs(Math.sin(f / 9 + i)) }} />
      ))}
      {/* sinar berputar */}
      <div
        style={{
          position: "absolute",
          left: VIDEO.width / 2 - 1100,
          top: 760 - 1100,
          width: 2200,
          height: 2200,
          background: `repeating-conic-gradient(rgba(244,233,212,.10) 0deg 8deg, rgba(244,233,212,0) 8deg 20deg)`,
          transform: `rotate(${f * 0.4}deg)`,
          borderRadius: "50%",
        }}
      />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - masuk) * 500}px) scale(${1.05 + f * 0.0006})`, transformOrigin: "50% 80%" }}>
        <Tokoh plat="K16" urutan={[[0, "pahlawan"]]} bayangan={false} />
      </div>
      <Label teks="IMAJINASI" x={540} y={300} dari={6} ukuran={64} miring={-4} latar={warna.kremTua} />
      <Efek nama="tebas" dari={0} durasi={30} />
      <Efek nama="kilau2" dari={L(56.2)} />
    </AbsoluteFill>
  );
};
const S20: React.FC<P> = () => <Plat nama="K13" k={[1.12, 0, 60]}><Tokoh plat="K13" urutan={[[0, "datar"]]} bayangan={false} /></Plat>;

// ---------------------------------------------------------------- 06A–06B lemari tambahan, wilayah kekuasaan
const S21: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  return (
    <Plat nama="K17" k={kamera(f, 0, L(68.1), [1.45, 0, 120], [1.0, 0, 0])}>
      <Tokoh plat="K17" urutan={[[0, "kardus"], [L(63.6), "berdiri"], [L(65.4), "kardus"]]} />
    </Plat>
  );
};
const S22: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const p = spring({ frame: f - L(68.9), fps: 30, config: { damping: 8, stiffness: 220 } });
  const s = (f >= L(68.9) ? 1.04 + (1 - p) * 0.05 : 1.04) + f * 0.0006;
  return (
    <>
      <Plat nama="K18" k={[s, 0, 0]} />
      <Efek nama="asap" dari={L(68.85)} />
    </>
  );
};
const S23: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const k = kamera(f, 0, L(76.2), [1.1, 60, 0], [1.1, -40, 0], Easing.linear);
  return (
    <Plat nama="K19" k={k}>
      <Tokoh
        plat="K19"
        urutan={[[0, "jalanA"], [L(75.4), "samping"]]}
        langkah={["jalanA", "jalanB"]}
        tempo={10}
        geser={{ f0: 0, f1: L(75.4), dari: [-40, 0], ke: [60, 0] }}
        parallax={0.25}
      />
    </Plat>
  );
};
const S24: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const naik = interpolate(f, [0, L(77.4)], [0, 1], { ...klem, easing: Easing.inOut(Easing.cubic) });
  const garis = interpolate(f, [L(78.6), L(79.6)], [0, 1], klem);
  return (
    <>
      <Plat nama="K19" k={[1.1 - naik * 0.25, -40, -naik * 200]} opacity={1 - naik}>
        <Tokoh plat="K19" urutan={[[0, "samping"]]} />
      </Plat>
      <Plat nama="K20" rasio={TOPDOWN} k={[1.35 - naik * 0.2 - Math.max(0, f - L(77.4)) * 0.0006, 260, 0]} opacity={naik}>
        <Tokoh plat="K20" urutan={[[0, "samping"]]} bayangan={false} />
        <div
          style={{
            position: "absolute",
            left: 370,
            top: 470,
            width: 400,
            height: 1330,
            border: `10px dashed ${warna.krem}`,
            borderRadius: 18,
            opacity: garis,
            boxShadow: `0 0 0 4px ${warna.coklat}`,
          }}
        />
      </Plat>
      <Label teks="WILAYAH KEKUASAAN" x={540} y={330} dari={L(79.1)} ukuran={58} miring={-3} />
    </>
  );
};

// ---------------------------------------------------------------- 07A kenapa ini terjadi (miniatur + diagram)
const S25: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const redup = interpolate(f, [L(82.6), L(83.4)], [0, 0.55], klem);
  return (
    <>
      <Plat nama="K21" k={kamera(f, 0, L(94.7), [1.12, 0, 120], [1.0, 0, 200], Easing.linear)} />
      <AbsoluteFill style={{ background: `rgba(244,233,212,${redup})` }} />
      <Diagram
        panahBalik={L(93.0)}
        langkah={[
          { teks: "Ruang tambahan", dari: L(82.9) },
          { teks: "Lebih mudah menyimpan", dari: L(85.5) },
          { teks: "Ruang terisi lagi", dari: L(91.4) },
        ]}
      />
    </>
  );
};

/** S26 → S27 MATCH CUT: pintu lemari menutup (dua daun bergeser ke tengah) → potong ke pintu gudang (komposisi sama) → membuka. */
/** skala/pusat: menyamakan ukuran pintu & posisi gagang antar-plat (G01 diperbesar 2,04× agar = K22). */
const Daun: React.FC<{ nama: string; buka: number; skala?: number; pusat?: [number, number]; ke?: [number, number] }> = ({
  nama,
  buka,
  skala = 1,
  pusat = [0.5, 0.5],
  ke = [0.5, 0.5],
}) => (
  <>
    {[0, 1].map((sisi) => (
      <div
        key={sisi}
        style={{
          position: "absolute",
          top: 0,
          left: sisi === 0 ? 0 : VIDEO.width / 2,
          width: VIDEO.width / 2,
          height: VIDEO.height,
          overflow: "hidden",
          transform: `translateX(${(sisi === 0 ? -1 : 1) * buka * (VIDEO.width / 2)}px)`,
        }}
      >
        <Img
          src={staticFile(`plat/${nama}.png`)}
          style={{
            position: "absolute",
            top: 0,
            left: sisi === 0 ? 0 : -VIDEO.width / 2,
            width: VIDEO.width,
            height: VIDEO.height,
            transformOrigin: `${pusat[0] * 100}% ${pusat[1] * 100}%`,
            transform: `translate(${(ke[0] - pusat[0]) * VIDEO.width}px, ${(ke[1] - pusat[1]) * VIDEO.height}px) scale(${skala})`,
          }}
        />
      </div>
    ))}
  </>
);
const S26: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const buka = interpolate(f, [0, L(95.35)], [1, 0], { ...klem, easing: Easing.in(Easing.cubic) });
  return (
    <>
      <Plat nama="K21" k={[1.0, 0, 200]} />
      <AbsoluteFill style={{ background: "rgba(244,233,212,.55)" }} />
      <Daun nama="K22" buka={buka} />
    </>
  );
};
const S27: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const buka = interpolate(f, [L(96.5), L(97.4)], [0, 1], { ...klem, easing: Easing.inOut(Easing.cubic) });
  return (
    <>
      <Plat nama="G02" k={kamera(f, L(96.5), L(98.75), [1.12, 0, 0], [1.0, 0, 0])}>
        <Tokoh plat="G02" urutan={[[0, "jalanA"]]} langkah={["jalanA", "jalanB"]} tempo={9} geser={{ f0: L(96.6), f1: L(98.75), dari: [0, 60], ke: [0, -40] }} />
      </Plat>
      {buka < 1 ? <Daun nama="G01" buka={buka} skala={2.04} pusat={[0.4935, 0.49]} ke={[0.4975, 0.48]} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- 08A–08B gudang
const S28: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  return (
    <Plat nama="G03" k={kamera(f, 0, L(100.1), [1.06, 0, 0], [1.12, 0, 20])}>
      <Tokoh plat="G03" urutan={[[0, "bingung"]]} bayangan={false} />
    </Plat>
  );
};
const S29: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  return (
    <Plat nama="G04" k={kamera(f, 0, L(104.8), [1.2, 0, -120], [1.02, 0, 0])}>
      <Tokoh plat="G04" urutan={[[0, "senyum"], [L(103.95), "sambut"]]} />
    </Plat>
  );
};
const S30: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  return <Plat nama="G05" k={kamera(f, 0, L(106.85), [1.0, 0, 0], [1.06, 20, 0])} />;
};
const S31: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  // anggukan kecil pemilik: ayun plat 2 kali saat "Ambil aja"
  const t = f - L(107.0);
  const angguk = t > 0 && t < 30 ? Math.sin((t / 15) * Math.PI) * 8 : 0;
  return <Plat nama="G06" k={[1.03 + f * 0.0006, 0, angguk]} />;
};
const S32: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  return (
    <>
      <Plat nama="G07" k={kamera(f, 0, L(110.8), [1.0, 0, 0], [1.08, 0, 30])} />
      <Label teks="DISKON" x={560} y={1020} dari={L(109.6)} ukuran={96} miring={-8} latar={warna.zaitun} warnaTeks={warna.krem} />
    </>
  );
};
const S33: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const getar = [112.0, 113.0].some((t) => f >= L(t) && f < L(t) + 6) ? 6 : 0;
  return <Plat nama="G08" k={kamera(f, 0, L(114.9), [1.15, 80, 0], [1.08, -60, getar])} />;
};

// ---------------------------------------------------------------- 09A–09B enam bulan kemudian, uang terkunci
const S34: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  return (
    <Plat nama="G09" k={kamera(f, 0, L(117.65), [1.0, 0, -160], [1.12, 0, 60])}>
      <Tokoh plat="G09" urutan={[[0, "kaget"], [L(116.6), "bingung"]]} />
    </Plat>
  );
};
const S35: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const redup = interpolate(f, [L(118.9), L(119.4)], [0, 0.5], klem);
  return (
    <>
      <Plat nama="G10" k={kamera(f, 0, L(122.2), [1.0, 0, 0], [1.2, 0, 0])} />
      <AbsoluteFill style={{ background: `rgba(43,33,24,${redup})` }} />
      <RupiahTerkunci dari={L(119.1)} kunci={L(120.75)} />
      <Label teks="Ilustrasi" x={540} y={1180} dari={L(119.3)} ukuran={36} miring={0} font={FONT} />
    </>
  );
};
const S36: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const redup = interpolate(f, [L(126.0), L(126.5)], [0, 0.62], klem);
  return (
    <>
      <Plat nama="G11" k={kamera(f, 0, L(130.1), [1.2, 0, 0], [1.0, 0, 0])} filter={`blur(${interpolate(f, [L(126), L(127)], [0, 6], klem)}px)`}>
        <Tokoh plat="G11" urutan={[[0, "renung"]]} />
      </Plat>
      <AbsoluteFill style={{ background: `rgba(30,22,14,${redup})` }} />
      <Refleksi
        baris={[
          { teks: "BARANG YANG", dari: L(126.54) },
          { teks: "PUNYA TEMPAT", dari: L(127.0) },
          { teks: "BELUM TENTU", dari: L(127.86) },
          { teks: "PUNYA PEMBELI", dari: L(128.9), warna: warna.kremTua },
        ]}
      />
    </>
  );
};

// ---------------------------------------------------------------- 10A penutup (#080808)
const S37: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const gelap = interpolate(f, [L(130.6), L(131.5)], [0, 1], klem);
  return (
    <AbsoluteFill style={{ background: warna.gelap }}>
      {gelap < 1 ? (
        <Plat nama="G12" k={kamera(f, 0, L(131.5), [1.08, 0, 0], [1.0, 0, 0])} opacity={1 - gelap}>
          <Tokoh plat="G12" urutan={[[0, "renung"]]} bayangan={false} />
        </Plat>
      ) : null}
      <TeksPenutup
        top={520}
        baris={[
          { teks: "Sekarang, gimana dengan bisnis lo?", dari: L(130.9), ukuran: 66 },
          { teks: "Udah punya sistem, buat mengetahui", dari: L(132.2), ukuran: 50, tebal: 600 },
          { teks: "barang mana yang benar-benar dibutuhkan,", dari: L(134.24), ukuran: 50, tebal: 600 },
          { teks: "mana yang terlalu banyak,", dari: L(137.2), ukuran: 50, tebal: 600 },
          { teks: "dan berapa modal yang tertahan di dalam stok?", dari: L(139.06), ukuran: 50, tebal: 600 },
        ]}
      />
    </AbsoluteFill>
  );
};
const S38: React.FC<P> = ({ m }) => {
  const L = mk(m);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - L(145.54), fps, config: { damping: 12, stiffness: 160 } });
  return (
    <AbsoluteFill style={{ background: warna.gelap }}>
      <TeksPenutup top={600} baris={[{ teks: "Penasaran gimana caranya?", dari: L(141.76), ukuran: 64 }]} />
      <TeksPenutup top={820} baris={[{ teks: "komen satu kata:", dari: L(143.69), ukuran: 64, tebal: 700 }]} />
      {f >= L(145.54) ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 940,
            textAlign: "center",
            fontFamily: JUDUL,
            fontSize: 190,
            letterSpacing: 4,
            color: warna.prasara,
            opacity: Math.min(1, p * 1.5),
            transform: `scale(${0.85 + p * 0.15})`,
          }}
        >
          PRASARA
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** [mulai, selesai, komponen, nama] — selesai shot = mulai shot berikutnya. */
export const SHOTS: [number, React.FC<P>, string][] = [
  [0, S01, "S01 kamar berantakan"],
  [2.62, S02, "S02 baju di kursi"],
  [4.22, S03, "S03 kardus kolong"],
  [5.9, S04, "S04 kabel 2017"],
  [10.72, S05, "S05 solusi"],
  [13.0, S06, "S06 lemari datang"],
  [15.0, S07, "S07 top-down"],
  [18.3, S08, "S08 ORBIT 3D"],
  [22.9, S09, "S09 kursi"],
  [25.45, S10S11, "S10–S11 MASALAHNYAAA"],
  [30.18, S12, "S12 enam bulan"],
  [33.05, S13, "S13 kaget"],
  [36.45, S14, "S14 kalimat sakti"],
  [41.65, S15, "S15 masih ada tempat"],
  [45.0, S16, "S16 kardus HP"],
  [46.72, S17, "S17 celana"],
  [49.15, S18, "S18 kabel"],
  [52.62, S19, "S19 fantasi"],
  [58.3, S20, "S20 anjir"],
  [59.65, S21, "S21 alasan menyimpan"],
  [68.15, S22, "S22 lemari tambahan"],
  [70.95, S23, "S23 lorong sempit"],
  [76.2, S24, "S24 wilayah kekuasaan"],
  [81.2, S25, "S25 diagram"],
  [94.7, S26, "S26 pintu lemari (match)"],
  [95.96, S27, "S27 pintu gudang (match)"],
  [98.75, S28, "S28 gudang penuh"],
  [100.1, S29, "S29 gudang baru"],
  [104.8, S30, "S30 sales OTS"],
  [106.85, S31, "S31 reverse OTS"],
  [109.25, S32, "S32 diskon"],
  [110.8, S33, "S33 masih muat"],
  [114.9, S34, "S34 penuh lagi"],
  [117.65, S35, "S35 uang terkunci"],
  [122.2, S36, "S36 refleksi"],
  [130.1, S37, "S37 pertanyaan"],
  [141.7, S38, "S38 PRASARA"],
];
