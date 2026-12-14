import React from "react";
import { useCurrentFrame } from "remotion";
import { C, DISPLAY, DATA } from "./tema";

const S = C.arang;
/* ═════════════════ MI INSTAN (narator) ═════════════════ */
export type Ekspresi = "pede" | "datar" | "kaget" | "senyum" | "sedih" | "curiga" | "bintang";
export type Tangan = "none" | "bahu" | "pinggang" | "lambai" | "turun";
type MiProps = {
  x: number; y: number; s?: number; ekspresi?: Ekspresi; pose?: "depan" | "tq" | "samping"; lirik?: number; lirikY?: number;
  bicara?: boolean; tangan?: Tangan; r?: number; sq?: number; polos?: boolean; opacity?: number; kedip?: boolean;
};
const GIGI = (y0: number, y1: number, kiri: boolean) => {
  let d = "";
  for (let i = 0; i <= 13; i++) {
    const x = kiri ? 20 + i * 20 : 280 - i * 20;
    d += ` L ${x} ${i % 2 ? y1 : y0}`;
  }
  return d;
};
const BUNGKUS = `M 20 40 ${GIGI(40, 22, true).slice(1)} Q 300 190 280 340 ${GIGI(340, 358, false)} Q 0 190 20 40 Z`;

const Mulut: React.FC<{ jenis: string }> = ({ jenis }) => {
  switch (jenis) {
    case "datar": return <path d="M132 208 L168 208" stroke={S} strokeWidth={7} strokeLinecap="round" />;
    case "o": return <ellipse cx={150} cy={210} rx={11} ry={14} fill={S} />;
    case "a": return <path d="M130 200 Q150 232 170 200 Z" fill={S} stroke={S} strokeWidth={5} strokeLinejoin="round" />;
    case "lebar": return <path d="M118 196 Q150 246 182 196 Z" fill={S} stroke={S} strokeWidth={5} strokeLinejoin="round" />;
    case "sedih": return <path d="M132 216 Q150 200 168 216" stroke={S} strokeWidth={7} fill="none" strokeLinecap="round" />;
    case "miring": return <path d="M134 210 Q156 214 170 200" stroke={S} strokeWidth={7} fill="none" strokeLinecap="round" />;
    default: return <path d="M128 200 Q150 216 172 198" stroke={S} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }
};

