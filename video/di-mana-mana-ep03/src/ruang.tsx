import React from "react";

/**
 * Mesin 3D ringan: semua titik dunia dihitung rumus lalu digambar dalam SATU SVG.
 * Tidak ada lapisan CSS-3D, jadi peramban tidak bisa membuang benda di tengah render, dan urutan gambar = urutan tulis.
 * y negatif = atas, lantai y=0, z positif = mendekati kamera.
 * Kamera: (x,y,z) titik yang dilihat · s zoom di titik itu · t derajat dari atas (+) / dari bawah (-) · ry memutar · rz miring · fok lensa (kecil = lebar).
 */
export type Kam = { x: number; y: number; z: number; s: number; t: number; ry: number; rz: number; fok: number };
export type P3 = [number, number, number];
export const KAM0: Kam = { x: 0, y: -330, z: 0, s: 1, t: 6, ry: 0, rz: 0, fok: 1700 };
const rad = (d: number) => (d * Math.PI) / 180;
const DEKAT = 90;
type C3 = [number, number, number]; // x layar, y layar (sebelum perspektif), kedalaman dari mata

export const buatRuang = (k: Kam) => {
  const [cy, sy, cx, sx, cz, sz] = [k.ry, -k.t, k.rz].flatMap((d) => [Math.cos(rad(d)), Math.sin(rad(d))]);
  const mata = k.fok / k.s;
  const cam = ([X, Y, Z]: P3): C3 => {
    const [x, y, z] = [X - k.x, Y - k.y, Z - k.z];
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    return [x1, y * cx - z1 * sx, mata - (y * sx + z1 * cx)];
  };
  const layar = ([x, y, d]: C3): [number, number] => {
    const q = k.fok / d;
    return [540 + (x * cz - y * sz) * q, 960 + (x * sz + y * cz) * q];
  };
  const potong = (a: C3, b: C3): C3 => {
    const q = (DEKAT - a[2]) / (b[2] - a[2]);
    return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, DEKAT];
  };
  const r1 = (n: number) => Math.round(n * 10) / 10;
  return {
    k,
    /** titik → [x, y, skala]; null = di belakang mata */
    p: (t: P3): [number, number, number] | null => {
      const c = cam(t);
      return c[2] < DEKAT ? null : [...layar(c), k.fok / c[2]];
    },
    /** bidang banyak titik → path, dipotong di depan mata */
    d: (ts: P3[]): string => {
      const c = ts.map(cam);
      const o: C3[] = [];
      c.forEach((a, i) => {
        const b = c[(i + 1) % c.length];
        if (a[2] >= DEKAT) o.push(a);
        if (a[2] >= DEKAT !== b[2] >= DEKAT) o.push(potong(a, b));
      });
      return o.length < 3 ? "" : `M${o.map((q) => layar(q).map(r1).join(" ")).join("L")}Z`;
    },
    garis: (a: P3, b: P3): string => {
      let [p, q] = [cam(a), cam(b)];
      if (p[2] < DEKAT && q[2] < DEKAT) return "";
      if (p[2] < DEKAT) p = potong(p, q);
      else if (q[2] < DEKAT) q = potong(q, p);
      return `M${layar(p).map(r1).join(" ")}L${layar(q).map(r1).join(" ")}`;
    },
    /** + = sisi ini menghadap kamera */
    hadap: (a: P3, b: P3, c: P3) => {
      const [p, q, s] = [a, b, c].map((t) => { const u = cam(t); return u[2] < DEKAT ? null : layar(u); });
      if (!p || !q || !s) return 1;
      return (q[0] - p[0]) * (s[1] - p[1]) - (q[1] - p[1]) * (s[0] - p[0]);
    },
  };
};
export type Ruang = ReturnType<typeof buatRuang>;
const Ctx = React.createContext<Ruang | null>(null);
export const useRuang = () => React.useContext(Ctx)!;
export const Dunia3: React.FC<{ r: Ruang; children: React.ReactNode }> = ({ r, children }) => <Ctx.Provider value={r}>{children}</Ctx.Provider>;

export const Poli: React.FC<{ t: P3[]; isi: string; op?: number; tepi?: string; tebal?: number }> = ({ t, isi, op, tepi, tebal }) => {
  const d = useRuang().d(t);
  return d ? <path d={d} fill={isi} opacity={op} stroke={tepi ?? isi} strokeWidth={tebal ?? 0.8} strokeLinejoin="round" /> : null;
};
/** garis dunia; tebal mengikuti jarak bila `skala` */
export const Garis: React.FC<{ a: P3; b: P3; warna: string; tebal: number; op?: number }> = ({ a, b, warna, tebal, op }) => {
  const r = useRuang();
  const d = r.garis(a, b);
  const p = r.p([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]) ?? r.p(a) ?? r.p(b);
  return d ? <path d={d} stroke={warna} strokeWidth={tebal * (p?.[2] ?? 1)} strokeLinecap="round" fill="none" opacity={op} /> : null;
};

