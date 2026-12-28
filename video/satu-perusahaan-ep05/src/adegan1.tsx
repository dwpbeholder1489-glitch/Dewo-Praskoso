import React from "react";
import { Img, staticFile } from "remotion";
import { GarisPusat, Hantam, KilatLayar } from "./fx";
import { Di } from "./gaya3d";
import { V3 } from "./jalur";
import { kata, m } from "./naskah";
import { P, Tn } from "./pemain";
import { getar, naik } from "./waktu";

/** kaki Tanda Tanya: tutup bundaran di set_raya.py */
export const TENGAH: V3 = [0, 0, 0.62];
/** lapisan motor (blender/armada.py): b = di belakang tokoh, d = di depannya */
export const Motor: React.FC<{ f: number; lap: "b" | "d"; ada: Record<string, 1>; draf?: boolean }> = ({ f, lap, ada, draf }) => { const n = `${lap}_${String(f).padStart(5, "0")}`; return ada[n] ? <Img src={staticFile(`${draf ? "drafmotor" : "motor"}/${n}.webp`)} style={{ position: "absolute", width: 1080, height: 1920 }} /> : null; };

export const Curiga: React.FC<P> = ({ f, pr }) => { const t = kata("curiga", "satu"); return (
  <><Di pr={pr} di={TENGAH} tinggi={1.65} set="raya"><Tn f={f} p={{ mood: [[0, "pikir"], [t - 2, "kaget"], [t + 40, "pikir"]], lihat: Math.sin(f * 0.13) * 0.9, lihatY: 0.1, kiri: f < t ? [-190, 60] : [-235, -70], kanan: f < t ? [70, -10 + Math.sin(f * 0.2) * 8] : [240, -80], seru: f >= t && f < t + 40 ? 1 : 0, gepeng: getar(f, t, 0.16) }} /></Di>
    {f < 12 ? <rect width={1080} height={1920} fill="#0B0D22" opacity={1 - naik(f, 0, 9)} /> : null}<GarisPusat f={f} kuat={f >= t && f < t + 16 ? 0.5 : 0} y={1000} dalam={560} /></>); };
export const Keluar: React.FC<P> = ({ f, s, pr }) => (
  <><Di pr={pr} di={TENGAH} tinggi={1.65} set="raya"><Tn f={f} p={{ mood: [[0, "senang"], [m("keluar") + 24, "kaget"]], lihat: Math.sin(f * 0.3), kiri: [-245, -110 + Math.sin(f * 0.5) * 26], kanan: [245, -110 - Math.sin(f * 0.5) * 26], gepeng: getar(f, s.f0 + 3, 0.18) }} /></Di><KilatLayar l={f - s.f0} kuat={0.35} /></>);
const Tunjuk = (id: string, kanan: boolean): React.FC<P> => function T({ f, s, pr }) { const q = naik(f, s.f0, s.f1 - s.f0, (x) => x); const l = (kanan ? 1 : -1) * (q * 2 - 1); return (
  <><Di pr={pr} di={TENGAH} tinggi={1.65} set="raya"><Tn f={f} p={{ mood: [[0, "senang"], [s.f0 + 22, "pikir"]], lihat: l, lihatY: 0.3, kiri: l < 0 ? [-262, 30] : [-205, 95], kanan: l >= 0 ? [262, 30] : [205, 95] }} /></Di><KilatLayar l={f - s.f0} kuat={0.3} lama={4} /></>); };
export const Makanan = Tunjuk("makanan", true);
export const Barang = Tunjuk("barang", false);
export const Orang5: React.FC<P> = ({ f, s, pr }) => (
  <><Di pr={pr} di={TENGAH} tinggi={1.65} set="raya"><Tn f={f} p={{ mood: [[0, "pikir"], [s.f0 + 26, "kaget"]], lihat: 0.9 - naik(f, s.f0, 40) * 0.2, lihatY: naik(f, s.f0, 40) * 0.6, kanan: [250, -20], kiri: [-210, 90] }} /></Di><KilatLayar l={f - s.f0} kuat={0.3} lama={4} /></>);
export const Lah: React.FC<P> = ({ f, s, pr }) => { const t = m("lah"); const p = pr([0, 0, 1.6]); return (
  <><Di pr={pr} di={TENGAH} tinggi={1.65} set="raya" putar={Math.sin(f * 0.4) * 4}><Tn f={f} p={{ mood: [[0, "kaget"]], lihat: Math.sin(f * 0.35), kiri: [-240, -130 + Math.sin(f * 0.6) * 24], kanan: [240, -130 - Math.sin(f * 0.6) * 24], seru: 1, gepeng: getar(f, t, 0.24) }} /></Di>
    {p ? <Hantam l={f - t} x={p[0]} y={p[1] - 500} s={0.9} warna="#FFD23F" /> : null}<KilatLayar l={f - s.f0} kuat={0.4} /></>); };
export const Aneh: React.FC<P> = ({ f, s, pr }) => { const t = kata("aneh", "kendaraan"); return (
  <><Di pr={pr} di={TENGAH} tinggi={1.65} set="raya"><Tn f={f} p={{ mood: [[0, "datar"], [t, "pikir"]], lihat: Math.sin((f - s.f0) * 0.08) * 1, lihatY: -0.1, kiri: [-215, 80], kanan: [80, -20 + Math.sin(f * 0.25) * 8] }} /></Di><KilatLayar l={f - s.f0} kuat={0.3} lama={4} /></>); };
export const MotorSaja: React.FC<P> = ({ f, s, pr }) => { const t = m("motor"); return (
  <><Di pr={pr} di={TENGAH} tinggi={1.65} set="raya"><Tn f={f} p={{ mood: [[0, "datar"]], lihat: 0, lihatY: 0.8, kiri: [-215, 95], kanan: [215, 95] }} /></Di><GarisPusat f={f} kuat={f >= t && f < t + 12 ? 0.55 : 0} y={1150} dalam={620} /><KilatLayar l={f - s.f0} kuat={0.4} /></>); };
