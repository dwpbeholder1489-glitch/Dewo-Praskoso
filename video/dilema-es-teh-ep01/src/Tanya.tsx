import React from "react";

const INK = "#2B2438";
const TUA = "#B8481A";
const BADAN =
  "M-80 -150H80Q165 -150 165 -65V60Q165 145 80 145H-46L-128 196Q-114 160 -120 136Q-165 118 -165 60V-65Q-165 -150 -80 -150Z";

type Wajah = {
  mata: number; // tinggi mata
  tawa: number; // 1 = mata melengkung tertawa
  alis: number; // 0 = tanpa alis
  miring: number; // kemiringan alis (+ = cemas)
  alisY: number;
  lebar: number; // mulut
  lengkung: number;
  buka: number;
  kelopak: number;
  angkat: number; // alis kanan terangkat (bertanya-tanya)
};
export type Mood = "senang" | "gembira" | "kaget" | "pikir" | "datar" | "cemas";
const WAJAH: Record<Mood, Wajah> = {
  senang: { mata: 1, tawa: 0, alis: 0, miring: 0, alisY: 0, lebar: 20, lengkung: 24, buka: 0, kelopak: 0, angkat: 0 },
  gembira: { mata: 1, tawa: 1, alis: 0, miring: 0, alisY: 0, lebar: 27, lengkung: 4, buka: 52, kelopak: 0, angkat: 0 },
  kaget: { mata: 1.28, tawa: 0, alis: 1, miring: 7, alisY: -16, lebar: 13, lengkung: -26, buka: 62, kelopak: 0, angkat: 0 },
  pikir: { mata: 1, tawa: 0, alis: 1, miring: 2, alisY: -2, lebar: 15, lengkung: -10, buka: 0, kelopak: 0, angkat: 1 },
  datar: { mata: 0.95, tawa: 0, alis: 0, miring: 0, alisY: 0, lebar: 16, lengkung: 0, buka: 0, kelopak: 1, angkat: 0 },
  cemas: { mata: 1.08, tawa: 0, alis: 1, miring: 9, alisY: -6, lebar: 22, lengkung: -20, buka: 0, kelopak: 0, angkat: 0 },
};

export const moodPada = (f: number, daftar: [number, Mood][]): Wajah => {
  let i = 0;
  while (i < daftar.length - 1 && f >= daftar[i + 1][0]) i++;
  const kini = WAJAH[daftar[i][1]];
  const lama = WAJAH[daftar[Math.max(0, i - 1)][1]];
  const p = Math.min(1, Math.max(0, (f - daftar[i][0]) / 5));
  return Object.fromEntries(
    Object.keys(kini).map((k) => {
      const n = k as keyof Wajah;
      return [n, lama[n] + (kini[n] - lama[n]) * p];
    }),
  ) as Wajah;
};

const kedip = (f: number) => {
  const p = (f + 20) % 76;
  return p < 6 ? Math.abs(p - 3) / 3 : 1;
};

type Titik = [number, number];
const Lengan: React.FC<{ sisi: 1 | -1; tangan: Titik }> = ({ sisi, tangan }) => {
  const b: Titik = [sisi * 160, 50];
  const [tx, ty] = tangan;
  const jarak = Math.hypot(tx - b[0], ty - b[1]);
  const tekuk = Math.max(14, 105 - jarak * 0.42);
  // siku selalu menekuk ke luar-bawah
  const sx = (b[0] + tx) / 2 + sisi * tekuk * 0.75;
  const sy = (b[1] + ty) / 2 + tekuk * 0.75;
  const d = `M${b[0]} ${b[1]}Q${sx} ${sy} ${tx} ${ty}`;
  const ar = (Math.atan2(ty - sy, tx - sx) * 180) / Math.PI;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#8F3310" strokeWidth={30} transform="translate(3 4)" />
      <path d={d} stroke={TUA} strokeWidth={28} />
      <path d={d} stroke="#E0692F" strokeWidth={9} transform="translate(-4 -5)" opacity={0.8} />
      <g transform={`translate(${tx} ${ty}) rotate(${ar})`} stroke="none">
        <circle r={27} fill="#E9B27C" cx={3} cy={4} />
        <ellipse cx={8} cy={-sisi * 23} rx={14} ry={10} fill="#FFDCB0" />
        <circle r={26} fill="#FFDCB0" />
        <rect x={-30} y={-19} width={15} height={38} rx={7} fill="#FFF6E6" />
      </g>
    </g>
  );
};

