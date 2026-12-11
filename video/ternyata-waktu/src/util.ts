import { Easing, interpolate } from "remotion";

export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const keluar = Easing.out(Easing.cubic);

/** Nilai keyframe: [[frame, nilai], ...] dengan easing halus, ditahan di luar rentang. */
export const kf = (f: number, titik: [number, number][], e = ease) => {
  if (titik.length === 1) return titik[0][1];
  return interpolate(
    f,
    titik.map((t) => t[0]),
    titik.map((t) => t[1]),
    { easing: e, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
};

/** 0→1 antara a dan b. */
export const maju = (f: number, a: number, b: number, e = ease) => kf(f, [[a, 0], [b, 1]], e);

/** Skala "pop": 0 → lewat sedikit (≈1,1) → 1 (easeOutBack). */
export const pop = (f: number, mulai: number, lama = 12) => {
  const t = Math.min(1, Math.max(0, (f - mulai) / lama));
  if (t === 0) return 0;
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
};

/** Gerak karakter ditahan 2 frame (gaya pose-to-pose, sesuai arahan animasi). */
export const tahan2 = (f: number) => Math.floor(f / 2) * 2;

export type Pose = {
  root: number; // rotasi seluruh tubuh (derajat, searah jarum jam)
  lean: number; // badan condong dari tegak
  head: number; // kepala miring
  la1: number; la2: number; ra1: number; ra2: number; // lengan kiri/kanan (atas, bawah relatif)
  ll1: number; ll2: number; rl1: number; rl2: number; // kaki kiri/kanan
};

export const P0: Pose = { root: 0, lean: 0, head: 0, la1: 12, la2: -6, ra1: -12, ra2: 6, ll1: 6, ll2: 0, rl1: -6, rl2: 0 };
export const pose = (p: Partial<Pose>): Pose => ({ ...P0, ...p });

const KUNCI = Object.keys(P0) as (keyof Pose)[];
export const campur = (a: Pose, b: Pose, t: number): Pose => {
  const o = { ...a };
  for (const k of KUNCI) o[k] = a[k] + (b[k] - a[k]) * t;
  return o;
};

/** Pose ber-keyframe: [[frame, pose], ...]; transisi 6 frame (pose-to-pose) kecuali ditulis lain. */
export const poseDi = (f: number, kunci: [number, Pose][], transisi = 6): Pose => {
  let i = 0;
  while (i < kunci.length - 1 && f >= kunci[i + 1][0]) i++;
  const [fa, pa] = kunci[i];
  const prev = i > 0 ? kunci[i - 1][1] : pa;
  const t = Math.min(1, Math.max(0, (f - fa) / transisi));
  return campur(prev, pa, ease(t));
};

/** Siklus jalan. cepat = langkah pendek-cepat (panik), lambat = malas. */
export const jalan = (f: number, gaya: "malas" | "panik" | "biasa" = "biasa"): Partial<Pose> => {
  const kec = gaya === "panik" ? 0.55 : gaya === "malas" ? 0.18 : 0.3;
  const amp = gaya === "panik" ? 22 : gaya === "malas" ? 16 : 24;
  const s = Math.sin(f * kec);
  // Tampak samping menghadap kanan: paha ke depan = sudut negatif, lutut menekuk ke belakang = positif.
  return {
    lean: gaya === "panik" ? 12 : gaya === "malas" ? -4 : 4,
    ll1: -amp * s, ll2: Math.max(0, -s) * 34,
    rl1: amp * s, rl2: Math.max(0, s) * 34,
    la1: amp * 0.9 * s, la2: -20, ra1: -amp * 0.9 * s, ra2: -20,
  };
};
