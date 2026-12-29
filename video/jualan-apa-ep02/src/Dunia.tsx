import React from "react";
import { random } from "remotion";
import { Awan, Batu, JasHujan, Kipas, Payung, Pion, Sandal, T, TINTA } from "./benda";
import { Bayang, Berdiri, Garis, Kotak, P3, petak, Poli, Tempel, useRuang } from "./ruang";
import { getar, kf, naik } from "./waktu";

const campurHex = (a: string, b: string, p: number) => {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * p)).join(",")})`;
};
export type Suasana = { hujan: number; malam: number };

/* ---------- langit: cerah, hujan, malam, sampai luar angkasa bila kamera naik ---------- */
export const Langit: React.FC<{ f: number; s: Suasana }> = ({ f, s }) => {
  const r = useRuang();
  const kosmik = Math.min(1, Math.max(0, (-r.k.y - 3300) / 3000));
  const ufuk = r.p([r.k.x, 0, -9000])?.[1] ?? 960;
  const L = ([["#1E9BE0", "#2A2F63", "#141642", "#0B0A2A"], ["#7FD3F0", "#5B5F96", "#39317A", "#1C1450"], ["#FFE7B5", "#A8A0C4", "#8A5C9C", "#4B2C86"]] as const).map(([c, h, n, k]) => {
    const dasar = campurHex(c, h, s.hujan);
    const m = s.malam > 0 ? campurHex(rgbHex(dasar), n, s.malam) : dasar;
    return kosmik > 0 ? campurHex(rgbHex(m), k, kosmik) : m;
  });
  const matahari = r.p([900, -1750, -6000]);
  return (
    <g>
      <defs><linearGradient id="lgt" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={ufuk - 1500} y2={ufuk}><stop offset="0" stopColor={L[0]} /><stop offset=".55" stopColor={L[1]} /><stop offset="1" stopColor={L[2]} /></linearGradient></defs>
      <rect x={-200} y={-200} width={1480} height={2320} fill="url(#lgt)" />
      {s.malam + kosmik > 0.05 ? Array.from({ length: 80 }, (_, i) => <circle key={i} cx={random(`sx${i}`) * 1080} cy={((random(`sy${i}`) * 1920 - r.k.y * 0.03) % 1920 + 1920) % 1920} r={1.5 + random(`sr${i}`) * 3.4} fill="#fff" opacity={Math.min(1, s.malam + kosmik) * (0.5 + 0.5 * Math.sin(f * 0.2 + i))} />) : null}
      {matahari && s.hujan < 0.95 && s.malam < 0.9 ? (
        <g transform={`translate(${matahari[0]} ${matahari[1]})`} opacity={(1 - s.hujan) * (1 - s.malam)}>
          <g transform={`rotate(${f * 0.7})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M-26 -150L0 -236L26 -150Z" fill="#FFE27A" transform={`rotate(${i * 30}) translate(0 ${Math.sin(f * 0.2 + i) * 7})`} />)}</g>
          <circle r={122} fill="#FFD23F" /><circle r={122} fill="none" stroke="#FFF3C4" strokeWidth={9} />
        </g>
      ) : null}
      {[[-3400, -1500, 5.2], [-1300, -2050, 4], [1500, -1420, 5.6], [3500, -2000, 4.6], [300, -2500, 5], [-2300, -2900, 6], [2400, -3000, 5.4], [-600, -3350, 6.4], [1100, -3700, 6]].map(([x, y, k], i) => (
        <Berdiri key={i} x={x + Math.sin(i) * 200 + ((f * (3 + i)) % 500)} y={y} z={-4200} skala={k}><Awan w={campurHex("#FFFFFF", s.malam > 0.5 ? "#4B4590" : "#55588A", Math.max(s.hujan, s.malam))} t={campurHex("#CDEBF7", "#3C3F70", Math.max(s.hujan, s.malam))} /></Berdiri>
      ))}
    </g>
  );
};
const rgbHex = (c: string) => (c[0] === "#" ? c : `#${c.match(/\d+/g)!.map((n) => Number(n).toString(16).padStart(2, "0")).join("")}`);

