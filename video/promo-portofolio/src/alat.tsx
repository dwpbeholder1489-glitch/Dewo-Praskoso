import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
export const TINTA = '#101113', KERTAS = '#f7f7f5', BIRU = '#284fff', KUNING = '#ffc02e', NILA = '#0b1130';
export const keluar = Easing.bezier(0.16, 1, 0.3, 1), masuk = Easing.bezier(0.7, 0, 0.84, 0), dua = Easing.bezier(0.76, 0, 0.18, 1), lenting = Easing.bezier(0.2, 1.5, 0.35, 1);
export const k = (f: number, a: number, b: number, dari: number, ke: number, easing = keluar) => interpolate(f, [a, b], [dari, ke], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });
export const gbr = (n: string) => staticFile(`img/${n}`);
// Teks kinetik: kata demi kata naik dari balik garis, buram di awal lalu tajam.
export const Kata: React.FC<{ teks: string; mulai: number; jeda?: number; gaya?: React.CSSProperties; lama?: number }> = ({ teks, mulai, jeda = 3, gaya, lama = 18 }) => {
  const f = useCurrentFrame();
  return <div style={{ letterSpacing: '-0.055em', lineHeight: 1, fontWeight: 600, ...gaya }}>{teks.split('\n').map((b, n, semua) => <div key={n}>{b.split(' ').map((w, i) => {
    const a = mulai + (semua.slice(0, n).join(' ').split(' ').filter(Boolean).length + i) * jeda, p = k(f, a, a + lama, 0, 1);
    return <span key={i} style={{ display: 'inline-block', overflow: 'hidden', padding: '.06em .08em .2em 0', margin: '-.06em .12em -.2em 0', verticalAlign: 'top' }}><span style={{ display: 'inline-block', transform: `translateY(${(1 - p) * 120}%) rotate(${(1 - p) * 9}deg)`, transformOrigin: '0 100%', filter: p < 0.98 ? `blur(${(1 - p) * 10}px)` : undefined }}>{w}</span></span>;
  })}</div>)}</div>;
};
// Objek 3D dari Blender (75 gambar per putaran).
export const Objek: React.FC<{ n: string; x: number; y: number; u: number; laju?: number; fase?: number; buram?: number; muncul?: number; hilang?: number }> = ({ n, x, y, u, laju = 1, fase = 0, buram = 0, muncul = 0, hilang = 99999 }) => {
  const f = useCurrentFrame(), i = n === 'bola' ? 0 : ((Math.floor(f * laju + fase) % 75) + 75) % 75, p = k(f, muncul, muncul + 24, 0, 1, lenting) * k(f, hilang, hilang + 10, 1, 0, masuk);
  return <Img src={staticFile(`3d/${n}-${String(i).padStart(2, '0')}.png`)} style={{ position: 'absolute', left: x - u / 2, top: y - u / 2 + Math.sin((f + fase * 9) / 26) * 16, width: u, transform: `scale(${p})`, filter: buram ? `blur(${buram}px)` : undefined }} />;
};
export const Kursor: React.FC<{ x: number; y: number; tekan: number }> = ({ x, y, tekan }) => <svg viewBox="0 0 24 24" style={{ position: 'absolute', left: x, top: y, width: 104, transform: `scale(${1 - tekan * 0.18})`, transformOrigin: '20% 10%', filter: 'drop-shadow(0 10px 12px #0005)' }}><path d="M5 2.5 19.5 13l-6.3 1.1 3.5 6.6-2.9 1.5-3.4-6.7L5.8 20z" fill="#101113" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
export const Penuh: React.FC<{ warna?: string; gaya?: React.CSSProperties; children?: React.ReactNode }> = ({ warna, gaya, children }) => <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: warna, ...gaya }}>{children}</div>;
