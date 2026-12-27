import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, interpolate, Sequence, spring, staticFile } from "remotion";

/** 120 BPM pada 30 fps: 1 ketuk = 15 frame. */
export const halus = Easing.bezier(0.16, 1, 0.3, 1);
export const masuk = Easing.bezier(0.7, 0, 0.84, 0);
export const dua = Easing.bezier(0.65, 0, 0.35, 1);

export const ip = (f: number, a: number, b: number, dari: number, ke: number, easing = halus) =>
  interpolate(f, [a, b], [dari, ke], { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const pantul = (f: number, mulai: number, damping = 13) =>
  spring({ frame: f - mulai, fps: 30, config: { damping, stiffness: 190, mass: 0.7 } });

export const ayun = (f: number, besar: number, periode = 60, geser = 0) => Math.sin(((f + geser) / periode) * Math.PI * 2) * besar;

/** Bungkus elemen dengan gerak; ox, oy = titik poros. */
export const Gerak: React.FC<{ ox: number; oy: number; t: string; o?: number; blur?: number; children: React.ReactNode }> = ({ ox, oy, t, o = 1, blur = 0, children }) => (
  <AbsoluteFill style={{ transformOrigin: `${ox}px ${oy}px`, transform: t, opacity: o, filter: blur > 0.2 ? `blur(${blur}px)` : undefined }}>{children}</AbsoluteFill>
);

/** Kata naik satu per satu; warna awal biru lalu menjadi warna teks. */
export const Kata: React.FC<{ f: number; di: number; warna?: string; children: string }> = ({ f, di, warna, children }) => {
  const p = pantul(f, di, 15);
  return (
    <span
      style={{
        display: "inline-block",
        whiteSpace: "pre",
        opacity: ip(f, di, di + 4, 0, 1),
        transform: `translateY(${(1 - p) * 90}px) rotate(${(1 - p) * 9}deg) scale(${0.7 + p * 0.3})`,
        transformOrigin: "0 100%",
        color: f < di + 7 ? "#5a78ff" : warna,
      }}
    >
      {children}
    </span>
  );
};

export type Titik = [frame: number, x: number, y: number, d: number, lompat?: number];

/** Posisi titik biru di antara titik-titik kunci; `lompat` = tinggi lengkungan menuju titik itu. */
export const jalur = (f: number, k: Titik[]) => {
  const i = k.findIndex((t) => t[0] > f);
  if (i === 0) return { x: k[0][1], y: k[0][2], d: k[0][3] };
  if (i === -1) return { x: k[k.length - 1][1], y: k[k.length - 1][2], d: k[k.length - 1][3] };
  const [a, b] = [k[i - 1], k[i]];
  const t = dua((f - a[0]) / (b[0] - a[0]));
  const c = (n: 1 | 2 | 3) => a[n] + (b[n] - a[n]) * t;
  return { x: c(1), y: c(2) - Math.sin(t * Math.PI) * (b[4] ?? 0), d: c(3) };
};

export const Bunyi: React.FC<{ di: number; f: string; v?: number }> = ({ di, f, v = 0.4 }) => (
  <Sequence from={di} layout="none">
    <Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
  </Sequence>
);