/* ---------- kota: siluet jauh, deretan ruko, trotoar, jalan ---------- */
const RUKO = [["#FF9F6B", "#D9733F", "#FFC59F"], ["#7FC8C2", "#4E9C97", "#B0E2DD"], ["#F5C65B", "#CC9A2F", "#FFE096"], ["#C79BE0", "#9A6CB8", "#E3C6F3"], ["#F28C9C", "#C75F72", "#FFBAC5"], ["#86A9EA", "#587CC2", "#B7CDF8"], ["#A5CF7D", "#79A551", "#CDE9AF"]];
const Ruko: React.FC<{ i: number; malam: number }> = ({ i, malam }) => {
  const c = RUKO[(((i * 3) % 7) + 7) % 7];
  const h = 520 + random(`h${i}`) * 380;
  const w = 470;
  const nyala = (n: number) => (malam > 0.35 && random(`n${i}${n}`) > 0.35 ? "#FFE08A" : "#D8F2FA");
  const lantai = Math.floor((h - 250) / 165);
  return (
    <Kotak x={i * 500} z={-900} w={w} h={h} d={340} depan={c[0]} sisi={c[1]} atas={c[2]} Muka={(q) => (
      <>
        <Poli t={petak(q, 0, 0, w, 26)} isi={c[2]} />
        {Array.from({ length: lantai * 3 }, (_, n) => {
          const [u, v] = [48 + (n % 3) * 136, 62 + Math.floor(n / 3) * 165];
          return <React.Fragment key={n}><Poli t={petak(q, u - 9, v - 9, 120, 122)} isi={c[2]} /><Poli t={petak(q, u, v, 102, 104)} isi={nyala(n)} /><Poli t={[q(u + 14, v), q(u + 46, v), q(u + 10, v + 104), q(u, v + 104), q(u, v + 44)]} isi="#fff" op={0.5} /></React.Fragment>;
        })}
        <Poli t={petak(q, 40, h - 172, 180, 172)} isi="#5B4A72" /><Poli t={petak(q, 54, h - 158, 152, 96)} isi={nyala(20)} />
        <Poli t={petak(q, 270, h - 190, 130, 190)} isi={c[1]} /><Poli t={petak(q, 284, h - 176, 102, 176)} isi="#4A3A60" />
        {Array.from({ length: 10 }, (_, n) => <Poli key={n} t={[q(n * 47, h - 236), q(n * 47 + 47, h - 236), [q(n * 47 + 47, 0)[0], q(0, h - 196)[1], q(0, 0)[2] + 70], [q(n * 47, 0)[0], q(0, h - 196)[1], q(0, 0)[2] + 70]]} isi={n % 2 ? "#FFF7E8" : c[1]} />)}
      </>
    )} />
  );
};
const Pohon: React.FC<{ x: number; z: number; f: number; basah: number }> = ({ x, z, f, basah }) => (
  <>
    <Bayang x={x} z={z} w={260} />
    <Berdiri x={x} z={z}>
      <path d="M-15 0L-9 -190H11L17 0Z" fill="#8A5A3C" />
      <g transform={`rotate(${Math.sin(f * (0.05 + basah * 0.16) + x) * (1.6 + basah * 4)})`}>
        <path d="M-120 -190C-164 -260 -106 -330 -70 -330C-60 -410 70 -412 82 -336C146 -330 160 -240 112 -190Q0 -150 -120 -190Z" fill="#3FA66B" /><path d="M-120 -190C-140 -220 -138 -250 -124 -274C-70 -210 60 -204 134 -262C142 -232 132 -206 112 -190Q0 -150 -120 -190Z" fill="#2B8155" /><path d="M-60 -318Q-20 -366 34 -354" stroke="#86D79E" strokeWidth={13} fill="none" strokeLinecap="round" />
      </g>
    </Berdiri>
  </>
);
const Tiang: React.FC<{ x: number }> = ({ x }) => (
  <Berdiri x={x} z={-560}><path d="M-11 0L-8 -900H8L11 0Z" fill="#5A4B63" /><path d="M-84 -850H84M-66 -800H66" stroke="#5A4B63" strokeWidth={14} strokeLinecap="round" />{[-74, 0, 74].map((q) => <circle key={q} cx={q} cy={-866} r={10} fill="#8C86AC" />)}</Berdiri>
);
export const Kota: React.FC<{ f: number; s: Suasana }> = ({ f, s }) => {
  const { k } = useRuang();
  const c = (a: string, b: string) => campurHex(a, b, Math.max(s.hujan * 0.62, s.malam * 0.75));
  const i0 = Math.round(k.x / 500);
  return (
    <g>
      <Berdiri x={0} z={-3000} hadap={0}>
        <path d={`M-6500 200${Array.from({ length: 66 }, (_, i) => { const h = 500 + random(`sk${i}`) * 900; return `V${-h}H${-6500 + (i + 1) * 200}`; }).join("")}V200Z`} fill={c("#86C6DE", "#454A86")} />
      </Berdiri>
      <Poli t={[[-9000, 0, -3000], [9000, 0, -3000], [9000, 0, -600], [-9000, 0, -600]]} isi={c("#A9D98A", "#4F6F78")} />
      <Poli t={[[-9000, 0, -730], [9000, 0, -730], [9000, 0, 260], [-9000, 0, 260]]} isi={c("#F3E0BC", "#8C86AC")} />
      {Array.from({ length: 25 }, (_, i) => { const x = (i0 * 500) + (i - 12) * 180; return <Garis key={i} a={[x, 0, -730]} b={[x, 0, 260]} warna={c("#DBC39A", "#716A96")} tebal={5} />; })}
      {[-480, -230, 20].map((z) => <Garis key={z} a={[k.x - 2600, 0, z]} b={[k.x + 2600, 0, z]} warna={c("#DBC39A", "#716A96")} tebal={5} />)}
      <Poli t={[[-9000, 0, 260], [9000, 0, 260], [9000, 34, 262], [-9000, 34, 262]]} isi={c("#C9AE82", "#5E5884")} />
      <Poli t={[[-9000, 34, 262], [9000, 34, 262], [9000, 34, 1400], [-9000, 34, 1400]]} isi={c("#6B6F8C", "#34355C")} />
      {Array.from({ length: 13 }, (_, i) => { const x = i0 * 500 + (i - 6) * 420; return <Poli key={i} t={[[x, 34, 760], [x + 220, 34, 760], [x + 220, 34, 800], [x, 34, 800]]} isi="#FFF3D6" op={0.85} />; })}
      {Array.from({ length: 6 }, (_, i) => <Poli key={i} t={[[-300 + i * 104, 34, 330], [-240 + i * 104, 34, 330], [-240 + i * 104, 34, 1180], [-300 + i * 104, 34, 1180]]} isi="#FFF8E6" op={0.82} />)}
      {[-6, -5, -4, 4, 5, 6, -3, 3, -2, 2, -1, 1, 0].map((n) => i0 + n).sort((p, q) => Math.abs(q * 500 - k.x) - Math.abs(p * 500 - k.x)).map((n) => <Ruko key={n} i={n} malam={Math.max(s.malam, s.hujan * 0.8)} />)}
      {s.hujan + s.malam > 0.05 ? <Poli t={[[-9000, 0, -725], [9000, 0, -725], [9000, -1100, -725], [-9000, -1100, -725]]} isi="#2A2A66" op={0.36 * Math.max(s.hujan, s.malam)} /> : null}
      {[-2, -1, 0, 1, 2].map((n) => Math.round(k.x / 1000) + n).map((n) => <Tiang key={n} x={n * 1000 + 480} />)}
      {[850, 800].map((y) => Array.from({ length: 24 }, (_, i) => { const x = Math.round(k.x / 1000) * 1000 - 2520 + i * 200; const g = (u: number) => -y + Math.sin((((u - 480) % 1000 + 1000) % 1000 / 1000) * Math.PI) * 74; return <Garis key={`${y}${i}`} a={[x, g(x), -560]} b={[x + 200, g(x + 200), -560]} warna={TINTA} tebal={4} op={0.7} />; }))}
      {[-3500, -2250, -650, 690, 1960, 3100, 4300].map((x) => <Pohon key={x} x={x} z={-470} f={f} basah={s.hujan} />)}
      {s.hujan > 0.2 ? [[-900, 120], [-300, 480], [420, 90], [900, 430], [1300, 130], [1850, 500], [2300, 110], [2800, 420]].map(([x, z], i) => (
        <Tempel key={i} o={[x, z > 262 ? 33 : -1, z]} v={[0, 0, 1]} op={Math.min(1, s.hujan * 1.2)}>
          <ellipse rx={190} ry={62} fill="#7FA6DA" opacity={0.75} /><ellipse rx={150} ry={42} fill="#A9C9EE" opacity={0.7} />
          {[0, 1].map((n) => { const q = (f * 0.045 + n * 0.5 + i * 0.3) % 1; return <ellipse key={n} cx={(n - 0.5) * 110} rx={78 * q} ry={25 * q} fill="none" stroke="#fff" strokeWidth={5 * (1 - q)} />; })}
        </Tempel>
      )) : null}
    </g>
  );
};
export const Hujan: React.FC<{ f: number; kuat: number; beku?: number }> = ({ f, kuat, beku = 1 }) => {
  const r = useRuang();
  if (kuat < 0.03) return null;
  const n = Math.round(190 * kuat);
  let jauh = "";
  let dekat = "";
  for (let i = 0; i < n; i++) {
    const q = (t: string) => random(`${t}${i}`);
    const x = r.k.x + (((q("hx") * 3000 + i * 13) % 3000) - 1500);
    const z = r.k.z - 650 + q("hz") * 1350;
    const y = -1500 + ((q("hy") * 1600 + f * 74 * beku) % 1600);
    const g = r.garis([x, y, z], [x - 13, y + 120, z]);
    if (z > r.k.z + 100) dekat += g; else jauh += g;
  }
  return (
    <g fill="none" strokeLinecap="round">
      <path d={jauh} stroke="#CFE6FF" strokeWidth={3} opacity={0.55} /><path d={dekat} stroke="#fff" strokeWidth={5.5} opacity={0.62} />
      {Array.from({ length: Math.round(34 * kuat) }, (_, i) => {
        const g = Math.floor(f / 7 + i * 0.37);
        const q = (f / 7 + i * 0.37) % 1;
        const p = r.p([r.k.x + (random(`px${i}${g}`) - 0.5) * 1900, 0, -350 + random(`pz${i}${g}`) * 900]);
        return p ? <path key={i} transform={`translate(${p[0]} ${p[1]}) scale(${p[2]})`} d={`M${-10 - q * 26} ${-6 - q * 30}L-5 0M${10 + q * 26} ${-6 - q * 30}L5 0M0 -4V${-12 - q * 34}`} stroke="#fff" strokeWidth={6 * (1 - q)} opacity={0.8} /> : null;
      })}
    </g>
  );
};

