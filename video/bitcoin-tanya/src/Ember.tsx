import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Balok, Bayangan, Berdiri, Bidang, Cahaya, Kamera, Panggung } from "./Panggung";
import { moodPada, Tanya } from "./Tanya";
import { getar, kf, mantul, W } from "./waktu";

// Bab 1: Rp10 juta tunai, inflasi rata-rata 4%, 20 tahun -> sekitar Rp4,6 juta.
export const TAHUN = 20;
export const dayaBeli = (tahun: number) => 10 / 1.04 ** tahun;

const kamera = (f: number): Kamera => ({
  x: kf(f, [[280, 0], [318, -40], [392, 30], [420, -10], [452, 60], [504, 20]]),
  y: kf(f, [[280, -900], [312, -400], [392, -330], [420, -250], [452, -300], [504, -330]]),
  z: 0,
  rx: kf(f, [[280, -30], [314, -10], [400, -7], [452, -12], [504, -9]]),
  ry: kf(f, [[280, 26], [318, 14], [392, -13], [420, 9], [452, 16], [504, 3]]),
  rz: kf(f, [[280, -4], [316, 0], [420, 1.5], [452, 0]]),
  jarak: kf(f, [[280, 900], [314, 420], [392, 390], [418, 320], [452, 420], [504, 380]]),
});

const EX = 150; // ember
const LEBAR_ATAS = 215;
const LEBAR_BAWAH = 150;
const TINGGI = 400;
const lebarDi = (y: number) => LEBAR_BAWAH + ((LEBAR_ATAS - LEBAR_BAWAH) * -y) / TINGGI;

