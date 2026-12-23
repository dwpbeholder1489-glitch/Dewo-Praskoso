import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Balok, Bayangan, Berdiri, Bidang, Cahaya, Kamera, Panggung } from "./Panggung";
import { moodPada, Tanya } from "./Tanya";
import { getar, kf, lepas, mantul, W } from "./waktu";

const HARGA = ["5.000", "8.000", "11.000", "15.000", "20.000"];
const MANGKUK = { x: 255, y: -262, z: 0 };

const kamera = (f: number): Kamera => ({
  x: kf(f, [[0, -190], [40, -60], [74, 40], [94, -60], [150, -40], [178, 30], [204, MANGKUK.x]]),
  y: kf(f, [[0, -330], [40, -470], [74, -400], [94, -470], [150, -430], [178, -400], [204, -360]]),
  z: kf(f, [[0, 60], [60, 0], [178, 0], [204, 0]]),
  rx: kf(f, [[0, -4], [40, -11], [94, -3], [150, -7], [204, -24]]),
  ry: kf(f, [[0, -20], [44, 15], [74, 22], [94, -13], [160, -20], [204, 0]]),
  rz: kf(f, [[0, 2.5], [44, 0], [94, 1], [150, -2], [204, 3]]),
  jarak: kf(f, [[0, -120], [40, 560], [74, 330], [94, 380], [150, 520], [178, 500], [206, -560]]),
});