/* ---------- toko: dirakit per bagian; bisa berganti rupa ---------- */
export type RupaToko = { rakit: number[]; papan: string; tanpaPapan?: boolean; anak?: string; hujan: boolean; miring?: number; barang?: number; laku?: boolean; getarAtap?: number };
export const JADI = [1, 1, 1, 1, 1];
const TW = 660;
const warnaToko = (h: boolean) => (h ? { a: "#2F6FE0", b: "#EAF4FF", d: "#1C4AA3", l: "#6FA2F5", k: "#1F8FBF" } : { a: "#EF4B55", b: "#FFF3D6", d: "#B52A3B", l: "#FF7F7A", k: "#E8923A" });
export const TokoBelakang: React.FC<{ f: number; t: RupaToko }> = ({ f, t }) => {
  const j = (n: number) => -(1 - Math.min(1, t.rakit[n])) * 1500;
  const n = t.barang ?? 4;
  return (
    <g>
      {t.rakit[0] > 0 ? <Kotak x={0} z={-190} w={TW + 70} h={16} d={360} depan="#B98A5E" sisi="#8F6640" atas="#E3BD8F" /> : null}
      {t.rakit[1] > 0 ? (
        <>
          <Poli t={[[-TW / 2, -16 + j(1), -340], [TW / 2, -16 + j(1), -340], [TW / 2, -600 + j(1), -340], [-TW / 2, -600 + j(1), -340]]} isi={t.hujan ? "#BFDDF8" : "#FFD9A0"} />
          {[-1, 1].map((s) => <Poli key={s} t={[[(s * TW) / 2, -16 + j(1), -340], [(s * TW) / 2, -16 + j(1), -110], [(s * TW) / 2, -600 + j(1), -110], [(s * TW) / 2, -600 + j(1), -340]]} isi={t.hujan ? "#93BFEA" : "#F0BC75"} />)}
          {[-300, -440].map((y) => <Kotak key={y} x={0} y={y + j(1)} z={-315} w={TW - 50} h={12} d={50} depan="#B98A5E" sisi="#8F6640" atas="#E3BD8F" />)}
          {t.rakit[1] > 0.98 ? (t.hujan
            ? [-250, -150, 150, 250].map((x, i) => <Berdiri key={x} x={x} y={i % 2 ? -314 : -590} z={-295} skala={0.62}>{i % 2 ? <Payung p={0} a="#FFD23F" b="#EF4B55" /> : <JasHujan w={i ? "#FFD23F" : "#5FD0B5"} t={i ? "#D89B12" : "#2F9C82"} />}</Berdiri>)
            : [<Berdiri key="a" x={-236} y={-452} z={-295} skala={0.72}><Sandal /></Berdiri>, <Berdiri key="b" x={228} y={-452} z={-295} skala={0.8}><Kipas f={f} /></Berdiri>, <Berdiri key="c" x={-222} y={-312} z={-295} skala={0.78}><Batu /></Berdiri>, <Berdiri key="d" x={236} y={-330} z={-295} skala={0.42}><Payung p={0.05} /></Berdiri>].slice(0, n)
          ) : null}
        </>
      ) : null}
    </g>
  );
};
export const TokoDepan: React.FC<{ f: number; t: RupaToko; atasMeja?: React.ReactNode }> = ({ f, t, atasMeja }) => {
  const c = warnaToko(t.hujan);
  const j = (n: number) => -(1 - Math.min(1, t.rakit[n])) * 1500;
  const g = (t.getarAtap ?? 0) * Math.sin(f * 1.3);
  return (
    <g>
      {t.rakit[2] > 0 ? (
        <>
          <Kotak x={0} y={-16 + j(2)} z={-60} w={TW} h={158} d={110} depan={c.k} sisi={c.d} atas="#FFE3B8" Muka={(q) => (
            <>{Array.from({ length: 6 }, (_, i) => <Poli key={i} t={petak(q, 16 + i * 106, 18, 92, 122)} isi="#fff" op={0.2} />)}<Poli t={petak(q, 0, 0, TW, 10)} isi="#fff" op={0.35} /></>
          )} />
          <Kotak x={0} y={-174 + j(2)} z={-50} w={TW + 50} h={16} d={150} depan="#C98B52" sisi="#8F6640" atas="#F4D2A0" />
        </>
      ) : null}
      {t.rakit[2] > 0.98 ? atasMeja : null}
      {t.rakit[3] > 0 ? (
        <>
          {[-1, 1].map((s) => <Kotak key={s} x={s * (TW / 2 - 8)} y={-16 + j(3)} z={-10} w={18} h={590} d={18} depan="#C98B52" sisi="#8F6640" atas="#8F6640" />)}
          {Array.from({ length: 12 }, (_, i) => {
            const u = (TW + 100) / 12;
            const x = -(TW + 100) / 2 + i * u;
            const w = i % 2 ? c.b : c.a;
            const y = j(3) + g * 6;
            const lengk: P3[] = Array.from({ length: 7 }, (_, k) => [x + u - (k / 6) * u, -548 + y + Math.sin((k / 6) * Math.PI) * 34, 92]);
            return <React.Fragment key={i}><Poli t={[[x, -690 + y, -330], [x + u, -690 + y, -330], [x + u, -575 + y, 90], [x, -575 + y, 90]]} isi={w} /><Poli t={[[x, -577 + y, 92], [x + u, -577 + y, 92], ...lengk]} isi={i % 2 ? "#E8D6B4" : c.d} /></React.Fragment>;
          })}
        </>
      ) : null}
      {t.rakit[4] > 0 && !t.tanpaPapan ? (
        <Tempel o={[0, -700 + j(4), 40]}>
          <g transform={`translate(-262 -128) rotate(${(t.miring ?? 0) + getar(f, -99, 0)}) translate(262 128)`}>
            <path d="M-210 -10V60M210 -10V60" stroke="#5A3A2E" strokeWidth={12} />
            <rect x={-286} y={-142} width={572} height={t.anak ? 166 : 138} rx={26} fill={TINTA} opacity={0.35} transform="translate(9 11)" />
            <rect x={-286} y={-142} width={572} height={t.anak ? 166 : 138} rx={26} fill={t.hujan ? "#FFD23F" : "#FFFBF1"} stroke={c.d} strokeWidth={11} />
            {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-256 + i * 39.4} cy={-128} r={6.5} fill={(Math.floor(f / 5) + i) % 2 ? "#FFD23F" : "#FF8A3D"} />)}
            <T y={-42} s={Math.min(84, 960 / t.papan.length)} w={c.d}>{t.papan}</T>
            {t.anak ? <T y={4} s={34} w="#1C4AA3">{t.anak}</T> : null}
          </g>
        </Tempel>
      ) : null}
    </g>
  );
};