export const Mi: React.FC<MiProps> = ({ x, y, s = 1, ekspresi = "pede", pose = "depan", lirik = 0, lirikY = 0, bicara = false, tangan = "none", r = 0, sq = 0, polos = false, opacity = 1, kedip = true }) => {
  const f = useCurrentFrame();
  const sx = pose === "tq" ? 0.84 : pose === "samping" ? 0.3 : 1;
  const fx = pose === "tq" ? 16 : 0;
  const tutupMata = kedip && f % 96 >= 90 && ekspresi !== "senyum" && ekspresi !== "bintang";
  const dasar: Record<Ekspresi, string> = { pede: "senyum", datar: "datar", kaget: "o", senyum: "lebar", sedih: "sedih", curiga: "miring", bintang: "lebar" };
  const buka = bicara && (Math.floor(f / 3) % 3 !== 2) && Math.sin(f * 0.9) > -0.35;
  const mulut = bicara ? (buka ? (ekspresi === "kaget" ? "o" : "a") : dasar[ekspresi]) : dasar[ekspresi];
  const besar = ekspresi === "kaget" ? 27 : 22;
  const pup = ekspresi === "kaget" ? 6 : 9.5;
  const lengan = (kiri: boolean) => {
    const m = kiri ? 1 : -1;
    const bx = kiri ? 24 : 276;
    const k = (px: number) => bx - m * px;
    const titik: Record<Tangan, [number, number][]> = {
      none: [], turun: [[0, 240], [26, 290], [30, 330]], bahu: [[0, 236], [44, 222], [56, 182]], pinggang: [[0, 236], [40, 252], [10, 282]],
      lambai: kiri ? [[0, 236], [26, 290], [30, 330]] : [[0, 236], [40, 196], [50, 130]],
    };
    const p = titik[tangan];
    if (!p.length) return null;
    const d = p.map(([px, py], i) => `${i ? "L" : "M"} ${k(px)} ${py}`).join(" ");
    const [hx, hy] = p[p.length - 1];
    return <g><path d={d} stroke={S} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={k(hx)} cy={hy} r={12} fill={C.putih} stroke={S} strokeWidth={6} /></g>;
  };
  const mata = (cx: number, kiri: boolean) => {
    if (ekspresi === "senyum" || ekspresi === "bintang") {
      return ekspresi === "bintang"
        ? <path d={`M${cx} ${140} l6 14 l15 1 l-12 9 l4 15 l-13 -8 l-13 8 l4 -15 l-12 -9 l15 -1 z`} fill={C.putih} stroke={S} strokeWidth={4} strokeLinejoin="round" />
        : <path d={`M${cx - 18} 166 Q${cx} 140 ${cx + 18} 166`} stroke={S} strokeWidth={7} fill="none" strokeLinecap="round" />;
    }
    if (tutupMata) return <path d={`M${cx - 18} 160 L${cx + 18} 160`} stroke={S} strokeWidth={7} strokeLinecap="round" />;
    const lid = ekspresi === "pede" ? 0.42 : ekspresi === "datar" ? 0.5 : ekspresi === "curiga" ? 0.6 : 0;
    return (
      <g>
        <circle cx={cx} cy={160} r={besar} fill={C.putih} stroke={S} strokeWidth={5} />
        <circle cx={cx + lirik * 9} cy={160 + lirikY * 8} r={pup} fill={S} />
        <circle cx={cx + lirik * 9 + 3} cy={156 + lirikY * 8} r={3} fill={C.putih} />
        {lid > 0 && <path d={`M${cx - besar - 3} 160 A${besar + 3} ${besar + 3} 0 0 1 ${cx + besar + 3} 160 L${cx + besar + 3} ${160 - besar * (1 - lid * 2)} L${cx - besar - 3} ${160 - besar * (1 - lid * 2)} Z`} fill={C.kuning} />}
        {lid > 0 && <path d={`M${cx - besar - 2} ${160 - besar * (1 - lid * 2)} L${cx + besar + 2} ${160 - besar * (1 - lid * 2)}`} stroke={S} strokeWidth={6} strokeLinecap="round" transform={ekspresi === "curiga" ? `rotate(${kiri ? 6 : -6} ${cx} 160)` : undefined} />}
      </g>
    );
  };
  const alis = (cx: number, kiri: boolean) => {
    const sudut: Record<Ekspresi, number> = { pede: kiri ? -4 : -16, datar: 0, kaget: kiri ? -10 : 10, senyum: 0, sedih: kiri ? 16 : -16, curiga: kiri ? 14 : -14, bintang: 0 };
    const naik = ekspresi === "kaget" ? -14 : ekspresi === "pede" && !kiri ? -6 : 0;
    const a = sudut[ekspresi] * (ekspresi === "kaget" ? -1 : 1);
    return <path d={`M${cx - 18} ${124 + naik} L${cx + 18} ${124 + naik}`} stroke={S} strokeWidth={7} strokeLinecap="round" transform={`rotate(${a} ${cx} ${124 + naik})`} />;
  };
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300 * s, height: 380 * s, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${1 + sq}, ${1 - sq})`, transformOrigin: "50% 90%", opacity }}>
      <svg viewBox="-70 -10 440 400" width={440 * s} height={400 * s} style={{ position: "absolute", left: -70 * s, top: -10 * s, overflow: "visible" }}>
        <g transform={`translate(150 0) scale(${sx} 1) translate(-150 0)`}>
          <ellipse cx={150} cy={372} rx={120} ry={12} fill="rgba(0,0,0,.14)" />
          <path d={BUNGKUS} fill={C.kuning} stroke={S} strokeWidth={7} strokeLinejoin="round" />
          <clipPath id="klipMi"><path d={BUNGKUS} /></clipPath>
          <g clipPath="url(#klipMi)">
            <rect x={0} y={58} width={300} height={44} fill={C.merah} />
            <rect x={0} y={318} width={300} height={40} fill={C.merah} />
            <path d="M0 330 L300 330" stroke="rgba(255,255,255,.35)" strokeWidth={4} strokeDasharray="10 12" />
          </g>
          <text x={150} y={91} textAnchor="middle" fontFamily={DISPLAY} fontSize={32} fill={C.putih} letterSpacing={3}>MI INSTAN</text>
          <ellipse cx={150} cy={262} rx={96} ry={50} fill={C.kemasan} stroke={S} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${78 + i * 4} ${240 + i * 11} q 18 -14 36 0 t 36 0 t 36 0 t 36 0`} stroke="#D9952F" strokeWidth={5} fill="none" strokeLinecap="round" />)}
          <circle cx={204} cy={248} r={8} fill={C.hijauTua} /><circle cx={98} cy={274} r={6} fill={C.merah} />
          {pose !== "samping" && !polos && (
            <g transform={`translate(${fx} 0)`}>
              {(ekspresi === "senyum" || ekspresi === "bintang" || ekspresi === "pede") && <><ellipse cx={86} cy={196} rx={15} ry={9} fill={C.merahMuda} opacity={0.9} /><ellipse cx={214} cy={196} rx={15} ry={9} fill={C.merahMuda} opacity={0.9} /></>}
              {mata(110, true)}{mata(190, false)}
              {alis(110, true)}{alis(190, false)}
              <Mulut jenis={mulut} />
              {ekspresi === "sedih" && <path d="M214 176 q 6 14 0 20 q -6 -6 0 -20" fill="#8EC5E8" stroke={S} strokeWidth={3} />}
            </g>
          )}
        </g>
        {pose !== "samping" && lengan(true)}{pose !== "samping" && lengan(false)}
      </svg>
    </div>
  );
};

