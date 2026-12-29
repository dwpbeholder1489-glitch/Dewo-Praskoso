import React from "react";
import { Di, Pr } from "./gaya3d";
import { Shot } from "./jalur";
import { Mood, moodPada, PoseTanya, Tanya } from "./Tanya";
import { getar } from "./waktu";

export type P = { f: number; s: Shot; pr: Pr };
type PT = Partial<Omit<PoseTanya, "wajah">> & { mood: [number, Mood][] };
const Tn: React.FC<{ f: number; p: PT }> = ({ f, p }) => {
  const { mood, ...q } = p;
  const t = mood.reduce((n, [x]) => (f >= x ? x : n), 0);
  return <Tanya f={f} p={{ wajah: moodPada(f, mood), kiri: [-215, 95], kanan: [215, 95], rambut: Math.sin(f * 0.17) * 6 + getar(f, t, 22), ...q }} />;
};
/** Baris 1: pot melesat, tokoh menengadah takjub. */
export const Soda: React.FC<P> = ({ f, pr }) => (
  <Di pr={pr} di={[-0.8, -1.9, 0.03]} tinggi={1.25} set="halaman">
    <Tn f={f} p={{ mood: [[0, "gembira"]], lihat: 0.75, lihatY: -1, miring: -5, kiri: [-228, -110 + Math.sin(f * 0.35) * 14], kanan: [232, -128 + Math.cos(f * 0.35) * 14] }} />
  </Di>
);
/** Baris 6: sengaja sepi, hanya tanaman, Bumi, dan tabung yang menjauh. */
export const Nyala: React.FC<P> = () => null;
/** Baris 11: menara menjepit tabung, tokoh melongo. */
export const Sumpit: React.FC<P> = ({ f, pr }) => (
  <Di pr={pr} di={[-2.7, -16, 0.02]} tinggi={1.75} set="menara">
    <Tn f={f} p={{ mood: [[0, "kaget"]], lihat: 0.6, lihatY: -1, miring: -4, kiri: [-232, -96 + Math.sin(f * 0.4) * 10], kanan: [236, -112 + Math.cos(f * 0.4) * 10] }} />
  </Di>
);
