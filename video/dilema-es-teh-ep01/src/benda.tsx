import React from "react";
import { Balok, Bidang } from "./Panggung";

/* Benda di tangan digambar tegak; pemakai memutar balik memakai `putar` tangan. */
export const Sutil: React.FC = () => (
  <g>
    <rect x={-4} y={-104} width={9} height={112} rx={4} fill="#8A5A3C" />
    <path d="M-17 -146Q0 -154 18 -146L15 -100Q0 -92 -14 -100Z" fill="#C9D2DC" />
    <path d="M6 -149Q12 -148 18 -146L15 -100L8 -97Z" fill="#9AA7B5" />
    <path d="M-7 -138v26M2 -139v28" stroke="#8D9AA9" strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const EsTeh: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M10 -58L24 -112" stroke="#EE5B45" strokeWidth={8} strokeLinecap="round" />
    <path d="M-31 -78H31L23 34Q0 40 -23 34Z" fill="#FFF" opacity={0.55} />
    <path d="M-28 -56Q0 -64 28 -56L22 30Q0 36 -22 30Z" fill="#C8702A" />
    <path d="M8 -59L28 -56L22 30L8 33Z" fill="#A4551B" opacity={0.6} />
    <rect x={-20} y={-54} width={21} height={20} rx={5} fill="#FFE8C9" opacity={0.75} transform="rotate(-12 -10 -44)" />
    <rect x={2} y={-46} width={19} height={19} rx={5} fill="#FFE8C9" opacity={0.65} transform="rotate(14 11 -36)" />
    <ellipse cy={-78} rx={31} ry={7} fill="none" stroke="#fff" strokeWidth={4} />
    <path d="M-21 -60L-16 20" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);
export const Nota: React.FC = () => (
  <g>
    <path d="M-44 -74H44V54l-11 -8l-11 8l-11 -8l-11 8l-11 -8l-11 8l-11 -8l-11 8Z" fill="#FFFDF5" stroke="#E4D7C2" strokeWidth={3} />
    <path d="M-30 -54H10M-30 -36H26M-30 -18H18" stroke="#B9AEB4" strokeWidth={6} strokeLinecap="round" />
    <path d="M-30 2H30" stroke="#2F9C95" strokeWidth={4} />
    <path d="M-28 22h22M8 22h22" stroke="#EE5B45" strokeWidth={8} strokeLinecap="round" />
  </g>
);
/** Lembaran bertuliskan "Rp" rekaan: sengaja tidak menyerupai uang asli. */
export const Uang: React.FC<{ n?: number }> = ({ n = 4 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`rotate(${(i - (n - 1) / 2) * 17}) translate(0 -46)`}>
        <rect x={-23} y={-42} width={46} height={84} rx={6} fill="#8ED0A2" stroke="#4E9A69" strokeWidth={4} />
        <circle r={14} fill="#D9F2DF" />
        <text y={6} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={16} fill="#3A7D54">Rp</text>
      </g>
    ))}
  </g>
);
export const Ponsel: React.FC<{ nyala?: number }> = ({ nyala = 1 }) => (
  <g>
    <rect x={-29} y={-66} width={58} height={104} rx={12} fill="#2B2438" />
    <rect x={-24} y={-60} width={48} height={92} rx={8} fill={nyala > 0.5 ? "#FFF6E6" : "#544A63"} />
    {nyala > 0.5 ? (
      <g>
        <rect x={-19} y={-46} width={34} height={22} rx={7} fill="#EE5B45" />
        <rect x={-13} y={-16} width={32} height={16} rx={6} fill="#BFE3DF" />
      </g>
    ) : null}
  </g>
);
export const BalokEs: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-86 -52L-62 -78H100L78 -52Z" fill="#EFFBFF" />
    <path d="M78 -52L100 -78V20L78 50Z" fill="#7EC4E2" />
    <rect x={-86} y={-52} width={164} height={102} rx={7} fill="#B7E6F7" />
    <path d="M-72 -38L-30 -38L-66 26ZM-10 -40H6L-34 38H-50Z" fill="#fff" opacity={0.7} />
    <path d="M30 -30l16 22l-12 18l20 24M-4 34l22 -14" stroke="#fff" strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" />
  </g>
);
export const Tas: React.FC = () => (
  <g>
    <path d="M-20 4Q0 -34 20 4" stroke="#7A4B35" strokeWidth={7} fill="none" />
    <path d="M-40 4H40L34 84Q0 92 -34 84Z" fill="#F7EBD3" />
    <path d="M14 4H40L34 84L16 87Z" fill="#E2CFAA" />
    <path d="M-26 6q-10 -34 4 -48q12 18 4 48zM0 6q0 -30 16 -36q4 20 -6 36z" fill="#5FA765" />
  </g>
);
export const Tongkat: React.FC = () => <path d="M0 146V-10Q0 -34 -22 -34T-42 -14" stroke="#7A4B35" strokeWidth={11} fill="none" strokeLinecap="round" />;

