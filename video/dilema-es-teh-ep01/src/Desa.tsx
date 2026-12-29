import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Gerobak, Wajan, EsTeh } from "./benda";
import { Balok, Bayangan, Berdiri, Bidang, Cahaya, Kamera, Lapis, LapisDatar } from "./Panggung";

/** Rumah desa. (x,z) = tengah lantai, menghadap kamera. */
export const Rumah: React.FC<{ x: number; z: number; w: number; h: number; d?: number; dinding: string; sisi: string; genteng: string; gentengT: string; tingkat?: boolean }> = ({ x, z, w, h, d = 300, dinding, sisi, genteng, gentengT, tingkat }) => {
  const tr = 150;
  const m = Math.hypot(d / 2 + 34, tr);
  const a = (Math.atan2(tr, d / 2 + 34) * 180) / Math.PI;
  const baris = (c: string, t: string) => `repeating-linear-gradient(0deg, ${c} 0 24px, ${t} 24px 30px)`;
  const jendela = (l: number, b: number) => (
    <div style={{ position: "absolute", left: l, bottom: b, width: 84, height: 92, borderRadius: "42px 42px 8px 8px", background: "linear-gradient(135deg,#BFE6F0 45%,#E9FAFD 46% 56%,#BFE6F0 57%)", border: "9px solid #FFF6E6", boxSizing: "border-box" }} />
  );
  return (
    <>
      <Balok w={w} h={h} d={d} x={x} y={0} z={z} depan={dinding} atas={gentengT} samping={sisi}>
        <div style={{ position: "absolute", left: w / 2 - 50, bottom: 0, width: 100, height: 178, borderRadius: "14px 14px 0 0", background: "linear-gradient(90deg,#9A6240,#7C4A2D)", border: "9px solid #FFF6E6", borderBottom: 0, boxSizing: "border-box" }}>
          <div style={{ position: "absolute", right: 10, top: 80, width: 12, height: 12, borderRadius: 9, background: "#F4C95D" }} />
        </div>
        {jendela(36, 78)}
        {jendela(w - 120, 78)}
        {tingkat ? [36, w / 2 - 42, w - 120].map((l) => <React.Fragment key={l}>{jendela(l, 310)}</React.Fragment>) : null}
        {tingkat ? <div style={{ position: "absolute", left: 0, right: 0, bottom: 258, height: 16, background: "#FFF6E6" }} /> : null}
      </Balok>
      <Bidang w={w + 70} h={m} x={x} y={-h - tr / 2} z={z + (d / 2 + 34) / 2} rx={90 - a - 0} style={{ background: baris(genteng, gentengT) }} />
      <Bidang w={w + 70} h={m} x={x} y={-h - tr / 2} z={z - (d / 2 + 34) / 2} rx={-(90 - a)} style={{ background: gentengT }} />
      {[-1, 1].map((s) => (
        <Bidang key={s} w={d} h={tr * (d / (d + 68))} x={x + (s * w) / 2} y={-h - (tr * (d / (d + 68))) / 2} z={z} ry={90} style={{ background: sisi, clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
      ))}
    </>
  );
};

export const Pohon: React.FC<{ x: number; z: number; s?: number; f: number }> = ({ x, z, s = 1, f }) => (
  <>
    <Bayangan x={x} y={0} z={z} w={260 * s} />
    <Berdiri x={x} y={0} z={z} skala={s} hadap={1}>
      <svg width={2} height={2} style={{ position: "absolute", overflow: "visible" }}>
        <path d="M-15 0Q-8 -110 -13 -210H15Q10 -110 17 0Z" fill="#8A5A3C" />
        <g transform={`rotate(${Math.sin(f * 0.035 + x) * 1.6})`}>
          <path d="M-120 -230C-150 -300 -90 -350 -60 -345C-50 -410 50 -420 64 -352C120 -355 150 -290 116 -238C100 -180 -90 -176 -120 -230Z" fill="#4F9A5E" />
          <path d="M-104 -258C-118 -306 -80 -334 -48 -328C-36 -382 40 -390 52 -334C92 -334 112 -300 96 -266C40 -240 -60 -236 -104 -258Z" fill="#6DB873" />
          <path d="M-58 -318q22 -36 58 -38" stroke="#A7DB9A" strokeWidth={11} strokeLinecap="round" fill="none" />
        </g>
      </svg>
    </Berdiri>
  </>
);

export const TENGAH = 1060;
export const KIRI = -290;
export const KANAN = 290;
/** Dunia tetap episode ini: jalan desa, dua gerobak, dan rumah tukang es batu di ujung kanan. */
export const Desa: React.FC<{ f: number; kam: Kamera; blur?: number; tetanggaAda?: boolean; tingkat?: boolean; esTeh?: [number, number]; wajanNaik?: number; penjual?: React.ReactNode; children?: React.ReactNode; depan?: React.ReactNode }> = ({ f, kam, blur = 0, tetanggaAda = true, tingkat = false, esTeh = [0, 0], wajanNaik = 0, penjual, children, depan }) => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#8FD0E6 0%,#CDEBEA 34%,#FFF1D2 52%)" }}>
    {[[120, 190, 1], [700, 330, 0.75], [430, 90, 0.6]].map(([x, y, s], i) => (
      <svg key={i} width={300} height={110} viewBox="0 0 300 110" style={{ position: "absolute", left: x - kam.ry * 9 - kam.x * 0.12 + Math.sin(f * 0.01 + i) * 14, top: y + kam.rx * 9, scale: String(s) }}>
        <path d="M40 104C0 104 0 58 44 56C50 14 116 4 138 40C166 18 214 32 216 62C268 52 292 104 246 104Z" fill="#fff" opacity={0.92} />
      </svg>
    ))}
    <AbsoluteFill style={{ filter: blur > 0.4 ? `blur(${blur}px)` : undefined }}>
      <Lapis kam={kam} tengahY={TENGAH}>
        <Bidang w={6400} h={900} y={-300} z={-2100} style={{ background: "radial-gradient(900px 420px at 24% 100%, #74B07C 99%, transparent), radial-gradient(1200px 560px at 60% 100%, #86BE86 99%, transparent), radial-gradient(800px 380px at 88% 100%, #74B07C 99%, transparent)" }} />
      </Lapis>
      <Lapis kam={kam} tengahY={TENGAH}>
        <Bidang w={6400} h={4200} z={-300} rx={90} style={{ background: "radial-gradient(closest-side, #9CCB79, #8DC171 70%, #A9D48A)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 2390, height: 520, background: "repeating-linear-gradient(90deg, transparent 0 116px, rgba(160,110,70,.16) 116px 120px), linear-gradient(180deg,#E4C08F,#F1D6AA 12% 88%,#E4C08F)" }} />
          {Array.from({ length: 34 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 1700 + random(`x${i}`) * 3200, top: 2950 + random(`z${i}`) * 420, width: 26 + random(i) * 26, height: 10, borderRadius: 20, background: "#79B263" }} />
          ))}
        </Bidang>
      </Lapis>
      <Lapis kam={kam} tengahY={TENGAH}>
        <Rumah x={0} z={-760} w={440} h={250} dinding="#F6D2C4" sisi="#DDAE9D" genteng="#C96A5A" gentengT="#A65045" />
      </Lapis>
      <Lapis kam={kam} tengahY={TENGAH}>
        <Rumah x={-700} z={-560} w={470} h={250} dinding="#FBE3BF" sisi="#E3C093" genteng="#D9714F" gentengT="#B9563A" />
      </Lapis>
      <Lapis kam={kam} tengahY={TENGAH}>
        <Rumah x={1160} z={-440} w={520} h={tingkat ? 500 : 250} tingkat={tingkat} dinding="#DCD4F2" sisi="#B9AEDC" genteng="#7461A6" gentengT="#5A4A88" />
      </Lapis>
      <LapisDatar kam={kam} tengahY={TENGAH}>
        <Pohon x={-330} z={-560} s={1.15} f={f} />
        <Pohon x={350} z={-600} s={1.3} f={f} />
        <Pohon x={740} z={-560} s={1.2} f={f} />
        <Pohon x={-1060} z={-380} s={1.2} f={f} />
        <Pohon x={1560} z={-400} s={1.2} f={f} />
        <Bayangan x={KIRI} y={0} z={20} w={600} />
        {tetanggaAda ? <Bayangan x={KANAN} y={0} z={20} w={600} /> : null}
      </LapisDatar>
      <Lapis kam={kam} tengahY={TENGAH}>
        <Gerobak x={KIRI} z={0} warna="merah" nama="Nasi Goreng" bagian="belakang" />
        {tetanggaAda ? <Gerobak x={KANAN} z={0} warna="hijau" nama="Nasi Goreng" bagian="belakang" /> : null}
      </Lapis>
      <LapisDatar kam={kam} tengahY={TENGAH}>{penjual}</LapisDatar>
      <Lapis kam={kam} tengahY={TENGAH}>
        <Gerobak x={KIRI} z={0} warna="merah" nama="Nasi Goreng" bagian="depan" />
        {tetanggaAda ? <Gerobak x={KANAN} z={0} warna="hijau" nama="Nasi Goreng" bagian="depan" /> : null}
      </Lapis>
      <LapisDatar kam={kam} tengahY={TENGAH}>
        <Berdiri x={KIRI - 86} y={-228} z={40} skala={0.82}>
          <div style={{ rotate: `${Math.sin(f * 0.42) * wajanNaik * 4}deg` }}><Wajan /></div>
        </Berdiri>
        {tetanggaAda ? <Berdiri x={KANAN + 86} y={-228} z={40} skala={0.82}><Wajan /></Berdiri> : null}
        {([KIRI + 110, KANAN - 110] as const).map((x, g) =>
          Array.from({ length: esTeh[g] }, (_, i) => (
            <Berdiri key={`${g}${i}`} x={x + (i - 1) * 50} y={-252} z={66 - (i % 2) * 26} skala={0.66}>
              <svg width={2} height={2} style={{ position: "absolute", overflow: "visible" }}><EsTeh /></svg>
            </Berdiri>
          )),
        )}
      </LapisDatar>
      <LapisDatar kam={kam} tengahY={TENGAH}>{children}</LapisDatar>
    </AbsoluteFill>
    <Cahaya f={f} kuat={0.2} />
    {depan}
  </AbsoluteFill>
);
