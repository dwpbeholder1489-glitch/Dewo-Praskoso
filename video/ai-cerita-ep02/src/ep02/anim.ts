import { Easing, interpolate, spring } from "remotion";

const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 linear-halus antara frame a dan a+d. */
export const masuk = (f: number, a: number, d = 12, ease = Easing.out(Easing.cubic)) => interpolate(f, [a, a + d], [0, 1], { ...C, easing: ease });

/** Pop pegas (sedikit melewati 1). */
export const pop = (f: number, a: number, fps = 30, damping = 11) => (f < a ? 0 : spring({ frame: f - a, fps, config: { damping, stiffness: 180, mass: 0.8 } }));

/** Muncul lalu hilang: 0 sebelum a, 1 di a..z, 0 sesudah z (pudar d frame). */
export const tampil = (f: number, a: number, z: number, d = 8) => Math.min(masuk(f, a, d), 1 - masuk(f, z - d, d));

/** Getar layar (px) selama d frame mulai a. */
export const getar = (f: number, a: number, d = 12, amp = 18) => {
  if (f < a || f > a + d) return [0, 0];
  const k = 1 - (f - a) / d;
  return [Math.sin(f * 2.7) * amp * k, Math.cos(f * 3.3) * amp * k];
};

/** Teks diketik: n huruf pertama dari a dengan kecepatan cps huruf/detik. */
export const ketikan = (teks: string, f: number, a: number, cps = 28) => teks.slice(0, Math.max(0, Math.floor(((f - a) * cps) / 30)));

export const lerp = (f: number, input: number[], output: number[], ease?: (t: number) => number) =>
  interpolate(f, input, output, { ...C, easing: ease ?? Easing.inOut(Easing.cubic) });