const Papan: React.FC<{ f: number }> = ({ f }) => {
  const i = W.gantiHarga.filter((g) => f >= g).length;
  const g = i ? W.gantiHarga[i - 1] : -99;
  const p = Math.min(1, Math.max(0, (f - g) / 8));
  const setengah = p < 0.5;
  const teks = HARGA[setengah && i ? i - 1 : i];
  const sudut = i && p < 1 ? (setengah ? -p * 180 : 180 - p * 180) : getar(f, g + 8, 14, 0.9, 0.22);
  const merah = i / 4;
  return (
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 34, background: "linear-gradient(160deg,#7A4526,#54290F)", boxShadow: "0 26px 40px rgba(90,40,20,.35), inset 0 3px 0 rgba(255,220,180,.4)" }} />
      <div style={{ position: "absolute", left: 24, right: 24, top: 22, textAlign: "center", fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, fontSize: 76, color: "#FFE9C9" }}>
        Bakso
      </div>
      <div style={{ position: "absolute", left: 26, right: 26, bottom: 62, height: 128, perspective: 700 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 20,
            background: `linear-gradient(180deg,#fff,${merah > 0.6 ? "#FFE1DA" : "#FFF1DC"})`,
            boxShadow: "0 7px 0 #D9B48A, 0 14px 20px rgba(50,20,10,.4)",
            transform: `rotateX(${sudut}deg)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Jakarta",
            fontWeight: 800,
            letterSpacing: "-.04em",
            fontSize: 72,
            color: merah > 0.6 ? "#D3341F" : "#3B2A33",
          }}
        >
          Rp{teks}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontFamily: "Jakarta", fontWeight: 600, fontSize: 27, color: "#F3CFA6" }}>
        {i === 0 ? "dulu" : i === 4 ? "sekarang" : "makin lama…"} · ilustrasi harga
      </div>
    </div>
  );
};

export const BolaBakso: React.FC<{ r: number; x: number; y: number }> = ({ r, x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#8C5E44" />
    <circle r={r * 0.93} cx={-r * 0.05} cy={-r * 0.06} fill="#B48466" />
    <ellipse cx={-r * 0.3} cy={-r * 0.4} rx={r * 0.34} ry={r * 0.2} fill="#E3BFA2" opacity={0.85} transform={`rotate(-24 ${-r * 0.3} ${-r * 0.4})`} />
  </g>
);

const Mangkuk: React.FC<{ f: number }> = ({ f }) => (
  <svg width={2} height={2} style={{ position: "absolute", overflow: "visible" }}>
    <defs>
      <linearGradient id="mk" x1="0" x2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".6" stopColor="#F3EDE6" />
        <stop offset="1" stopColor="#CDBFB4" />
      </linearGradient>
      <radialGradient id="kuah">
        <stop offset="0" stopColor="#F7C873" />
        <stop offset="1" stopColor="#D88D34" />
      </radialGradient>
    </defs>
    <path d="M-62 -4h124l-9 -26h-106z" fill="#B9A99D" />
    <path d="M-150 -118Q-140 -22 -56 -14H56Q140 -22 150 -118Z" fill="url(#mk)" />
    <path d="M-143 -84Q-60 -52 143 -84" fill="none" stroke="#2F7FC4" strokeWidth={9} opacity={0.85} />
    <path d="M-137 -66Q-40 -34 137 -66" fill="none" stroke="#2F7FC4" strokeWidth={4} opacity={0.6} />
    <ellipse cy={-118} rx={150} ry={40} fill="#FFFDF8" />
    <ellipse cy={-116} rx={136} ry={33} fill="url(#kuah)" />
    <path d="M-96 -112q24 -22 48 0t48 0t48 0t44 -6" fill="none" stroke="#FFE79A" strokeWidth={9} strokeLinecap="round" />
    <path d="M-80 -100q24 -16 46 0t46 0t46 0" fill="none" stroke="#FFDB76" strokeWidth={8} strokeLinecap="round" />
    {([[-62, -134, 34], [8, -142, 40], [72, -130, 33]] as const).map(([x, y, r], i) => (
      <BolaBakso key={i} x={x} y={y + Math.sin(f * 0.08 + i * 2) * 2.5} r={r} />
    ))}
    {[-100, -28, 42, 104].map((x, i) => (
      <ellipse key={i} cx={x} cy={-104 + (i % 2) * 8} rx={10} ry={5} fill="none" stroke="#4F9E4A" strokeWidth={5} />
    ))}
    {[0, 1, 2].map((i) => {
      const u = ((f + i * 19) % 57) / 57;
      return (
        <path
          key={i}
          d={`M${-50 + i * 50} ${-180 - u * 90}q${18 * Math.sin(u * 6 + i)} -26 0 -52t0 -52`}
          stroke="#fff"
          strokeWidth={15 + u * 14}
          strokeLinecap="round"
          fill="none"
          opacity={Math.sin(u * Math.PI) * 0.5}
          style={{ filter: "blur(6px)" }}
        />
      );
    })}
  </svg>
);

export const Warung: React.FC = () => {
  const f = useCurrentFrame();
  const kam = kamera(f);
  const lalu = kamera(f - 1);
  const laju = Math.abs(kam.x - lalu.x) + Math.abs(kam.y - lalu.y) + Math.abs(kam.jarak - lalu.jarak) * 0.45;
  const blur = Math.min(13, Math.max(0, (laju - 26) * 0.3));

  // --- gerak Tanya
  const L = W.lompat;
  const px = (n: number) => kf(n, [[0, -250], [44, -250], [66, -120], [84, -190], [L - 4, -190], [L + 20, MANGKUK.x]]);
  const naik = (n: number) =>
    kf(n, [[88, 0], [95, 95], [103, 0]], lepas) + (n > L - 1 ? kf(n, [[L, 0], [L + 11, 470], [L + 22, 190]]) : 0);
  const v = px(f) - px(f - 3);
  const vy = naik(f) - naik(f - 3);
  const jalan = f > 44 && f < 70;
  const gepeng = kf(f, [[80, 0], [87, 0.17], [92, -0.12], [102, 0], [104, 0.16], [112, 0]]) + kf(f, [[L - 9, 0], [L - 2, 0.2], [L + 4, -0.2], [L + 20, 0]]);
  const muncul = kf(f, [[0, 0.9], [10, 1]], mantul);
  const wajah = moodPada(f, [[0, "senang"], [22, "gembira"], [44, "senang"], [88, "kaget"], [126, "pikir"], [L - 14, "datar"], [L - 2, "gembira"]]);
  const udara = Math.min(1, naik(f) / 80);
  const lambai = f < 40 ? Math.sin(f * 0.55) * 24 : 0;

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#FFF1DE 0%,#FBD9BA 55%,#EFB08B 100%)" }}>
      <Panggung kam={kam} blur={blur}>
        {/* bayangan panggung di bawah */}
        <Bidang w={1700} h={1100} y={190} rx={90} style={{ background: "radial-gradient(closest-side, rgba(140,60,40,.42), transparent)" }} />
        {/* ruang */}
        <Bidang w={1100} h={1290} y={-645} z={-380} style={{ background: "linear-gradient(180deg,#FFF6E8,#FFE4C6 70%,#F3C69E)" }}>
          {[...Array(11)].map((_, i) => (
            <div key={i} style={{ position: "absolute", left: i * 100, top: 0, bottom: 0, width: 2, background: "rgba(190,120,80,.18)" }} />
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 420, background: "linear-gradient(180deg,#F58C55,#DD6A38)", borderTop: "12px solid #FFF1DC" }} />
        </Bidang>
        <Bidang w={760} h={1290} x={-550} y={-645} ry={90} style={{ background: "linear-gradient(90deg,#F6D2AE,#FFEBD2)" }} />
        <Bidang w={760} h={1290} x={550} y={-645} ry={-90} style={{ background: "linear-gradient(90deg,#EBBd93,#F9DCBB)" }} />
        <Balok w={1100} h={52} d={760} y={52} depan="linear-gradient(180deg,#E9A877,#C97F50)" atas="linear-gradient(0deg,#FFF0DA,#F3CDA5)" samping="#C08055" r={10} />
        {/* bayangan ambien sudut */}
        <Bidang w={1100} h={260} y={-1} z={-250} rx={90} style={{ background: "linear-gradient(0deg,transparent,rgba(150,70,40,.28))" }} />
        {/* papan harga */}
        <Bidang w={430} h={340} x={-90} y={-905} z={-340} rz={getar(f, W.gantiHarga[0], 5, 0.5, 0.05) + getar(f, W.gantiHarga[2], 4, 0.6, 0.06)} style={{ transformStyle: "preserve-3d" }}>
          <Papan f={f} />
        </Bidang>
        {/* tenda */}
        {[...Array(11)].map((_, i) => (
          <Bidang key={i} w={101} h={250} x={-500 + i * 100} y={-1268} z={-262} rx={62} style={{ background: i % 2 ? "linear-gradient(180deg,#FFFBF2,#F2E2CE)" : "linear-gradient(180deg,#F2543D,#D63A26)" }} />
        ))}
        {[...Array(11)].map((_, i) => (
          <Bidang key={i} w={101} h={74} x={-500 + i * 100} y={-1174} z={-151} rx={Math.sin(f * 0.07 + i * 0.6) * 9} style={{ background: i % 2 ? "#FFF6E8" : "#E0432E", borderRadius: "0 0 50px 50px" }} />
        ))}
        {/* meja */}
        <Bayangan x={255} y={0} z={20} w={620} />
        <Balok w={430} h={234} d={270} x={255} z={0} depan="linear-gradient(180deg,#A95F36,#7E401F)" atas="#C98253" samping="linear-gradient(180deg,#8D4B27,#6B3417)">
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 74 + i * 54, height: 3, background: "rgba(60,20,5,.3)" }} />
          ))}
        </Balok>
        <Balok w={470} h={26} d={310} x={255} y={-234} z={0} depan="linear-gradient(180deg,#FFF3E0,#E6C9A6)" atas="linear-gradient(0deg,#FFF9EE,#F4DFC3)" samping="#D9B990" r={6} />
        <Bayangan x={MANGKUK.x} y={MANGKUK.y} z={10} w={330} />
        <Berdiri x={MANGKUK.x} y={MANGKUK.y + 6} z={20} kam={kam} hadap={0.9}>
          <Mangkuk f={f} />
        </Berdiri>
        {/* Tanya */}
        <Bayangan x={px(f)} y={0} z={120} w={330} tinggi={naik(f)} />
        <Berdiri x={px(f)} y={-naik(f)} z={kf(f, [[L - 4, 120], [L + 5, 250], [L + 12, 250], [L + 21, 90]])} kam={kam} skala={0.92 * muncul}>
          <div style={{ transform: `rotate(${kf(f, [[L + 2, 0], [L + 21, 380]], (u) => u * u)}deg) scale(${kf(f, [[L + 8, 1], [L + 21, 0.1]])})`, transformOrigin: "0px -215px" }}>
          <Tanya
            f={f}
            p={{
              wajah,
              lihat: kf(f, [[0, 0], [40, 0], [48, 0.9], [76, 0.7], [90, -0.1], [L - 14, 0], [L - 6, 1]]),
              lihatY: kf(f, [[66, 0], [74, -0.1], [88, -1.2], [140, -1], [L - 8, 0]]),
              rambut: getar(f, 4, 26, 0.55, 0.07) + getar(f, 104, 30, 0.6, 0.08) - v * 0.28 + Math.sin(f * 0.09) * 3,
              miring: v * 0.07 + kf(f, [[120, 0], [132, -5], [L - 16, -5], [L - 6, 6], [L + 6, 14]]),
              gepeng,
              kaki: udara,
              langkah: jalan ? f * 0.62 : undefined,
              kiri: [
                kf(f, [[0, -200], [38, -200], [48, -170], [86, -185], [94, -215], [118, -215], [130, -170]]),
                kf(f, [[0, -60], [38, -60], [48, 130], [86, 145], [94, -120], [118, -100], [130, 135], [L - 6, 160], [L + 2, -140]]) + lambai - vy * 0.2,
              ],
              kanan: [
                kf(f, [[0, 172], [48, 180], [64, 222], [80, 222], [94, 215], [118, 215], [130, 78]]) + (f > L - 4 ? kf(f, [[L - 4, 0], [L + 2, 150]]) : 0),
                kf(f, [[0, 142], [48, 130], [64, 30], [80, 40], [94, -120], [118, -100], [130, 84], [L - 6, 150], [L + 2, -140]]) - vy * 0.2,
              ],
            }}
          />
          </div>
        </Berdiri>
        {/* butir debu cahaya */}
        {[...Array(16)].map((_, i) => (
          <Bidang
            key={i}
            w={9}
            h={9}
            x={-500 + random(`dx${i}`) * 1000 + Math.sin(f * 0.02 + i) * 30}
            y={-150 - ((random(`dy${i}`) * 1000 + f * 1.1) % 1000)}
            z={-200 + random(`dz${i}`) * 600}
            style={{ borderRadius: 9, background: "#FFF9E8", opacity: 0.75 }}
          />
        ))}
      </Panggung>
      <Cahaya f={f} kuat={0.42} />
    </AbsoluteFill>
  );
};
