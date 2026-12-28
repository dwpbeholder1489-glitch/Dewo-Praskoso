import React from 'react';
import { Img, useCurrentFrame } from 'remotion';
import { BIRU, dua, gbr, k, Kata, KERTAS, KUNING, Kursor, lenting, masuk, NILA, Objek, Penuh, TINTA } from './alat';

const URL = 'dewo-prakoso.vercel.app', DEMO = [['kopi-lipat', 'Kopi Lipat', 'Kedai kopi'], ['bara-santap', 'Bara Santap', 'Restoran'], ['runtun', 'Runtun', 'Aplikasi kerja tim'], ['sela-arunika', 'Sela Arunika', 'Hunian']];
export const Cari: React.FC = () => {
  const f = useCurrentFrame(), n = Math.floor(k(f, 14, 58, 0, URL.length, (x) => x)), naik = k(f, 62, 84, 0, 1, dua);
  const posisi = k(f, 72, 98, -1.1, 0) + k(f, 118, 136, 0, 1, dua) + k(f, 150, 168, 0, 1, dua) + k(f, 182, 200, 0, 1, dua), kini = Math.max(0, Math.round(posisi)), e = k(f, 230, 241, 0, 1, masuk);
  return <Penuh warna={KERTAS} gaya={{ color: TINTA }}>
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 + e * 0.5})`, filter: e > 0.02 ? `blur(${e * 14}px)` : undefined }}>
    <div style={{ position: 'absolute', left: 90, top: 560 - naik * 80, opacity: 1 - naik * 1.6 }}><Kata teks={'Mau lihat\nyang lain?'} mulai={0} gaya={{ fontSize: 150 }} /></div>
    <div style={{ position: 'absolute', left: 90, top: 930 - naik * 690, width: 870, height: 132, borderRadius: 70, background: '#fff', border: `3px solid ${n ? BIRU : '#d8dade'}`, boxShadow: '0 30px 60px -30px #10131c55', display: 'flex', alignItems: 'center', gap: 28, padding: '0 40px', fontSize: 54, fontWeight: 500, letterSpacing: '-0.035em', transform: `scale(${k(f, 4, 20, 0.7, 1, lenting) * (1 - 0.04 * Math.sin(Math.PI * k(f, 58, 66, 0, 1, (x) => x)))})`, opacity: k(f, 4, 10, 0, 1) }}><svg viewBox="0 0 24 24" width="54" fill="none" stroke={BIRU} strokeWidth="2.4" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg><span>{URL.slice(0, n)}<i style={{ display: 'inline-block', width: 4, height: 56, background: BIRU, verticalAlign: '-10px', marginLeft: 6, opacity: f < 70 && (f < 58 || f % 14 < 7) ? 1 : 0 }} /></span></div>
    <div style={{ position: 'absolute', left: 0, top: 440, width: 1080, height: 1010, perspective: 1900 }}>{DEMO.map(([id], i) => { const d = i - posisi, a = Math.abs(d); return a > 2.3 ? null : <div key={id} style={{ position: 'absolute', left: 540 - 270, top: 0, width: 540, height: 954, borderRadius: 48, overflow: 'hidden', boxShadow: '0 50px 90px -40px #10131c88', transform: `translateX(${d * 600}px) translateZ(${-Math.min(a, 1.5) * 260}px) rotateY(${-Math.max(-1, Math.min(1, d)) * 38 + Math.sin(f / 17) * 7}deg) rotateX(${Math.cos(f / 21) * 3}deg)`, zIndex: 9 - Math.round(a * 3), opacity: naik }}><Img src={gbr(`demo-${id}.jpg`)} style={{ width: '100%', transform: `scale(${1.02 + f * 0.0005})`, transformOrigin: '50% 0' }} /></div>; })}</div>
    <div style={{ position: 'absolute', left: 90, top: 1424, opacity: k(f, 86, 98, 0, 1) }} key={kini}><div style={{ fontSize: 82, fontWeight: 600, letterSpacing: '-0.055em' }}>{DEMO[kini][1]}</div><div style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', color: '#565b66' }}>{DEMO[kini][2]}, demo dengan merek fiktif</div></div>
    </div></Penuh>;
};
const ALIR = ['Ide', 'Rancang', 'Bangun', 'Uji', 'Tayang'];
export const Tim: React.FC = () => {
  const f = useCurrentFrame(), garis = k(f, 66, 140, 0, 1, (x) => x), e = k(f, 170, 181, 0, 1, masuk);
  return <Penuh warna={TINTA} gaya={{ color: '#fff' }}><div style={{ position: 'absolute', inset: 0, transform: `scale(${1 + f * 0.00035 + e * 0.6})`, opacity: 1 - e * 0.6 }}>
    <div style={{ position: 'absolute', left: 90, top: 260, width: 210, height: 210, borderRadius: 210, overflow: 'hidden', background: '#dfe3ea', transform: `scale(${k(f, 2, 24, 0, 1, lenting)})` }}><Img src={gbr('dewo.webp')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 12%', filter: 'grayscale(1)' }} /></div>
    <div style={{ position: 'absolute', left: 90, top: 520 }}><Kata teks={'Saya yang\nmengarahkan.'} mulai={8} jeda={4} gaya={{ fontSize: 132 }} /><Kata teks={'Tim AI yang\nmembantu.'} mulai={38} jeda={4} gaya={{ fontSize: 132, color: '#8fa3ff', marginTop: 14 }} /></div>
    <div style={{ position: 'absolute', left: 90, top: 1190, width: 840 }}><div style={{ position: 'absolute', left: 38, right: 60, top: 36, height: 6, borderRadius: 6, background: '#ffffff2e' }}><div style={{ height: '100%', borderRadius: 6, background: BIRU, width: `${garis * 100}%` }} /></div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>{ALIR.map((x, i) => { const a = 66 + i * 18, p = k(f, a, a + 14, 0, 1, lenting); return <div key={x} style={{ width: 150, textAlign: 'center' }}><div style={{ width: 78, height: 78, borderRadius: 78, margin: '0 auto', background: p > 0 ? BIRU : '#2a2d34', transform: `scale(${0.6 + 0.4 * p})`, display: 'grid', placeItems: 'center' }}><svg viewBox="0 0 24 24" width="42" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="20" strokeDashoffset={20 * (1 - Math.min(1, p))}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></div><div style={{ marginTop: 22, fontSize: 38, fontWeight: 600, letterSpacing: '-0.035em', opacity: 0.35 + 0.65 * Math.min(1, p) }}>{x}</div></div>; })}</div></div>
    <Objek n="donat" x={900} y={350} u={240} muncul={20} /><Objek n="kapsul" x={930} y={1480} u={210} fase={7} muncul={30} />
  </div></Penuh>;
};
const ISI: [string, string, string, React.ReactNode][] = [
  ['Website.', '#ffdb6b', '#6b0f1f', <Img key="a" src={gbr('demo-kopi-lipat.jpg')} style={{ width: 560, borderRadius: 48 }} />],
  ['Aplikasi.', BIRU, '#fff', <Img key="b" src={gbr('kos-kamar.webp')} style={{ width: 620, borderRadius: 48 }} />],
  ['Undangan.', NILA, '#fff', <Img key="c" src={gbr('s3.webp')} style={{ width: 620, borderRadius: 40 }} />],
  ['Animasi.', KUNING, '#17120a', <Img key="d" src={gbr('robot.png')} style={{ width: 700 }} />],
];
export const Serentak: React.FC = () => {
  const f = useCurrentFrame(), i = Math.min(4, Math.floor(f / 15)), t = f - i * 15;
  if (i === 4) return <Penuh warna={KERTAS} gaya={{ color: TINTA }}><div style={{ position: 'absolute', left: 90, top: 760, transform: `scale(${1 + (f - 60) * 0.0016})`, transformOrigin: '0 50%' }}><Kata teks={'Semua di\nsatu tempat.'} mulai={60} jeda={2} lama={14} gaya={{ fontSize: 158 }} /></div></Penuh>;
  const [w, latar, tinta, g] = ISI[i];
  return <Penuh warna={latar} gaya={{ color: tinta }}><div style={{ position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', perspective: 1500 }}><div style={{ transform: `translateY(${k(t, 0, 9, 500, 0)}px) rotateY(${k(t, 0, 14, i % 2 ? 50 : -50, i % 2 ? 12 : -12)}deg) rotate(${k(t, 0, 14, i % 2 ? 14 : -14, i % 2 ? 4 : -4)}deg)`, filter: t < 6 ? `blur(${(6 - t) * 3}px)` : undefined }}>{g}</div></div><div style={{ position: 'absolute', left: 90, top: 300, fontSize: 192, fontWeight: 700, letterSpacing: '-0.065em', lineHeight: 1, transform: `scale(${k(t, 0, 8, 1.1, 1)})`, transformOrigin: '0 50%' }}>{w}</div></Penuh>;
};
export const Ajakan: React.FC = () => {
  const f = useCurrentFrame(), klik = 45, m = k(f, klik + 2, klik + 24, 0, 1, dua), p = k(f, klik + 12, klik + 44, 0, 1), tekan = Math.sin(Math.PI * k(f, klik - 4, klik + 6, 0, 1, (x) => x));
  return <Penuh warna={KERTAS} gaya={{ color: TINTA }}>
    <div style={{ position: 'absolute', left: 540 - 400, top: 850, width: 800, height: 180, borderRadius: 120, background: BIRU, transform: `scale(${k(f, 2, 20, 0, 1, lenting) * (1 - tekan * 0.07) + m * 16})`, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 74, fontWeight: 600, letterSpacing: '-0.045em' }}><span style={{ opacity: 1 - m * 4 }}>Lihat portofolio <span style={{ marginLeft: 14 }}>↗</span></span></div>
    {f < klik + 14 ? <Kursor x={k(f, 14, klik - 5, 1000, 740, dua)} y={k(f, 14, klik - 5, 1560, 950, dua)} tekan={tekan} /> : null}
    {f > klik + 8 ? <div style={{ position: 'absolute', inset: 0, color: '#fff' }}>
      <div style={{ position: 'absolute', left: 540 - 330, top: 330, width: 660, perspective: 1500 }}><Img src={gbr('01-Chrome-Dewo-D.webp')} style={{ width: '100%', transform: `scale(${0.3 + 0.7 * p}) rotateY(${(1 - p) * -170 + Math.sin(f / 20) * 9}deg)`, opacity: k(f, klik + 10, klik + 18, 0, 1) }} /></div>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 1040, textAlign: 'center' }}><Kata teks="Dewo Prakoso." mulai={klik + 24} jeda={5} gaya={{ fontSize: 138 }} /></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1230, textAlign: 'center' }}><span style={{ display: 'inline-block', background: '#fff', color: TINTA, borderRadius: 70, padding: '28px 48px', fontSize: 58, fontWeight: 600, letterSpacing: '-0.04em', transform: `scale(${k(f, klik + 36, klik + 54, 0, 1, lenting)})` }}>{URL}</span></div>
      <Objek n="kubus" x={170} y={420} u={190} muncul={klik + 26} /><Objek n="limas" x={920} y={940} u={180} fase={6} muncul={klik + 32} /><Objek n="bola" x={150} y={960} u={110} muncul={klik + 36} /></div> : null}
  </Penuh>;
};