const Ember: React.FC<{ f: number; isi: number; tutup: number; bocor2: number }> = ({ f, isi, tutup, bocor2 }) => {
  const ya = -24 - (TINGGI - 60) * isi;
  const la = lebarDi(ya) - 13;
  const ombak = [...Array(21)]
    .map((_, i) => {
      const u = -1 + i / 10;
      return `${(u * la).toFixed(1)} ${(ya + Math.sin(i * 0.8 + f * 0.17) * 6 + Math.sqrt(1 - u * u) * 24).toFixed(1)}`;
    })
    .join("L");
  const lb = LEBAR_BAWAH - 13;
  const lubang1 = { x: -lebarDi(-92) + 4, y: -92 };
  const lubang2 = { x: lebarDi(-64) - 4, y: -64 };
  const pancur = (x0: number, y0: number, arah: number, kuat: number, k: string) =>
    kuat < 0.03 ? null : (
      <g key={k}>
        {[14, 7].map((w, j) => (
          <path key={j} d={`M${x0} ${y0}q${arah * 62 * kuat} ${2} ${arah * 88 * kuat} ${-y0 - 4}`} stroke={j ? "#E9FAFF" : "#4FB6EC"} strokeWidth={w * kuat} fill="none" strokeLinecap="round" opacity={j ? 0.85 : 0.95} />
        ))}
        {[...Array(9)].map((_, i) => {
          const u = ((f * 1.7 + i * 5.3) % 24) / 24;
          return <circle key={i} cx={x0 + arah * (88 * kuat + (random(k + i) - 0.4) * 110 * u)} cy={-4 - Math.sin(u * Math.PI) * (20 + random(i + k) * 46)} r={(7 - u * 4) * kuat} fill="#7FD0F6" />;
        })}
      </g>
    );
  return (
    <svg width={2} height={2} style={{ position: "absolute", overflow: "visible" }}>
      <defs>
        <linearGradient id="kc" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".85" />
          <stop offset=".25" stopColor="#DDF3FF" stopOpacity=".35" />
          <stop offset=".75" stopColor="#BFE4F8" stopOpacity=".3" />
          <stop offset="1" stopColor="#7FB9DA" stopOpacity=".65" />
        </linearGradient>
        <linearGradient id="ai" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6ED0FA" />
          <stop offset="1" stopColor="#1F7DC2" />
        </linearGradient>
      </defs>
      {/* gagang belakang */}
      <path d={`M${-LEBAR_ATAS + 6} ${-TINGGI + 8}C-190 -640 190 -640 ${LEBAR_ATAS - 6} ${-TINGGI + 8}`} fill="none" stroke="#1D3F66" strokeWidth={15} />
      <rect x={-48} y={-596} width={96} height={27} rx={13} fill="#F58238" />
      <ellipse cy={-TINGGI} rx={LEBAR_ATAS} ry={48} fill="#A9D6EE" />
      <ellipse cy={-TINGGI + 5} rx={LEBAR_ATAS - 14} ry={39} fill="#7CB9DB" />
      <path d={`M${-LEBAR_ATAS} ${-TINGGI}L${-LEBAR_BAWAH} 0Q0 34 ${LEBAR_BAWAH} 0L${LEBAR_ATAS} ${-TINGGI}Q0 ${-TINGGI + 96} ${-LEBAR_ATAS} ${-TINGGI}Z`} fill="#D9F1FD" opacity={0.75} />
      {/* air + koin tabungan */}
      <path d={`M${ombak}L${lb} -8Q0 22 ${-lb} -8Z`} fill="url(#ai)" />
      <ellipse cy={ya} rx={la} ry={25} fill="#A9E6FF" />
      <ellipse cy={ya - 1} rx={la * 0.8} ry={16} fill="#D3F4FF" opacity={0.7} />
      {[...Array(6)].map((_, i) => {
        const x = (-0.62 + i * 0.25) * la;
        const y = ya - 8 + Math.sin(f * 0.1 + i * 1.8) * 6;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f * 0.07 + i) * 16})`}>
            <ellipse cx={3} cy={6} rx={34} ry={27} fill="#B4741A" />
            <ellipse rx={34} ry={27} fill="#FFCB4C" />
            <ellipse rx={25} ry={19} fill="none" stroke="#D8921F" strokeWidth={4} />
            <text textAnchor="middle" y={9} fontFamily="Jakarta" fontWeight={800} fontSize={25} fill="#A5630F">
              Rp
            </text>
          </g>
        );
      })}
      {/* dinding depan kaca */}
      <path d={`M${-LEBAR_ATAS} ${-TINGGI}L${-LEBAR_BAWAH} 0Q0 34 ${LEBAR_BAWAH} 0L${LEBAR_ATAS} ${-TINGGI}Q0 ${-TINGGI + 96} ${-LEBAR_ATAS} ${-TINGGI}Z`} fill="url(#kc)" />
      <path d={`M${-LEBAR_ATAS} ${-TINGGI}Q0 ${-TINGGI + 96} ${LEBAR_ATAS} ${-TINGGI}`} fill="none" stroke="#1D3F66" strokeWidth={15} strokeLinecap="round" />
      <path d={`M${-LEBAR_BAWAH - 5} -26Q0 12 ${LEBAR_BAWAH + 5} -26L${LEBAR_BAWAH} 2Q0 38 ${-LEBAR_BAWAH} 2Z`} fill="#1D3F66" />
      <path d={`M${-LEBAR_ATAS + 34} ${-TINGGI + 52}L${-LEBAR_BAWAH + 26} -60`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.7} />
      {/* lubang */}
      <circle cx={lubang1.x + 8} cy={lubang1.y} r={12} fill="#12304F" />
      {pancur(lubang1.x, lubang1.y, -1, (1 - tutup) * kf(f, [[W.kuras[0] - 8, 0], [W.kuras[0], 1]]), "a")}
      {bocor2 > 0 ? <circle cx={lubang2.x - 8} cy={lubang2.y} r={12 * bocor2} fill="#12304F" /> : null}
      {pancur(lubang2.x, lubang2.y, 1, bocor2, "b")}
    </svg>
  );
};

export const AdeganEmber: React.FC = () => {
  const f = useCurrentFrame();
  const kam = kamera(f);
  const lalu = kamera(f - 1);
  const laju = Math.abs(kam.x - lalu.x) + Math.abs(kam.y - lalu.y) + Math.abs(kam.jarak - lalu.jarak) * 0.4;
  const blur = Math.min(9, Math.max(0, (laju - 28) * 0.28));
  const M = W.mendarat;
  const T = W.tambal;
  const B = W.bocor2;

  const tahun = interpolate(f, W.kuras, [0, TAHUN], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const nilai = dayaBeli(tahun);
  const isi = nilai / 10;
  const tinggi = (n: number) => kf(n, [[M - 16, 1500], [M, 0]], (u) => u * u) + kf(n, [[M + 4, 0], [M + 9, 46], [M + 14, 0]]) + kf(n, [[B + 2, 0], [B + 7, 70], [B + 13, 0]]);
  const px = (n: number) => kf(n, [[T - 22, -285], [T, -190], [B + 14, -190], [B + 30, -285]]);
  const v = px(f) - px(f - 3);
  const jalan = (f > T - 21 && f < T - 1) || (f > B + 15 && f < B + 30);
  const tutup = kf(f, [[T, 0], [T + 3, 1], [B + 14, 1], [B + 18, 0]]);
  const bocor2 = kf(f, [[B, 0], [B + 5, 1]], mantul);
  const goyang = getar(f, M, 5, 0.7, 0.14) + getar(f, B, 5, 1, 0.12);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#F4FBFF 0%,#CBE9F8 48%,#84C0E2 100%)" }}>
      <Panggung kam={kam} blur={blur} tengahY={1010}>
        <Bidang w={2100} h={1500} y={330} rx={90} style={{ background: "radial-gradient(closest-side, rgba(20,60,110,.45), transparent)" }} />
        {/* lengkung latar: cincin kertas bertumpuk */}
        {[0, 1, 2].map((i) => (
          <Bidang key={i} w={1240 - i * 230} h={1240 - i * 230} y={-420} z={-620 + i * 70} style={{ borderRadius: "50%", background: ["#B7DFF3", "#D3EDF9", "#F0FAFF"][i], boxShadow: "0 24px 50px rgba(30,90,140,.18)" }} />
        ))}
        <Balok w={1080} h={210} d={620} y={210} depan="linear-gradient(180deg,#24507F,#163356)" atas="linear-gradient(0deg,#3E78AE,#2B5C90)" samping="linear-gradient(180deg,#1D436C,#122A47)" r={12}>
          <div style={{ position: "absolute", left: 60, right: 60, top: 26, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: "Jakarta", fontWeight: 800, color: "#fff" }}>
            <span style={{ fontSize: 50, letterSpacing: "-.03em" }}>Tahun ke-{Math.floor(tahun)}</span>
            <span style={{ fontSize: 58, letterSpacing: "-.03em", color: "#FFCF66", fontVariantNumeric: "tabular-nums" }}>
              <span style={{ fontSize: 30, fontWeight: 600, color: "#BBDCF3", letterSpacing: 0 }}>daya beli </span>
              Rp{nilai >= 9.995 ? "10" : nilai.toFixed(1).replace(".", ",")} juta
            </span>
          </div>
          <div style={{ position: "absolute", left: 60, right: 60, top: 122, height: 20, borderRadius: 20, background: "rgba(255,255,255,.16)" }}>
            <div style={{ width: `${(tahun / TAHUN) * 100}%`, height: "100%", borderRadius: 20, background: "linear-gradient(90deg,#FFCF66,#F58238)" }} />
            <div style={{ position: "absolute", left: `calc(${(tahun / TAHUN) * 100}% - 20px)`, top: -10, width: 40, height: 40, borderRadius: 40, background: "#fff", boxShadow: "0 5px 12px rgba(0,0,0,.35)" }} />
          </div>
          <div style={{ position: "absolute", left: 60, top: 160, fontFamily: "Jakarta", fontWeight: 600, fontSize: 25, color: "#A9CDE8" }}>Angka simulasi · tunai Rp10 juta · inflasi rata-rata 4% per tahun</div>
        </Balok>
        {/* genangan */}
        {([[EX - 262, 1], [EX + 236, bocor2]] as const).map(([x, k], i) => {
          const g = i ? kf(f, [[B, 0], [B + 70, 330]]) : kf(f, [[W.kuras[0], 0], [W.kuras[1], 430]]);
          return g * k > 3 ? <Bidang key={i} w={g} h={g * 0.62} x={x} y={-3} z={30} rx={90} style={{ borderRadius: "50%", background: "radial-gradient(closest-side,#9FE0FB,#5FBDEB 80%,#8AD3F4)" }} /> : null;
        })}
        <Bayangan x={EX} y={0} z={10} w={620} warna="8,25,55" />
        <Berdiri x={EX} y={-4} z={20} kam={kam} hadap={0.85}>
          <div style={{ rotate: `${goyang * 0.6}deg` }}>
            <Ember f={f} isi={isi} tutup={tutup} bocor2={bocor2} />
          </div>
        </Berdiri>
        <Bayangan x={px(f)} y={0} z={130} w={330} tinggi={tinggi(f)} warna="8,25,55" />
        <Berdiri x={px(f)} y={-tinggi(f)} z={130} kam={kam} skala={0.84}>
          <Tanya
            f={f}
            p={{
              wajah: moodPada(f, [[0, "kaget"], [M + 12, "senang"], [340, "pikir"], [366, "cemas"], [T + 2, "gembira"], [B + 2, "kaget"], [B + 32, "datar"]]),
              lihat: kf(f, [[M, 0], [M + 18, 0.9], [B + 30, 0.9], [B + 42, 0]]),
              lihatY: kf(f, [[M + 10, 0], [340, 0.5], [T, 0.3], [B + 30, 0.4], [B + 42, 0]]),
              rambut: getar(f, M, 34, 0.55, 0.07) + getar(f, B, 30, 0.6, 0.08) - v * 0.4 + Math.sin(f * 0.09) * 3,
              miring: v * 0.12 + kf(f, [[M - 16, -14], [M, 0], [340, 0], [352, 5], [T - 22, 5], [T, 9], [B, 9], [B + 6, -8], [B + 16, 0]]),
              gepeng: kf(f, [[M - 6, -0.16], [M, -0.12], [M + 2, 0.32], [M + 8, -0.09], [M + 16, 0.07], [M + 22, 0]]) + kf(f, [[B, 0], [B + 3, -0.1], [B + 13, 0.14], [B + 20, 0]]),
              kaki: Math.min(1, tinggi(f) / 60),
              langkah: jalan ? f * 0.7 : undefined,
              kiri: [
                kf(f, [[M, -222], [M + 12, -180], [B, -180], [B + 6, -222], [B + 24, -178], [B + 40, -112]]),
                kf(f, [[M, -130], [M + 12, 140], [B, 140], [B + 6, -110], [B + 24, 130], [B + 40, 112]]),
              ],
              kanan: [
                kf(f, [[M, 222], [M + 12, 180], [340, 180], [352, 84], [T - 22, 84], [T, 252], [B + 14, 252], [B + 26, 180], [B + 40, 112]]),
                kf(f, [[M, -130], [M + 12, 140], [340, 140], [352, 78], [T - 22, 78], [T, 74], [B + 14, 74], [B + 26, 130], [B + 40, 112]]),
              ],
            }}
          />
        </Berdiri>
        {/* percikan saat mendarat */}
        {f >= M && f < M + 18
          ? [...Array(12)].map((_, i) => {
              const u = (f - M) / 18;
              const a = (i / 12) * Math.PI * 2;
              return <Bidang key={i} w={22 * (1 - u)} h={22 * (1 - u)} x={-285 + Math.cos(a) * (90 + u * 190)} y={-20 - Math.sin(u * Math.PI) * 90} z={130 + Math.sin(a) * 120} style={{ borderRadius: 22, background: "#fff" }} />;
            })
          : null}
      </Panggung>
      <Cahaya f={f} kuat={0.5} />
    </AbsoluteFill>
  );
};
