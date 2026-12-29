import React from "react";

/**
 * Rig manusia kertas. Titik (0,0) = telapak kaki, y negatif = atas.
 * Semua gerak dihitung dari nomor frame; bentuk tiap tokoh ada di tokoh.tsx.
 */
export const INK = "#2B2438";
type Titik = [number, number];

export type Wajah = {
  mata: number; // besar mata
  tawa: number; // 1 = mata melengkung
  kelopak: number; // 0 terbuka .. 1 setengah menutup
  alisY: number; // + = naik
  miring: number; // + = cemas, - = tegas
  angkat: number; // alis kanan terangkat
  lebar: number;
  lengkung: number; // + = senyum
  buka: number;
  serong: number; // senyum miring
  kantung: number;
  keringat: number;
};
export type Mood = "senang" | "gembira" | "kaget" | "ide" | "hitung" | "curiga" | "cemas" | "lelah" | "datar" | "licik";
const N: Wajah = { mata: 1, tawa: 0, kelopak: 0, alisY: 0, miring: 0, angkat: 0, lebar: 19, lengkung: 20, buka: 0, serong: 0, kantung: 0, keringat: 0 };
export const MOOD: Record<Mood, Wajah> = {
  senang: { ...N, alisY: 3 },
  gembira: { ...N, tawa: 1, alisY: 8, lebar: 25, lengkung: 6, buka: 38 },
  kaget: { ...N, mata: 1.24, alisY: 17, miring: 4, lebar: 12, lengkung: -14, buka: 44 },
  ide: { ...N, mata: 1.15, alisY: 13, angkat: 0.6, lebar: 23, lengkung: 8, buka: 28 },
  hitung: { ...N, mata: 0.96, alisY: -1, miring: -4, angkat: 1, lebar: 12, lengkung: -7, serong: 4 },
  curiga: { ...N, kelopak: 0.75, alisY: -4, miring: -6, angkat: 0.8, lebar: 14, lengkung: -8 },
  cemas: { ...N, mata: 1.08, alisY: 7, miring: 8, lebar: 18, lengkung: -16, keringat: 1 },
  lelah: { ...N, kelopak: 0.9, alisY: 0, miring: 7, lebar: 14, lengkung: -7, kantung: 1, keringat: 1 },
  datar: { ...N, kelopak: 0.7, alisY: -2, lebar: 15, lengkung: 0 },
  licik: { ...N, kelopak: 0.65, alisY: 1, miring: -5, angkat: 0.9, lebar: 22, lengkung: 15, serong: 9 },
};
export const campur = (a: Wajah, b: Wajah, p: number): Wajah =>
  Object.fromEntries(Object.keys(a).map((k) => [k, a[k as keyof Wajah] + (b[k as keyof Wajah] - a[k as keyof Wajah]) * p])) as Wajah;
export const muka = (f: number, daftar: [number, Mood][], lama = 6): Wajah => {
  let i = 0;
  while (i < daftar.length - 1 && f >= daftar[i + 1][0]) i++;
  const p = Math.min(1, Math.max(0, (f - daftar[i][0]) / lama));
  return campur(MOOD[daftar[Math.max(0, i - 1)][1]], MOOD[daftar[i][1]], i ? p : 1);
};

