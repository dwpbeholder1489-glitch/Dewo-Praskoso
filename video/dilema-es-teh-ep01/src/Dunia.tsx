import React from "react";
import { AbsoluteFill, random } from "remotion";
import { BalokEs, EsTeh, GelasKosong, Gerobak, Spanduk, Wajan } from "./benda";
import { KANAN, KIRI, Pohon, Rumah, TENGAH } from "./Desa";
import { Balok, Bayangan, Berdiri, Bidang, Cahaya, Kamera, Lapis, LapisDatar, proyeksi } from "./Panggung";
import { mantul, naik } from "./waktu";

export const RUMAH_X = 2480;
export const ES_X = 2060;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={2} height={2} style={{ position: "absolute", overflow: "visible" }}>{children}</svg>;

/* ---------- 100 pelanggan: pion kertas, satu pion = satu pelanggan ---------- */
export type Letak = "kiri" | "bagi" | "kanan";
const WARNA = ["#EE5B45", "#F0B32E", "#7C8FD6", "#DE6A92", "#5FA765", "#54A8B8", "#A778C2", "#F08A4B"];
const KULIT = ["#EDB488", "#D69A6C", "#C98B62", "#A86E4B"];
const sel = (i: number, l: Letak): [number, number] => {
  const j = (random(`j${i}`) - 0.5) * 16;
  if (l === "bagi") {
    const k = i % 50;
    return [(i < 50 ? KIRI : KANAN) + ((k % 10) - 4.5) * 50 + j, 185 + Math.floor(k / 10) * 66 + j];
  }
  return [(l === "kiri" ? KIRI + 40 : KANAN - 40) + ((i % 13) - 6) * 50 + j, 175 + Math.floor(i / 13) * 60 + j];
};
export const Kerumunan: React.FC<{ f: number; kam: Kamera; jadwal: [number, Letak][]; muncul: [number, number] }> = ({ f, kam, jadwal, muncul }) => {
  if (f < muncul[0]) return null;
  const pion = Array.from({ length: 100 }, (_, i) => {
    let s = 0;
    while (s < jadwal.length - 1 && f >= jadwal[s + 1][0]) s++;
    const tunda = random(`t${i}${s}`) * 20;
    const p = s ? naik(f, jadwal[s][0] + tunda, 30) : 1;
    const [x0, z0] = sel(i, jadwal[Math.max(0, s - 1)][1]);
    const [x1, z1] = sel(i, jadwal[s][1]);
    const jauh = Math.hypot(x1 - x0, z1 - z0) > 40;
    const lompat = jauh && p > 0 && p < 1 ? Math.abs(Math.sin(p * Math.PI * 4)) * 34 : Math.max(0, Math.sin(f * 0.13 + i * 1.7)) * 5;
    const lahir = naik(f, muncul[0] + (i / 100) * (muncul[1] - muncul[0]), 9, mantul);
    return { i, x: x0 + (x1 - x0) * p, z: z0 + (z1 - z0) * p, lompat, lahir, miring: jauh && p > 0 && p < 1 ? Math.sign(x1 - x0) * 9 : 0 };
  }).sort((u, v) => u.z - v.z);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {pion.map(({ i, x, z, lompat, lahir, miring }) => {
        const o = proyeksi(kam, TENGAH, [x, 0, z]);
        const u = proyeksi(kam, TENGAH, [x, -100, z]);
        if (!o || !u || lahir < 0.01 || o[0] < -80 || o[0] > 1160) return null;
        const s = (Math.hypot(u[0] - o[0], u[1] - o[1]) / 100) * 1.12;
        const w = WARNA[i % 8];
        const g = i % 5;
        return (
          <g key={i} transform={`translate(${o[0]} ${o[1]}) scale(${s})`}>
            <ellipse rx={24} ry={8} fill="#3C1E28" opacity={0.28 * lahir} />
            <g transform={`translate(0 ${-lompat}) rotate(${miring}) scale(${lahir})`}>
              <path d="M-21 0C-24 -34 -18 -56 0 -56S24 -34 21 0Q0 7 -21 0Z" fill={w} />
              <path d="M5 -55C20 -50 24 -30 21 0L9 3C13 -20 13 -40 5 -55Z" fill="#2B2438" opacity={0.16} />
              {g === 1 ? <circle cy={-69} r={24} fill={WARNA[(i + 3) % 8]} /> : null}
              <circle cy={-68} r={g === 1 ? 16 : 19} fill={KULIT[(i * 7) % 4]} />
              {g === 0 || g === 3 ? <path d="M-20 -70C-20 -96 20 -96 20 -70Q8 -80 -20 -70Z" fill="#2C2130" /> : null}
              {g === 2 ? <path d="M-17 -80L-15 -96H15L17 -80Q0 -75 -17 -80Z" fill="#2C2835" /> : null}
              {g === 4 ? <path d="M-20 -72C-20 -94 18 -94 20 -74H32Q30 -68 20 -69Z" fill={WARNA[(i + 5) % 8]} /> : null}
              <circle cx={-6} cy={-66} r={2.6} fill="#2B2438" /><circle cx={7} cy={-66} r={2.6} fill="#2B2438" />
            </g>
          </g>
        );
      })}
    </svg>
  );
};

