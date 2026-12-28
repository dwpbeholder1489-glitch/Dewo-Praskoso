import React from 'react';
import { Img, useCurrentFrame } from 'remotion';
import { BIRU, dua, gbr, k, Kata, KERTAS, keluar, lenting, Objek, Penuh, TINTA } from './alat';
import { LANGKAH as bawaan, MULAI } from './waktu';

// Potongan layar asli PRASARA yang terangkat dari HP: sama dengan POTONGAN di situs portofolio.
type G = [number, number, number, number];
const LAYAR = ['kas', 'barang', 'analisis'], TAMPIL = [0, 1, 1, 0, 2];
const POTONGAN: [number, number, number, number, number, Record<number, G>][] = [
  [0, 32, 182, 716, 306, { 0: [0.16, 1.04, 0, -0.02], 3: [0.05, 1, 0, 0] }], [0, 32, 512, 716, 103, { 0: [0.32, 1.06, 0, 0], 3: [0.05, 1, 0, 0] }],
  [0, 403, 640, 345, 153, { 0: [0.62, 1.1, 0.1, 0], 3: [0.14, 1, 0.06, 0.02] }], [0, 32, 810, 352, 127, { 0: [0.4, 1.06, -0.06, 0.02], 3: [0.14, 1, -0.02, 0.12] }], [0, 403, 810, 345, 127, { 0: [0.3, 1.06, 0.07, 0.03], 3: [0.2, 1, 0.06, 0.12] }],
  [0, 32, 640, 352, 153, { 0: [0.5, 1.1, -0.08, 0], 3: [0.72, 1.62, 0.16, -0.06] }],
  [1, 33, 621, 716, 390, { 1: [0.08, 1, 0, 0.06], 2: [0.05, 1, 0, 0.04] }], [1, 33, 211, 716, 392, { 1: [0.5, 1.12, 0, 0.05], 2: [0.22, 1.03, 0, 0] }], [1, 164, 313, 306, 52, { 2: [0.52, 1.9, 0.16, 0.03] }],
  [2, 33, 268, 716, 980, { 4: [0.16, 1.02, 0, 0] }], [2, 50, 690, 690, 410, { 4: [0.46, 1.1, 0.1, 0.04] }],
];
const MIRING = [[26, -25, 11], [22, 26, -10], [30, -24, 11], [22, 25, -9], [28, -25, 10]], NOL: G = [0, 1, 0, 0];
export const W = 600, T = 1.8; // T: potongan digambar lebih besar supaya tetap tajam
export const Hp: React.FC<{ f: number; LANGKAH?: number[] }> = ({ f, LANGKAH = bawaan }) => {
  const berkas = (l: number, f: number) => gbr(`${LAYAR[l]}${(l === 0 && f >= LANGKAH[3] + 24) || (l === 1 && f >= LANGKAH[2] + 24) ? '2' : ''}.webp`); // angka di kartu ikut berubah
  const n = Math.max(0, LANGKAH.filter((x) => f >= x).length - 1), a = LANGKAH[n], p = k(f, a, a + 26, 0, 1, keluar), buka = k(f, LANGKAH[0], LANGKAH[0] + 28, 0, 1), dulu = n ? MIRING[n - 1] : [0, 0, 0], r = MIRING[n].map((x, i) => dulu[i] + (x - dulu[i]) * p + Math.sin((f + i * 30) / 34) * 1.6 * buka);
  return <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${r[0]}deg) rotateY(${r[1]}deg) rotateZ(${r[2]}deg)` }}>
    {[-34, -17].map((z, i) => <div key={z} style={{ position: 'absolute', inset: 0, borderRadius: 62, background: i ? '#1b1e26' : '#8b919d', transform: `translateZ(${z}px)` }} />)}
    <div style={{ position: 'absolute', inset: 0, border: '11px solid #0d0f14', borderRadius: 62, overflow: 'hidden', background: '#fff' }}>{LAYAR.map((l, i) => <Img key={l} src={berkas(i, f)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: TAMPIL[n] === i ? 1 : n && TAMPIL[n - 1] === i ? 1 - p * 1.8 : 0, zIndex: TAMPIL[n] === i ? 0 : 1 }} />)}<div style={{ position: 'absolute', inset: 0, zIndex: 2, background: '#10131c', opacity: 0.34 * buka }} /></div>
    <div style={{ position: 'absolute', inset: 11, transformStyle: 'preserve-3d' }}>{POTONGAN.map(([l, x, y, w, h, gaya], i) => {
      const ke = gaya[n], dari = n ? gaya[n - 1] : undefined, q = k(f, a + 5 + (i % 6) * 2, a + 33 + (i % 6) * 2, 0, 1, lenting), A = dari ?? NOL, B = ke ?? NOL, t = ke ? q : k(f, a, a + 10, 0, 1); if (!ke && (!dari || t >= 1)) return null;
      const [z, s, dx, dy] = A.map((v, j) => v + (B[j] - v) * t);
      return <div key={i} style={{ position: 'absolute', left: `${(x - (w * (T - 1)) / 2) / 7.8}%`, top: `${(y - (h * (T - 1)) / 2) / 16.88}%`, width: `${(w * T) / 7.8}%`, height: `${(h * T) / 16.88}%`, borderRadius: 40, opacity: ke ? k(f, a + 3, a + 8, dari ? 1 : 0, 1) : 1 - t, background: `url(${berkas(l, f)}) ${(x / (780 - w)) * 100}% ${(y / (1688 - h)) * 100}%/${78000 / w}% ${168800 / h}%`, boxShadow: '0 60px 120px -34px #10131c99', transform: `translate3d(${dx * W}px,${dy * W}px,${z * W}px) scale(${s / T})` }} />;
    })}</div></div>;
};
// Angka raksasa: hanya digit yang berubah yang berputar.
export const Angka: React.FC<{ f: number; a: number; b: number; label: string; depan: string; dari: string; ke: string; ket: string; u: number }> = ({ f, a, b, label, depan, dari, ke, ket, u }) => {
  if (f < a || f > b + 8) return null; const o = k(f, b, b + 7, 1, 0);
  return <div style={{ position: 'absolute', left: 90, top: 300, color: TINTA, opacity: o, transform: `translateY(${(1 - o) * -50}px)` }}>
    <div style={{ fontSize: 60, fontWeight: 600, letterSpacing: '-0.035em', opacity: k(f, a + 2, a + 12, 0, 1) }}>{label}</div>
    <div style={{ display: 'flex', fontSize: u, fontWeight: 600, letterSpacing: '-0.08em', lineHeight: 1, marginTop: 10 }}><span style={{ fontSize: 70, letterSpacing: '-0.05em', color: BIRU, margin: '.3em .3em 0 0', whiteSpace: 'nowrap', opacity: k(f, a + 2, a + 12, 0, 1) }}>{depan}</span>
      {[...ke].map((h, i) => { const d = Number(dari[i]), t = Number(h), deret: string[] = []; if (Number.isNaN(d) || d === t) deret.push(h); else for (let x = d; ; x += t > d ? 1 : -1) { deret.push(String(x)); if (x === t) break; } const p = k(f, a + 4 + i * 2, a + 30 + i * 2, -1.05, deret.length - 1);
        return <span key={i} style={{ position: 'relative', height: '1em', clipPath: 'inset(0 -.12em)', display: 'inline-block' }}><span style={{ visibility: 'hidden' }}>{h}</span><span style={{ position: 'absolute', left: 0, right: 0, top: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${-p}em)` }}>{deret.map((x, j) => <span key={j} style={{ display: 'block' }}>{x}</span>)}</span></span>; })}</div>
    <div style={{ fontSize: 46, fontWeight: 500, letterSpacing: '-0.03em', color: '#565b66', marginTop: 26, opacity: k(f, a + 10, a + 22, 0, 1) }}>{ket}</div></div>;
};
export const Prasara: React.FC = () => {
  const l = useCurrentFrame(), f = l + MULAI.prasara - 12, z = k(f, 322, 360, 0, 1, dua), LANGKAH = bawaan, [j, a, b, c, d] = LANGKAH, kasih = k(f, 768, 780, 0, 1, (x) => x * x);
  return <Penuh warna={KERTAS}>
    <div style={{ position: 'absolute', left: 90, top: 225, fontSize: 42, fontWeight: 600, letterSpacing: '-0.03em', opacity: k(f, j, j + 10, 0, 1), color: TINTA }}>PRASARA Business <span style={{ fontWeight: 500, color: '#6b707a', marginLeft: 14 }}>Ilustrasi, data contoh</span></div>
    <Objek n="donat" x={960} y={820} u={250} muncul={34} /><Objek n="kubus" x={110} y={1130} u={210} fase={5} muncul={40} /><Objek n="limas" x={960} y={1620} u={230} fase={9} muncul={46} laju={-1} />
    <div style={{ position: 'absolute', left: 540 - W / 2, top: 830, width: W, height: (W * 1688) / 780, perspective: 2100, transform: `translate(${(1 - z) * 8}px,${(1 - z) * -470}px) scale(${(0.17 + 0.83 * z) * (1 + k(f, j, 780, 0, 0.07, (x) => x)) * (1 + kasih * 0.5)})` }}><Hp f={f} /></div>
    <Objek n="kapsul" x={150} y={1660} u={300} fase={3} muncul={50} buram={7} /><Objek n="bola" x={1010} y={1250} u={120} fase={2} muncul={56} />
    {f >= j && f < a + 8 ? <div style={{ position: 'absolute', left: 90, top: 330, color: TINTA, opacity: k(f, a, a + 7, 1, 0) }}><Kata teks={'Satu penjualan,\nsemua ikut\nberubah.'} mulai={j + 6 - MULAI.prasara + 12} gaya={{ fontSize: 128 }} /></div> : null}
    <Angka f={f} a={a} b={b} label="Kasir" depan="Rp" dari="0.000" ke="6.000" ket="2 bungkus mi terjual" u={300} />
    <Angka f={f} a={b} b={c} label="Stok" depan="3 dus" dari="12" ke="10" ket="Berkurang 2 bungkus" u={300} />
    <Angka f={f} a={c} b={d} label="Kas di laci" depan="Rp" dari="6.850.000" ke="6.856.000" ket="Naik Rp 6.000" u={178} />
    <Angka f={f} a={d} b={790} label="Laba kotor" depan="+ Rp" dari="0.000" ke="1.000" ket="Langsung tercatat" u={290} />
  </Penuh>;
};