/** Gerobak 3D. (x,z) = tengah lantai. Tinggi ±710. */
export const Gerobak: React.FC<{ x: number; z: number; warna: "merah" | "hijau"; nama: React.ReactNode; y?: number; bagian: "belakang" | "depan" }> = ({ x, z, warna, nama, y = 0, bagian }) => {
  const c = warna === "merah" ? { d: "#EE5B45", t: "#FF8A70", g: "#C93A2C" } : { d: "#2F9C95", t: "#5FC7BC", g: "#1F7672" };
  const w = 380;
  const d = 190;
  const garis = `repeating-linear-gradient(90deg, ${c.d} 0 38px, #FFF6E6 38px 76px)`;
  const garisT = `repeating-linear-gradient(90deg, ${c.g} 0 38px, #E9DCC6 38px 76px)`;
  if (bagian === "belakang")
    return (
      <>
        {[-1, 1].map((s) => <Bidang key={s} w={13} h={400} x={x + s * (w / 2 - 8)} y={y - 425} z={z + -1 * (d / 2 - 8)} style={{ background: "#7D4E2B" }} />)}
        <Bidang w={w + 70} h={150} x={x} y={y - 658} z={z - 70} rx={-62} style={{ background: garisT }} />
      </>
    );
  return (
    <>
      {/* roda */}
      {[-1, 1].map((s) => (
        <Bidang key={s} w={104} h={104} x={x + s * 118} y={y - 52} z={z + d / 2 + 5} style={{ borderRadius: "50%", background: "radial-gradient(circle, #FFF6E6 0 12%, #6B4633 13% 20%, transparent 21%), repeating-conic-gradient(#8A5A3C 0 14deg, transparent 14deg 45deg), radial-gradient(circle, transparent 0 58%, #4B3040 59%)" }} />
      ))}
      <Balok w={w} h={150} d={d} x={x} y={y - 60} z={z} depan={`linear-gradient(180deg, ${c.t}, ${c.d} 18%, ${c.g})`} atas="#F3DDB9" samping={c.g}>
        <div style={{ position: "absolute", inset: "24px 26px 22px", borderRadius: 14, overflow: "hidden", background: "#FFF6E6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 43, letterSpacing: "-.03em", color: c.g }}>
          {nama}
        </div>
      </Balok>
      <Balok w={w + 34} h={16} d={d + 34} x={x} y={y - 210} z={z} depan="#C98B52" atas="#F1CE9B" samping="#A86E3C" />
      {/* tiang depan */}
      {[-1, 1].map((s) => <Bidang key={s} w={13} h={400} x={x + s * (w / 2 - 8)} y={y - 425} z={z + 1 * (d / 2 - 8)} style={{ background: "#A86E3C" }} />)}
      {/* atap */}
      <Bidang w={w + 70} h={150} x={x} y={y - 658} z={z + 70} rx={62} style={{ background: garis }} />
      <Bidang
        w={w + 70}
        h={46}
        x={x}
        y={y - 600}
        z={z + 137}
        style={{ background: garis, WebkitMaskImage: "radial-gradient(circle at 19px 24px, #000 19px, transparent 20px), linear-gradient(#000 0 0)", WebkitMaskSize: "38px 46px, 100% 24px", WebkitMaskRepeat: "repeat-x, no-repeat" }}
      />
    </>
  );
};
export const Wajan: React.FC = () => (
  <svg width={2} height={2} style={{ position: "absolute", overflow: "visible" }}>
    <path d="M-92 -30H-112M92 -30H112" stroke="#2B2438" strokeWidth={14} strokeLinecap="round" />
    <path d="M-92 -34Q-80 4 0 6Q80 4 92 -34Z" fill="#3B3448" />
    <ellipse cy={-34} rx={92} ry={17} fill="#5A5168" />
    <path d="M-74 -36Q-50 -62 -14 -56Q14 -74 42 -56Q70 -56 74 -36Q0 -20 -74 -36Z" fill="#D98A3A" />
    {[[-48, -44, "#5FA765"], [-20, -50, "#EE5B45"], [8, -58, "#FFD98A"], [34, -48, "#5FA765"], [54, -42, "#EE5B45"], [-4, -40, "#FFD98A"]].map(([x, y, c], i) => (
      <rect key={i} x={x as number} y={y as number} width={11} height={7} rx={2} fill={c as string} transform={`rotate(${i * 37} ${x} ${y})`} />
    ))}
  </svg>
);

const Papan: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={2} height={2} style={{ position: "absolute", overflow: "visible" }}>{children}</svg>;
/** Spanduk kain, tergantung dari (0,0) = tengah tepi atas. `p` 0..1 = terbentang. */
export const Spanduk: React.FC<{ f: number; p: number; teks: string; warna: string; kecil?: boolean }> = ({ f, p, teks, warna, kecil }) => {
  if (p <= 0.01) return null;
  const n = 12;
  const W = 396;
  const H = 104;
  const g = (x: number) => Math.sin(f * 0.16 + x * 0.02) * 4;
  const xs = Array.from({ length: n + 1 }, (_, i) => -W / 2 + (W * i) / n);
  const atas = xs.map((x) => `${x} ${g(x) * 0.3}`).join("L");
  const bawah = [...xs].reverse().map((x) => `${x} ${H + g(x)}`).join("L");
  return (
    <Papan>
      <g transform={`scale(1 ${Math.max(0.02, p)})`}>
        <path d={`M${atas}L${bawah}Z`} fill="#B98A1E" transform="translate(4 5)" opacity={0.5} />
        <path d={`M${atas}L${bawah}Z`} fill="#FFD75A" />
        <path d={`M${-W / 2 + 10} 12H${W / 2 - 10}M${-W / 2 + 10} ${H - 12}H${W / 2 - 10}`} stroke={warna} strokeWidth={5} strokeDasharray="14 9" />
        <text y={kecil ? 66 : 70} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={kecil ? 37 : 47} letterSpacing="-1.5" fill={warna} opacity={p > 0.45 ? 1 : 0}>{teks}</text>
      </g>
      {[-1, 1].map((s) => <circle key={s} cx={s * (W / 2 - 8)} cy={6} r={7} fill="#6B4633" />)}
    </Papan>
  );
};
export const KarungGula: React.FC = () => (
  <Papan>
    <path d="M-66 0C-84 -40 -80 -110 -58 -138Q-30 -152 -20 -140Q0 -156 22 -140Q38 -152 58 -138C80 -110 84 -40 66 0Q0 12 -66 0Z" fill="#FFFDF6" />
    <path d="M30 -140Q42 -150 58 -138C80 -110 84 -40 66 0L36 5C52 -40 52 -100 30 -140Z" fill="#E6D9C6" />
    <path d="M-54 -124Q0 -112 54 -124" stroke="#C93A2C" strokeWidth={7} fill="none" />
    <rect x={-50} y={-92} width={92} height={50} rx={8} fill="#2F9C95" />
    <text x={-4} y={-57} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={34} fill="#fff">GULA</text>
  </Papan>
);
export const Mahkota: React.FC = () => (
  <Papan>
    <path d="M-58 0L-68 -58L-32 -30L0 -76L32 -30L68 -58L58 0Q0 14 -58 0Z" fill="#FFC93F" />
    <path d="M22 -44L32 -30L68 -58L58 0L30 5Z" fill="#E29F1D" />
    {[[-68, -60], [0, -78], [68, -60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={9} fill="#EE5B45" />)}
    <path d="M-54 -12Q0 2 54 -12" stroke="#FFF1C2" strokeWidth={6} fill="none" />
  </Papan>
);
export const Bohlam: React.FC<{ f: number; p: number }> = ({ f, p }) => (
  <Papan>
    <g transform={`scale(${p})`}>
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M0 -62V-84" stroke="#FFC93F" strokeWidth={9} strokeLinecap="round" transform={`translate(0 -34) rotate(${i * 45 + Math.sin(f * 0.2) * 6})`} opacity={i === 4 ? 0 : 1} />
      ))}
      <path d="M-16 0V-10C-52 -34 -40 -80 0 -80S52 -34 16 -10V0Z" fill="#FFE27A" stroke="#E2A21D" strokeWidth={5} />
      <path d="M-15 4H15M-12 13H12" stroke="#8D7B8B" strokeWidth={8} strokeLinecap="round" />
      <path d="M-20 -56Q-12 -68 2 -68" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" />
    </g>
  </Papan>
);
export const Piring: React.FC = () => (
  <g>
    <path d="M-52 -8Q0 26 52 -8Z" fill="#DDE4EE" />
    <ellipse cy={-9} rx={54} ry={12} fill="#FFFFFF" />
    <path d="M-38 -12Q-26 -40 0 -38Q28 -40 38 -12Q0 0 -38 -12Z" fill="#D98A3A" />
    <circle cx={-10} cy={-28} r={5} fill="#5FA765" /><circle cx={14} cy={-24} r={5} fill="#EE5B45" />
  </g>
);
export const Sendok: React.FC = () => (
  <g>
    <rect x={-3} y={-34} width={6} height={44} rx={3} fill="#AEB9C6" />
    <ellipse cy={-42} rx={11} ry={14} fill="#D3DBE4" />
    <ellipse cy={-46} rx={9} ry={9} fill="#D98A3A" />
  </g>
);
export const GelasKosong: React.FC = () => (
  <g>
    <path d="M-29 -88H29L22 0Q0 6 -22 0Z" fill="#F6FCFF" opacity={0.92} stroke="#9CC4D2" strokeWidth={3.5} />
    <path d="M10 -86L29 -88L22 0L9 3Z" fill="#BFDDE6" opacity={0.75} />
    <path d="M-23 -16Q0 -10 23 -16L22 0Q0 6 -22 0Z" fill="#C8702A" opacity={0.75} />
    <rect x={-13} y={-24} width={14} height={13} rx={4} fill="#fff" opacity={0.9} transform="rotate(-14 -6 -18)" />
    <ellipse cy={-88} rx={29} ry={6} fill="#E3F3F8" stroke="#9CC4D2" strokeWidth={3.5} />
  </g>
);