/** Grafik kepercayaan diri: menara yang menembus langit. h = tinggi (satuan dunia). */
export const Menara: React.FC<{ x: number; z: number; h: number; f: number }> = ({ x, z, h, f }) => (h < 5 ? null : (
  <g>
    <Kotak x={x} y={-560} z={z} w={230} h={h} d={230} depan="#FF7A2F" sisi="#C9481C" atas="#FFD23F" Muka={(q) => (
      <>
        <Poli t={petak(q, 0, 0, 34, h)} isi="#FFB36B" />
        {Array.from({ length: Math.min(60, Math.floor(h / 240)) }, (_, i) => <React.Fragment key={i}><Poli t={petak(q, 60, h - (i + 1) * 240, 110, 9)} isi="#fff" op={0.8} /></React.Fragment>)}
      </>
    )} />
    {Array.from({ length: Math.min(60, Math.floor(h / 240)) }, (_, i) => i % 2 ? <Tempel key={i} o={[x + 34, -560 - i * 240 - 18, z + 116]}><T s={52} w="#fff">{`${Math.round(((i * 240) / 8600) * 1000)}%`}</T></Tempel> : null)}
    <Tempel o={[x, -560 - h, z + 118]}>
      <path d={`M-210 20L0 ${-230 + Math.sin(f * 0.8) * 14}L210 20Q0 -40 -210 20Z`} fill="#FFD23F" stroke="#C9481C" strokeWidth={14} strokeLinejoin="round" />
    </Tempel>
  </g>
));
/** Kerumunan pelanggan di depan toko, sebagian berpayung. pergi 0..1 = bubar ke segala arah. */
export const Ramai: React.FC<{ f: number; n: number; datang: number; pergi: number; payung: number; z0?: number }> = ({ f, n, datang, pergi, payung, z0 = 150 }) => {
  const r = useRuang();
  const P = Array.from({ length: n }, (_, i) => {
    const s = i % 2 ? 1 : -1;
    const x1 = ((i * 7) % 11 - 5) * 92 + (random(`rx${i}`) - 0.5) * 40;
    const z = z0 + Math.floor(i / 11) * 92 + (random(`rz${i}`) - 0.5) * 34;
    const tiba = naik(f, datang + random(`rt${i}`) * 34, 22);
    const p = kf(pergi, [[random(`rp${i}`) * 0.4, 0], [random(`rp${i}`) * 0.4 + 0.6, 1]], (q) => q * q);
    const x = x1 + s * (1 - tiba) * 1700 + s * p * 2300;
    const lari = (tiba > 0 && tiba < 1) || (p > 0 && p < 1);
    return { i, x, z, y: lari ? -Math.abs(Math.sin(f * 0.55 + i)) * 44 : -Math.max(0, Math.sin(f * 0.28 + i * 1.7)) * 16, m: lari ? s * (p > 0 ? 13 : -13) : 0 };
  }).sort((u, v) => u.z - v.z);
  const W = [["#FF5A4F", "#FFD23F"], ["#2FB6A8", "#EAFBF7"], ["#3A7BE8", "#BFD8FF"], ["#C45BD0", "#F6D3FA"], ["#FF8A3D", "#FFF3D6"]];
  return (
    <g>
      {P.map(({ i, x, y, z, m }) => {
        const p = r.p([x, y, z]);
        if (!p || p[0] < -260 || p[0] > 1340) return null;
        return (
          <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${p[2] * 2.1}) rotate(${m})`}>
            <ellipse rx={24} ry={7} fill="#2B1836" opacity={0.3} cy={-y / 2.1} />
            <Pion i={i} />
            {payung > 0.02 ? <g transform="translate(19 -34)"><Payung s={0.31} p={payung * (0.92 + 0.08 * Math.sin(f * 0.3 + i))} a={W[i % 5][0]} b={W[i % 5][1]} /></g> : null}
          </g>
        );
      })}
    </g>
  );
};
