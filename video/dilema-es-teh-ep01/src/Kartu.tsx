import React from "react";
import { AbsoluteFill } from "remotion";
import { BalokEs, EsTeh, Nota, Ponsel, Sutil, Tas, Tongkat, Uang } from "./benda";
import { Bentuk, INK, Mood, MOOD, Orang, Pose } from "./Orang";
import { BOCAH, IBU, KAKEK, KAMU, MAS, TETANGGA, TUKANG_ES } from "./tokoh";
import { moodPada, PoseTanya, Tanya } from "./Tanya";

const tegak = (r: number, isi: React.ReactNode) => <g transform={`translate(8 0) rotate(${-r})`}>{isi}</g>;

export const Taruh: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: "0 0", width: 0, height: 0 }}>{children}</div>
);
const Tapak: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.09, width: w, height: w * 0.18, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(60,25,40,.38), transparent)" }} />
);

type Isi = { judul: string; peran: string; sifat: string; warna: [string, string, string]; palet: string[]; utama: React.ReactNode; wajah: [string, React.ReactNode][]; gestur: [string, React.ReactNode][] };

const Kartu: React.FC<{ i: Isi }> = ({ i }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${i.warna[0]}, ${i.warna[1]})`, fontFamily: "Jakarta", color: INK }}>
    <div style={{ position: "absolute", left: 70, top: 76, right: 70 }}>
      <div style={{ fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, fontSize: 118, lineHeight: 1.05, color: i.warna[2] }}>{i.judul}</div>
      <div style={{ fontWeight: 800, fontSize: 40, letterSpacing: "-.02em", marginTop: 12 }}>{i.peran}</div>
      <div style={{ fontWeight: 600, fontSize: 32, lineHeight: 1.4, marginTop: 10, maxWidth: 860, textWrap: "balance" }}>{i.sifat}</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1096, bottom: 0, background: "#FFF9EE", borderTop: `10px solid ${i.warna[2]}` }} />
    <Tapak x={310} y={1056} w={440} />
    {i.utama}
    <div style={{ position: "absolute", right: 64, top: 1010, display: "flex", gap: 12 }}>
      {i.palet.map((p) => (
        <div key={p} style={{ width: 52, height: 52, borderRadius: 16, background: p, border: "4px solid #fff" }} />
      ))}
    </div>
    {i.gestur.map(([n, g], j) => (
      <React.Fragment key={n}>
        <Tapak x={690 + j * 230} y={900} w={210} />
        {g}
        <div style={{ position: "absolute", left: 575 + j * 230, width: 230, top: 918, textAlign: "center", fontWeight: 600, fontSize: 29 }}>{n}</div>
      </React.Fragment>
    ))}
    {i.wajah.map(([n, w], j) => {
      const x = 60 + (j % 3) * 330;
      const y = 1156 + Math.floor(j / 3) * 372;
      return (
        <React.Fragment key={n}>
          <div style={{ position: "absolute", left: x, top: y, width: 300, height: 290, borderRadius: 40, overflow: "hidden", background: `linear-gradient(180deg, ${i.warna[0]}, ${i.warna[1]})` }}>{w}</div>
          <div style={{ position: "absolute", left: x, width: 300, top: y + 298, textAlign: "center", fontWeight: 800, fontSize: 32, letterSpacing: "-.02em" }}>{n}</div>
        </React.Fragment>
      );
    })}
  </AbsoluteFill>
);

/* ---------- manusia ---------- */
const F = 20;
const tinggi = (b: Bentuk) => b.kaki + b.torso + b.ry * 0.86;
const Busana: React.FC<{ b: Bentuk; p: Pose; s?: number }> = ({ b, p, s = 1.12 }) => (
  <Taruh x={150} y={176 + tinggi(b) * s} s={s}>
    <Orang b={b} f={F} p={p} tebalKertas={0} />
  </Taruh>
);
const W = MOOD;
const wajahDari = (b: Bentuk, isi: [string, Mood, Partial<Pose>?][]): [string, React.ReactNode][] =>
  isi.map(([n, m, p]) => [n, <Busana key={n} b={b} p={{ wajah: W[m], ...p }} />]);
const Penuh: React.FC<{ b: Bentuk; p: Pose; x: number; y: number; s: number; f?: number }> = ({ b, p, x, y, s, f = F }) => (
  <Taruh x={x} y={y} s={s}>
    <Orang b={b} f={f} p={p} />
  </Taruh>
);

export const poseKamu: Pose = {
  wajah: W.gembira, tengok: -4, goyang: 6, lihat: 0.25,
  kanan: { x: 124, y: -18, putar: -80, bentuk: "genggam", benda: tegak(-80, <g transform="rotate(12)"><Sutil /></g>) },
  kiri: { x: -56, y: 126, putar: 60 },
};
export const poseTetangga: Pose = {
  wajah: W.hitung, tengok: 5, lihat: 0.45, lihatY: 0.6,
  kanan: { x: 92, y: 88, putar: -70, bentuk: "genggam", benda: tegak(-70, <g transform="translate(0 -28) rotate(-6)"><Nota /></g>) },
  kiri: { x: -62, y: 14, putar: -55, bentuk: "tunjuk" },
};
export const poseEs: Pose = {
  wajah: W.licik, tengok: 3, lihat: -0.25,
  kanan: { x: 78, y: 84, putar: -90, bentuk: "genggam", benda: tegak(-90, <Uang />) },
  kiri: { x: -66, y: 128, putar: 60 },
};

const Kamu: Isi = {
  judul: "Kamu", peran: "Penjual nasi goreng pertama", sifat: "Semangat dan cepat bertindak. Setiap idenya terlihat cerdas, sampai besok pagi.",
  warna: ["#FFE9D2", "#FFC9AE", "#C93A2C"], palet: ["#EE5B45", "#FFF3DF", "#4B5A86", "#2C2130"],
  utama: <Penuh b={KAMU} p={poseKamu} x={310} y={1056} s={1.18} />,
  gestur: [
    ["dapat ide", <Penuh key="a" b={KAMU} x={690} y={900} s={0.68} p={{ wajah: W.ide, tengok: -6, goyang: 12, gepeng: -0.03, kanan: { x: 122, y: -46, putar: -85, bentuk: "tunjuk" }, kiri: { x: -84, y: 96, putar: 70 } }} />],
    ["terpaksa", <Penuh key="b" b={KAMU} x={920} y={900} s={0.68} p={{ wajah: W.lelah, tengok: 9, condong: 4, naik: -10, goyang: -8, kanan: { x: 82, y: 86, putar: -90, bentuk: "genggam", benda: tegak(-90, <EsTeh s={0.9} />) }, kiri: { x: -78, y: 138, putar: 95 } }} />],
  ],
  wajah: wajahDari(KAMU, [["senang", "gembira"], ["dapat ide", "ide", { tengok: -6 }], ["kaget", "kaget"], ["cemas", "cemas", { tengok: 5 }], ["curiga", "curiga", { lihat: 0.8 }], ["lelah", "lelah", { tengok: 7 }]]),
};
const Tetangga: Isi = {
  judul: "Tetangga", peran: "Penjual nasi goreng kedua", sifat: "Tidak banyak bicara. Melihat, menghitung, lalu membeli gula.",
  warna: ["#E3F5EC", "#A9DDD2", "#1F7672"], palet: ["#2F9C95", "#FBEBCB", "#6A5246", "#FFC93F"],
  utama: <Penuh b={TETANGGA} p={poseTetangga} x={310} y={1056} s={1.3} />,
  gestur: [
    ["tidak mau kalah", <Penuh key="a" b={TETANGGA} x={690} y={900} s={0.68} p={{ wajah: W.licik, tengok: -3, kanan: { x: 128, y: 6, putar: -90, bentuk: "genggam", benda: tegak(-90, <EsTeh s={0.95} />) }, kiri: { x: -84, y: 118, putar: 55 } }} />],
    ["terpaksa", <Penuh key="b" b={TETANGGA} x={920} y={900} s={0.68} p={{ wajah: W.lelah, tengok: -8, condong: -4, naik: -8, kanan: { x: 92, y: 140, putar: 88 }, kiri: { x: -92, y: 140, putar: 92 } }} />],
  ],
  wajah: wajahDari(TETANGGA, [["ramah", "senang"], ["mengintip", "curiga", { lihat: -0.9 }], ["menghitung", "hitung", { lihatY: -0.6, lihat: 0.5 }], ["puas", "gembira"], ["kaget", "kaget"], ["lelah", "lelah", { tengok: -6 }]]),
};
const Es: Isi = {
  judul: "Tukang es batu", peran: "Pemenang yang tidak ikut perang", sifat: "Santai dan irit kata. Tidak pernah memasang spanduk, tidak pernah memasak.",
  warna: ["#EDE9FB", "#BFD9F2", "#54447F"], palet: ["#7461A6", "#F7D774", "#B7E6F7", "#F6F4EE"],
  utama: <Penuh b={TUKANG_ES} p={poseEs} x={310} y={1056} s={1.12} />,
  gestur: [
    ["mengantar es", <Penuh key="a" b={TUKANG_ES} x={690} y={900} s={0.72} p={{ wajah: W.datar, langkah: 0.9, goyang: 10, kanan: { x: 70, y: 108, putar: 180, bentuk: "buka" }, kiri: { x: -66, y: 104, putar: 180, bentuk: "genggam", bendaDepan: true, benda: <g transform="rotate(180) translate(68 -22)"><BalokEs s={0.86} /></g> } }} />],
    ["HP berbunyi", <Penuh key="b" b={TUKANG_ES} x={920} y={900} s={0.72} p={{ wajah: W.licik, lihat: 0.5, lihatY: 0.9, tengok: 6, kanan: { x: 72, y: 84, putar: -80, bentuk: "genggam", benda: tegak(-80, <Ponsel />) }, kiri: { x: -74, y: 146, putar: 92 } }} />],
  ],
  wajah: wajahDari(TUKANG_ES, [["datar", "datar"], ["melirik", "curiga", { lihat: 0.9 }], ["menghitung uang", "senang", { lihatY: 1, tengok: 4 }], ["mulai tersenyum", "licik"], ["puas", "gembira"], ["pura-pura kaget", "kaget"]]),
};
/* ---------- narator ---------- */
const pT = (o: Partial<PoseTanya>, m: Parameters<typeof moodPada>[1][0][1]): PoseTanya => ({ wajah: moodPada(30, [[0, m]]), kiri: [-190, 128], kanan: [190, 128], ...o });
const T: React.FC<{ x: number; y: number; s: number; p: PoseTanya }> = ({ x, y, s, p }) => (
  <Taruh x={x} y={y} s={s}><Tanya f={30} p={p} /></Taruh>
);
const wt = (n: string, m: Parameters<typeof moodPada>[1][0][1], o: Partial<PoseTanya> = {}): [string, React.ReactNode] => [n, <T key={n} x={150} y={300} s={0.5} p={pT(o, m)} />];
const Narator: Isi = {
  judul: "Si Tanda Tanya", peran: "Narator, penuntun cerita", sifat: "Rasa ingin tahunya tidak habis. Muncul di sela adegan untuk bertanya, bukan menggurui.",
  warna: ["#FFF3D6", "#FFD9A0", "#B8481A"], palet: ["#FB8C3F", "#FFC588", "#A83E13", "#2B2438"],
  utama: <T x={310} y={1050} s={1.12} p={pT({ kanan: [214, -96], kiri: [-186, 110], lihat: 0.25, rambut: 6, miring: -2 }, "senang")} />,
  gestur: [
    ["bertanya", <T key="a" x={690} y={894} s={0.56} p={pT({ kanan: [96, 92], kiri: [-182, 118], lihat: 0.35, lihatY: -0.6, rambut: -10, miring: 3 }, "pikir")} />],
    ["terkejut", <T key="b" x={920} y={880} s={0.56} p={pT({ kanan: [196, -120], kiri: [-196, -120], kaki: 0.7, gepeng: -0.05, rambut: 12 }, "kaget")} />],
  ],
  wajah: [wt("senang", "senang"), wt("gembira", "gembira"), wt("berpikir", "pikir", { rambut: -9 }), wt("terkejut", "kaget"), wt("datar", "datar"), wt("cemas", "cemas")],
};
export const KartuTokoh: React.FC<{ siapa: "narator" | "kamu" | "tetangga" | "es" }> = ({ siapa }) => <Kartu i={{ narator: Narator, kamu: Kamu, tetangga: Tetangga, es: Es }[siapa]} />;

/* ---------- pelanggan ---------- */
export const posePelanggan = {
  ibu: { wajah: W.senang, lihat: 0.3, kiri: { x: -70, y: 112, putar: 90, bentuk: "genggam", bendaDepan: false, benda: tegak(90, <Tas />) }, kanan: { x: 122, y: -8, putar: -70, bentuk: "buka" } } as Pose,
  bocah: { wajah: W.gembira, tengok: -5, goyang: 8, kanan: { x: 122, y: -52, putar: -70, bentuk: "buka" }, kiri: { x: -118, y: -34, putar: -115, bentuk: "buka" } } as Pose,
  mas: { wajah: W.datar, lihat: 0.5, lihatY: 0.8, tengok: 5, kanan: { x: 78, y: 88, putar: -80, bentuk: "genggam", benda: tegak(-80, <Ponsel />) }, kiri: { x: -80, y: 134, putar: 90 } } as Pose,
  kakek: { wajah: W.senang, condong: 3, tengok: -3, kanan: { x: 84, y: 92, putar: 40, bentuk: "genggam", benda: tegak(40, <g transform="translate(0 8)"><Tongkat /></g>) }, kiri: { x: -70, y: 118, putar: 90 } } as Pose,
};
export const Pelanggan: React.FC = () => {
  const isi: [Bentuk, Pose, string, string][] = [
    [IBU, posePelanggan.ibu, "Ibu belanja", "Hafal semua harga"],
    [MAS, posePelanggan.mas, "Mas headphone", "Pindah ke yang gratis"],
    [BOCAH, posePelanggan.bocah, "Bocah", "Datang demi es teh"],
    [KAKEK, posePelanggan.kakek, "Kakek", "Setia, asal gratis juga"],
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#FDF0DC,#F7D2C4)", fontFamily: "Jakarta", color: INK }}>
      <div style={{ position: "absolute", left: 70, top: 76, right: 70 }}>
        <div style={{ fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, fontSize: 118, lineHeight: 1.05, color: "#8A5A73" }}>Pelanggan</div>
        <div style={{ fontWeight: 600, fontSize: 32, lineHeight: 1.4, marginTop: 12 }}>Empat wajah yang mewakili seratus pelanggan desa.</div>
      </div>
      {isi.map(([b, p, n, k], i) => {
        const x = 300 + (i % 2) * 480;
        const y = 960 + Math.floor(i / 2) * 770;
        return (
          <React.Fragment key={n}>
            <Tapak x={x} y={y} w={340} />
            <Penuh b={b} p={p} x={x} y={y} s={1.12} />
            <div style={{ position: "absolute", left: x - 240, width: 480, top: y + 28, textAlign: "center" }}>
              <div style={{ fontWeight: 800, fontSize: 38, letterSpacing: "-.02em" }}>{n}</div>
              <div style={{ fontWeight: 600, fontSize: 29 }}>{k}</div>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