type Q = (u: number, v: number) => P3;
/** Balok; (x,y,z) = tengah alas. `Muka` menggambar di sisi depan: u 0..w dari kiri, v 0..h dari ATAS. */
export const Kotak: React.FC<{ x: number; y?: number; z: number; w: number; h: number; d: number; depan: string; atas: string; sisi: string; Muka?: (q: Q) => React.ReactNode }> = ({ x, y = 0, z, w, h, d, depan, atas, sisi, Muka }) => {
  const r = useRuang();
  const [x0, x1, y0, y1, z0, z1] = [x - w / 2, x + w / 2, y - h, y, z - d / 2, z + d / 2];
  const kiri: P3[] = [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]];
  const kanan: P3[] = [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]];
  const top: P3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]];
  const muka: P3[] = [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  const lihat = (p: P3[]) => r.hadap(p[0], p[1], p[2]) > 0;
  const depanTampak = lihat(muka);
  return (
    <>
      {lihat(kiri) ? <Poli t={kiri} isi={sisi} /> : null}
      {lihat(kanan) ? <Poli t={kanan} isi={sisi} /> : null}
      {lihat(top) ? <Poli t={top} isi={atas} /> : null}
      {depanTampak ? <Poli t={muka} isi={depan} /> : null}
      {depanTampak && Muka ? Muka((u, v) => [x0 + u, y0 + v, z1]) : null}
    </>
  );
};
/** persegi panjang di sisi depan sebuah Kotak */
export const petak = (q: Q, u: number, v: number, w: number, h: number): P3[] => [q(u, v), q(u + w, v), q(u + w, v + h), q(u, v + h)];

/** gambar 2D yang menempel di bidang dunia: titik o, sumbu mendatar u, sumbu tegak v (per satuan) */
export const Tempel: React.FC<{ o: P3; u?: P3; v?: P3; op?: number; children: React.ReactNode }> = ({ o, u = [1, 0, 0], v = [0, 1, 0], op, children }) => {
  const r = useRuang();
  const n = 60;
  const [O, U, V] = [o, [o[0] + u[0] * n, o[1] + u[1] * n, o[2] + u[2] * n] as P3, [o[0] + v[0] * n, o[1] + v[1] * n, o[2] + v[2] * n] as P3].map((t) => r.p(t));
  if (!O || !U || !V || O[2] > 9) return null;
  return <g opacity={op} transform={`matrix(${(U[0] - O[0]) / n} ${(U[1] - O[1]) / n} ${(V[0] - O[0]) / n} ${(V[1] - O[1]) / n} ${O[0]} ${O[1]})`}>{children}</g>;
};
/** benda kertas berdiri yang menoleh ke kamera; (x,y,z) = titik kaki */
export const Berdiri: React.FC<{ x: number; y?: number; z: number; skala?: number; hadap?: number; putar?: number; op?: number; children: React.ReactNode }> = ({ x, y = 0, z, skala = 1, hadap = 0.8, putar = 0, op, children }) => {
  const { k } = useRuang();
  const t = rad(-k.ry * hadap);
  // miring sedikit ke belakang mengikuti kamera dari atas supaya tokoh tidak gepeng
  const b = rad(k.t * 0.55);
  const r = rad(k.ry);
  return (
    <Tempel o={[x, y, z]} u={[Math.cos(t), 0, -Math.sin(t)]} v={[-Math.sin(r) * Math.sin(b) * -1, Math.cos(b), Math.cos(r) * Math.sin(b)]} op={op}>
      <g transform={`scale(${skala}) rotate(${putar})`}>{children}</g>
    </Tempel>
  );
};
export const Bayang: React.FC<{ x: number; z: number; w: number; op?: number; tinggi?: number }> = ({ x, z, w, op = 0.3, tinggi = 0 }) => {
  const q = 1 / (1 + tinggi / 400);
  return (
    <Tempel o={[x, -1, z]} v={[0, 0, 1]}>
      <ellipse rx={(w / 2) * q} ry={w * 0.2 * q} fill="#2B1836" opacity={op * q} />
      <ellipse rx={(w / 3) * q} ry={w * 0.13 * q} fill="#2B1836" opacity={op * q * 0.7} />
    </Tempel>
  );
};