export type Tangan = { x: number; y: number; arah?: number; putar?: number; bentuk?: "rileks" | "genggam" | "tunjuk" | "buka"; benda?: React.ReactNode; bendaDepan?: boolean; belakang?: boolean };
export type Pose = {
  wajah: Wajah;
  /** posisi telapak tangan relatif ke tengah garis bahu */
  kiri?: Tangan;
  kanan?: Tangan;
  lihat?: number;
  lihatY?: number;
  tengok?: number; // derajat kepala
  condong?: number; // derajat badan
  naik?: number; // pinggul naik (+) / turun (-)
  lompat?: number; // tinggi lompatan seluruh badan
  langkah?: number; // fase jalan (radian)
  goyang?: number; // ayunan rambut, tali, handuk
  gepeng?: number;
};
export type Bagian = React.FC<{ goyang: number; lihat: number }>;
export type Bentuk = {
  nama: string;
  kulit: string;
  teduh: string;
  baju: string;
  bajuT: string;
  bajuK: string; // sisi terang
  celana: string;
  celanaT: string;
  alas: string;
  bahu: number;
  pinggul: number;
  torso: number;
  kaki: number;
  perut: number;
  rx: number;
  ry: number;
  rahang?: number;
  tebal?: number; // tebal lengan
  lengan: "pendek" | "panjang" | "buntung";
  bawah: "celana" | "pendek" | "sarung" | "rok";
  sandal?: boolean;
  alis: string;
  tebalAlis: number;
  rona?: number;
  Belakang?: Bagian;
  Depan?: Bagian; // rambut dan topi
  Muka?: Bagian; // kumis, kacamata: ikut bergeser bersama wajah
  Baju?: Bagian; // celemek, handuk, kantong
  Bawahan?: Bagian;
  Leher?: Bagian; // di atas badan, di bawah kepala
};

const sendi = (a: Titik, t: Titik, l1: number, l2: number, arah: number): [Titik, Titik] => {
  const dx = t[0] - a[0];
  const dy = t[1] - a[1];
  const d0 = Math.hypot(dx, dy) || 1;
  const d = Math.min(l1 + l2 - 0.5, Math.max(Math.abs(l1 - l2) + 4, d0));
  const ux = dx / d0;
  const uy = dy / d0;
  const p = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - p * p)) * arah;
  return [
    [a[0] + ux * p - uy * h, a[1] + uy * p + ux * h],
    [a[0] + ux * d, a[1] + uy * d],
  ];
};

