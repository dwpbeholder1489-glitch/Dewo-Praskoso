import { Easing, interpolate } from "remotion";

export type Kunci = [number, number][];
export const halus = Easing.bezier(0.65, 0, 0.2, 1);
export const lepas = Easing.bezier(0.16, 1, 0.3, 1);
export const mantul = Easing.out(Easing.back(1.9));

/** Interpolasi antar titik kunci [frame, nilai]. */
export const kf = (f: number, k: Kunci, easing = halus) =>
  k.length === 1
    ? k[0][1]
    : interpolate(f, k.map((a) => a[0]), k.map((a) => a[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

/** Getaran pegas yang mereda setelah frame `mulai`. */
export const getar = (f: number, mulai: number, amp: number, laju = 0.75, redam = 0.13) =>
  f < mulai ? 0 : amp * Math.sin((f - mulai) * laju) * Math.exp(-(f - mulai) * redam);

/** 0→1 mulai frame a selama n frame. */
export const naik = (f: number, mulai: number, n = 14, easing = halus) => kf(f, [[mulai, 0], [mulai + n, 1]], easing);
/** Hentakan badan tiap pergantian pose: memendek sebelum, memanjang sesudah, lalu tenang. */
export const hentak = (f: number, daftar: number[], kuat = 1) =>
  daftar.reduce((s, d) => s + (f < d - 6 || f > d + 14 ? 0 : kf(f, [[d - 6, 0], [d - 1, 0.045 * kuat], [d + 5, -0.04 * kuat], [d + 14, 0]])), 0);