/* ═════════════════ STICKMAN ═════════════════ */
export type Pose = "diri" | "angkat" | "bangga" | "scan1" | "scan2" | "ambil" | "kaget" | "tunjuk" | "bawa" | "jalan1" | "jalan2" | "pikir" | "henti" | "pegang";
const POSE: Record<Pose, number[]> = {
  diri: [-12, -6, 12, 6, -8, -4, 8, 4],
  angkat: [-158, -176, 158, 176, -8, -4, 8, 4],
  bangga: [-55, 20, 55, -20, -11, -6, 11, 6],
  scan1: [-12, -6, 62, 96, -8, -4, 8, 4],
  scan2: [-12, -6, 70, 118, -8, -4, 8, 4],
  ambil: [-12, -6, 112, 98, -8, -4, 8, 4],
  kaget: [-138, -162, 138, 162, -14, -8, 14, 8],
  tunjuk: [-12, -6, 96, 90, -8, -4, 8, 4],
  bawa: [-12, -6, 16, 22, -8, -4, 8, 4],
  jalan1: [22, 12, -22, -10, -24, -6, 18, 34],
  jalan2: [-22, -10, 22, 12, 18, 34, -24, -6],
  pikir: [-12, -6, 28, -152, -8, -4, 8, 4],
  henti: [-12, -6, 70, 165, -8, -4, 8, 4],
  pegang: [-34, 52, 34, -52, -8, -4, 8, 4],
};
export type Wajah = "senyum" | "lebar" | "datar" | "o" | "cemas" | "pede";
type StickProps = { x: number; y: number; s?: number; pose?: Pose; wajah?: Wajah; apron?: string; rambut?: boolean; cermin?: boolean; opacity?: number; siluet?: string; bawa?: React.ReactNode; tali?: string };
const ujung = (x: number, y: number, L: number, a: number): [number, number] => [x + L * Math.sin((a * Math.PI) / 180), y + L * Math.cos((a * Math.PI) / 180)];