const Lengan: React.FC<{ b: Bentuk; sisi: 1 | -1; t: Tangan }> = ({ b, sisi, t }) => {
  const tebal = b.tebal ?? 32;
  const l = b.torso * 0.44 + 12;
  const A: Titik = [sisi * (b.bahu - 6), -b.torso + 24];
  const T0: Titik = [t.x, t.y - b.torso];
  // siku jatuh ke luar-bawah (seperti gravitasi) kecuali `arah` diatur
  const pilih = [1, -1].map((q) => sendi(A, T0, l, l - 4, q));
  const nilai = (q: [Titik, Titik]) => q[0][0] * sisi * 0.8 + q[0][1];
  const [S, H] = t.arah ? sendi(A, T0, l, l - 4, t.arah) : nilai(pilih[0]) > nilai(pilih[1]) ? pilih[0] : pilih[1];
  // siku dibulatkan supaya tidak seperti pipa
  const m1: Titik = [A[0] + (S[0] - A[0]) * 0.6, A[1] + (S[1] - A[1]) * 0.6];
  const m2: Titik = [S[0] + (H[0] - S[0]) * 0.4, S[1] + (H[1] - S[1]) * 0.4];
  const d = `M${A[0]} ${A[1]}L${m1[0]} ${m1[1]}Q${S[0]} ${S[1]} ${m2[0]} ${m2[1]}L${H[0]} ${H[1]}`;
  const lipat = `M${A[0]} ${A[1]}L${A[0] + (S[0] - A[0]) * 0.72} ${A[1] + (S[1] - A[1]) * 0.72}`;
  const r = t.putar ?? (Math.atan2(H[1] - S[1], H[0] - S[0]) * 180) / Math.PI;
  const pj = b.lengan === "panjang";
  const ux = (H[0] - S[0]) / l;
  const uy = (H[1] - S[1]) / l;
  const manset = `M${S[0] + ux * l * 0.62} ${S[1] + uy * l * 0.62}L${S[0] + ux * l * 0.8} ${S[1] + uy * l * 0.8}`;
  const cermin = sisi < 0 ? -1 : 1;
  const benda = t.benda ? <g>{t.benda}</g> : null;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={pj ? b.bajuT : b.teduh} strokeWidth={tebal + 1} transform="translate(2.5 3)" />
      <path d={d} stroke={pj ? b.baju : b.kulit} strokeWidth={tebal - 2} />
      <path d={d} stroke="#fff" opacity={0.16} strokeWidth={tebal * 0.24} transform="translate(-6 -5)" />
      {b.lengan === "pendek" ? (
        <>
          <path d={lipat} stroke={b.bajuT} strokeWidth={tebal + 15} strokeLinecap="butt" transform="translate(2 3)" />
          <path d={lipat} stroke={b.baju} strokeWidth={tebal + 12} strokeLinecap="butt" />
          <circle cx={A[0]} cy={A[1]} r={(tebal + 12) / 2} fill={b.baju} />
        </>
      ) : null}
      {pj ? <path d={manset} stroke={b.bajuT} strokeWidth={tebal + 5} strokeLinecap="butt" /> : null}
      <g transform={`translate(${H[0]} ${H[1]}) rotate(${r})`} stroke="none">
        {t.bendaDepan ? null : benda}
        {t.bentuk === "tunjuk" ? (
          <g>
            <path d="M8 -6L38 -8" stroke={b.kulit} strokeWidth={12} />
            <circle cx={5} r={19} fill={b.kulit} />
            <path d="M12 3h11M11 11h9" stroke={b.teduh} strokeWidth={3.5} />
          </g>
        ) : t.bentuk === "genggam" ? (
          <g>
            <circle cx={5} r={20} fill={b.kulit} />
            <path d="M17 -9q8 1 7 5M19 -1q7 2 5 6M17 7q6 2 3 6" stroke={b.teduh} strokeWidth={3} />
            <path d={`M-2 ${-14 * cermin}q10 ${-7 * cermin} 17 ${3 * cermin}`} stroke={b.kulit} strokeWidth={11} />
          </g>
        ) : t.bentuk === "buka" ? (
          <g>
            <path d="M12 -8L31 -15M15 -2L36 -3M14 5L33 9" stroke={b.kulit} strokeWidth={10.5} />
            <path d={`M2 ${-10 * cermin}L10 ${-27 * cermin}`} stroke={b.kulit} strokeWidth={10.5} />
            <ellipse cx={6} rx={20} ry={17} fill={b.kulit} />
          </g>
        ) : (
          <g>
            <ellipse cx={9} rx={21} ry={17} fill={b.kulit} />
            <path d={`M2 ${-11 * cermin}q12 ${-10 * cermin} 17 ${-1 * cermin}`} stroke={b.kulit} strokeWidth={10} />
            <path d="M20 -4h7M19 4h7" stroke={b.teduh} strokeWidth={2.6} opacity={0.8} />
          </g>
        )}
        {t.bendaDepan ? benda : null}
      </g>
    </g>
  );
};

const Mulut: React.FC<{ w: Wajah }> = ({ w }) => {
  const L = w.lebar;
  const a = -w.serong * 0.4;
  const c = -w.serong;
  if (w.buka > 7) {
    const g = w.lengkung * 0.5;
    return (
      <g>
        <path d={`M${-L} 0Q0 ${w.lengkung} ${L} 0Q${L * 0.92} ${g + w.buka} 0 ${g + w.buka}Q${-L * 0.92} ${g + w.buka} ${-L} 0Z`} fill="#5B2036" />
        <path d={`M${-L * 0.72} ${w.lengkung * 0.42}Q0 ${w.lengkung * 0.95} ${L * 0.72} ${w.lengkung * 0.42}L${L * 0.6} ${w.lengkung * 0.5 + 6}Q0 ${w.lengkung + 6} ${-L * 0.6} ${w.lengkung * 0.5 + 6}Z`} fill="#fff" />
        <ellipse cy={g + w.buka * 0.76} rx={L * 0.5} ry={w.buka * 0.15} fill="#EE7A7F" />
      </g>
    );
  }
  return (
    <g fill="none" strokeLinecap="round" stroke="#7E3242" strokeWidth={5.5}>
      <path d={`M${-L} ${a * 0.2}Q${w.serong * 0.6} ${w.lengkung} ${L} ${c}`} />
      {w.serong > 6 ? <path d={`M${L - 2} ${c - 7}q8 4 4 12`} strokeWidth={4} /> : null}
    </g>
  );
};