/* ---------- rumah tukang es: sedang dinaikkan jadi dua lantai ---------- */
const RumahRenov: React.FC<{ f: number }> = ({ f }) => {
  const bata = "repeating-linear-gradient(0deg, rgba(255,240,225,.75) 0 4px, transparent 4px 30px), repeating-linear-gradient(90deg, rgba(255,240,225,.6) 0 4px, transparent 4px 62px), linear-gradient(180deg,#D9785A,#C76247)";
  const lubang = (l: number) => <div key={l} style={{ position: "absolute", left: l, bottom: 60, width: 104, height: 118, background: "linear-gradient(180deg,#5B3A4A,#7A5163)", border: "10px solid #E9CDB4", boxSizing: "border-box" }} />;
  const z = -440 + 190;
  return (
    <>
      <Balok w={600} h={250} d={300} x={RUMAH_X} z={-440} depan="#DCD4F2" atas="#CFC4B4" samping="#B9AEDC">
        <div style={{ position: "absolute", left: 250, bottom: 0, width: 100, height: 178, borderRadius: "14px 14px 0 0", background: "linear-gradient(90deg,#9A6240,#7C4A2D)", border: "9px solid #FFF6E6", borderBottom: 0, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 28, bottom: 84, width: 186, height: 88, borderRadius: 14, background: "#54447F", color: "#E9FAFD", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 38, letterSpacing: "-.02em", border: "7px solid #B7E6F7", boxSizing: "border-box" }}>ES BATU</div>
        <div style={{ position: "absolute", left: 420, bottom: 78, width: 104, height: 100, borderRadius: "46px 46px 8px 8px", background: "linear-gradient(135deg,#BFE6F0 45%,#E9FAFD 46% 56%,#BFE6F0 57%)", border: "9px solid #FFF6E6", boxSizing: "border-box" }} />
      </Balok>
      <Balok w={640} h={26} d={340} x={RUMAH_X} y={-250} z={-440} depan="#E5DCCB" atas="#F1E9DA" samping="#C9BEA9" />
      <Balok w={590} h={236} d={290} x={RUMAH_X} y={-276} z={-440} depan={bata} atas="#B25A40" samping="linear-gradient(180deg,#B7583F,#A34A34)">
        {[64, 243, 422].map(lubang)}
      </Balok>
      {/* perancah bambu */}
      {[-330, -78, 110, 330].map((x) => <Bidang key={x} w={14} h={640} x={RUMAH_X + x} y={-320} z={z} style={{ background: "linear-gradient(90deg,#C9973F,#E8BF68,#B5832F)", borderRadius: 6 }} />)}
      {[-150, -290, -430, -570].map((y) => <Bidang key={y} w={720} h={12} x={RUMAH_X} y={y} z={z + 4} style={{ background: "#D9AA50", borderRadius: 6 }} />)}
      <Balok w={700} h={12} d={90} x={RUMAH_X} y={-292} z={z - 30} depan="#A86E3C" atas="#D9A468" samping="#8A5A3C" />
      <Bidang w={210} h={130} x={RUMAH_X + 220} y={-500} z={z + 8} rz={Math.sin(f * 0.05) * 1.2} style={{ background: "repeating-linear-gradient(45deg,#54A8B8 0 18px,#6CBBCA 18px 36px)", opacity: 0.94, borderRadius: 4 }} />
    </>
  );
};

