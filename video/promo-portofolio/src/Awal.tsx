import React from 'react';
import { Img, useCurrentFrame } from 'remotion';
import { BIRU, dua, gbr, k, Kata, KERTAS, keluar, lenting, masuk, Penuh, TINTA } from './alat';
import { CHAT } from './waktu';

const Titik: React.FC<{ f: number }> = ({ f }) => <span style={{ display: 'flex', gap: 14, padding: '14px 4px' }}>{[0, 1, 2].map((i) => <i key={i} style={{ width: 20, height: 20, borderRadius: 20, background: 'currentColor', opacity: 0.35 + 0.65 * Math.max(0, Math.sin(f / 2.6 - i * 0.9)) }} />)}</span>;
export const Chat: React.FC = () => {
  const f = useCurrentFrame(), Y = [500, 770, 940, 1210, 1380], z = k(f, 186, 210, 0, 1, masuk), geser = k(f, 88, 106, 0, -50) + k(f, 133, 150, 0, -70) + k(f, 163, 178, 0, -50);
  return <Penuh warna={TINTA}><div style={{ position: 'absolute', inset: 0, perspective: 1600 }}><div style={{ position: 'absolute', inset: 0, transformOrigin: '250px 1450px', transform: `translateY(${geser}px) rotateY(${k(f, 0, 200, -13, 6, (x) => x)}deg) rotateX(${k(f, 0, 200, 7, -3, (x) => x)}deg) scale(${1 + z * 26})` }}>
    {CHAT.map((c, i) => { const ketik = c.kiri ? 0 : 14, p = k(f, c.f - ketik, c.f - ketik + 16, 0, 1, lenting), akhir = i === 4; if (f < c.f - ketik) return null;
      return <div key={i} style={{ position: 'absolute', top: Y[i], ...(c.kiri ? { left: 90 } : { right: 90 }), maxWidth: 830, padding: '36px 48px', borderRadius: 52, [c.kiri ? 'borderBottomLeftRadius' : 'borderBottomRightRadius']: 12, background: akhir ? KERTAS : c.kiri ? '#2a2d34' : BIRU, color: akhir ? TINTA : '#fff', fontSize: 68, lineHeight: 1.14, letterSpacing: '-0.035em', fontWeight: 500, transform: `scale(${p})`, transformOrigin: c.kiri ? '0 100%' : '100% 100%', opacity: akhir ? 1 : 1 - z * 1.6 }}>
        {f < c.f ? <Titik f={f} /> : <span style={{ opacity: akhir ? k(f, 188, 196, 1, 0) : 1 }}>{c.teks.split(' ').map((w, n) => <span key={n} style={{ opacity: k(f, c.f + n * 2.4, c.f + n * 2.4 + 7, 0, 1) }}>{w} </span>)}</span>}</div>; })}
  </div></div></Penuh>;
};
// D krom turun, lalu kamera masuk lewat lubangnya ke adegan PRASARA.
export const Kenalan: React.FC = () => {
  const f = useCurrentFrame(), z = k(f, 112, 150, 0, 1, dua), s = Math.exp(z * 2.75), p = k(f, 28, 56, 0, 1, keluar), hilang = k(f, 104, 118, 1, 0);
  return <Penuh>
    <div style={{ position: 'absolute', inset: 0, background: KERTAS, opacity: k(f, 118, 126, 1, 0) }} />
    <div style={{ position: 'absolute', left: 90, top: 375, color: TINTA, opacity: hilang, transform: `translateY(${k(f, 26, 46, 380, 0, dua)}px) scale(${1 + f * 0.0007})`, transformOrigin: '0 50%' }}><Kata teks="Kenalin," mulai={2} gaya={{ fontSize: 190 }} /></div>
    <div style={{ position: 'absolute', left: 90, top: 1290, color: TINTA, opacity: hilang }}><Kata teks={'Dewo\nPrakoso.'} mulai={44} jeda={6} gaya={{ fontSize: 176 }} /><div style={{ marginTop: 34, fontSize: 46, fontWeight: 500, letterSpacing: '-0.03em', color: BIRU, opacity: k(f, 66, 78, 0, 1) }}>Creative Technologist</div></div>
    <div style={{ position: 'absolute', left: 540 - 380, top: 930 - 380, width: 760, height: 760, perspective: 1500, opacity: f < 28 ? 0 : k(f, 146, 151, 1, 0), transform: `translate(${-z * 12}px,${z * 60}px) scale(${s})`, transformOrigin: '52% 50%' }}>
      <Img src={gbr('01-Chrome-Dewo-D.webp')} style={{ width: '100%', transform: `scale(${2.6 - 1.6 * p}) rotateY(${(1 - p) * 110 + Math.sin(f / 22) * 9 * (1 - z)}deg) rotateZ(${(1 - p) * -40}deg)`, filter: p < 0.97 ? `blur(${(1 - p) * 22}px)` : undefined }} /></div>
    <Img src={gbr('03-Chrome-Star.webp')} style={{ position: 'absolute', left: 800, top: 520, width: 150, opacity: hilang, transform: `scale(${k(f, 52, 72, 0, 1, lenting)}) rotate(${f * 1.4}deg)` }} />
  </Penuh>;
};