export type PoseTanya = {
  wajah: Wajah;
  kiri: Titik;
  kanan: Titik;
  lihat?: number; // -1..1 arah hadap
  lihatY?: number;
  rambut?: number; // derajat goyang "?"
  miring?: number;
  gepeng?: number; // + = memendek, - = memanjang
  kaki?: number; // 0 berdiri, 1 menekuk di udara
  langkah?: number; // fase jalan
  seru?: number; // 0 "?" ... 1 "!"
};

/** Tokoh Tanya. Titik (0,0) = telapak kaki. Tinggi ±525 unit. */
export const Tanya: React.FC<{ f: number; p: PoseTanya }> = ({ f, p }) => {
  const { wajah: w, lihat = 0, lihatY = 0, rambut = 0, miring = 0, gepeng = 0, kaki = 0, langkah } = p;
  const k = kedip(f);
  const dx = lihat * 26;
  const napas = Math.sin(f * 0.11) * 0.008;
  const gp = gepeng + napas;
  const kakiDi = (s: number) => {
    const fase = langkah === undefined ? 0 : Math.sin(langkah + (s > 0 ? Math.PI : 0));
    const x = s * 50 + (langkah === undefined ? 0 : fase * 26) + kaki * s * 14;
    const y = 212 - (langkah === undefined ? 0 : Math.max(0, Math.cos(langkah + (s > 0 ? Math.PI : 0))) * 22) - kaki * 24;
    return { x, y, r: kaki * s * 24 + (langkah === undefined ? 0 : fase * 14) };
  };
  return (
    <svg width={2} height={2} style={{ position: "absolute", overflow: "visible", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB26B" />
          <stop offset=".5" stopColor="#FB8C3F" />
          <stop offset="1" stopColor="#EC6F25" />
        </linearGradient>
        <linearGradient id="tm" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stopColor="#FFC588" />
          <stop offset=".55" stopColor="#FFA45C" />
          <stop offset="1" stopColor="#FA8D42" />
        </linearGradient>
        <linearGradient id="tr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E2662B" />
          <stop offset="1" stopColor="#A83E13" />
        </linearGradient>
        <linearGradient id="ts" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A3F5E" />
          <stop offset="1" stopColor={INK} />
        </linearGradient>
      </defs>
      <g transform={`rotate(${miring}) scale(${1 + gp * 0.8} ${1 - gp}) translate(0 -238)`}>
        {[-1, 1].map((s) => {
          const q = kakiDi(s);
          return (
            <g key={s}>
              <path d={`M${s * 50} 120Q${(s * 50 + q.x) / 2 + kaki * s * 12} 168 ${q.x} ${q.y}`} stroke={TUA} strokeWidth={27} fill="none" strokeLinecap="round" />
              <path d={`M${s * 50 - 6} 140Q${(s * 50 + q.x) / 2 - 6} 172 ${q.x - 6} ${q.y}`} stroke="#E0692F" strokeWidth={7} fill="none" opacity={0.7} />
              <g transform={`translate(${q.x} ${q.y}) rotate(${q.r})`}>
                <path d={`M${s < 0 ? -44 : -22} 26q-2 -42 33 -42t33 42z`} fill="url(#ts)" />
                <path d={`M${s < 0 ? -46 : -24} 20h70v7h-70z`} fill="#FFF1DC" />
              </g>
            </g>
          );
        })}
        {/* rambut tanda tanya: ikut berayun */}
        <g transform={`translate(0 -148) rotate(${rambut})`}>
          <path d="M-32 -92C-32 -138 36 -138 36 -93C36 -66 0 -68 0 -42" fill="none" stroke="#7E2C0B" strokeWidth={24} strokeLinecap="round" transform="translate(4 4)" />
          <path d="M-32 -92C-32 -138 36 -138 36 -93C36 -66 0 -68 0 -42" fill="none" stroke="url(#tr)" strokeWidth={23} strokeLinecap="round" />
          <path d="M-31 -96C-28 -126 20 -130 31 -104" fill="none" stroke="#FFB07A" strokeWidth={5} strokeLinecap="round" opacity={0.75} transform="translate(-1 -3)" />
          <circle cy={-9} r={15} fill="url(#tr)" />
        </g>
        {/* ketebalan kertas */}
        {[14, 10, 6].map((o) => (
          <path key={o} d={BADAN} fill={o > 9 ? "#A5400F" : "#C95718"} transform={`translate(${o * (0.8 + lihat * 0.5)} ${o * 0.55})`} />
        ))}
        <path d={BADAN} fill="url(#tb)" />
        <path d="M-80 -147H80Q162 -147 162 -65" fill="none" stroke="#FFE0B8" strokeWidth={4} opacity={0.85} />
        <path d="M-80 -147Q-162 -147 -162 -65V60" fill="none" stroke="#FFE0B8" strokeWidth={4} opacity={0.6} />
        <g transform={`translate(${dx * 0.3} 0)`}>
          <path d="M-80 -126H80Q141 -126 141 -65V52Q141 110 82 118Q-30 130 -120 96Q-141 80 -141 52V-65Q-141 -126 -80 -126Z" fill="#C95718" opacity={0.35} transform="translate(0 4)" />
          <path d="M-80 -126H80Q141 -126 141 -65V52Q141 110 82 118Q-30 130 -120 96Q-141 80 -141 52V-65Q-141 -126 -80 -126Z" fill="url(#tm)" />
          <path d="M-112 -72Q-106 -102 -74 -106" stroke="#FFF0D8" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.9} />
          <circle cx={-46} cy={-107} r={6} fill="#FFF0D8" opacity={0.9} />
        </g>
        {/* wajah */}
        <g transform={`translate(${dx} ${-22 + lihatY * 16})`}>
          {[-1, 1].map((s) => {
            const jauh = 1 - Math.max(0, s * lihat) * 0.16;
            const x = s * 58 - s * Math.abs(lihat) * 5;
            const ry = 20 * w.mata * k * (1 - w.kelopak * 0.28);
            return (
              <g key={s} transform={`translate(${x} 0) scale(${jauh} 1)`}>
                <ellipse cx={s * 25} cy={33} rx={19} ry={11} fill="#F4503A" opacity={0.38} />
                {w.tawa > 0.5 ? (
                  <path d="M-18 7Q0 -23 18 7" stroke={INK} strokeWidth={8.5} strokeLinecap="round" fill="none" />
                ) : (
                  <>
                    <ellipse rx={15 * w.mata} ry={Math.max(2.5, ry)} fill={INK} />
                    {k > 0.6 ? (
                      <>
                        <circle cx={5 + lihat * 3} cy={-8 * w.mata + lihatY * 2} r={6 * w.mata} fill="#fff" />
                        <circle cx={-5} cy={8} r={2.8} fill="#fff" opacity={0.75} />
                      </>
                    ) : null}
                    {w.kelopak > 0.3 ? <path d="M-21 -11H21" stroke={INK} strokeWidth={8} strokeLinecap="round" /> : null}
                  </>
                )}
                {w.alis > 0.05 ? (
                  <path
                    d={`M-17 ${-36 + w.alisY - s * w.miring}Q0 ${-43 + w.alisY} 17 ${-36 + w.alisY + s * w.miring}`}
                    stroke={INK}
                    strokeWidth={7}
                    strokeLinecap="round"
                    fill="none"
                    opacity={w.alis}
                    transform={s > 0 ? `translate(0 ${-13 * w.angkat})` : undefined}
                  />
                ) : null}
              </g>
            );
          })}
          <g transform="translate(0 34)">
            <path
              d={`M${-w.lebar} 0Q0 ${w.lengkung} ${w.lebar} 0Q${w.lebar * 0.9} ${w.lengkung * 0.5 + w.buka} 0 ${w.lengkung * 0.5 + w.buka}Q${-w.lebar * 0.9} ${w.lengkung * 0.5 + w.buka} ${-w.lebar} 0Z`}
              fill={w.buka > 6 ? INK : "none"}
              stroke="none"
            />
            {w.buka > 6 ? (
              <ellipse cy={w.lengkung * 0.5 + w.buka * 0.72} rx={w.lebar * 0.5} ry={w.buka * 0.14} fill="#F4664F" />
            ) : (
              <path d={`M${-w.lebar} 0Q0 ${w.lengkung} ${w.lebar} 0`} stroke={INK} strokeWidth={7.5} strokeLinecap="round" fill="none" />
            )}
          </g>
        </g>
        <Lengan sisi={-1} tangan={p.kiri} />
        <Lengan sisi={1} tangan={p.kanan} />
      </g>
    </svg>
  );
};
