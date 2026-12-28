import React from "react";
import { AbsoluteFill } from "remotion";

export type Kamera = { x: number; y: number; z: number; rx: number; ry: number; rz?: number; jarak: number };
export const PERSPEKTIF = 1700;
const p3: React.CSSProperties = { transformStyle: "preserve-3d" };

/** Panggung 3D: kamera mengorbit titik (x,y,z). y negatif = atas, lantai y=0. */
export const Panggung: React.FC<{ kam: Kamera; blur?: number; tengahY?: number; children: React.ReactNode }> = ({
  kam,
  blur = 0,
  tengahY = 960,
  children,
}) => (
  <AbsoluteFill style={{ filter: blur > 0.4 ? `blur(${blur}px)` : undefined }}>
    <AbsoluteFill style={{ perspective: PERSPEKTIF, perspectiveOrigin: `540px ${tengahY}px`, overflow: "hidden" }}>
      <div
        style={{
          ...p3,
          position: "absolute",
          left: 540,
          top: tengahY,
          transform: `translateZ(${-kam.jarak}px) rotateZ(${kam.rz ?? 0}deg) rotateX(${kam.rx}deg) rotateY(${kam.ry}deg) translate3d(${-kam.x}px, ${-kam.y}px, ${-kam.z}px)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

/**
 * Lapis = panggung kedua dengan kamera yang sama, ditumpuk di atas lapis sebelumnya.
 * Chrome tidak selalu mengurutkan bidang 3D besar dengan benar, jadi urutan depan-belakang
 * antar benda besar diatur dengan urutan lapis, bukan oleh peramban.
 */
export const Lapis: React.FC<{ kam: Kamera; tengahY?: number; children: React.ReactNode }> = (p) => <Panggung {...p} />;

/** Bidang datar w×h yang berpusat di (x,y,z). */
export const Bidang: React.FC<{
  w: number;
  h: number;
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ w, h, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, style, children }) => (
  <div
    style={{
      position: "absolute",
      width: w,
      height: h,
      left: -w / 2,
      top: -h / 2,
      transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Balok: (x,y,z) = tengah sisi BAWAH. */
export const Balok: React.FC<{
  w: number;
  h: number;
  d: number;
  x?: number;
  y?: number;
  z?: number;
  depan: string;
  atas: string;
  samping: string;
  r?: number;
  children?: React.ReactNode;
}> = ({ w, h, d, x = 0, y = 0, z = 0, depan, atas, samping, r = 0, children }) => (
  <>
    <Bidang w={d} h={h} x={x - w / 2} y={y - h / 2} z={z} ry={-90} style={{ background: samping }} />
    <Bidang w={d} h={h} x={x + w / 2} y={y - h / 2} z={z} ry={90} style={{ background: samping }} />
    <Bidang w={w} h={d} x={x} y={y - h} z={z} rx={90} style={{ background: atas }} />
    <Bidang w={w} h={h} x={x} y={y - h / 2} z={z + d / 2} style={{ background: depan, borderRadius: `0 0 ${r}px ${r}px` }}>
      {children}
    </Bidang>
  </>
);

/* ---------- benda kertas: diproyeksikan dengan rumus, digambar datar ----------
 * Setiap elemen CSS-3D menjadi lapisan gambar sendiri. Dengan belasan tokoh besar, Chrome
 * kehabisan jatah petak dan membuang sebagian tokoh (separuh badan hilang di tengah video).
 * Karena itu tokoh & bayangan dihitung posisinya di sini lalu digambar 2D: tidak bisa hilang. */
type P3 = [number, number, number];
const Sorot = React.createContext<{ kam: Kamera; tengahY: number } | null>(null);
const rad = (d: number) => (d * Math.PI) / 180;

/** Titik dunia → layar. Rumusnya sama dengan transform di `Panggung`. null = di belakang kamera. */
export const proyeksi = (kam: Kamera, tengahY: number, [X, Y, Z]: P3): [number, number] | null => {
  const [x, y, z] = [X - kam.x, Y - kam.y, Z - kam.z];
  const [cy, sy, cx, sx, cz, sz] = [kam.ry, kam.rx, kam.rz ?? 0].flatMap((d) => [Math.cos(rad(d)), Math.sin(rad(d))]);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx - kam.jarak;
  if (z2 > PERSPEKTIF - 60) return null;
  const s = PERSPEKTIF / (PERSPEKTIF - z2);
  return [540 + (x1 * cz - y2 * sz) * s, tengahY + (x1 * sz + y2 * cz) * s];
};

/** Lapis datar untuk Berdiri & Bayangan; urutan penulisan = urutan depan-belakang. */
export const LapisDatar: React.FC<{ kam: Kamera; tengahY: number; children: React.ReactNode }> = ({ kam, tengahY, children }) => (
  <Sorot.Provider value={{ kam, tengahY }}>
    <AbsoluteFill style={{ overflow: "hidden" }}>{children}</AbsoluteFill>
  </Sorot.Provider>
);

/** Titik asal + dua sumbu benda → matrix() CSS. `u`,`v` = ujung sumbu, `lu`,`lv` = panjangnya. */
const matriks = (kam: Kamera, tengahY: number, o: P3, u: P3, lu: number, v: P3, lv: number) => {
  const [O, U, V] = [o, u, v].map((q) => proyeksi(kam, tengahY, q));
  if (!O || !U || !V) return null;
  return `matrix(${(U[0] - O[0]) / lu},${(U[1] - O[1]) / lu},${(V[0] - O[0]) / lv},${(V[1] - O[1]) / lv},${O[0]},${O[1]})`;
};

/** Benda kertas berdiri yang sedikit menoleh ke kamera. (x,y,z) = titik kaki. Hanya di dalam LapisDatar. */
export const Berdiri: React.FC<{ x: number; y: number; z: number; skala?: number; hadap?: number; children: React.ReactNode }> = ({
  x,
  y,
  z,
  skala = 1,
  hadap = 0.75,
  children,
}) => {
  const { kam, tengahY } = React.useContext(Sorot)!;
  const t = rad(-kam.ry * hadap);
  const m = matriks(kam, tengahY, [x, y, z], [x + 100 * Math.cos(t), y, z - 100 * Math.sin(t)], 100 / skala, [x, y - 300, z], -300 / skala);
  return m ? <div style={{ position: "absolute", left: 0, top: 0, transform: m, transformOrigin: "0 0" }}>{children}</div> : null;
};

export const Bayangan: React.FC<{ x: number; y: number; z: number; w: number; tinggi?: number; warna?: string }> = ({
  x,
  y,
  z,
  w,
  tinggi = 0,
  warna = "60,30,40",
}) => {
  const { kam, tengahY } = React.useContext(Sorot)!;
  const s = 1 / (1 + tinggi / 380);
  const [W, H] = [w * s, w * 0.55 * s];
  const m = matriks(kam, tengahY, [x, y, z], [x + W / 2, y, z], W / 2, [x, y, z + H / 2], H / 2);
  return m ? (
    <div style={{ position: "absolute", left: 0, top: 0, transform: m, transformOrigin: "0 0" }}>
      <div style={{ position: "absolute", left: -W / 2, top: -H / 2, width: W, height: H, background: `radial-gradient(closest-side, rgba(${warna},${0.5 * s}), rgba(${warna},${0.2 * s}) 55%, transparent)` }} />
    </div>
  ) : null;
};

/** Berkas cahaya diagonal + vinyet halus. */
export const Cahaya: React.FC<{ f: number; kuat?: number }> = ({ f, kuat = 0.4 }) => (
  <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
    {[0, 1, 2, 3].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 60 + i * 300 + Math.sin(f * 0.012 + i * 2) * 40,
          top: -300,
          width: 70 + (i % 2) * 90,
          height: 2600,
          rotate: "14deg",
          filter: "blur(16px)",
          opacity: kuat * (0.55 + 0.45 * Math.sin(f * 0.03 + i * 1.7)),
          background: "linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,.25) 60%, transparent)",
        }}
      />
    ))}
    <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 60%, rgba(50,20,50,.2))" }} />
  </AbsoluteFill>
);
