import React from "react";

type G<P = object> = React.FC<P>;
export const TINTA = "#2B1F3A";
export const T: G<{ x?: number; y?: number; s: number; w?: string; tebal?: number; anchor?: "start" | "middle" | "end"; children: React.ReactNode; tepi?: string; lebarTepi?: number; huruf?: string }> = ({ x = 0, y = 0, s, w = TINTA, tebal = 800, anchor = "middle", children, tepi, lebarTepi = 10, huruf = "Jakarta" }) => (
  <text x={x} y={y} fontSize={s} fontFamily={huruf} fontStyle={huruf === "Playfair" ? "italic" : undefined} fontWeight={tebal} letterSpacing={-s * 0.035} textAnchor={anchor} fill={w} stroke={tepi} strokeWidth={tepi ? lebarTepi : undefined} strokeLinejoin="round" paintOrder="stroke">{children}</text>
);

/** Payung terbuka dilihat dari samping. (0,0) = genggaman tangan. `p` 0 tertutup .. 1 terbuka */
export const Payung: G<{ a?: string; b?: string; p?: number; s?: number }> = ({ a = "#FF5A4F", b = "#FFD23F", p = 1, s = 1 }) => {
  const L = 34 + 176 * p;
  const top = -268 - 40 * (1 - p);
  const by = -150 + 60 * (1 - p);
  const x = [-1, -0.52, 0, 0.52, 1].map((q) => q * L);
  return (
    <g transform={`scale(${s})`}>
      <path d={`M0 ${top - 24}V22Q0 52 -24 50T-42 24`} stroke="#5A3A2E" strokeWidth={11} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M0 ${top}C${x[i] * 0.55} ${top + 6} ${x[i] * 0.98} ${by - 58 * p} ${x[i]} ${by}Q${(x[i] + x[i + 1]) / 2} ${by - 26 * p} ${x[i + 1]} ${by}C${x[i + 1] * 0.98} ${by - 58 * p} ${x[i + 1] * 0.55} ${top + 6} 0 ${top}Z`} fill={i % 2 ? b : a} />
      ))}
      <path d={`M0 ${top}C${L * 0.55} ${top + 6} ${L * 0.98} ${by - 58 * p} ${L} ${by}Q${L * 0.76} ${by - 26 * p} ${L * 0.52} ${by}C${L * 0.5} ${by - 50 * p} ${L * 0.3} ${top + 20} 0 ${top}Z`} fill={TINTA} opacity={0.14} />
      <path d={`M${-L * 0.62} ${by - 56 * p}Q${-L * 0.4} ${top + 26} ${-L * 0.16} ${top + 14}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.55 * p} />
    </g>
  );
};
/** Payung dari atas: dipakai untuk peralihan satu layar penuh. r = jari-jari */
export const PayungAtas: G<{ r: number; a?: string; b?: string; putar?: number }> = ({ r, a = "#FF5A4F", b = "#FFD23F", putar = 0 }) => (
  <g transform={`rotate(${putar})`}>
    {Array.from({ length: 10 }, (_, i) => {
      const t = (k: number) => [Math.cos((k * Math.PI) / 5) * r, Math.sin((k * Math.PI) / 5) * r];
      const [p, q] = [t(i), t(i + 1)];
      return <path key={i} d={`M0 0L${p[0]} ${p[1]}Q${(p[0] + q[0]) * 0.47} ${(p[1] + q[1]) * 0.47} ${q[0]} ${q[1]}Z`} fill={i % 2 ? b : a} stroke={i % 2 ? b : a} strokeWidth={2} />;
    })}
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 0L${Math.cos((i * Math.PI) / 5) * r} ${Math.sin((i * Math.PI) / 5) * r}`} stroke={TINTA} strokeWidth={r * 0.012} opacity={0.35} />)}
    <circle r={r * 0.06} fill={TINTA} />
  </g>
);
export const Sandal: G = () => (
  <g>
    <path d="M-62 0Q-70 -18 -44 -20H44Q70 -18 64 0Q60 10 -56 10Z" fill="#2FB6A8" /><path d="M-62 0Q0 8 64 0Q60 12 -56 12Q-64 10 -62 0Z" fill="#1C7F76" />
    <path d="M-34 -18Q-6 -66 34 -18" stroke="#FFD23F" strokeWidth={15} fill="none" strokeLinecap="round" />
  </g>
);
export const Kipas: G<{ f: number }> = ({ f }) => (
  <g>
    <path d="M-34 0H34L22 -16H-22Z" fill="#3A4FA3" /><rect x={-6} y={-62} width={12} height={50} fill="#5870CB" />
    <circle cy={-98} r={48} fill="#E8F6FF" stroke="#3A4FA3" strokeWidth={8} />
    <g transform={`translate(0 -98) rotate(${f * 37})`}>{[0, 120, 240].map((q) => <path key={q} transform={`rotate(${q})`} d="M0 0C-24 -10 -22 -38 0 -40C12 -30 10 -10 0 0Z" fill="#FF8A3D" />)}</g>
    <path d="M-48 -98H48M0 -146V-50M-34 -132L34 -64M34 -132L-34 -64" stroke="#3A4FA3" strokeWidth={2.5} opacity={0.55} /><circle cy={-98} r={9} fill="#FFD23F" />
  </g>
);
export const Batu: G<{ harga?: boolean }> = ({ harga = true }) => (
  <g>
    <path d="M-62 0C-78 -34 -50 -76 -16 -82C30 -92 74 -52 64 0Q0 10 -62 0Z" fill="#9A93A8" /><path d="M20 -82C62 -66 74 -34 64 0L24 5C46 -30 40 -60 20 -82Z" fill="#736C84" />
    <path d="M-44 -40Q-34 -62 -12 -66" stroke="#CFC9DA" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-6 -22l14 -14l-4 -14" stroke="#736C84" strokeWidth={5} fill="none" strokeLinecap="round" />
    {harga ? <g transform="translate(-20 -18) rotate(-9)"><rect x={-34} y={-20} width={74} height={34} rx={6} fill="#FFF3D6" stroke="#EF4B55" strokeWidth={4} /><T x={3} y={6} s={23} w="#EF4B55">batu</T></g> : null}
  </g>
);
export const Koin: G<{ s?: number; putar?: number }> = ({ s = 1, putar = 0 }) => {
  const c = Math.cos(putar);
  return (
    <g transform={`scale(${s})`}>
      <ellipse rx={Math.max(6, 46 * Math.abs(c))} ry={46} cx={8 * Math.sign(c || 1) * (1 - Math.abs(c))} fill="#C98512" />
      <ellipse rx={Math.max(4, 44 * Math.abs(c))} ry={44} fill="#FFC93F" />
      {Math.abs(c) > 0.35 ? <g transform={`scale(${Math.abs(c)} 1)`}><circle r={33} fill="none" stroke="#E29F1D" strokeWidth={5} /><T y={13} s={36} w="#9A5F08">Rp</T></g> : null}
    </g>
  );
};
/** Koper. (0,0) = tengah alas. buka 0..1 */
export const Koper: G<{ buka: number }> = ({ buka }) => (
  <g>
    {/* tutup: terlipat ke belakang, lalu tampak bagian dalamnya yang kosong */}
    <g transform={`translate(0 -104) scale(1 ${buka < 0.5 ? 1 - buka * 2 : (buka * 2 - 1) * 1.9})`}>
      <path d="M-116 0V-34Q-116 -52 -98 -52H98Q116 -52 116 -34V0Z" fill={buka > 0.5 ? "#7D4527" : "#A6603A"} />
      {buka > 0.5 ? <path d="M-102 0V-30Q-102 -43 -90 -43H90Q102 -43 102 -30V0Z" fill="#F1C99B" /> : <path d="M-34 -52V-68Q-34 -82 -20 -82H20Q34 -82 34 -68V-52" stroke="#5F331E" strokeWidth={12} fill="none" />}
    </g>
    {buka > 0.05 ? <path d="M-108 -104H108L98 -78H-98Z" fill="#4B2918" /> : null}
    <path d="M-116 -104H116V-16Q116 0 100 0H-100Q-116 0 -116 -16Z" fill="#B96C42" /><path d="M66 -104H116V-16Q116 0 100 0H66Z" fill="#92502D" opacity={0.7} />
    <path d="M-76 -104V0M76 -104V0" stroke="#7D4527" strokeWidth={14} />
    <rect x={-18} y={-112} width={36} height={24} rx={5} fill="#FFD23F" />
  </g>
);
export const Ngengat: G<{ f: number }> = ({ f }) => {
  const q = Math.abs(Math.sin(f * 0.9));
  return <g>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * (0.25 + 0.75 * q)} 1)`}><path d="M4 0C20 -44 62 -40 54 -8C62 24 30 34 4 6Z" fill="#B9A6D8" /><circle cx={34} cy={-12} r={8} fill="#6E5A94" /></g>)}<path d="M0 -18V20" stroke="#5A4678" strokeWidth={13} strokeLinecap="round" /><path d="M-3 -22l-12 -18M3 -22l12 -18" stroke="#5A4678" strokeWidth={4} strokeLinecap="round" /></g>;
};
/** Ayam. (0,0) = telapak kaki; menghadap kanan. lihat 1 = menoleh ke kamera */
export const Ayam: G<{ langkah?: number; angguk?: number; toleh?: number; kedip?: number }> = ({ langkah, angguk = 0, toleh = 0, kedip = 1 }) => {
  const k = (s: number) => (langkah === undefined ? 0 : Math.sin(langkah + s) * 22);
  const n = langkah === undefined ? 0 : Math.abs(Math.sin(langkah)) * 6;
  return (
    <g>
      {[0, Math.PI].map((s) => <path key={s} d={`M${s ? 14 : -10} -66L${(s ? 14 : -10) + k(s) * 0.4} -34L${(s ? 14 : -10) + k(s)} -2m-14 0h30`} stroke="#F08A1D" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      <g transform={`translate(0 ${-n})`}>
        <path d="M-66 -110C-112 -150 -124 -196 -104 -214C-92 -190 -84 -186 -78 -206C-66 -196 -62 -176 -48 -156Z" fill="#E9553F" /><path d="M-72 -120C-100 -146 -106 -172 -96 -186C-84 -166 -66 -156 -50 -146Z" fill="#2FA79A" />
        <path d="M-78 -112C-70 -164 -20 -146 18 -168C60 -172 72 -130 62 -98C50 -52 -52 -44 -78 -112Z" fill="#FFFBF1" /><path d="M-70 -92C-46 -52 40 -56 62 -98C66 -130 60 -150 50 -158C58 -100 0 -80 -70 -92Z" fill="#E5D4C2" />
        <path d={`M-44 -122Q-6 -142 22 -118Q4 -78 -30 -88Q-50 -100 -44 -122Z`} fill="#F0DFCB" stroke="#D2B99F" strokeWidth={4} />
        <g transform={`translate(44 -160) rotate(${angguk})`}>
          <path d="M-30 14C-22 -30 -26 -62 2 -72C34 -78 46 -50 34 -26C28 -8 24 8 22 18Z" fill="#FFFBF1" />
          <path d="M-18 -64C-28 -92 -8 -96 -4 -84C-2 -106 20 -104 18 -84C34 -94 40 -74 26 -62Z" fill="#EF3F45" />
          <g transform={`translate(${-toleh * 15} 0)`}>
            <path d={`M${34 - toleh * 22} -48L${66 - toleh * 40} -38L${34 - toleh * 22} -28Z`} fill="#F9A826" />
            <path d={`M${36 - toleh * 20} -26q10 16 -2 22q-12 -8 2 -22z`} fill="#EF3F45" />
            <ellipse cx={14} cy={-46} rx={8} ry={9 * kedip + 0.8} fill={TINTA} />{kedip > 0.5 ? <circle cx={17} cy={-49} r={2.8} fill="#fff" /> : null}
            {toleh > 0.5 ? <><ellipse cx={42 - 2} cy={-46} rx={7} ry={9 * kedip + 0.8} fill={TINTA} />{kedip > 0.5 ? <circle cx={42} cy={-49} r={2.6} fill="#fff" /> : null}</> : null}
          </g>
        </g>
      </g>
    </g>
  );
};
export const KursiPlastik: G<{ bagian: "belakang" | "depan" }> = ({ bagian }) =>
  bagian === "belakang" ? (
    <g><path d="M-120 -170C-128 -330 -110 -420 0 -426C110 -420 128 -330 120 -170Z" fill="#E23D47" /><path d="M-82 -190V-350M-42 -190V-376M0 -190V-382M42 -190V-376M82 -190V-350" stroke="#A8232F" strokeWidth={15} strokeLinecap="round" /></g>
  ) : (
    <g><path d="M-116 -172L-142 0H-112L-88 -172ZM116 -172L142 0H112L88 -172Z" fill="#C62D39" /><path d="M-140 -196H140L126 -160H-126Z" fill="#FF6A66" /><path d="M-126 -160H126V-146Q0 -132 -126 -146Z" fill="#C62D39" /></g>
  );
/** Kaca pembesar; (0,0) = tengah lensa. Isi lensa digambar pemakai. */
export const BingkaiLup: G<{ r: number; putar?: number }> = ({ r, putar = 38 }) => (
  <g>
    <g transform={`rotate(${putar})`}><rect x={-r * 0.1} y={r * 1.02} width={r * 0.2} height={r * 0.24} fill="#C98512" /><rect x={-r * 0.145} y={r * 1.2} width={r * 0.29} height={r * 1.15} rx={r * 0.13} fill="#7B3E9E" /><rect x={r * 0.03} y={r * 1.2} width={r * 0.115} height={r * 1.15} rx={r * 0.06} fill="#552873" /></g>
    <circle r={r * 1.03} fill="none" stroke="#8A4C06" strokeWidth={r * 0.15} /><circle r={r * 1.03} fill="none" stroke="#FFC93F" strokeWidth={r * 0.11} />
    <path d={`M${-r * 0.74} ${-r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.2} ${-r * 0.77}`} stroke="#fff" strokeWidth={r * 0.07} fill="none" strokeLinecap="round" opacity={0.85} />
    <circle cx={-r * 0.78} cy={-r * 0.1} r={r * 0.04} fill="#fff" opacity={0.85} />
  </g>
);
export const Motor: G<{ f: number }> = ({ f }) => (
  <g>
    {[-108, 112].map((x) => <g key={x} transform={`translate(${x} -48)`}><circle r={48} fill="#2B2438" /><circle r={27} fill="#D9DFE8" /><path d="M-26 0H26M0 -26V26" stroke="#7D879A" strokeWidth={5} /><circle r={8} fill="#7D879A" /></g>)}
    <path d="M-108 -48L-60 -112H40L112 -48L88 -168" stroke="#7D879A" strokeWidth={13} fill="none" strokeLinejoin="round" />
    <path d="M-150 -112Q-140 -156 -70 -152L-34 -124Q0 -96 50 -116L74 -176L104 -170L96 -96Q70 -64 20 -66H-60Q-90 -110 -150 -112Z" fill="#2FA7E0" /><path d="M-60 -66H20Q70 -64 96 -96L98 -120Q60 -84 -4 -90Z" fill="#1A74A8" />
    <path d="M-140 -160Q-90 -182 -24 -158L-34 -142H-130Z" fill="#2B2438" /><path d="M84 -168L66 -206L34 -212M84 -172l22 -26" stroke="#2B2438" strokeWidth={11} strokeLinecap="round" fill="none" /><circle cx={104} cy={-150} r={17} fill="#FFF3C4" stroke="#2B2438" strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => { const q = ((f * 0.028 + i * 0.2) % 1); return <circle key={i} cx={-150 - q * 90 + Math.sin(i * 3 + q * 5) * 14} cy={-60 - q * 200} r={16 + q * 44} fill="#6B6580" opacity={(1 - q) * 0.7} />; })}
  </g>
);
export const Sepatu: G<{ air?: number }> = ({ air = 1 }) => (
  <g>
    <path d="M-150 -30V-190H-30L-14 -120C30 -96 120 -98 150 -60Q162 -40 156 -14H-150Z" fill="#F5F0FF" /><path d="M-150 -60Q0 -40 156 -44V-14H-150Z" fill="#B9A6D8" /><path d="M-150 -30H158V0Q0 10 -150 0Z" fill="#EF4B55" />
    <path d="M-34 -160L24 -150M-26 -136L46 -130M-10 -114L74 -110" stroke="#EF4B55" strokeWidth={11} strokeLinecap="round" /><path d="M-150 -190H-30V-176H-150Z" fill="#8C76B8" />
    <path d="M-150 -14V-70Q-90 -58 -20 -70T156 -54V-14Z" fill="#4FA8E8" opacity={0.55 * air} />
  </g>
);
export const KardusAkuarium: G = () => (
  <g>
    <path d="M-120 0V-150H120V0Z" fill="#C98E55" /><path d="M66 0V-150H120V0Z" fill="#A66F3B" opacity={0.7} /><path d="M-120 -150L-150 -188L-14 -168L0 -150ZM120 -150L150 -192L20 -170L0 -150Z" fill="#E3AF77" /><rect x={-20} y={-150} width={40} height={44} fill="#EBD2A4" />
    <T y={-52} s={39} w="#24506B">AQUARIUM</T><path d="M-34 -28q18 -16 36 0q-18 16 -36 0zM2 -28l16 -10v20z" fill="#24506B" /><circle cx={-22} cy={-31} r={2.6} fill="#C98E55" />
    <path d="M-104 -132v26M-104 -132l-9 11M-104 -132l9 11M-80 -132v26M-80 -132l-9 11M-80 -132l9 11" stroke="#24506B" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const JasHujan: G<{ w?: string; t?: string }> = ({ w = "#FFD23F", t = "#D89B12" }) => (
  <g><path d="M-14 -4Q0 -22 14 -4" stroke="#7D879A" strokeWidth={6} fill="none" /><path d="M-26 0Q0 -12 26 0L62 40L46 62L34 50L42 150H-42L-34 50L-46 62L-62 40Z" fill={w} /><path d="M10 -6L26 0L62 40L46 62L34 50L42 150H14Z" fill={t} opacity={0.6} /><path d="M0 0V148" stroke={t} strokeWidth={5} /></g>
);
/** Roda gigi. */
export const Roda: G<{ r: number; gigi: number; putar: number; w: string; t: string; children?: React.ReactNode }> = ({ r, gigi, putar, w, t, children }) => {
  const d = Array.from({ length: gigi * 4 }, (_, i) => {
    const q = ((i + 0.5) / (gigi * 4)) * Math.PI * 2;
    const R = i % 4 < 2 ? r * 1.0 : r * 0.83;
    return `${Math.cos(q) * R} ${Math.sin(q) * R}`;
  }).join("L");
  return (
    <g>
      <g transform={`translate(${r * 0.05} ${r * 0.08}) rotate(${putar})`}><path d={`M${d}Z`} fill={t} stroke={t} strokeWidth={r * 0.06} strokeLinejoin="round" /></g>
      <g transform={`rotate(${putar})`}><path d={`M${d}Z`} fill={w} stroke={w} strokeWidth={r * 0.06} strokeLinejoin="round" /></g>
      <circle r={r * 0.68} fill="#FFFBF1" /><circle r={r * 0.68} fill="none" stroke={t} strokeWidth={r * 0.04} />{children}
    </g>
  );
};
export const Awan: G<{ w?: string; t?: string }> = ({ w = "#FFFFFF", t = "#D6EDF7" }) => (
  <g><path d="M-170 0C-220 -8 -216 -78 -156 -78C-150 -138 -70 -150 -44 -104C-10 -168 92 -150 92 -84C142 -100 196 -58 176 0Z" fill={w} /><path d="M-170 0C-196 -4 -206 -24 -200 -42C-150 -20 90 -20 180 -40Q186 -18 176 0Z" fill={t} /></g>
);
export const Megafon: G<{ f: number }> = ({ f }) => (
  <g><path d="M-30 -22L60 -62V62L-30 22Z" fill="#FFD23F" /><path d="M-30 6L60 24V62L-30 22Z" fill="#D89B12" /><rect x={-58} y={-24} width={32} height={48} rx={9} fill="#EF4B55" /><ellipse cx={60} rx={13} ry={62} fill="#FFF3C4" /><path d="M-34 22L-26 60H-8L-14 28" fill="#5A3A2E" />
    {[0, 1, 2].map((i) => { const q = ((f * 0.06 + i / 3) % 1); return <path key={i} d={`M${86 + q * 110} ${-40 - q * 50}Q${120 + q * 130} 0 ${86 + q * 110} ${40 + q * 50}`} stroke="#fff" strokeWidth={13 * (1 - q) + 2} fill="none" strokeLinecap="round" opacity={1 - q} />; })}</g>
);
export const Pion: G<{ i: number; abu?: number }> = ({ i, abu = 0 }) => {
  const W = ["#EE5B45", "#F0B32E", "#7C8FD6", "#DE6A92", "#5FA765", "#54A8B8", "#A778C2", "#F08A4B"];
  const S = ["#EDB488", "#D69A6C", "#C98B62", "#A86E4B"];
  const w = abu > 0.5 ? "#8C88A0" : W[i % 8];
  const k = abu > 0.5 ? "#BDB9CC" : S[(i * 7) % 4];
  const g = i % 5;
  const h = abu > 0.5 ? "#6E6A84" : "#2C2130";
  return (
    <g>
      <path d="M-21 0C-24 -34 -18 -56 0 -56S24 -34 21 0Q0 7 -21 0Z" fill={w} /><path d="M5 -55C20 -50 24 -30 21 0L9 3C13 -20 13 -40 5 -55Z" fill="#2B2438" opacity={0.16} />
      {g === 1 ? <circle cy={-69} r={24} fill={abu > 0.5 ? "#7A7690" : W[(i + 3) % 8]} /> : null}<circle cy={-68} r={g === 1 ? 16 : 19} fill={k} />
      {g === 0 || g === 3 ? <path d="M-20 -70C-20 -96 20 -96 20 -70Q8 -80 -20 -70Z" fill={h} /> : null}{g === 2 ? <path d="M-17 -80L-15 -96H15L17 -80Q0 -75 -17 -80Z" fill={h} /> : null}
      {g === 4 ? <path d="M-20 -72C-20 -94 18 -94 20 -74H32Q30 -68 20 -69Z" fill={abu > 0.5 ? "#7A7690" : W[(i + 5) % 8]} /> : null}
      <circle cx={-6} cy={-66} r={2.6} fill="#2B2438" /><circle cx={7} cy={-66} r={2.6} fill="#2B2438" />
    </g>
  );
};
/** Angkot rekaan, menghadap kanan. (0,0) = tengah alas roda. */
export const Angkot: G<{ f: number }> = ({ f }) => (
  <g transform={`translate(0 ${Math.sin(f * 0.9) * 3})`}>
    <path d="M-250 -46V-226Q-250 -262 -214 -262H128Q168 -262 190 -222L226 -150Q258 -142 258 -110V-46Z" fill="#2FB67C" /><path d="M-250 -110H258V-46H-250Z" fill="#FFF3D6" />
    <path d="M-226 -222H-108V-136H-226ZM-90 -222H28V-136H-90Z" fill="#BFE9F7" /><path d="M46 -222H122Q142 -222 152 -204L184 -136H46Z" fill="#BFE9F7" /><path d="M-200 -222L-226 -180V-222ZM-60 -222L-90 -170V-222Z" fill="#fff" opacity={0.7} />
    <circle cx={244} cy={-92} r={15} fill="#FFD23F" /><path d="M-250 -60H258" stroke="#1A7A50" strokeWidth={8} />
    {[-150, 156].map((x) => <g key={x} transform={`translate(${x} -40) rotate(${f * 30})`}><circle r={44} fill={TINTA} /><circle r={21} fill="#D9DFE8" /><path d="M-20 0H20M0 -20V20" stroke="#7D879A" strokeWidth={6} /></g>)}
  </g>
);
