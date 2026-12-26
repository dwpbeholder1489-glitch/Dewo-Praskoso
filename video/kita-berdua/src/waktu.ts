import { Easing, interpolate, useCurrentFrame } from "remotion";

// Lagu 145 BPM (diukur): ketukan ke-n jatuh di detik 0,15 + n × 0,4138.
export const KETUK0 = 0.15;
export const KETUK = 0.4138;
export const useB = () => (useCurrentFrame() / 30 - KETUK0) / KETUK;

const jepit = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ke = (b: number, a: number, z: number, x: number, y: number, e = Easing.out(Easing.cubic)) =>
  interpolate(b, [a, z], [x, y], { ...jepit, easing: e });
/** Muncul memantul, selesai kira-kira 0,9 ketuk setelah a. */
export const pantul = (b: number, a: number, d = 0.9) => ke(b, a, a + d, 0, 1, Easing.out(Easing.back(1.7)));
/** Hentakan kecil di setiap ketukan, reda sebelum ketukan berikutnya. */
export const hentak = (b: number) => (b < 0 ? 0 : Math.exp(-5 * (b % 1)));

// Kamera: TIBA di (x, y) tepat pada ketukan b, setelah bergerak selama d ketuk.
type Kunci = { b: number; x: number; y: number; z: number; r?: number; rx?: number; ry?: number; d?: number };
export const KAMERA: Kunci[] = [
  { b: -1, x: -60, y: -60, z: 1.2, r: -3, ry: 8 },
  { b: 2, x: -40, y: 0, z: 1.16, r: 2, ry: -6 },
  { b: 4, x: -10, y: 260, z: 1.08, r: -2, ry: 6 },
  { b: 6, x: 60, y: 800, z: 1.06, r: 4, rx: 8 },
  { b: 8, x: 1700, y: 0, z: 1.12, r: -2, d: 1.1 },
  { b: 10, x: 1700, y: -40, z: 1.3, r: 2 },
  { b: 12, x: 2880, y: 0, z: 1.12, r: 2 },
  { b: 14, x: 2880, y: -90, z: 1.22, r: -2 },
  { b: 16, x: 4060, y: 0, z: 1.12, r: -2 },
  { b: 18, x: 4060, y: 20, z: 1.27, r: 2 },
  { b: 20, x: 5500, y: 0, z: 0.95, r: -5, ry: 10 },
  { b: 21, x: 5500, y: 0, z: 1.08, r: 3, d: 0.6 },
  { b: 22, x: 5190, y: 2150, z: 1.02, r: -3, ry: 8 },
  { b: 24.7, x: 5460, y: 2370, z: 1.12, r: 4, ry: -8 },
  { b: 26.4, x: 5780, y: 2900, z: 1.08, r: -4, rx: 6 },
  { b: 28, x: 5290, y: 3130, z: 1.15, r: 4, ry: 8 },
  { b: 30, x: 5500, y: 3600, z: 1.0, r: -3, ry: -8 },
  { b: 32, x: 2980, y: 2330, z: 1.4, r: -5, ry: 12, d: 1.1 },
  { b: 34, x: 3250, y: 2700, z: 1.5, r: 4, ry: -12 },
  { b: 36, x: 3080, y: 2950, z: 1.5, r: -4, ry: 8 },
  { b: 38, x: 3100, y: 2700, z: 0.86, r: 3, ry: -14, rx: 6, d: 1.2 },
  { b: 40, x: 3100, y: 2690, z: 0.98, r: -1, ry: 6 },
  { b: 42, x: 870, y: 2580, z: 1.2, r: -3, ry: 14 },
  { b: 45, x: 900, y: 2620, z: 1.12, r: 2, ry: -10 },
  { b: 48, x: 900, y: 2640, z: 1.0, r: -2, ry: 8 },
  { b: 50, x: 890, y: 2720, z: 1.14, r: 2 },
  { b: 52, x: -1500, y: 2240, z: 0.97, r: -3, ry: 10 },
  { b: 54, x: -1500, y: 3170, z: 1.05, r: 3, ry: -8 },
  { b: 56, x: -1490, y: 3330, z: 1.1, r: -3, ry: 6 },
  { b: 58, x: -1500, y: 3120, z: 0.98, r: 1 },
  { b: 60, x: -2000, y: 5300, z: 1.06, r: -3, ry: 8 },
  { b: 62, x: -2000, y: 5420, z: 1.0, r: 3, ry: -8 },
  { b: 64, x: -2000, y: 5480, z: 1.04, r: -4, rx: 8 },
  { b: 67, x: -700, y: 5380, z: 1.1, r: -4, ry: 12 },
  { b: 69, x: -700, y: 5480, z: 1.22, r: 3, ry: -10 },
  { b: 71, x: -690, y: 5650, z: 1.2, r: -2, ry: 6 },
  { b: 73, x: -700, y: 5500, z: 1.0, r: 3, ry: -8 },
  { b: 75, x: 1400, y: 5380, z: 1.0, r: -5, ry: 12 },
  { b: 77, x: 1400, y: 5560, z: 1.0, r: 3, ry: -8 },
  { b: 79, x: 3600, y: 5250, z: 1.05, r: -3, ry: 8 },
  { b: 80.5, x: 3640, y: 5900, z: 1.1, r: 3, ry: -8 },
  { b: 82, x: 3600, y: 7150, z: 1.0, r: -4, ry: 14 },
  { b: 84, x: 3600, y: 7150, z: 1.1, r: 3, ry: -6, d: 0.5 },
  { b: 86, x: 5700, y: 5500, z: 0.93, r: -2, ry: 6, d: 1.1 },
  { b: 88, x: 5700, y: 5520, z: 0.99, r: 1.5, ry: -5 },
  { b: 90, x: 5700, y: 5500, z: 0.95, r: 0, d: 1.4 },
  { b: 98, x: 5700, y: 5500, z: 1.0, r: -0.5, d: 7.5 },
];

export const kameraDi = (b: number) => {
  let i = 0;
  while (i < KAMERA.length - 1 && b >= KAMERA[i + 1].b - (KAMERA[i + 1].d ?? 0.8)) i++;
  const k = KAMERA[i];
  const p = KAMERA[Math.max(0, i - 1)];
  const d = k.d ?? 0.8;
  const t = ke(b, k.b - d, k.b, 0, 1, d > 3 ? Easing.linear : Easing.inOut(Easing.cubic));
  const mix = (a = 0, z = 0) => a + (z - a) * t;
  // Setelah tiba, kamera tetap melayang pelan supaya tidak pernah diam total.
  const ayun = Math.sin((b * Math.PI) / 4);
  return {
    x: mix(p.x, k.x) + ayun * 7,
    y: mix(p.y, k.y) + Math.cos((b * Math.PI) / 4) * 9,
    z: mix(p.z, k.z) * (1 + 0.012 * hentak(b)),
    r: mix(p.r, k.r) + ayun * 0.7,
    rx: mix(p.rx, k.rx),
    ry: mix(p.ry, k.ry) + ayun * 1.5,
  };
};