const kedip = (f: number, geser: number) => {
  const p = (f + geser) % 83;
  return p < 6 ? Math.abs(p - 3) / 3 : 1;
};

export const Orang: React.FC<{ b: Bentuk; f: number; p: Pose; geser?: number; tebalKertas?: number }> = ({ b, f, p, geser = 0, tebalKertas = 7 }) => {
  const { wajah: w, lihat = 0, lihatY = 0, tengok = 0, condong = 0, lompat = 0, langkah, goyang = 0, gepeng = 0 } = p;
  const napas = Math.sin((f + geser) * 0.1);
  const jalan = langkah !== undefined;
  const naik = (p.naik ?? 0) + (jalan ? Math.abs(Math.sin(langkah)) * 7 : 0);
  const k = kedip(f, geser);
  const ayun = jalan ? Math.sin(langkah) : 0;
  const rok = b.bawah === "sarung" || b.bawah === "rok";
  const T = b.torso;
  const B = b.bahu;
  const P = b.pinggul;
  const pr = b.perut;
  const rg = b.rahang ?? 0;

  const kiri: Tangan = p.kiri ?? { x: -(B + 20) + ayun * 6, y: T * 0.86 - Math.abs(ayun) * 6, putar: 90 + ayun * 14 };
  const kanan: Tangan = p.kanan ?? { x: B + 20 + ayun * 6, y: T * 0.86 - Math.abs(ayun) * 6, putar: 90 + ayun * 14 };

  const kakiDi = (s: 1 | -1) => {
    const fase = jalan ? langkah + (s > 0 ? Math.PI : 0) : 0;
    const gx = jalan ? Math.sin(fase) * 24 : 0;
    const gy = jalan ? -Math.max(0, Math.cos(fase)) * 17 : 0;
    const t: Titik = [s * (P * 0.52) + gx, -16 + gy];
    const a: Titik = [s * (P * 0.5), -b.kaki - naik];
    const [L, F] = sendi(a, t, (b.kaki - 13) * 0.5, (b.kaki - 13) * 0.5, -s);
    const paha = Math.min(P * 0.98, 50);
    const d = `M${a[0]} ${a[1]}Q${L[0]} ${L[1]} ${F[0]} ${F[1]}`;
    const pendek = b.bawah === "pendek";
    return (
      <g key={s} fill="none" strokeLinecap="butt" strokeLinejoin="round">
        {rok || pendek ? <path d={d} stroke={b.kulit} strokeWidth={26} /> : null}
        {rok ? null : pendek ? (
          <path d={`M${a[0]} ${a[1]}L${a[0] + (F[0] - a[0]) * 0.55} ${a[1] + (F[1] - a[1]) * 0.55}`} stroke={b.celana} strokeWidth={paha + 4} />
        ) : (
          <>
            <path d={d} stroke={b.celana} strokeWidth={paha} />
            <path d={d} stroke={b.celanaT} strokeWidth={paha * 0.26} transform={`translate(${paha * 0.36} 0)`} opacity={0.75} />
          </>
        )}
        <g transform={`translate(${F[0]} ${F[1]}) rotate(${jalan ? Math.sin(fase) * 9 : 0})`}>
          {b.sandal ? (
            <>
              <path d={`M${-19 + s * 3} 14q-1 -22 19 -22t19 22z`} fill={b.kulit} />
              <path d={`M${-13 + s * 3} 3Q${s * 3} -14 ${13 + s * 3} 3`} stroke={b.alas} strokeWidth={8} strokeLinecap="round" />
              <rect x={-24 + s * 3} y={10} width={48} height={8} rx={4} fill={b.alas} />
            </>
          ) : (
            <>
              <path d={`M${-24 + s * 4} 13q-2 -30 24 -30t24 30z`} fill={b.alas} />
              <rect x={-26 + s * 4} y={9} width={52} height={8} rx={4} fill="#FFF6E9" />
            </>
          )}
        </g>
      </g>
    );
  };

  const badan = `M${-B + 12} ${-T}Q${-B - 5} ${-T + 2} ${-B - 5} ${-T + 34}C${-B - 4 - pr * 0.5} ${-T * 0.55} ${-P - pr} ${-T * 0.36} ${-P - pr * 0.45} 6Q0 14 ${P + pr * 0.45} 6C${P + pr} ${-T * 0.36} ${B + 4 + pr * 0.5} ${-T * 0.55} ${B + 5} ${-T + 34}Q${B + 5} ${-T + 2} ${B - 12} ${-T}Q0 ${-T - 9} ${-B + 12} ${-T}Z`;
  const kepalaY = -T - b.ry * 0.86;
  const { rx, ry } = b;
  const kepala = `M0 ${-ry}C${rx * 0.62} ${-ry} ${rx} ${-ry * 0.6} ${rx} ${-ry * 0.02}C${rx + rg} ${ry * 0.62} ${rx * 0.5 + rg} ${ry} 0 ${ry}C${-rx * 0.5 - rg} ${ry} ${-rx - rg} ${ry * 0.62} ${-rx} ${-ry * 0.02}C${-rx} ${-ry * 0.6} ${-rx * 0.62} ${-ry} 0 ${-ry}Z`;
  const fx = lihat * 15;
  const uid = b.nama.replace(/\W/g, "");
  const tangan = (t: Tangan, s: 1 | -1) => <Lengan b={b} sisi={s} t={{ ...t, y: t.y - napas * 1.2 }} />;

  return (
    <svg
      width={1000}
      height={1150}
      viewBox="-500 -950 1000 1150"
      style={{ position: "absolute", left: -500, top: -950, overflow: "visible", filter: tebalKertas ? `drop-shadow(${tebalKertas * (0.75 + lihat * 0.25)}px ${tebalKertas * 0.35}px 0 rgba(74,38,52,.55))` : undefined }}
    >
      <defs>
        <linearGradient id={`b${uid}`} x1="0" x2="1" y1="0" y2="0.25">
          <stop offset="0" stopColor={b.bajuK} />
          <stop offset=".5" stopColor={b.baju} />
          <stop offset="1" stopColor={b.bajuT} />
        </linearGradient>
        <radialGradient id={`k${uid}`} cx=".4" cy=".36" r=".8">
          <stop offset=".5" stopColor={b.kulit} />
          <stop offset="1" stopColor={b.teduh} />
        </radialGradient>
        <clipPath id={`c${uid}`}>
          <path d={badan} />
        </clipPath>
      </defs>
      <g transform={`translate(0 ${-lompat}) scale(${1 + gepeng * 0.7} ${1 - gepeng})`}>
        {kakiDi(-1)}
        {kakiDi(1)}
        <g transform={`translate(0 ${-b.kaki - naik}) rotate(${condong})`}>
          {rok ? (
            <g>
              <path d={`M${-P - 4} -14Q0 -6 ${P + 4} -14L${P + (b.bawah === "rok" ? 26 : 10) + ayun * 8} ${b.kaki - 30}Q0 ${b.kaki - 14} ${-P - (b.bawah === "rok" ? 26 : 10) + ayun * 8} ${b.kaki - 30}Z`} fill={b.celana} />
              <path d={`M${P * 0.5} -8L${P + 4} -14L${P + (b.bawah === "rok" ? 26 : 10) + ayun * 8} ${b.kaki - 30}L${P * 0.62 + ayun * 8} ${b.kaki - 22}Z`} fill={b.celanaT} opacity={0.6} />
            </g>
          ) : null}
          {b.Bawahan ? <b.Bawahan goyang={goyang} lihat={lihat} /> : null}
          {kiri.belakang ? tangan(kiri, -1) : null}
          {kanan.belakang ? tangan(kanan, 1) : null}
          {b.Belakang ? (
            <g transform={`translate(0 ${kepalaY})`}>
              <b.Belakang goyang={goyang} lihat={lihat} />
            </g>
          ) : null}
          <g transform={`translate(0 ${-napas * 0.8})`}>
            <path d={badan} fill={`url(#b${uid})`} />
            <g clipPath={`url(#c${uid})`}>
              {b.Baju ? <b.Baju goyang={goyang} lihat={lihat} /> : null}
              <ellipse cy={-T + 6} rx={B * 0.86} ry={22} fill={INK} opacity={0.14} />
            </g>
          </g>
          {/* leher */}
          <path d={`M-20 ${-T - 26}h40v34q-20 17 -40 0z`} fill={b.teduh} />
          {b.Leher ? <b.Leher goyang={goyang} lihat={lihat} /> : null}
          <g transform={`rotate(${tengok} 0 ${-T}) translate(${lihat * 5} ${kepalaY - napas * 1.4})`}>
            {[-1, 1].map((s) => (
              <g key={s} transform={`translate(${s * (rx - 1) - lihat * 7} 12)`}>
                <ellipse rx={14} ry={18} fill={b.kulit} />
                <path d={`M${s * 4} -8q${s * 6} 8 0 15`} stroke={b.teduh} strokeWidth={4} fill="none" strokeLinecap="round" />
              </g>
            ))}
            <path d={kepala} fill={`url(#k${uid})`} />
            {/* wajah bergeser sesuai arah pandang */}
            <g transform={`translate(${fx} ${lihatY * 9})`}>
              {[-1, 1].map((s) => {
                const jauh = 1 - Math.max(0, s * lihat) * 0.15;
                const terbuka = k * (1 - w.kelopak * 0.3);
                return (
                  <g key={s} transform={`translate(${s * 35 - s * Math.abs(lihat) * 3} 8) scale(${jauh} 1)`}>
                    <ellipse cx={s * 17} cy={26} rx={15} ry={9} fill="#EE5D55" opacity={b.rona ?? 0.3} />
                    {w.kantung > 0.05 ? <path d="M-13 17Q0 26 13 17" stroke={b.teduh} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={w.kantung} /> : null}
                    {w.tawa > 0.5 ? (
                      <path d="M-13 5Q0 -15 13 5" stroke={INK} strokeWidth={6.5} strokeLinecap="round" fill="none" />
                    ) : (
                      <>
                        <ellipse rx={10.5 * w.mata} ry={Math.max(2.2, 14 * w.mata * terbuka)} fill={INK} />
                        {k > 0.6 ? (
                          <>
                            <circle cx={3.4 + lihat * 2.4} cy={-5 * w.mata + lihatY * 2 + w.kelopak * 2.5} r={4.2 * w.mata} fill="#fff" />
                            <circle cx={-3.4} cy={5.5} r={1.9} fill="#fff" opacity={0.7} />
                          </>
                        ) : null}
                        {w.kelopak > 0.3 ? <path d="M-15 -8.5H15" stroke={INK} strokeWidth={5.5} strokeLinecap="round" /> : null}
                      </>
                    )}
                    <path
                      d={`M-15 ${-27 - w.alisY - s * w.miring}Q0 ${-34 - w.alisY} 15 ${-27 - w.alisY + s * w.miring}`}
                      stroke={b.alis}
                      strokeWidth={b.tebalAlis}
                      strokeLinecap="round"
                      fill="none"
                      transform={s > 0 ? `translate(0 ${-9 * w.angkat})` : undefined}
                    />
                  </g>
                );
              })}
              <path d={`M${-6 + lihat * 5} 25q${7 + lihat * 3} 8 13 -1`} stroke={b.teduh} strokeWidth={5.5} strokeLinecap="round" fill="none" />
              <g transform="translate(0 47)">
                <Mulut w={w} />
              </g>
              {b.Muka ? <b.Muka goyang={goyang} lihat={lihat} /> : null}
            </g>
            {b.Depan ? <b.Depan goyang={goyang} lihat={lihat} /> : null}
            {w.keringat > 0.05 ? (
              <path d="M0 -13Q11 4 0 9Q-11 4 0 -13Z" fill="#9BDCF5" stroke="#5FB6DA" strokeWidth={2} opacity={w.keringat} transform={`translate(${rx - 17} ${-26 + ((f + geser) % 44) * 0.55})`} />
            ) : null}
          </g>
          {kiri.belakang ? null : tangan(kiri, -1)}
          {kanan.belakang ? null : tangan(kanan, 1)}
        </g>
      </g>
    </svg>
  );
};
