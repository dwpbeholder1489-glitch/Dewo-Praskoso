import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Adegan1, Adegan2, Adegan3 } from "./Adegan1sd3";
import { Adegan4, Adegan5, Adegan6, Adegan7 } from "./Adegan4sd7";
import { DURASI_DETIK, MULAI_ADEGAN, fr } from "./waktu";
import { EFEK } from "./efek";
import { REKAMAN } from "./naskah";

/**
 * TOKO SUBUR — Di Balik Sebuah Bisnis · Episode 02 "Semua Orang Mengejar Cuan, tapi Siapa yang Mengendalikan Permainan?"
 * Waktu adegan & subtitle: src/ep02/waktu.ts (perkiraan sampai rekaman narasi pemilik masuk).
 * Musik: public/musik/musik-ep02.m4a (musik/buat_musik.py, sintesis kode). Efek: efek.ts (sfx/buat_sfx.py).
 */
const ADEGAN = [Adegan1, Adegan2, Adegan3, Adegan4, Adegan5, Adegan6, Adegan7];
export { DURASI_DETIK };

/** Volume musik di bawah narasi; sebelum rekaman ada, musik sedikit lebih keras untuk pratinjau. */
const VOL_MUSIK = REKAMAN ? 0.22 : 0.3;

export const Ep02: React.FC = () => (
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
    {REKAMAN ? <Audio src={staticFile("audio/narasi-ep02.m4a")} /> : null}
    <Audio src={staticFile("musik/musik-ep02.m4a")} volume={VOL_MUSIK} />
    {EFEK.map((e, i) => (
      <Sequence key={i} name={`Efek ${e.nama}`} from={e.dari} layout="none">
        <Audio src={staticFile(`sfx/${e.nama}.wav`)} volume={e.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