/** Piramida gelas kosong. */
const Tumpukan: React.FC<{ x: number; z: number; alas: number }> = ({ x, z, alas }) => (
  <>
    <Bayangan x={x} y={0} z={z} w={alas * 78} />
    <Berdiri x={x} y={0} z={z}>
      <Svg>
        {Array.from({ length: alas }, (_, r) =>
          Array.from({ length: alas - r }, (_, i) => (
            <g key={`${r}-${i}`} transform={`translate(${(i - (alas - r - 1) / 2) * 62} ${-r * 84}) rotate(${(random(`${x}${r}${i}`) - 0.5) * 5})`}><GelasKosong /></g>
          )),
        ).reverse()}
      </Svg>
    </Berdiri>
  </>
);

const Meja: React.FC<{ x: number }> = ({ x }) => (
  <>
    {[-1, 1].map((s) => <Bidang key={s} w={18} h={150} x={x + s * 122} y={-75} z={170} style={{ background: "#8A5A3C" }} />)}
    <Balok w={290} h={18} d={130} x={x} y={-150} z={130} depan="#B87942" atas="#E9BE85" samping="#8A5A3C" />
  </>
);

export type Dunia = {
  f: number;
  kam: Kamera;
  blur?: number;
  malam?: number;
  senja?: number;
  gerobak2?: { x: number; z: number; belakang: boolean } | null;
  nama2?: React.ReactNode;
  esTeh?: [number, number];
  aduk?: number;
  spanduk?: [number, number];
  penjual?: React.ReactNode;
  penjual2?: React.ReactNode;
  children?: React.ReactNode;
  depan?: React.ReactNode;
};
export const DuniaDesa: React.FC<Dunia> = ({ f, kam, blur = 0, malam = 0, senja = 0, gerobak2 = { x: KANAN, z: 0, belakang: false }, nama2 = "Nasi Goreng", esTeh = [0, 0], aduk = 0, spanduk = [0, 0], penjual, penjual2, children, depan }) => {
  const pasar = kam.x < 1350;
  const jalan = kam.x > 330;
  const L = { kam, tengahY: TENGAH };
  const g2 = gerobak2;
  const lompatan = g2 && (g2.x !== KANAN || g2.z !== 0) ? Math.abs(Math.sin(f * 0.5)) * 7 : 0;
  const Gerobak2 = (bagian: "belakang" | "depan") => (g2 ? <Gerobak x={g2.x} z={g2.z} y={-lompatan} warna="hijau" nama={nama2} bagian={bagian} /> : null);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#8FD0E6 0%,#CDEBEA 34%,#FFF1D2 52%)" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#F7A46B 0%,#FFD79A 40%,#FFF1D2 56%)", opacity: senja }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#1E2A5A 0%,#3D4A86 45%,#6E6FA8 58%)", opacity: malam }}>
        {Array.from({ length: 26 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: random(`b${i}`) * 1060, top: random(`c${i}`) * 760, width: 7, height: 7, borderRadius: 9, background: "#FFF3C9", opacity: 0.5 + 0.5 * Math.sin(f * 0.2 + i) }} />
        ))}
        <div style={{ position: "absolute", left: 800, top: 470 + (1 - malam) * 260, width: 130, height: 130, borderRadius: "50%", background: "#FFF0BF", boxShadow: "0 0 70px rgba(255,240,190,.6), inset -22px -12px 0 #EBD594" }} />
      </AbsoluteFill>
      {[[120, 150, 1], [760, 300, 0.75], [470, 70, 0.6], [1400, 210, 0.9]].map(([x, y, s], i) => (
        <svg key={i} width={300} height={110} viewBox="0 0 300 110" style={{ position: "absolute", opacity: 1 - malam * 0.75, left: x - kam.ry * 9 - kam.x * 0.22 + Math.sin(f * 0.01 + i) * 14, top: y + kam.rx * 5, scale: String(s) }}>
          <path d="M40 104C0 104 0 58 44 56C50 14 116 4 138 40C166 18 214 32 216 62C268 52 292 104 246 104Z" fill="#fff" opacity={0.92} />
        </svg>
      ))}
      <AbsoluteFill style={{ filter: blur > 0.4 ? `blur(${blur}px)` : undefined }}>
        <Lapis {...L}>
          <Bidang w={8800} h={900} x={900} y={-300} z={-2100} style={{ background: "radial-gradient(900px 420px at 24% 100%, #74B07C 99%, transparent), radial-gradient(1200px 560px at 52% 100%, #86BE86 99%, transparent), radial-gradient(900px 440px at 76% 100%, #74B07C 99%, transparent)" }} />
        </Lapis>
        <Lapis {...L}>
          <Bidang w={8800} h={4200} x={900} z={-300} rx={90} style={{ background: "linear-gradient(180deg,#A9D48A,#97C977 40%,#8DC171 70%,#9CCB79)" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 2390, height: 520, background: "repeating-linear-gradient(90deg, transparent 0 116px, rgba(160,110,70,.16) 116px 120px), linear-gradient(180deg,#E4C08F,#F1D6AA 12% 88%,#E4C08F)" }} />
            {Array.from({ length: 50 }, (_, i) => (
              <div key={i} style={{ position: "absolute", left: 2000 + random(`x${i}`) * 5000, top: 2950 + random(`z${i}`) * 420, width: 26 + random(i) * 26, height: 10, borderRadius: 20, background: "#79B263" }} />
            ))}
          </Bidang>
        </Lapis>
        {g2?.belakang ? <><Lapis {...L}>{Gerobak2("belakang")}</Lapis><LapisDatar {...L}>{penjual2}</LapisDatar><Lapis {...L}>{Gerobak2("depan")}</Lapis></> : null}
        {pasar ? <Lapis {...L}><Rumah x={0} z={-760} w={440} h={250} dinding="#F6D2C4" sisi="#DDAE9D" genteng="#C96A5A" gentengT="#A65045" /></Lapis> : null}
        {pasar && kam.x < 700 ? <Lapis {...L}><Rumah x={-700} z={-560} w={470} h={250} dinding="#FBE3BF" sisi="#E3C093" genteng="#D9714F" gentengT="#B9563A" /></Lapis> : null}
        {jalan ? <Lapis {...L}><Rumah x={1420} z={-640} w={480} h={250} dinding="#D3EBDD" sisi="#A9CDB9" genteng="#4F9A8E" gentengT="#387A70" /></Lapis> : null}
        {jalan ? <Lapis {...L}><RumahRenov f={f} /></Lapis> : null}
        <LapisDatar {...L}>
          <Pohon x={-330} z={-560} s={1.15} f={f} />
          <Pohon x={790} z={-600} s={1.25} f={f} />
          <Pohon x={-1060} z={-380} s={1.2} f={f} />
          {jalan ? <><Pohon x={1030} z={-420} s={1.2} f={f} /><Pohon x={1870} z={-470} s={1.35} f={f} /><Pohon x={3010} z={-420} s={1.3} f={f} /></> : null}
          {pasar ? <Bayangan x={KIRI} y={0} z={20} w={600} /> : null}
          {g2 && !g2.belakang ? <Bayangan x={g2.x} y={0} z={g2.z + 20} w={600} /> : null}
        </LapisDatar>
        {pasar ? (
          <>
            <Lapis {...L}>
              <Gerobak x={KIRI} z={0} warna="merah" nama="Nasi Goreng" bagian="belakang" />
              {g2?.belakang ? null : Gerobak2("belakang")}
            </Lapis>
            <LapisDatar {...L}>{penjual}{g2?.belakang ? null : penjual2}</LapisDatar>
            <Lapis {...L}>
              <Gerobak x={KIRI} z={0} warna="merah" nama="Nasi Goreng" bagian="depan" />
              {g2?.belakang ? null : Gerobak2("depan")}
            </Lapis>
            <LapisDatar {...L}>
              <Berdiri x={KIRI - 86} y={-228} z={40} skala={0.82}>
                <div style={{ rotate: `${Math.sin(f * 0.42) * aduk * 4}deg` }}><Wajan /></div>
              </Berdiri>
              {g2 && !g2.belakang ? <Berdiri x={g2.x + 86} y={-228 - lompatan} z={g2.z + 40} skala={0.82}><Wajan /></Berdiri> : null}
              {([KIRI + 112, KANAN - 112] as const).map((x, g) =>
                Array.from({ length: esTeh[g] }, (_, i) => (
                  <Berdiri key={`${g}${i}`} x={x + (i - 1) * 48} y={-250} z={66 - (i % 2) * 26} skala={0.62}><Svg><EsTeh /></Svg></Berdiri>
                )),
              )}
              <Berdiri x={KIRI} y={-645} z={150} hadap={0.2}><Spanduk f={f} p={spanduk[0]} teks="GRATIS ES TEH!" warna="#B52C1F" /></Berdiri>
              <Berdiri x={KANAN} y={-645} z={150} hadap={0.2}><Spanduk f={f + 20} p={spanduk[1]} teks="GRATIS ES TEH JUGA!" warna="#17625E" kecil /></Berdiri>
            </LapisDatar>
          </>
        ) : null}
        {jalan ? (
          <>
            <LapisDatar {...L}>
              <Tumpukan x={1450} z={-40} alas={5} /><Tumpukan x={1760} z={-60} alas={6} /><Tumpukan x={1600} z={150} alas={4} />
              {[0, 1, 2].map((i) => <Berdiri key={i} x={RUMAH_X + 95 + (i % 2) * 175 + (i > 1 ? 88 : 0)} y={i > 1 ? -100 : -50} z={-60}><Svg><BalokEs /></Svg></Berdiri>)}
            </LapisDatar>
          </>
        ) : null}
        <LapisDatar {...L}>{children}</LapisDatar>
        {jalan && kam.x < 1900 ? <Lapis {...L}>{[740, 1080].map((x) => <Meja key={x} x={x} />)}</Lapis> : null}
        {jalan && kam.x < 1900 ? (
          <LapisDatar {...L}>
            {[660, 720, 790, 1010, 1130, 1180].map((x, i) => <Berdiri key={x} x={x} y={-168} z={150} skala={0.74}><Svg>{i % 3 ? <GelasKosong /> : <g transform="translate(0 -30)"><EsTeh /></g>}</Svg></Berdiri>)}
          </LapisDatar>
        ) : null}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#1B2350", opacity: malam * 0.42 }} />
      <AbsoluteFill style={{ background: "#FF9A4D", opacity: senja * 0.12 }} />
      <Cahaya f={f} kuat={0.2 * (1 - malam)} />
      {depan}
    </AbsoluteFill>
  );
};
