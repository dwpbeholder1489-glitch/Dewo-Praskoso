import React from 'react';
import { Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { BIRU, dua, gbr, k, Kata, KUNING, lenting, masuk, NILA, Objek, Penuh } from './alat';

// Kerangka tiap karya: warna menyapu masuk, judul bayangan raksasa bergeser, produk datang berputar.
const Karya: React.FC<{ warna: string; dasar?: string; tinta: string; judul: string; jenis: string; isi: string; latar: string; children: React.ReactNode; depan?: React.ReactNode }> = ({ warna, tinta, judul, jenis, isi, latar, children, depan }) => {
  const f = useCurrentFrame(), m = k(f, 0, 14, 0, 1, dua), n = Math.floor(k(f, 34, 74, 0, isi.length, (x) => x)), e = k(f, 110, 121, 0, 1, masuk);
  return <Penuh gaya={{ clipPath: `polygon(0 ${(1 - m) * 118 - 18 * (1 - m)}%,100% ${(1 - m) * 100}%,100% 100%,0 100%)` }}><Penuh warna={warna} gaya={{ color: tinta }}>
    <div style={{ position: 'absolute', top: 560, left: 0, whiteSpace: 'nowrap', fontSize: 420, fontWeight: 700, letterSpacing: '-0.06em', lineHeight: 0.92, color: 'transparent', WebkitTextStroke: `3px ${tinta}`, opacity: 0.16 }}>{[0, 1].map((i) => <div key={i} style={{ transform: `translateX(${(i % 2 ? -900 : -80) + (i % 2 ? 1 : -1) * f * 4.5}px)` }}>{latar} {latar}</div>)}</div>
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 + f * 0.0006 + e * 0.7})`, filter: e > 0.02 ? `blur(${e * 16}px)` : undefined }}>{children}</div>
    <div style={{ position: 'absolute', left: 90, top: 250, transform: `translateY(${e * -120}px)` }}><div style={{ fontSize: 46, fontWeight: 600, letterSpacing: '-0.03em', marginBottom: 14, opacity: k(f, 8, 18, 0, 1) }}>{jenis}</div><Kata teks={judul} mulai={8} jeda={4} gaya={{ fontSize: 178, lineHeight: 0.92 }} /></div>
    <div style={{ position: 'absolute', left: 90, top: 1410, width: 800, fontSize: 56, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.14 }}>{isi.slice(0, n)}{n < isi.length && n > 0 ? '|' : ''}</div>{depan}
  </Penuh></Penuh>;
};
export const Undangan: React.FC = () => {
  const f = useCurrentFrame(), putar = k(f, 2, 50, -330, -36) + f * 0.55;
  return <Karya warna={NILA} tinta="#fff" jenis="Undangan digital" judul={'Invitation\nStudio'} isi="Undangan yang bergerak mengikuti sentuhan tamu." latar="Undangan">
    <div style={{ position: 'absolute', left: 540 - 215, top: 690, width: 430, height: 573, perspective: 1700 }}><div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `translateZ(-420px) rotateX(-7deg) rotateY(${putar}deg)` }}>{[0, 1, 2, 3, 4, 0, 4].slice(0, 5).map((s, i) => { const h = i * 72, sisi = Math.cos(((h + putar) * Math.PI) / 180); return <div key={i} style={{ position: 'absolute', inset: 0, transform: `rotateY(${h}deg) translateZ(460px)`, borderRadius: 26, overflow: 'hidden', background: NILA }}><Img src={gbr(`s${s}.webp`)} style={{ width: '100%', height: '100%' }} /><div style={{ position: 'absolute', inset: 0, background: NILA, opacity: 0.62 * (1 - Math.max(0, sisi)) }} /></div>; })}</div></div>
    <Img src={gbr('16-Glass-Mobius.webp')} style={{ position: 'absolute', left: 780, top: 520, width: 260, transform: `scale(${k(f, 24, 46, 0, 1, lenting)}) rotate(${f}deg)` }} />
  </Karya>;
};
export const Hunian: React.FC = () => {
  const f = useCurrentFrame();
  return <Karya warna={BIRU} tinta="#fff" jenis="Aplikasi pengelola kos" judul={'Kos\nHunian'} isi="Dari kamar kosong sampai tagihan, dalam satu aplikasi." latar="Hunian">
    <div style={{ position: 'absolute', left: 0, top: 690, width: 1080, height: 700, perspective: 2400 }}>{[['kos-tagihan', 560, 60, 26], ['kos-kamar', 150, -20, 14]].map(([n, x, y, a], i) => { const p = k(f, Number(a) - 8, Number(a) + 26, 0, 1, lenting), q = k(f, 4, 118, 0, 1, (t) => t); return <div key={n} style={{ position: 'absolute', left: Number(x), top: Number(y), width: 430, transformStyle: 'preserve-3d', transform: `translateY(${(1 - p) * 1100}px) rotateX(${46 - q * 14}deg) rotateZ(${-30 + q * 12}deg) rotateY(${(1 - p) * 160}deg) translateZ(${i * 90}px)` }}>{[-30, -15].map((z) => <div key={z} style={{ position: 'absolute', inset: -12, borderRadius: 48, background: '#0b1f8f', transform: `translateZ(${z}px)` }} />)}<Img src={gbr(`${n}.webp`)} style={{ width: '100%', display: 'block', borderRadius: 40, border: '12px solid #0d0f14', margin: -12 }} /></div>; })}</div>
    <Objek n="kubus" x={930} y={650} u={230} muncul={26} /><Objek n="donat" x={130} y={1270} u={200} fase={8} muncul={32} />
  </Karya>;
};
export const Revisi: React.FC = () => {
  const f = useCurrentFrame(), j = k(f, 8, 24, -1500, 0, masuk), t = f - 24, pantul = t > 0 ? Math.exp(-t / 7) * Math.sin(t / 2.4) : 0, FILM = ['drama1', 'ep1', 'drama2', 'ep3', 'ep4'];
  return <Karya warna={KUNING} tinta="#17120a" jenis="Serial animasi" judul={'Si\nRevisi'} isi="Selembar kertas yang lelah direvisi." latar="Revisi">
    {FILM.map((n, i) => <Img key={n} src={gbr(`film-${n}.webp`)} style={{ position: 'absolute', left: 60 + i * 200, top: 700 + (i % 2) * 70, width: 170, height: 560, objectFit: 'cover', borderRadius: 26, transform: `translateY(${k(f, 6 + i * 3, 34 + i * 3, 900, 0)}px)`, opacity: 0.9 }} />)}
    <Sequence from={22} durationInFrames={38} layout="none"><OffthreadVideo src={staticFile('fx/letup.webm')} transparent muted style={{ position: 'absolute', left: 0, top: 330, width: 1080 }} /></Sequence>
    <Img src={gbr('robot.png')} style={{ position: 'absolute', left: 540 - 265, top: 640, width: 530, transformOrigin: '50% 100%', transform: `translateY(${j}px) scale(${1 + pantul * 0.16},${1 - pantul * 0.2}) rotate(${Math.sin(Math.max(0, t) / 8) * 3 * k(f, 30, 50, 0, 1)}deg)` }} />
  </Karya>;
};
