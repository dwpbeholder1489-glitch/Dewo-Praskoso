import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Kontroler } from "../Benda";
import { Lapis, Panggung } from "../Panggung";
import { Stickman } from "../rig/Stickman";
import { FONT, w } from "../tema";
import { Gelembung, Label, Stempel } from "../Teks";
import { kf, pose, tahan2 } from "../util";
import { Dinding, KalenderTetap, KURSI, LANTAI, MugMeja, Perabot } from "./Kamar";

// Pose duduk tampak samping (menghadap kanan)
export const DUDUK = pose({ lean: 6, ll1: -88, ll2: 88, rl1: -82, rl2: 82, la1: -60, la2: -40, ra1: -55, ra2: -45 });
const ketik = (f: number, cepat = 1) => {
  const k = Math.floor((f * cepat) / 3) % 2;
  return pose({ lean: 14, ll1: -88, ll2: 88, rl1: -82, rl2: 82, la1: -72 + k * 10, la2: -30, ra1: -64 - k * 10, ra2: -36, head: 6 });
};

/** Bidikan atas (overhead): meja dari atas, tangan di keyboard. */
const Overhead: React.FC<{ f: number }> = ({ f }) => {
  const k = Math.floor(f / 4) % 2;
  return (
    <g>
      <rect x={-200} y={-200} width={1500} height={2400} fill={w.kayu} />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={-200} y1={180 + i * 190} x2={1300} y2={200 + i * 190} stroke={w.kayuTua} strokeWidth={4} opacity={0.35} />
      ))}
      {/* laptop dari atas */}
      <rect x={300} y={560} width={480} height={36} rx={10} fill="#475569" stroke={w.charcoal} strokeWidth={6} />
      <rect x={300} y={600} width={480} height={320} rx={18} fill="#94A3B8" stroke={w.charcoal} strokeWidth={6} />
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 10 }).map((__, c) => <rect key={`${r}-${c}`} x={326 + c * 43} y={630 + r * 46} width={34} height={34} rx={6} fill="#CBD5E1" stroke={w.charcoal} strokeWidth={2} />),
      )}
      {/* mug dari atas */}
      <circle cx={900} cy={760} r={70} fill={w.putih} stroke={w.charcoal} strokeWidth={6} />
      <circle cx={900} cy={760} r={50} fill="#7C4A2D" />
      <rect x={958} y={745} width={50} height={30} rx={12} fill={w.putih} stroke={w.charcoal} strokeWidth={6} />
      {/* kepala & bahu dari atas */}
      <path d="M 340 1200 Q 540 1080 740 1200" stroke={w.charcoal} strokeWidth={60} fill="none" strokeLinecap="round" />
      <path d="M 340 1200 Q 540 1080 740 1200" stroke={w.badan} strokeWidth={44} fill="none" strokeLinecap="round" />
      <line x1={380} y1={1170} x2={430 + k * 8} y2={880} stroke={w.charcoal} strokeWidth={16} strokeLinecap="round" />
      <line x1={700} y1={1170} x2={650 - k * 8} y2={880} stroke={w.charcoal} strokeWidth={16} strokeLinecap="round" />
      <circle cx={430 + k * 8} cy={880} r={12} fill={w.charcoal} />
      <circle cx={650 - k * 8} cy={880} r={12} fill={w.charcoal} />
      <circle cx={540} cy={1160} r={70} fill={w.putih} stroke={w.charcoal} strokeWidth={7} />
    </g>
  );
};

