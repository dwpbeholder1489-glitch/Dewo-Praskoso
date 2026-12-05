import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { W, FONT } from "./tema";

// Objek 3D sederhana (low-poly, warna datar). Kemasan GENERIK, tanpa merek sungguhan.

// Tekstur dari kanvas 2D: latar warna + baris teks
const teksturTulisan = (lebar: number, tinggi: number, latar: string, baris: { t: string; ukuran: number; warna: string; y: number }[], pita?: string) => {
  const c = document.createElement("canvas");
  c.width = lebar;
  c.height = tinggi;
  const g = c.getContext("2d") as CanvasRenderingContext2D;
  g.fillStyle = latar;
  g.fillRect(0, 0, lebar, tinggi);
  if (pita) {
    g.fillStyle = pita;
    g.fillRect(0, tinggi * 0.44, lebar, tinggi * 0.12);
  }
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const b of baris) {
    g.fillStyle = b.warna;
    g.font = `800 ${b.ukuran}px ${FONT}`;
    g.fillText(b.t, lebar / 2, b.y);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

const Lampu: React.FC = () => (
  <>
    <ambientLight intensity={1.6} />
    <directionalLight position={[3, 5, 6]} intensity={2.2} />
  </>
);

export type Putaran = { x?: number; y?: number; z?: number };

// Wadah kanvas 3D; kamera ortografis agar tampak "infografis"
export const Panggung3D: React.FC<{ lebar: number; tinggi: number; zoom?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  lebar,
  tinggi,
  zoom = 100,
  children,
  style,
}) => (
  <div style={{ width: lebar, height: tinggi, ...style }}>
    <ThreeCanvas width={lebar} height={tinggi} orthographic camera={{ zoom, position: [0, 0, 10] }} gl={{ antialias: true }}>
      <Lampu />
      {children}
    </ThreeCanvas>
  </div>
);

// Dus kardus mi instan (isi 40), bisa terbuka sebagian (tutup = 0..1)
export const Dus: React.FC<{ posisi?: [number, number, number]; putar?: Putaran; skala?: number; tutupBuka?: number; isi?: number }> = ({
  posisi = [0, 0, 0],
  putar = { x: 0.35, y: -0.6 },
  skala = 1,
  tutupBuka = 0,
  isi = 40,
}) => {
  const depan = useMemo(
    () =>
      teksturTulisan(512, 320, W.coklat, [
        { t: "MI INSTAN", ukuran: 74, warna: "#5A3A1A", y: 110 },
        { t: `isi ${isi} bungkus`, ukuran: 46, warna: "#5A3A1A", y: 200 },
      ], undefined),
    [isi],
  );
  const samping = useMemo(() => teksturTulisan(256, 320, W.coklat, [{ t: "↑↑", ukuran: 80, warna: "#7A5228", y: 160 }]), []);
  const polos = useMemo(() => new THREE.MeshStandardMaterial({ color: W.coklat, roughness: 0.9 }), []);
  const mats = useMemo(
    () => [
      new THREE.MeshStandardMaterial({ map: samping, roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ map: samping, roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ color: "#D9A066", roughness: 0.9 }),
      polos,
      new THREE.MeshStandardMaterial({ map: depan, roughness: 0.9 }),
      polos,
    ],
    [depan, samping, polos],
  );
  return (
    <group position={posisi} rotation={[putar.x ?? 0, putar.y ?? 0, putar.z ?? 0]} scale={skala}>
      <mesh material={mats}>
        <boxGeometry args={[2, 1.25, 1.2]} />
      </mesh>
      {/* selotip */}
      <mesh position={[0, 0.63, 0]}>
        <boxGeometry args={[2.02, 0.02, 0.26]} />
        <meshStandardMaterial color="#E8C48A" />
      </mesh>
      {/* tutup terbuka */}
      {tutupBuka > 0 ? (
        <>
          <group position={[0, 0.625, 0.6]} rotation={[-tutupBuka * 2, 0, 0]}>
            <mesh position={[0, 0, -0.3]}>
              <boxGeometry args={[2, 0.03, 0.6]} />
              <meshStandardMaterial color="#D9A066" />
            </mesh>
          </group>
          <group position={[0, 0.625, -0.6]} rotation={[tutupBuka * 2, 0, 0]}>
            <mesh position={[0, 0, 0.3]}>
              <boxGeometry args={[2, 0.03, 0.6]} />
              <meshStandardMaterial color="#D9A066" />
            </mesh>
          </group>
        </>
      ) : null}
    </group>
  );
};

