import React from "react";
import { Alien, Helm } from "./alien";
import { Di } from "./gaya3d";
import { V3 } from "./jalur";
import { m } from "./naskah";
import { Cap, P, pop, Tn as T } from "./pemain";
import { getar, kf, lepas, naik } from "./waktu";

export const Jalan: React.FC<P> = ({ f, s, pr }) => {
  const q = (f - s.f0) / (s.f1 - s.f0);
  const l = f * 0.42;
  return (
    <Di pr={pr} di={[-3.55 + q * 3.25, -3.3, 0.15]} set="jalan" naik={Math.abs(Math.sin(l)) * 0.035} putar={Math.sin(l) * 2.4}>
      <T f={f} p={{ mood: [[0, "senang"], [m("eh") + 18, "pikir"]], langkah: l, lihat: kf(f, [[0, 0.7], [24, 0.7], [32, -0.5], [54, -0.5], [62, 0.8]]), lihatY: -0.3, kiri: [-205 + Math.sin(l) * 26, 95 + Math.cos(l) * 14], kanan: f > m("eh") + 20 ? [120, 92 + Math.sin(f * 0.3) * 5] : [205 + Math.sin(l) * 26, 95 - Math.cos(l) * 14] }} />
    </Di>
  );
};
export const Naik: React.FC<P> = ({ f, s, pr }) => {
  const t = (n: number) => s.f0 + n;
  return (
    <>
      <Di pr={pr} di={[-0.35, -3.35, 0.15]} set="jalan" naik={getar(f, t(8), 0.12, 0.4, 0.2) > 0 ? getar(f, t(8), 0.12, 0.4, 0.2) : 0}>
        <T f={f} p={{ mood: [[0, "pikir"], [t(6), "kaget"]], lihat: kf(f, [[t(0), 0.8], [t(12), -0.9], [t(24), -0.9], [t(32), 0.9], [t(44), 0.9], [t(50), 0]]), lihatY: -0.8, kiri: f > t(10) && f < t(28) ? [-245, -20] : [-190, -140], kanan: f > t(28) ? [245, -60] : [190, 60] }} />
      </Di>
      <Cap pr={pr} di={[0, -0.6, 4.75]} f={f} t={t(5)} teks="SATU" warna="#FFD23F" />
      <Cap pr={pr} di={[-9.4, 20.5, 5.6]} f={f} t={t(22)} teks="DUA" warna="#fff" s={0.86} />
      <Cap pr={pr} di={[8.2, 14.6, 5.4]} f={f} t={t(32)} teks="TIGA" warna="#FFD23F" s={0.9} />
      <Cap pr={pr} di={[10.4, 41.6, 17.6]} f={f} t={t(43)} teks="LHO?!" warna="#D81828" s={0.95} />
    </>
  );
};
export const Angkasa: React.FC<P> = ({ f, s, pr }) => {
  const a = pr([0, 0, 4.2]);
  const b = pr([0, 0, -1.6]);
  return (
    <>
      {a && b ? Array.from({ length: 5 }, (_, i) => { const q = ((f * 0.022 + i / 5) % 1); return <ellipse key={i} cx={a[0] + (b[0] - a[0]) * q} cy={a[1] + (b[1] - a[1]) * q} rx={(1.1 + 2.3 * q) * a[2]} ry={(0.28 + 0.5 * q) * a[2]} fill="none" stroke="#CFFFF0" strokeWidth={7} opacity={0.34 * Math.sin(q * Math.PI)} />; }) : null}
      <Di pr={pr} di={[0.95, -2.35, -0.28]} tinggi={0.95} set="angkasa" bayang={0}><Alien f={f} lambai={1} /></Di>
      <Di pr={pr} di={[-1.0 + (f - s.f0) * 0.011, -4.6, -2.62 + Math.sin(f * 0.06) * 0.16]} tinggi={1.75} set="angkasa" bayang={0} putar={-14 + Math.sin(f * 0.05) * 9}>
        <T f={f} p={{ mood: [[0, "kaget"]], lihat: 0.6, lihatY: -0.9, kaki: 1, kiri: [-220, -60 + Math.sin(f * 0.12) * 40], kanan: [230, -100 + Math.cos(f * 0.12) * 40] }} /><Helm />
      </Di>
    </>
  );
};
export const Mars: React.FC<P> = ({ f, s, pr }) => {
  const n = 22;
  const l = (f - s.f0) / n;
  const q = l % 1;
  const y = -9.2 + ((f - s.f0) / (s.f1 - s.f0)) * 4.4;
  const h = Math.sin(q * Math.PI) * 0.62;
  const x = (t: number) => 1.75 - 1.2 * Math.min(1, t / 3);
  const kaki: V3 = [x(l), y, 0.07];
  const tanah = pr([x(Math.floor(l)), -9.2 + ((s.f0 + Math.floor(l) * n - s.f0) / (s.f1 - s.f0)) * 4.4, 0.07]);
  return (
    <>
      {tanah && l > 1 && q < 0.5 ? Array.from({ length: 7 }, (_, i) => <circle key={i} cx={tanah[0] + (i - 3) * (22 + q * 120)} cy={tanah[1] - Math.abs(3 - i) * -5 - q * 60} r={(16 + (i % 3) * 7) * (1 + q)} fill="#E89262" opacity={0.6 * (1 - q * 2)} />) : null}
      <Di pr={pr} di={kaki} naik={h} set="mars" putar={Math.sin(l * Math.PI) * 5}>
        <T f={f} p={{ mood: [[0, "senang"], [s.f0 + 44, "kaget"]], lihat: -0.55, lihatY: -0.5, kaki: Math.min(1, h * 2), gepeng: q < 0.12 || q > 0.92 ? 0.09 : -0.02, kiri: [-215, 40 - h * 210], kanan: [215, 40 - h * 210] }} /><Helm />
      </Di>
    </>
  );
};
export const Kasir: React.FC<P> = ({ f, s, pr }) => {
  const t = s.f0 + 14;
  const n = pop(f, t);
  const b = pr([0.02, -0.55, 2.02]);
  return (
    <>
      <Di pr={pr} di={[0.16, -0.62, 0.3]} tinggi={1.62} set="mars" naik={(1 - naik(f, s.f0, 12, lepas)) * -1.4 + Math.abs(getar(f, s.f0 + 10, 0.06))} bayang={0.7}><Alien f={f} bicara={f > t && f < t + 46 ? Math.abs(Math.sin(f * 0.6)) : 0} /></Di>
      {b && n > 0 ? (
        <g transform={`translate(${b[0] - 40} ${b[1] - 60}) scale(${n}) rotate(${-3 + getar(f, t + 8, 5)})`}>
          <path d="M40 -10L96 66L104 -14Z" fill="#10143A" /><rect x={-372} y={-214} width={744} height={212} rx={52} fill="#10143A" /><path d="M50 -22L90 40L92 -24Z" fill="#fff" /><rect x={-362} y={-204} width={724} height={192} rx={44} fill="#fff" />
          <text y={-122} fontFamily="Jakarta" fontWeight={800} fontSize={62} textAnchor="middle" fill="#0A66B2">Selamat datang,</text><text y={-48} fontFamily="Jakarta" fontWeight={800} fontSize={62} textAnchor="middle" fill="#D81828">selamat belanja!</text>
        </g>
      ) : null}
      <Di pr={pr} di={[-0.47, -1.95, 0.1]} tinggi={1.0} set="mars" naik={Math.abs(getar(f, s.f0 + 12, 0.16, 0.35, 0.09))}>
        <T f={f} p={{ mood: [[0, "senang"], [s.f0 + 10, "kaget"], [s.f0 + 58, "datar"]], lihat: 0.85, lihatY: -0.5, kiri: [-185, 60], kanan: f > s.f0 + 10 && f < s.f0 + 56 ? [205, -120] : [190, 95] }} /><Helm />
      </Di>
    </>
  );
};
