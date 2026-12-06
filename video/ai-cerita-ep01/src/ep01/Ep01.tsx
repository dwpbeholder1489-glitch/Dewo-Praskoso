import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SceneTransition } from "../seri/komponen";
import { Subtitle, TandaSeri } from "../seri/Subtitle";
import { Adegan1, Adegan2, Adegan3 } from "./Adegan1sd3";
import { Adegan4, Adegan5, Adegan6 } from "./Adegan4sd6";
import { EFEK } from "./efek";
import { ADEGAN, DURASI_DETIK, FPS, SUBTITLE } from "./waktu";

export { DURASI_DETIK };

/** Narasi: public/audio/narasi-ep01.m4a (suara CapCut pilihan pemilik, utuh, ±−21 LUFS).
 * Musik: public/musik/musik-ep01.m4a (musik/buat_musik.py, sintesis kode). Efek: efek.ts (sfx/gen.py). */
const VOL_MUSIK = 0.35;

const KOMPONEN = [Adegan1, Adegan2, Adegan3, Adegan4, Adegan5, Adegan6];
/** Pergantian: "sapu" = panel hijau-jingga (komedi), "lembut" = silang-pudar (adegan 4 & 5, emosional). */
const GANTI: ("sapu" | "lembut")[] = ["sapu", "sapu", "lembut", "lembut", "sapu"];
const SAPU = 16; // frame
const PUDAR = 20;

export const Ep01: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Audio src={staticFile("audio/narasi-ep01.m4a")} />
      <Audio src={staticFile("musik/musik-ep01.m4a")} volume={VOL_MUSIK} />
      {EFEK.map((e, i) => (
        <Sequence key={`e${i}`} name={`Efek ${e.nama}`} from={e.dari} layout="none">
          <Audio src={staticFile(`sfx/${e.nama}.wav`)} volume={e.volume} />
        </Sequence>
      ))}
      {KOMPONEN.map((K, i) => {
        const a = ADEGAN[i];
        const lembutMasuk = i > 0 && GANTI[i - 1] === "lembut";
        const lembutKeluar = i < GANTI.length && GANTI[i] === "lembut";
        const ekor = lembutKeluar ? PUDAR : SAPU / 2;
        const opacity = lembutMasuk ? interpolate(frame, [a.dari, a.dari + PUDAR], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
        return (
          <Sequence key={i} from={a.dari} durationInFrames={a.durasi + ekor} name={`Adegan ${i + 1}`}>
            <AbsoluteFill style={{ opacity, zIndex: i }}>
              <K />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      {GANTI.map((g, i) => {
        if (g !== "sapu") return null;
        const b = ADEGAN[i + 1].dari;
        const t = (frame - (b - SAPU / 2)) / SAPU;
        return (
          <AbsoluteFill key={i} style={{ zIndex: 20 }}>
            <SceneTransition t={t} />
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{ zIndex: 30 }}>
        <TandaSeri opacity={interpolate(frame, [0, 8, 4 * FPS, 4.5 * FPS], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
        {/* teriakan terakhir sudah tampil sebagai tipografi besar → subtitle-nya tidak digandakan */}
        <Subtitle potongan={SUBTITLE.slice(0, -1)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