// Bungkus mi instan generik
export const BungkusMi: React.FC<{ posisi?: [number, number, number]; putar?: Putaran; skala?: number }> = ({
  posisi = [0, 0, 0],
  putar = { x: 0.2, y: -0.4 },
  skala = 1,
}) => {
  const depan = useMemo(
    () =>
      teksturTulisan(512, 360, W.kuning, [
        { t: "MI", ukuran: 120, warna: W.merah, y: 120 },
        { t: "GORENG", ukuran: 64, warna: W.merah, y: 230 },
        { t: "kemasan contoh", ukuran: 30, warna: "#8A5A00", y: 310 },
      ]),
    [],
  );
  const mats = useMemo(() => {
    const p = new THREE.MeshStandardMaterial({ color: W.kuning, roughness: 0.5 });
    return [p, p, p, p, new THREE.MeshStandardMaterial({ map: depan, roughness: 0.5 }), p];
  }, [depan]);
  return (
    <group position={posisi} rotation={[putar.x ?? 0, putar.y ?? 0, putar.z ?? 0]} scale={skala}>
      <mesh material={mats}>
        <boxGeometry args={[1.1, 0.78, 0.18]} />
      </mesh>
      {/* gerigi atas & bawah */}
      <mesh position={[0, 0.41, 0]}>
        <boxGeometry args={[1.1, 0.06, 0.08]} />
        <meshStandardMaterial color={W.merah} />
      </mesh>
      <mesh position={[0, -0.41, 0]}>
        <boxGeometry args={[1.1, 0.06, 0.08]} />
        <meshStandardMaterial color={W.merah} />
      </mesh>
    </group>
  );
};

// Truk distributor sederhana
export const Truk: React.FC<{ posisi?: [number, number, number]; putar?: Putaran; skala?: number; rodaPutar?: number }> = ({
  posisi = [0, 0, 0],
  putar = { x: 0.25, y: -0.5 },
  skala = 1,
  rodaPutar = 0,
}) => {
  const bak = useMemo(() => teksturTulisan(512, 256, "#F4F4F4", [{ t: "DISTRIBUTOR", ukuran: 56, warna: W.hijauTua, y: 128 }]), []);
  const putih = useMemo(() => new THREE.MeshStandardMaterial({ color: "#F4F4F4" }), []);
  const mats = useMemo(() => [putih, putih, putih, putih, new THREE.MeshStandardMaterial({ map: bak }), putih], [bak, putih]);
  const roda = (x: number, z: number) => (
    <mesh position={[x, -0.55, z]} rotation={[Math.PI / 2, 0, rodaPutar]} key={`${x}${z}`}>
      <cylinderGeometry args={[0.28, 0.28, 0.2, 20]} />
      <meshStandardMaterial color="#2B2B2B" />
    </mesh>
  );
  return (
    <group position={posisi} rotation={[putar.x ?? 0, putar.y ?? 0, putar.z ?? 0]} scale={skala}>
      <mesh position={[-0.4, 0.15, 0]} material={mats}>
        <boxGeometry args={[2.2, 1.2, 1.1]} />
      </mesh>
      <mesh position={[1.15, -0.05, 0]}>
        <boxGeometry args={[0.8, 0.8, 1.05]} />
        <meshStandardMaterial color={W.hijau} />
      </mesh>
      <mesh position={[1.5, 0.12, 0]}>
        <boxGeometry args={[0.06, 0.32, 0.8]} />
        <meshStandardMaterial color="#BFE3F2" />
      </mesh>
      {[roda(-1.1, 0.56), roda(-1.1, -0.56), roda(1.15, 0.56), roda(1.15, -0.56)]}
    </group>
  );
};
