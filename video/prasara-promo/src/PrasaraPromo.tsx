import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import "./fonts";
import { C, FONT } from "./brand";
import {
  Bg,
  Caption,
  Cover,
  DataContoh,
  Laptop,
  Layer,
  LogoMark,
  Mark,
  Phone,
  Screen,
  Tap,
  usePop,
  useFade,
  Zoom,
} from "./parts";

// Ukuran tangkapan layar asli (dipotret dengan deviceScaleFactor 2)
const HP = { w: 780, h: 1688 }; // HP 390×844
const PC = { w: 2880, h: 1800 }; // desktop 1440×900

// Jadwal adegan (frame, 30 fps). Total 60 detik.
const T = {
  masalah: [0, 180],
  logo: [180, 180],
  toko: [360, 150],
  kos: [510, 150],
  laundry: [660, 150],
  kuliner: [810, 150],
  publik: [960, 150],
  ringkas: [1110, 150],
  analisis: [1260, 120],
  rekap: [1380, 120],
  ajakan: [1500, 180],
  penutup: [1680, 120],
} as const;
export const DURASI = 1800;

/* ---------- 1. Masalah ---------- */
const Ikon: React.FC<{ d: React.ReactNode; x: number; y: number; rot: number; delay: number; color: string }> = ({
  d,
  x,
  y,
  rot,
  delay,
  color,
}) => {
  const f = useCurrentFrame();
  const p = usePop(delay);
  const goyang = Math.sin((f + delay * 7) / 9) * 6;
  const berantakan = interpolate(f, [90, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: x + berantakan * (x > 540 ? 60 : -60),
        top: y + berantakan * 40,
        width: 220,
        height: 220,
        borderRadius: 48,
        background: "#fff",
        border: `3px solid ${C.line}`,
        boxShadow: "0 20px 40px rgba(6,78,59,.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${p}) rotate(${rot + goyang + berantakan * rot * 2}deg)`,
      }}
    >
      <svg width={130} height={130} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        {d}
      </svg>
    </div>
  );
};

