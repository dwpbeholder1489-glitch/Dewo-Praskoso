import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Adegan1, Adegan2, Adegan3 } from "./Adegan1sd3";
import { Adegan4, Adegan5, Adegan6, Adegan7 } from "./Adegan4sd7";
import { DURASI_DETIK, MULAI_ADEGAN, fr } from "./waktu";
import { EFEK } from "./efek";

/**
 * TOKO SUBUR — Di Balik Sebuah Bisnis · Episode 01 "Toko Rame, Kok Malah Bokek?"
 * Waktu adegan & subtitle dari src/ep01/waktu.ts = waktu rekaman narasi pemilik (public/audio/narasi-ep01.m4a).
 */
const ADEGAN = [Adegan1, Adegan2, Adegan3, Adegan4, Adegan5, Adegan6, Adegan7];
export { DURASI_DETIK };

export const Ep01: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B2A20" }}>
    {ADEGAN.map((C, i) => {
      const mulai = fr(MULAI_ADEGAN[i]);
      const akhir = i + 1 < ADEGAN.length ? fr(MULAI_ADEGAN[i + 1]) : DURASI_DETIK * 30;
      return (
        <Sequence key={i} name={`Adegan ${i + 1}`} from={mulai} durationInFrames={akhir - mulai}>
          <C />
        </Sequence>
      );
    })}
    <Audio src={staticFile("audio/narasi-ep01.m4a")} />
    {/* efek suara sintesis kode (sfx/buat_sfx.py), penempatan di efek.ts */}
    {EFEK.map((e, i) => (
      <Sequence key={i} name={`Efek ${e.nama}`} from={e.dari} layout="none">
        <Audio src={staticFile(`sfx/${e.nama}.wav`)} volume={e.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
