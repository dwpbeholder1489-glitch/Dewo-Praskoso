import { AbsoluteFill, Img, staticFile } from "remotion";

export const BIRU = "#284fff";
export const TINTA = "#101113";
export const KERTAS = "#f7f7f5";
export const aset = (f: string) => staticFile("aset/" + f);

type Gaya = React.CSSProperties;

export const penuh: Gaya = { position: "absolute", width: "100%", left: 0, top: 0 };

/** Elemen berposisi mutlak: x, y = kiri-atas dalam piksel 1080×1920. */
export const Di: React.FC<{
  x: number;
  y: number;
  w?: number | string;
  h?: number | string;
  s?: Gaya;
  children?: React.ReactNode;
}> = ({ x, y, w, h, s, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...s }}>{children}</div>
);

export const Latar: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill
    style={{
      background: bg,
      fontFamily: "Instrument",
      color: TINTA,
      letterSpacing: "-0.03em",
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

export const Judul: React.FC<{ y: number; x?: number; ukuran?: number; warna?: string; s?: Gaya; children: React.ReactNode }> = ({
  y,
  x = 84,
  ukuran = 132,
  warna = TINTA,
  s,
  children,
}) => (
  <Di x={x} y={y} w={1080 - x - 60} s={{ fontSize: ukuran, lineHeight: 0.98, fontWeight: 600, letterSpacing: "-0.048em", wordSpacing: "0.05em", color: warna, ...s }}>
    {children}
  </Di>
);

export const Nama: React.FC<{ y?: number; warna?: string; titik?: string; children: React.ReactNode }> = ({ y = 232, warna = TINTA, titik = BIRU, children }) => (
  <Di x={88} y={y} s={{ display: "flex", alignItems: "center", gap: 18, fontSize: 44, fontWeight: 600, color: warna }}>
    <span style={{ width: 20, height: 20, borderRadius: 20, background: titik }} />
    {children}
  </Di>
);

/** Titik biru = pemandu video. */
export const Bola: React.FC<{ x: number; y: number; d: number; pijar?: number; s?: Gaya }> = ({ x, y, d, pijar = 0.5, s }) => (
  <Di
    x={x - d / 2}
    y={y - d / 2}
    w={d}
    h={d}
    s={{
      borderRadius: "50%",
      background: "radial-gradient(circle at 34% 28%, #c9d5ff 0%, #6f8bff 16%, #284fff 46%, #1230c4 78%, #3e62ff 100%)",
      boxShadow: `0 ${d * 0.28}px ${d * 0.7}px rgba(40,79,255,${pijar}), 0 0 ${d * 1.3}px rgba(40,79,255,${pijar * 0.55})`,
      ...s,
    }}
  />
);

export const Gambar: React.FC<{ f: string; x: number; y: number; w: number; s?: Gaya }> = ({ f, x, y, w, s }) => (
  <Img src={aset(f)} style={{ position: "absolute", left: x, top: y, width: w, ...s }} />
);

/** Ponsel dengan ketebalan; `putar` = transform 3D. */
export const HP: React.FC<{ x: number; y: number; w: number; rasio?: number; putar?: string; s?: Gaya; children: React.ReactNode }> = ({
  x,
  y,
  w,
  rasio = 2.1,
  putar = "",
  s,
  children,
}) => {
  const r = w * 0.13;
  const tebal = Array.from({ length: 12 }, (_, i) => `${i + 1}px ${(i + 1) * 0.5}px 0 ${i > 9 ? "#8b9097" : "#24272c"}`).join(",");
  return (
    <Di
      x={x}
      y={y}
      w={w}
      h={w * rasio}
      s={{
        borderRadius: r,
        padding: w * 0.027,
        background: "#0b0c0e",
        transform: `perspective(2200px) ${putar}`,
        boxShadow: `${tebal}, 50px 90px 110px rgba(5,15,40,.38), 20px 30px 40px rgba(5,15,40,.22)`,
        ...s,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: r * 0.8, overflow: "hidden", background: "#fff" }}>{children}</div>
    </Di>
  );
};

export const Kartu: React.FC<{ x: number; y: number; w: number; putar?: string; s?: Gaya; children: React.ReactNode }> = ({ x, y, w, putar = "", s, children }) => (
  <Di
    x={x}
    y={y}
    w={w}
    s={{
      borderRadius: 40,
      padding: "34px 38px",
      background: "linear-gradient(160deg,#ffffff,#f3f6f8)",
      transform: `perspective(1800px) ${putar}`,
      boxShadow: "inset 0 2px 0 #fff, 0 3px 0 #d5dde2, 0 7px 0 #c3cdd3, 0 40px 70px rgba(4,30,30,.30), 0 14px 24px rgba(4,30,30,.16)",
      ...s,
    }}
  >
    {children}
  </Di>
);

export const Contoh: React.FC<{ warna?: string; y?: number }> = ({ warna = TINTA, y = 232 }) => (
  <Di x={724} y={y - 2} s={{ whiteSpace: "nowrap", fontSize: 28, fontWeight: 600, letterSpacing: "0.02em", color: warna, border: `2px solid ${warna}`, borderRadius: 40, padding: "8px 22px", opacity: 0.75 }}>
    DATA CONTOH
  </Di>
);