export const Stick: React.FC<StickProps> = ({ x, y, s = 1, pose = "diri", wajah = "senyum", apron, rambut = false, cermin = false, opacity = 1, siluet, bawa }) => {
  const [a1, f1, a2, f2, t1, s1, t2, s2] = POSE[pose];
  const st = siluet ?? S;
  const bahu: [number, number] = [0, -400];
  const pinggul: [number, number] = [0, -232];
  const lengan = (a: number, fa: number) => {
    const e = ujung(bahu[0], bahu[1], 100, a);
    const h = ujung(e[0], e[1], 92, fa);
    return { d: `M${bahu[0]} ${bahu[1]} L${e[0]} ${e[1]} L${h[0]} ${h[1]}`, h };
  };
  const kaki = (a: number, sa: number, dir: number) => {
    const k = ujung(pinggul[0], pinggul[1], 120, a);
    const p = ujung(k[0], k[1], 114, sa);
    return `M${pinggul[0]} ${pinggul[1]} L${k[0]} ${k[1]} L${p[0]} ${p[1]} L${p[0] + 26 * dir} ${p[1]}`;
  };
  const L1 = lengan(a1, f1), L2 = lengan(a2, f2);
  const mulut: Record<Wajah, React.ReactNode> = {
    senyum: <path d="M-16 -462 Q0 -448 16 -462" stroke={st} strokeWidth={6} fill="none" strokeLinecap="round" />,
    pede: <path d="M-14 -460 Q4 -450 18 -466" stroke={st} strokeWidth={6} fill="none" strokeLinecap="round" />,
    lebar: <path d="M-20 -466 Q0 -436 20 -466 Z" fill={st} stroke={st} strokeWidth={5} strokeLinejoin="round" />,
    datar: <path d="M-14 -458 L14 -458" stroke={st} strokeWidth={6} strokeLinecap="round" />,
    o: <ellipse cx={0} cy={-456} rx={8} ry={10} fill={st} />,
    cemas: <path d="M-16 -456 q 5 -6 10 0 t 11 0 t 11 0" stroke={st} strokeWidth={5} fill="none" strokeLinecap="round" />,
  };
  const isi = siluet ? siluet : C.putih;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 420 * s, height: 620 * s, transform: `translate(-50%, -100%) scaleX(${cermin ? -1 : 1})`, opacity }}>
      <svg viewBox="-210 -600 420 620" width={420 * s} height={620 * s} style={{ overflow: "visible" }}>
        <ellipse cx={0} cy={4} rx={80} ry={12} fill="rgba(0,0,0,.13)" />
        <g stroke={st} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={kaki(t1, s1, -1)} /><path d={kaki(t2, s2, 1)} />
          <path d="M0 -428 L0 -232" />
        </g>
        {apron && !siluet && (
          <g>
            <path d="M-26 -400 L0 -428 L26 -400" stroke={st} strokeWidth={5} fill="none" />
            <path d="M-36 -392 L36 -392 L50 -222 L-50 -222 Z" fill={apron} stroke={st} strokeWidth={6} strokeLinejoin="round" />
            <rect x={-20} y={-330} width={40} height={30} rx={6} fill="rgba(255,255,255,.22)" stroke={st} strokeWidth={4} />
          </g>
        )}
        <g stroke={st} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={L1.d} /><path d={L2.d} /></g>
        <circle cx={L1.h[0]} cy={L1.h[1]} r={11} fill={isi} stroke={st} strokeWidth={6} />
        <circle cx={L2.h[0]} cy={L2.h[1]} r={11} fill={isi} stroke={st} strokeWidth={6} />
        {bawa && <g transform={`translate(${L2.h[0]} ${L2.h[1]})`}>{bawa}</g>}
        <circle cx={0} cy={-482} r={52} fill={isi} stroke={st} strokeWidth={8} />
        {rambut && <g stroke={st} strokeWidth={7} strokeLinecap="round"><path d="M-18 -532 L-24 -556" /><path d="M0 -534 L0 -560" /><path d="M18 -532 L24 -556" /></g>}
        {!siluet && (
          <g>
            {wajah === "lebar" || wajah === "pede"
              ? <><path d="M-26 -488 Q-18 -500 -10 -488" stroke={st} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M10 -488 Q18 -500 26 -488" stroke={st} strokeWidth={6} fill="none" strokeLinecap="round" /></>
              : <><circle cx={-18} cy={-490} r={wajah === "o" ? 7 : 5.5} fill={st} /><circle cx={18} cy={-490} r={wajah === "o" ? 7 : 5.5} fill={st} /></>}
            {wajah === "cemas" && <path d="M28 -510 q 5 12 0 16 q -5 -4 0 -16" fill="#8EC5E8" stroke={st} strokeWidth={3} />}
            {mulut[wajah]}
          </g>
        )}
      </svg>
    </div>
  );
};