const Masalah: React.FC = () => {
  const f = useCurrentFrame();
  const o = useFade(T.masalah[1], 1, 12);
  return (
    <Bg>
      <AbsoluteFill style={{ opacity: o }}>
        {/* buku catatan */}
        <Ikon x={110} y={820} rot={-12} delay={4} color={C.forest} d={<><path d="M5 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5z" /><path d="M9 7h6M9 11h6M9 15h4" /><path d="M5 3v18" /></>} />
        {/* kardus stok */}
        <Ikon x={430} y={1080} rot={8} delay={10} color={C.green} d={<><path d="M21 8 12 3 3 8v8l9 5 9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></>} />
        {/* tagihan */}
        <Ikon x={750} y={800} rot={14} delay={16} color="#B45309" d={<><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" /><path d="M9 7h6M9 11h6M9 15h3" /></>} />
        {/* kalkulator */}
        <Ikon x={200} y={1320} rot={18} delay={22} color={C.muted} d={<><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8" /></>} />
        {/* catatan tempel */}
        <Ikon x={690} y={1330} rot={-16} delay={28} color="#B91C1C" d={<><path d="M4 4h16v11l-5 5H4z" /><path d="M15 20v-5h5" /><path d="M8 9h8M8 13h4" /></>} />
        <div style={{ position: "absolute", top: 300, left: 60, right: 60 }}>
          {f < 92 ? (
            <Caption text="Catatan di mana-mana?" start={6} size={84} />
          ) : (
            <Caption text="Stok & tagihan sering terlewat?" start={92} size={84} />
          )}
        </div>
      </AbsoluteFill>
    </Bg>
  );
};

/* ---------- 2. Logo + tagline ---------- */
const LogoScene: React.FC = () => {
  const f = useCurrentFrame();
  const o = useFade(T.logo[1]);
  const p = usePop(6);
  const naik = interpolate(f, [80, 100], [0, -140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Bg>
      <AbsoluteFill style={{ opacity: o, alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `translateY(${naik}px)`, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ transform: `scale(${p})` }}>
            <LogoMark size={260} />
          </div>
          <Caption text="PRASARA" start={22} size={120} color={C.forest} style={{ letterSpacing: 6, marginTop: 10 }} />
        </div>
        <div style={{ position: "absolute", top: 1120, left: 60, right: 60 }}>
          <Caption text="One Intelligence." start={92} size={76} color={C.text} />
          <Caption text="Every Business." start={104} size={76} color={C.green} />
        </div>
      </AbsoluteFill>
    </Bg>
  );
};

/* ---------- 3. Layar asli di HP ---------- */
const HP_W = 600;

const AppScene: React.FC<{
  dur: number;
  judul: string;
  sub: string;
  catatan?: string;
  layers: Layer[];
  zoom?: Zoom[];
  taps?: Tap[];
  marks?: Mark[];
  covers?: Cover[];
}> = ({ dur, judul, sub, catatan, ...screen }) => {
  const f = useCurrentFrame();
  const o = useFade(dur);
  const p = usePop(0);
  return (
    <Bg>
      <AbsoluteFill style={{ opacity: o }}>
        <DataContoh />
        <div style={{ position: "absolute", top: 140, left: 50, right: 50 }}>
          <Caption text={judul} start={2} size={50} weight={700} color={C.green} />
          <Caption text={sub} start={10} size={64} style={{ marginTop: 12 }} />
          {catatan ? <Caption text={catatan} start={16} size={30} weight={600} color={C.muted} style={{ marginTop: 14 }} /> : null}
        </div>
        <div
          style={{
            position: "absolute",
            top: 470 + (1 - p) * 120,
            left: (1080 - HP_W - 32) / 2,
            transform: `rotate(${interpolate(f, [0, dur], [-1.2, 1.2])}deg)`,
          }}
        >
          <Phone width={HP_W}>
            <Screen imgW={HP.w} imgH={HP.h} width={HP_W} {...screen} />
          </Phone>
        </div>
      </AbsoluteFill>
    </Bg>
  );
};

/* ---------- 3b. Ringkasan: empat layar ---------- */
const HpKecil: React.FC<{ src: string; i: number; f: number; lebar: number }> = ({ src, i, f, lebar }) => {
  const p = usePop(6 + i * 6);
  const geser = interpolate(f, [0, 150], [0, i % 2 ? -24 : 24]);
  return (
    <div style={{ transform: `scale(${p}) translateY(${geser}px)` }}>
      <Phone width={lebar} style={{ padding: 12, borderRadius: 40 }}>
        <Screen imgW={HP.w} imgH={HP.h} width={lebar} layers={[{ src, from: 0 }]} />
      </Phone>
    </div>
  );
};

const Ringkas: React.FC = () => {
  const f = useCurrentFrame();
  const o = useFade(T.ringkas[1]);
  const kecil = 300;
  const daftar = ["kasir_cart_mobile.png", "tagihan_mobile.png", "pesanan_mobile.png", "meja_mobile.png"];
  return (
    <Bg>
      <AbsoluteFill style={{ opacity: o }}>
        <DataContoh />
        <div style={{ position: "absolute", top: 150, left: 60, right: 60 }}>
          <Caption text="Satu aplikasi," start={4} size={76} />
          <Caption text="banyak jenis usaha" start={14} size={76} color={C.green} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 0,
            right: 0,
            display: "grid",
            gridTemplateColumns: `repeat(2, ${kecil + 24}px)`,
            justifyContent: "center",
            gap: 40,
          }}
        >
          {daftar.map((src, i) => (
            <HpKecil key={src} src={src} i={i} f={f} lebar={kecil} />
          ))}
        </div>
      </AbsoluteFill>
    </Bg>
  );
};

/* ---------- 4. Desktop: Analisis & Rekap ---------- */
const PC_W = 1000;
const DesktopScene: React.FC<{ dur: number; judul: string; sub: string; src: string; zoom: Zoom[] }> = ({
  dur,
  judul,
  sub,
  src,
  zoom,
}) => {
  const o = useFade(dur);
  const p = usePop(0);
  return (
    <Bg>
      <AbsoluteFill style={{ opacity: o }}>
        <DataContoh />
        <div style={{ position: "absolute", top: 220, left: 60, right: 60 }}>
          <Caption text={judul} start={2} size={76} />
          <Caption text={sub} start={10} size={44} weight={600} color={C.green} style={{ marginTop: 18 }} />
        </div>
        <div style={{ position: "absolute", top: 760, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${0.9 + p * 0.1})` }}>
          <Laptop width={PC_W}>
            <Screen imgW={PC.w} imgH={PC.h} width={PC_W} layers={[{ src, from: 0 }]} zoom={zoom} />
          </Laptop>
        </div>
      </AbsoluteFill>
    </Bg>
  );
};

/* ---------- 5. Ajakan ---------- */
const Ajakan: React.FC = () => {
  const f = useCurrentFrame();
  const o = useFade(T.ajakan[1]);
  const p = usePop(30);
  const denyut = 1 + Math.sin(f / 7) * 0.03;
  return (
    <Bg color={C.forest}>
      <AbsoluteFill style={{ opacity: o, alignItems: "center", justifyContent: "center" }}>
        <Caption text="Coba gratis" start={4} size={110} color="#fff" />
        <Caption text="14 hari" start={12} size={170} color="#86EFAC" style={{ marginTop: 6 }} />
        <div
          style={{
            marginTop: 70,
            transform: `scale(${p * denyut})`,
            background: C.green,
            color: "#fff",
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 56,
            padding: "34px 70px",
            borderRadius: 999,
            boxShadow: "0 20px 50px rgba(0,0,0,.25), 0 0 0 4px rgba(255,255,255,.25)",
          }}
        >
          Daftar di PRASARA
        </div>
        <Caption text="Tanpa kartu kredit" start={44} size={52} weight={600} color="#D1FAE5" style={{ marginTop: 60 }} />
      </AbsoluteFill>
    </Bg>
  );
};

/* ---------- 6. Penutup ---------- */
const Penutup: React.FC = () => {
  const o = useFade(T.penutup[1], 12, 1);
  const p = usePop(4);
  return (
    <Bg>
      <AbsoluteFill style={{ opacity: o, alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `scale(${p})` }}>
          <LogoMark size={220} />
        </div>
        <Caption text="PRASARA" start={10} size={100} color={C.forest} style={{ letterSpacing: 6, marginTop: 6 }} />
        <div style={{ marginTop: 70, padding: "0 90px" }}>
          <Caption text="A smarter way to manage life and business." start={22} size={56} weight={600} color={C.text} />
        </div>
      </AbsoluteFill>
    </Bg>
  );
};

/* ---------- Susunan video ---------- */
export const PrasaraPromo: React.FC = () => {
  const seq = (k: keyof typeof T, el: React.ReactNode) => (
    <Sequence from={T[k][0]} durationInFrames={T[k][1]} name={k}>
      {el}
    </Sequence>
  );
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {seq("masalah", <Masalah />)}
      {seq("logo", <LogoScene />)}
      {seq(
        "toko",
        <AppScene
          dur={150}
          judul="Toko & Ritel"
          sub="Kasir cepat, stok ikut berkurang"
          layers={[
            { src: "kasir_mobile.png", from: 0 },
            { src: "kasir_cart_mobile.png", from: 60 },
          ]}
          taps={[
            { f: 22, x: 686, y: 1364 },
            { f: 36, x: 686, y: 1364 },
            { f: 50, x: 320, y: 1364 },
          ]}
          zoom={[
            { f: 0, s: 1, x: 565, y: 1468 },
            { f: 70, s: 1, x: 565, y: 1468 },
            { f: 100, s: 1.7, x: 565, y: 1468 },
          ]}
          marks={[{ from: 100, to: 150, x: 398, y: 1425, w: 335, h: 85 }]}
        />,
      )}
      {seq(
        "kos",
        <AppScene
          dur={150}
          judul="Kos & Properti"
          sub="Tagihan & penghuni rapi"
          layers={[
            { src: "tagihan_mobile.png", from: 0 },
            { src: "penghuni_mobile.png", from: 88 },
          ]}
          zoom={[
            { f: 0, s: 1, x: 390, y: 820 },
            { f: 20, s: 1, x: 390, y: 820 },
            { f: 45, s: 1.35, x: 390, y: 820 },
            { f: 80, s: 1.35, x: 390, y: 820 },
            { f: 92, s: 1, x: 390, y: 820 },
          ]}
          marks={[{ from: 45, to: 86, x: 34, y: 700, w: 714, h: 242 }]}
        />,
      )}
      {seq(
        "laundry",
        <AppScene
          dur={150}
          judul="Jasa & Laundry"
          sub="Pesanan & antar-jemput terpantau"
          layers={[
            { src: "pesanan_mobile.png", from: 0 },
            { src: "antar_mobile.png", from: 55 },
          ]}
          zoom={[
            { f: 0, s: 1, x: 300, y: 900 },
            { f: 70, s: 1, x: 300, y: 900 },
            { f: 95, s: 1.55, x: 300, y: 900 },
          ]}
          taps={[{ f: 112, x: 187, y: 961 }]}
          marks={[{ from: 96, to: 150, x: 66, y: 926, w: 242, h: 72 }]}
        />,
      )}
      {seq(
        "kuliner",
        <AppScene
          dur={150}
          judul="Kuliner"
          sub="Menu, meja & pesan lewat QR"
          catatan="QR per meja: Paket Pro"
          layers={[
            { src: "menu_mobile.png", from: 0 },
            { src: "meja_mobile.png", from: 42 },
            { src: "qr_meja_mobile.png", from: 92 },
          ]}
          covers={[{ x: 140, y: 955, w: 500, h: 52, text: "", from: 92 }]}
          marks={[{ from: 108, to: 150, x: 34, y: 1478, w: 712, h: 200 }]}
        />,
      )}
      {seq(
        "publik",
        <AppScene
          dur={150}
          judul="Halaman bisnis sendiri"
          sub="Layanan & harga tampil online"
          catatan="Halaman bisnis publik: Paket Pro"
          layers={[{ src: "publik_mobile.png", from: 0 }]}
          zoom={[
            { f: 0, s: 1, x: 390, y: 1000 },
            { f: 40, s: 1, x: 390, y: 1000 },
            { f: 80, s: 1.2, x: 390, y: 1000 },
          ]}
          marks={[{ from: 60, to: 150, x: 34, y: 682, w: 712, h: 970 }]}
        />,
      )}
      {seq("ringkas", <Ringkas />)}
      {seq(
        "analisis",
        <DesktopScene
          dur={120}
          judul="Laporan keuangan langsung jadi"
          sub="Analisis Bisnis"
          src="analisis_desktop.png"
          zoom={[
            { f: 0, s: 1, x: 1000, y: 1150 },
            { f: 30, s: 1, x: 1000, y: 1150 },
            { f: 70, s: 2, x: 1000, y: 1150 },
          ]}
        />,
      )}
      {seq(
        "rekap",
        <DesktopScene
          dur={120}
          judul="Untung-rugi terlihat jelas"
          sub="Rekap Bisnis"
          src="rekap_desktop.png"
          zoom={[
            { f: 0, s: 1, x: 1450, y: 1100 },
            { f: 30, s: 1, x: 1450, y: 1100 },
            { f: 70, s: 2, x: 1450, y: 1100 },
          ]}
        />,
      )}
      {seq("ajakan", <Ajakan />)}
      {seq("penutup", <Penutup />)}
    </AbsoluteFill>
  );
};
