import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Adegan1, Adegan2, Adegan3 } from "./Adegan1sd3";
import { Adegan4, Adegan5, Adegan6 } from "./Adegan4sd6";
import { DURASI_DETIK, MULAI_ADEGAN, fr } from "./waktu";
import { EFEK } from "./efek";

/**
 * TERNYATA ADA ALASANNYA · Episode 01 "Kenapa Orang Rela Top Up Jutaan?" (Perceived Value).
 * Gambar kunci 3D: blender/aset.py → public/3d. Narasi: suara pemilik (public/audio/narasi-ep01.m4a).
 * Musik: musik/buat_musik.py (sintesis kode). Efek: efek.ts (public/sfx, sintesis kode).
 */
const ADEGAN = [Adegan1, Adegan2, Adegan3, Adegan4, Adegan5, Adegan6];
export { DURASI_DETIK };

export const Ep01: React.FC = () => (
  <AbsoluteFill style={{ background: "#05070c" }}>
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
    <Audio src={staticFile("musik/musik-ep01.m4a")} volume={0.2} />
    {EFEK.map((e, i) => (
      <Sequence key={i} name={`Efek ${e.nama}`} from={e.dari} layout="none">
        <Audio src={staticFile(`sfx/${e.nama}.wav`)} volume={e.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