/* ═════════════════ BENDA ═════════════════ */
/** Mi mini tanpa wajah (isi rak/konveyor/kotak). */
export const MiKecil: React.FC<{ x: number; y: number; w?: number; r?: number }> = ({ x, y, w = 70, r = 0 }) => (
  <svg viewBox="-5 10 310 360" width={w} height={w * 1.16} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg)`, overflow: "visible" }}>
    <path d={BUNGKUS} fill={C.kuning} stroke={S} strokeWidth={14} strokeLinejoin="round" />
    <rect x={20} y={60} width={260} height={40} fill={C.merah} /><ellipse cx={150} cy={250} rx={92} ry={52} fill={C.kemasan} stroke={S} strokeWidth={10} />
  </svg>
);

/** Rak toko 3 susun. isi = jumlah mi tersisa di susun tengah (0–6). */
export const Rak: React.FC<{ x: number; y: number; s?: number; isi?: number; kosong?: boolean; harga?: React.ReactNode }> = ({ x, y, s = 1, isi = 6, kosong = false, harga }) => {
  const W = 640, H = 820;
  const susun = [190, 410, 630];
  const barang = ["#7C8FA6", "#C06C55", "#8FA36B", "#E7B85A", "#9C7FA8", "#5E8C8C"];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: W * s, height: H * s, transform: "translate(-50%,-100%)" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W * s} height={H * s}>
        <rect x={10} y={10} width={W - 20} height={H - 20} rx={18} fill={C.krem2} stroke={S} strokeWidth={8} />
        {susun.map((sy, i) => (
          <g key={i}>
            {!kosong && i !== 1 && [0, 1, 2, 3, 4].map((k) => {
              const bx = 44 + k * 112, tinggi = 110 + ((k * 37 + i * 13) % 50);
              return k % 2
                ? <g key={k}><rect x={bx} y={sy - tinggi} width={86} height={tinggi} rx={8} fill={barang[(k + i * 2) % 6]} stroke={S} strokeWidth={6} /><rect x={bx + 14} y={sy - tinggi + 22} width={58} height={26} rx={5} fill="rgba(255,255,255,.55)" /></g>
                : <g key={k}><rect x={bx + 8} y={sy - 120} width={70} height={120} rx={10} fill={barang[(k + i) % 6]} stroke={S} strokeWidth={6} /><ellipse cx={bx + 43} cy={sy - 120} rx={35} ry={9} fill="rgba(255,255,255,.4)" stroke={S} strokeWidth={5} /></g>;
            })}
            <rect x={14} y={sy} width={W - 28} height={22} fill={C.kayu} stroke={S} strokeWidth={7} />
          </g>
        ))}
      </svg>
      {!kosong && Array.from({ length: Math.max(0, Math.min(6, isi)) }).map((_, k) => <MiKecil key={k} x={(80 + k * 96) * s} y={(410 - 66) * s} w={86 * s} r={(k % 3) - 1} />)}
      {harga && <div style={{ position: "absolute", left: W * s * 0.5, top: 432 * s, transform: "translateX(-50%)" }}>{harga}</div>}
    </div>
  );
};

/** Label harga di tepi rak. */
export const Label: React.FC<{ harga: string; coret?: string; promo?: boolean; s?: number }> = ({ harga, coret, promo = false, s = 1 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12 * s, background: promo ? C.merah : C.putih, border: `${5 * s}px solid ${S}`, borderRadius: 12 * s, padding: `${4 * s}px ${16 * s}px`, boxShadow: `${6 * s}px ${6 * s}px 0 ${S}`, whiteSpace: "nowrap" }}>
    {coret && <span style={{ fontFamily: DATA, fontWeight: 700, fontSize: 34 * s, color: promo ? C.putih : S, textDecoration: "line-through", textDecorationThickness: 4 * s, opacity: 0.85 }}>{coret}</span>}
    <span style={{ fontFamily: DATA, fontWeight: 700, fontSize: 48 * s, color: promo ? C.putih : S }}>{harga}</span>
    {promo && <span style={{ fontFamily: DISPLAY, fontSize: 30 * s, color: C.kuning }}>PROMO</span>}
  </div>
);

/** Meja kasir + pemindai + layar total. */
export const Meja: React.FC<{ x: number; y: number; s?: number; sinar?: boolean; layar?: string }> = ({ x, y, s = 1, sinar = false, layar = "" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 560 * s, height: 420 * s, transform: "translate(-50%,-100%)" }}>
    <svg viewBox="0 0 560 420" width={560 * s} height={420 * s} style={{ overflow: "visible" }}>
      <rect x={300} y={40} width={200} height={130} rx={14} fill={S} />
      <rect x={312} y={52} width={176} height={92} rx={8} fill="#CFE8D6" />
      <text x={400} y={112} textAnchor="middle" fontFamily={DATA} fontWeight={700} fontSize={36} fill={S}>{layar}</text>
      <rect x={390} y={170} width={20} height={40} fill={S} />
      <rect x={20} y={200} width={520} height={210} rx={22} fill={C.kayu} stroke={S} strokeWidth={8} />
      <rect x={20} y={200} width={520} height={34} rx={14} fill={C.kayuTua} stroke={S} strokeWidth={8} />
      <rect x={90} y={150} width={140} height={58} rx={12} fill="#3C3F44" stroke={S} strokeWidth={6} />
      <rect x={104} y={160} width={112} height={14} rx={6} fill={sinar ? "#FF4D4D" : "#7A3B3B"} />
      {sinar && <path d="M160 174 L110 120 M160 174 L210 120" stroke="#FF5A5A" strokeWidth={5} opacity={0.75} />}
    </svg>
  </div>
);

/** Keranjang belanja (tampak atas) dengan isi. */
export const Keranjang: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; warna?: string }> = ({ x, y, s = 1, children, warna = C.hijau }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 420 * s, height: 320 * s, transform: "translate(-50%,-50%)" }}>
    <svg viewBox="0 0 420 320" width={420 * s} height={320 * s} style={{ position: "absolute", inset: 0 }}>
      <rect x={10} y={10} width={400} height={300} rx={34} fill={warna} stroke={S} strokeWidth={9} />
      <rect x={42} y={42} width={336} height={236} rx={18} fill="rgba(255,255,255,.75)" stroke={S} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={30 + i * 82} y={16} width={30} height={14} rx={6} fill="rgba(0,0,0,.18)" />)}
    </svg>
    <div style={{ position: "absolute", inset: 42 * s }}>{children}</div>
  </div>
);

/** Barang lain generik (untuk isi keranjang). */
export const Barang: React.FC<{ x: number; y: number; jenis: "kopi" | "telur" | "sabun" | "minyak"; w?: number }> = ({ x, y, jenis, w = 110 }) => {
  const isi = {
    kopi: <g><rect x={10} y={8} width={80} height={104} rx={10} fill="#8B5A3C" stroke={S} strokeWidth={6} /><rect x={22} y={36} width={56} height={30} rx={6} fill={C.kemasan} /></g>,
    telur: <g><rect x={4} y={40} width={92} height={60} rx={12} fill="#C9B79C" stroke={S} strokeWidth={6} />{[0, 1, 2].map((i) => <ellipse key={i} cx={22 + i * 28} cy={44} rx={13} ry={17} fill={C.putih} stroke={S} strokeWidth={5} />)}</g>,
    sabun: <g><rect x={8} y={30} width={84} height={56} rx={22} fill="#8EC5E8" stroke={S} strokeWidth={6} /><path d="M30 58 L70 58" stroke={C.putih} strokeWidth={8} strokeLinecap="round" /></g>,
    minyak: <g><rect x={28} y={20} width={44} height={92} rx={12} fill={C.kuning} stroke={S} strokeWidth={6} /><rect x={38} y={4} width={24} height={18} rx={4} fill={C.merah} stroke={S} strokeWidth={5} /></g>,
  }[jenis];
  return <svg viewBox="0 0 100 120" width={w} height={w * 1.2} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", overflow: "visible" }}>{isi}</svg>;
};

/** Panci tampak atas. */
export const Panci: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 620 * s, height: 620 * s, transform: "translate(-50%,-50%)" }}>
      <svg viewBox="0 0 620 620" width={620 * s} height={620 * s} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <rect x={540} y={280} width={170} height={56} rx={22} fill={S} />
        <circle cx={310} cy={310} r={290} fill="#9AA3AA" stroke={S} strokeWidth={10} />
        <circle cx={310} cy={310} r={250} fill="#CFE0E6" stroke={S} strokeWidth={7} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const t = ((f + i * 11) % 40) / 40;
          return <circle key={i} cx={180 + ((i * 97) % 260)} cy={190 + ((i * 61) % 240)} r={8 + 16 * t} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={1 - t} />;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
};

/** Uap: tiga garis bergelombang. */
export const Uap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 200 200" width={200 * s} height={200 * s} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-100%)", overflow: "visible" }}>
      {[0, 1, 2].map((i) => <path key={i} d={`M${50 + i * 50} 190 q -22 -30 0 -60 t 0 -60 t 0 -50`} stroke={C.putih} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} transform={`translate(${Math.sin(f / 9 + i) * 8} ${-((f * 1.5 + i * 20) % 30)})`} />)}
    </svg>
  );
};

/** Dompet; layu 0→1 = melorot. */
export const Dompet: React.FC<{ x: number; y: number; s?: number; layu?: number }> = ({ x, y, s = 1, layu = 0 }) => (
  <svg viewBox="0 0 240 200" width={240 * s} height={200 * s} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) skewX(${layu * 10}deg) scaleY(${1 - layu * 0.35})`, transformOrigin: "50% 100%", overflow: "visible" }}>
    <rect x={10} y={40} width={220} height={150} rx={26} fill="#9B6B43" stroke={S} strokeWidth={8} />
    <rect x={130} y={84} width={100} height={62} rx={18} fill="#7C5233" stroke={S} strokeWidth={7} />
    <circle cx={160} cy={115} r={10} fill={C.kuning} stroke={S} strokeWidth={4} />
    <path d={`M70 ${110 + layu * 6} q 6 -8 12 0 M100 ${110 + layu * 6} q 6 -8 12 0`} stroke={S} strokeWidth={6} fill="none" strokeLinecap="round" transform={layu > 0.5 ? "rotate(180 92 108)" : undefined} />
    <path d={layu > 0.5 ? "M78 140 q 14 -12 28 0" : "M78 134 q 14 12 28 0"} stroke={S} strokeWidth={6} fill="none" strokeLinecap="round" />
  </svg>
);

/** Kardus (tampak depan). */
export const Kardus: React.FC<{ x: number; y: number; s?: number; tutup?: number }> = ({ x, y, s = 1, tutup = 0 }) => (
  <svg viewBox="0 0 300 260" width={300 * s} height={260 * s} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-100%)", overflow: "visible" }}>
    <rect x={10} y={70} width={280} height={180} rx={8} fill="#C79A63" stroke={S} strokeWidth={8} />
    <path d="M10 70 L150 70" stroke={S} strokeWidth={8} transform={`rotate(${-120 + tutup * 120} 10 70)`} />
    <path d="M150 70 L290 70" stroke={S} strokeWidth={8} transform={`rotate(${120 - tutup * 120} 290 70)`} />
    <rect x={110} y={120} width={80} height={44} rx={6} fill="rgba(255,255,255,.4)" />
    <path d="M128 142 L172 142" stroke={S} strokeWidth={5} />
  </svg>
);