export const A1: React.FC = () => {
  const f = useCurrentFrame();
  const fc = tahan2(f);
  const malam = f >= 252 && f < 465;
  // segmen
  const seg = f < 72 ? "atas" : f < 150 ? "jumat" : f < 198 ? "sabtu" : f < 252 ? "minggu" : f < 270 ? "malam" : f < 300 ? "wajah" : f < 360 ? "tangan" : f < 465 ? "ngebut" : f < 525 ? "janji" : "jumat2";

  let kam = { x: 1480, y: 960, z: 1 };
  if (seg === "atas") kam = { x: 540, y: 960, z: kf(f, [[0, 1], [72, 1.08]]) };
  if (seg === "jumat" || seg === "jumat2") kam = { x: 1440, y: 1010, z: 1.4 };
  if (seg === "sabtu" || seg === "minggu") kam = { x: 640, y: 1060, z: 1.35 };
  if (seg === "malam") kam = { x: 1480, y: kf(f, [[252, 1010], [270, 960]]), z: kf(f, [[252, 1.4], [270, 1.6]]) };
  if (seg === "wajah") kam = { x: 1395, y: 760, z: kf(f, [[270, 2.6], [300, 2.8]]) };
  if (seg === "tangan") kam = { x: kf(f, [[300, 1400], [340, 1520]]), y: kf(f, [[300, 760], [340, 990]]), z: kf(f, [[300, 2.8], [340, 2.4]]) };
  if (seg === "ngebut") kam = { x: 1500, y: 960, z: kf(f, [[360, 1.7], [465, 1.5]]) };
  if (seg === "janji") kam = { x: 1300, y: 1000, z: 1.4 };

  // kalender (latar depan, posisi tetap)
  const kal =
    seg === "atas" ? { hari: "SENIN", sub: "Tugas dikumpulin", lingkar: true }
    : seg === "jumat" ? { hari: "JUMAT", sub: "3 hari lagi" }
    : seg === "sabtu" ? { hari: "SABTU", sub: "2 hari lagi" }
    : seg === "minggu" ? { hari: "MINGGU", sub: "pagi" }
    : malam ? { hari: "MINGGU", sub: "malam", malam: true }
    : seg === "janji" ? { hari: "SENIN", sub: "janji: nggak lagi" }
    : { hari: "JUMAT", sub: "minggu depan" };

  // tokoh
  let tokoh: React.ReactNode = null;
  if (seg === "jumat" || seg === "jumat2") {
    const noleh = seg === "jumat" && f >= 92;
    tokoh = <Stickman x={KURSI.x} y={KURSI.duduk} p={{ ...DUDUK, head: noleh ? -8 : 4, la1: noleh ? -20 : -60, la2: noleh ? -80 : -40 }} tampak="samping" wajah={noleh ? "depan" : undefined} ekspresi="santai" kedip={fc % 90 > 84} />;
  } else if (seg === "sabtu") {
    const k = Math.floor(fc / 4) % 2;
    tokoh = <Stickman x={470} y={1170} p={pose({ lean: 10, ll1: -86, ll2: 86, rl1: -80, rl2: 80, la1: -58, la2: -64 + k * 6, ra1: -50, ra2: -70 - k * 6, head: 6 })} tampak="samping" ekspresi="fokus" tanganKanan={<Kontroler s={0.9} />} />;
  } else if (seg === "minggu") {
    tokoh = <Stickman x={380} y={1150} p={pose({ root: 84, lean: 0, la1: 30, la2: 20, ra1: -20, ra2: -100, ll1: -10, ll2: 0, rl1: 6, rl2: 10, head: -6 })} tampak="samping" ekspresi="malas" kedip={fc % 60 > 40} />;
  } else if (seg === "malam" || seg === "wajah" || seg === "tangan" || seg === "ngebut") {
    tokoh = <Stickman x={KURSI.x} y={KURSI.duduk} p={ketik(fc, seg === "ngebut" ? 1.6 : 2)} tampak="samping" ekspresi="panik" keringat={seg === "malam" ? 0 : 1} mataKe={1} />;
  } else if (seg === "janji") {
    const angkat = kf(f, [[465, 0], [478, 1]]);
    tokoh = <Stickman x={1130} y={LANTAI - 188} p={pose({ ra1: -12 - angkat * 150, ra2: 6 - angkat * 20, la1: 14, la2: -40, head: -4 })} tampak="depan" ekspresi="senyum" />;
  }

  return (
    <AbsoluteFill>
      <Panggung kam={kam} latar={malam ? w.malam : w.krem}>
        {seg === "atas" ? (
          <Lapis d={1}>
            <Overhead f={fc} />
          </Lapis>
        ) : (
          <>
            <Lapis d={0.85}>
              <Dinding malam={malam} />
            </Lapis>
            <Lapis d={1}>
              <Perabot malam={malam} tv={seg === "sabtu"} f={f} />
              {malam ? <path d="M 1590 900 L 1420 760 L 1420 900 Z" fill="#FDBA74" opacity={0.25} /> : null}
              {tokoh}
              <MugMeja f={f} uap={malam ? 1 : 0} />
              {seg === "jumat" && f >= 96 ? <Gelembung x={1540} y={640} teks="Masih 3 hari." ekorX={1410} ekorY={790} s={Math.min(1, (f - 96) / 6)} /> : null}
            </Lapis>
          </>
        )}
        <Lapis d={0}>
          <KalenderTetap {...kal} />
        </Lapis>
      </Panggung>
      {/* grafis */}
      {seg === "jumat" && f >= 96 ? <Label teks="Ilustrasi" x={760} y={1250} /> : null}
      <Stempel f={f} mulai={276} sampai={360} teks={"PALING\nPRODUKTIF\nDI BUMI"} x={640} y={560} ukuran={96} warna={w.putih} garis={w.charcoal} putar={-5} />
      {seg === "ngebut" ? (
        <>
          <Stempel f={f} mulai={366} sampai={465} teks="4 JAM" x={760} y={300} ukuran={120} warna={w.charcoal} latar={w.kuning} putar={4} />
          <Label teks="Ilustrasi" x={720} y={470} gelap />
          {(["kopi", "panik", "penyesalan"] as const).map((t, i) => {
            const m = 390 + i * 24;
            if (f < m) return null;
            return (
              <div key={t} style={{ position: "absolute", left: 120 + i * 40, top: 1040 + i * 92, fontFamily: FONT, fontWeight: 800, fontSize: 46, color: w.putih, background: i === 0 ? "#7C4A2D" : w.ungu, borderRadius: 999, padding: "8px 26px", border: `5px solid ${w.charcoal}`, transform: `scale(${Math.min(1, (f - m) / 6)})` }}>
                + {t}
              </div>
            );
          })}
        </>
      ) : null}
      <Stempel f={f} mulai={561} teks="SEASON 2" y={760} ukuran={150} warna={w.putih} latar={w.ungu} putar={-6} />
    </AbsoluteFill>
  );
};
